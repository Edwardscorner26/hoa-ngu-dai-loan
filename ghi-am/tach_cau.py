"""Đặt dấu câu và chia lại thành từng câu trọn vẹn.

Mô hình chép lời trả về các mảnh theo nhịp nghe, không theo câu. Ở đây ghép mọi mảnh lại, dùng mô hình
CT-Transformer (FunASR, Apache-2.0, bản ONNX) đoán dấu câu, rồi cắt ở cuối câu và ở chỗ người nói ngừng.
"""
import collections
import os
import re

import numpy as np

TOK = re.compile(r'[\u3400-\u9fff]|[A-Za-z][A-Za-z0-9\-]*|\d+(?:\.\d+)?%?|[^\s\u3400-\u9fffA-Za-z0-9]')
PUNC = set('，。？！、；：,.?!;:…~「」『』（）()《》"\'·-—')
HAN = re.compile(r'[\u3400-\u9fff]')
LONG = 42       # câu dài hơn chừng này tiếng thì cắt thêm ở dấu phẩy hợp lý nhất
ACK = ('沒問題', '了解', '沒錯', '好的', '好', '對')
PAUSE = 0.7     # giây im lặng được coi là một lần ngừng


def words_of(t):
    return [x for x in TOK.findall(t) if x not in PUNC]


def simp_map(dict_path):
    """Phồn -> giản từng chữ (mô hình dấu câu học bằng chữ giản)."""
    cnt = collections.defaultdict(collections.Counter)
    with open(dict_path, encoding='utf-8') as f:
        for line in f:
            c = line.split('\t')
            if len(c) > 3 and len(c[1]) == len(c[0]):
                for a, b in zip(c[0], c[1]):
                    cnt[a][b] += 1
    return {a: b.most_common(1)[0][0] for a, b in cnt.items() if b.most_common(1)[0][0] != a}


class Punct:
    def __init__(self, folder, dict_path):
        import onnxruntime as ort
        o = ort.SessionOptions()
        o.log_severity_level = 3
        o.intra_op_num_threads = 4
        self.s = ort.InferenceSession(os.path.join(folder, 'model.onnx'), o, providers=['CPUExecutionProvider'])
        m = self.s.get_modelmeta().custom_metadata_map
        self.ids = {t: i for i, t in enumerate(m['tokens'].split('|'))}
        self.unk = self.ids[m['unk_symbol']]
        p = m['punctuations'].split('|')
        self.k = {n: p.index(c) for n, c in (('none', '_'), ('comma', '，'), ('dot', '。'), ('ask', '？'), ('item', '、'))}
        self.simp = simp_map(dict_path)
        self.names = [x.name for x in self.s.get_inputs()]

    def probs(self, toks):
        """Xác suất dấu câu sau mỗi tiếng; chạy cửa sổ gối nhau để chỗ nào cũng có ngữ cảnh hai bên."""
        ids = [self.ids.get(self.simp.get(t, t).lower(), self.unk) for t in toks]
        n, win, pad = len(ids), 220, 50
        out = np.zeros((n, 5), np.float32)
        a = 0
        while True:
            b = min(n, a + win)
            x = self.s.run(None, {self.names[0]: np.array([ids[a:b]], np.int32), self.names[1]: np.array([b - a], np.int32)})[0][0]
            x = np.exp(x - x.max(-1, keepdims=True))
            x /= x.sum(-1, keepdims=True)
            lo = a + (pad if a else 0)
            out[lo:b] = x[lo - a:, [self.k[c] for c in ('none', 'comma', 'dot', 'ask', 'item')]]
            if b == n:
                return out
            a = b - 2 * pad


def flat(segs):
    """Mảnh -> danh sách tiếng có mốc giờ. Có mốc từng từ thì dùng, không thì chia đều theo số tiếng."""
    T = []
    for q, s in enumerate(segs):
        ts, mark = [], {}
        for t in TOK.findall(s['zh']):
            if t in PUNC:
                if ts:
                    mark[len(ts) - 1] = t
            else:
                ts.append(t)
        if not ts:
            continue
        w = s.get('w')
        if w and len(w) == len(ts):
            at = w
        else:
            d = (s['e'] - s['s']) / len(ts)
            at = [(s['s'] + d * i, s['s'] + d * (i + 1)) for i in range(len(ts))]
        for i, t in enumerate(ts):
            T.append({'t': t, 's': at[i][0], 'e': at[i][1], 'q': q, 'm': mark.get(i, ''), 'edge': i == len(ts) - 1})
    return T


def join(toks, marks):
    r = ''
    for t, m in zip(toks, marks):
        if r and not HAN.match(t[0]) and r[-1] not in '，。？、！':
            r += ' '
        elif r and HAN.match(t[0]) and re.match(r'[A-Za-z0-9%]', r[-1]):
            r += ' '
        r += t + m
    return r


def resplit(segs, punct):
    T = flat(segs)
    if not T:
        return []
    P = punct.probs([x['t'] for x in T])
    n = len(T)
    gap = np.array([T[i + 1]['s'] - T[i]['e'] if i + 1 < n else 9 for i in range(n)])
    end = P[:, 2] + P[:, 3]
    hint = np.array([bool(x['m']) and P[i, 0] < 0.95 for i, x in enumerate(T)])  # dấu do mô hình chép lời đặt
    soft = end + 0.6 * P[:, 1] + np.array([0.12 * x['edge'] for x in T]) + 0.1 * hint + 0.35 * (gap > PAUSE)
    cut = {n - 1}
    for i in range(n - 1):
        if end[i] > 0.5 or T[i]['m'] in tuple('。？！') or (gap[i] > PAUSE and end[i] + P[i, 1] > 0.45) or gap[i] > 2.5:
            cut.add(i)

    def halve(a, b):  # cắt đoạn [a, b] quá dài
        if b - a + 1 <= LONG:
            return
        k = np.arange(a + 7, b - 6)
        mid = (a + b) / 2
        sc = soft[k] - 0.25 * np.abs(k - mid) / (b - a)
        i = int(k[sc.argmax()])
        if soft[i] < 0.3 and b - a < LONG * 1.6:
            return
        cut.add(i)
        halve(a, i)
        halve(i + 1, b)

    a = 0
    for b in sorted(cut):
        halve(a, b)
        a = b + 1
    # Lời đáp (好, 了解…) kẹp giữa hai dấu phẩy thường là của người nói sau: tách khỏi cuối câu trước
    comma = (P[:, 0] < 0.5) | hint
    for i in range(1, n):
        for w in ACK:
            if i + len(w) <= n and ''.join(x['t'] for x in T[i:i + len(w)]) == w:
                z = i + len(w) - 1
                if (comma[i - 1] or gap[i - 1] > PAUSE) and (comma[z] or z in cut) and not any(k in cut for k in range(max(0, i - 4), i - 1)):
                    cut.add(i - 1)
                    if z in cut and z < n - 1 and gap[z] <= PAUSE and i - 1 >= 0:
                        cut.discard(z)
                break
    out, a = [], 0
    for b in sorted(cut):
        marks = []
        for i in range(a, b):
            k = P[i].argmax()
            marks.append('、' if k == 4 else '，' if k in (1, 2, 3) or gap[i] > PAUSE or hint[i] else '')
        full = end[b] > 0.35 or b == n - 1 or gap[b] > PAUSE
        marks.append('？' if P[b, 3] > P[b, 2] and P[b, 3] > 0.3 else '。' if full else '，')
        part = T[a:b + 1]
        zh = join([x['t'] for x in part], marks)
        src = sorted({x['q'] for x in part})
        d = {'s': round(part[0]['s'], 2), 'e': round(part[-1]['e'], 2), 'zh': zh, 'p': round(min(segs[q].get('p', 1) for q in src), 2), 'q': src}
        out.append(d)
        a = b + 1
    return out

"""Máy nghe ghi âm cho trang Hoa Ngữ Đài Loan.

Chạy hoàn toàn trên máy này (chỉ nghe ở 127.0.0.1): chép lời tiếng Hoa Đài Loan, sửa thuật ngữ đồng âm,
đặt dấu câu, chia thành từng câu, dịch sang tiếng Việt và tiếng Anh. Không gửi âm thanh hay chữ đi đâu, không dùng Claude.

  python server.py --setup   tải mô hình (một lần, khoảng 5 GB tải về, còn lại khoảng 3,5 GB)
  python server.py --open    chạy và mở trang
"""
import argparse
import gc
import glob
import json
import os
import queue
import re
import shutil
import socket
import sys
import threading
import time
import unicodedata
import uuid
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, unquote, urlparse

import tach_cau

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
MODELS = os.path.join(HERE, 'models')
ASR_DIR = os.path.join(MODELS, 'asr', 'int8_float16')
MT_DIR = os.path.join(MODELS, 'dich')
PUNCT_DIR = os.path.join(MODELS, 'dau-cau')
DICT = os.path.join(SITE, 'data', 'dict.txt')
TMP = os.path.join(HERE, 'tam')
OUT = os.path.join(HERE, 'ket-qua')
VERSION = 2
PORT = 8770
WEB = 'https://edwardscorner26.github.io'
PAGE = WEB + '/hoa-ngu-dai-loan/#rec'
SR = 16000
MAX_HOURS = 4
CHUNK = 300  # giây mỗi đoạn xử lý; cắt ở chỗ im lặng nhất

# Thư viện CUDA đi kèm trong .venv (không cần cài CUDA cho cả máy)
for _d in glob.glob(os.path.join(sys.prefix, 'Lib', 'site-packages', 'nvidia', '*', 'bin')):
    os.add_dll_directory(_d)
    os.environ['PATH'] = _d + os.pathsep + os.environ['PATH']


def log(*a):
    print(time.strftime('%H:%M:%S'), *a, flush=True)


# ---------------------------------------------------------------- Thuật ngữ, sửa chữ đồng âm
class Terms:
    HOT = ('導通損耗 切換損耗 漣波電流 殼溫 輕載 滿載 感值 閘極電阻 接面溫度 死區時間 相位邊限 上下臂 磁芯 降額 匝數 漏感 突波 '
           '責任週期 諧振 湧入電流 韌體 量測 規格 交期 PFC LLC MOSFET SiC GaN EMI dead time duty VDS')

    def __init__(self):
        src = os.path.join(SITE, 'source', 'js', 'data-power.js')
        text = open(src, encoding='utf-8').read()
        self.vi, self.py, self.en = {}, {}, {}
        for line in text.split('window.POWER_EN_TEXT')[0].split('`')[1].split('\n'):
            if line.count('|') == 3:
                w, p, v, en = line.split('|')
                self.en[w] = en
                self.vi[w] = re.sub(r'\s*\(.*?\)', '', v)
                self.py[w] = [self.syl(x) for x in p.split()]
        self.words, self.read = set(), {}
        with open(DICT, encoding='utf-8') as f:
            for line in f:
                c = line.split('\t')
                if len(c) < 4:
                    continue
                if len(c[0]) == 1:
                    s = c[2].lower().replace('u:', 'v').replace('ü', 'v')
                    self.read.setdefault(c[0], set()).add((s.rstrip('12345'), s[-1:]))
                else:
                    self.words.add(c[0])
        for w, ss in self.py.items():
            for ch, s in zip(w, ss):
                self.read.setdefault(ch, set()).add(s)
        self.by_len = sorted(self.py, key=len, reverse=True)

    @staticmethod
    def syl(s):
        d = unicodedata.normalize('NFD', s)
        tone = next((t for m, t in (('\u0304', '1'), ('\u0301', '2'), ('\u030c', '3'), ('\u0300', '4')) if m in d), '5')
        d = d.replace('u\u0308', 'v')
        return ''.join(c for c in d if not unicodedata.combining(c)), tone

    def edges(self, t):
        """Vị trí ranh giới từ khi tách theo từ dài nhất; và các chữ đứng một mình."""
        i, cut, single = 0, {0}, set()
        while i < len(t):
            n = next((n for n in range(min(6, len(t) - i), 1, -1) if t[i:i + n] in self.words or t[i:i + n] in self.vi), 1)
            if n == 1:
                single.add(i)
            i += n
            cut.add(i)
        return cut, single

    # Chỗ máy hay nghe nhầm mà không phải đồng âm; cụm sai không có nghĩa trong ngành này
    ALIAS = [(re.compile(r'電力電池|(?<!力)電電子(?!零)'), '電力電子')]

    def fix(self, t):
        for a, b in self.ALIAS:
            t = a.sub(b, t)
        for w in self.by_len:
            n, ss = len(w), self.py[w]
            i = 0
            while i + n <= len(t):
                sub = t[i:i + n]
                i += 1
                if sub == w or sub in self.words or sub in self.vi:
                    continue
                rs = [self.read.get(c) for c in sub]
                if not all(rs) or not all(any(b == s[0] for b, _ in r) for r, s in zip(rs, ss)):
                    continue
                exact = all(s in r for r, s in zip(rs, ss))
                a = i - 1
                cut, single = self.edges(t)
                aligned = a in cut and a + n in cut
                if n >= 4 or (n == 3 and (exact or aligned)) or (n == 2 and exact and a in single and a + 1 in single):
                    t = t[:a] + w + t[a + n:]
        return t

    def refs(self, t, lang):
        """Các cặp từ bắt buộc dịch đúng trong câu này."""
        d = self.vi if lang == 'vi' else self.en
        out = [(w, d[w]) for w in self.used(t)]
        out += [(w, x[lang == 'en']) for w, x in TALK.items() if w in t]
        return [f'{w} 翻译成 {v}' for w, v in out if v][:8]

    def used(self, t):
        out, rest = [], t
        for w in self.by_len:
            if w in rest:
                out.append(w)
                rest = rest.replace(w, '\n')
        return out


# ---------------------------------------------------------------- Mô hình
class Models:
    def __init__(self):
        self.asr = self.mt = self.tok = None
        self.used = 0

    @staticmethod
    def device():
        import ctranslate2
        return 'cuda' if ctranslate2.get_cuda_device_count() else 'cpu'

    def drop(self, name):
        if getattr(self, name) is not None:
            setattr(self, name, None)
            gc.collect()

    def get_asr(self):
        self.drop('mt')
        if self.asr is None:
            from faster_whisper import WhisperModel
            dev = self.device()
            log('Nạp mô hình chép lời trên', dev)
            self.asr = WhisperModel(ASR_DIR, device=dev, compute_type='int8_float16' if dev == 'cuda' else 'int8')
        self.used = time.time()
        return self.asr

    def get_mt(self):
        self.drop('asr')
        if self.mt is None:
            import ctranslate2
            from tokenizers import Tokenizer
            dev = self.device()
            log('Nạp mô hình dịch trên', dev)
            self.tok = Tokenizer.from_file(os.path.join(MT_DIR, 'tokenizer.json'))
            self.mt = ctranslate2.Generator(MT_DIR, device=dev, compute_type='int8_float16' if dev == 'cuda' else 'int8')
        self.used = time.time()
        return self.mt

    def idle(self):
        if (self.asr or self.mt) and time.time() - self.used > 300:
            log('Rảnh 5 phút: trả lại bộ nhớ card đồ họa')
            self.drop('asr')
            self.drop('mt')

    def translate(self, items, terms, lang='vi'):
        """[câu tiếng Hoa] -> [bản dịch]; lang là 'vi' hoặc 'en'."""
        gen = self.get_mt()
        short = [SHORT.get(t.strip('，。！？ '), ('', ''))[lang == 'en'] for t in items]
        todo = [t for t, x in zip(items, short) if not x]
        if not todo:
            return short
        prompts = [self.tok.encode(mt_prompt(t, terms, lang), add_special_tokens=False).tokens for t in todo]
        res = gen.generate_batch(prompts, max_batch_size=8, max_length=300, sampling_topk=1, repetition_penalty=1.05,
                                 include_prompt_in_result=False, end_token=['<｜hy_place▁holder▁no▁2｜>'])
        self.used = time.time()
        out = iter([re.sub(r'\s+', ' ', self.tok.decode(r.sequences_ids[0], skip_special_tokens=True)).strip() for r in res])
        return [x or next(out) for x in short]


# Lời đáp ngắn: dịch rời từng chữ dễ sai (對 -> "đối"), nên ghi sẵn
SHORT = {'對': ('Đúng.', 'Right.'), '對對': ('Đúng đúng.', 'Right, right.'), '對對對': ('Đúng đúng đúng.', 'Right, right, right.'),
         '對啊': ('Đúng vậy.', "That's right."), '好': ('Được.', 'OK.'), '好的': ('Được.', 'OK.'), '好啊': ('Được thôi.', 'Sure.'),
         '嗯': ('Ừm.', 'Mm.'), '嗯嗯': ('Ừ ừ.', 'Mm-hmm.'), '是': ('Vâng.', 'Yes.'), '是的': ('Vâng.', 'Yes.'), '是啊': ('Đúng vậy.', 'Yes, indeed.'),
         '有': ('Có.', 'Yes.'), '沒有': ('Không có.', 'No.'), '沒錯': ('Chính xác.', 'Exactly.'), '了解': ('Đã hiểu.', 'Understood.'),
         '可以': ('Được.', 'OK.'), '不行': ('Không được.', 'No, not possible.'), 'OK': ('OK.', 'OK.'), '然後': ('Rồi…', 'Then…'), '那': ('Vậy…', 'So…'),
         '沒問題': ('Không vấn đề gì.', 'No problem.'), '謝謝': ('Cảm ơn.', 'Thank you.')}

# Cách xưng hô ở trường và công ty Đài Loan mà mô hình dịch hay hiểu sai
TALK = {'學弟妹': ('các em khóa dưới', 'junior students'), '學長姐': ('các anh chị khóa trên', 'senior students'), '學長': ('anh khóa trên', 'senior'),
        '學姐': ('chị khóa trên', 'senior'), '專題': ('đồ án', 'project'), '研究所': ('cao học', 'graduate school')}


def mt_prompt(text, terms, lang='vi'):
    ref = terms.refs(text, lang)
    p = '参考下面的翻译：\n' + '\n'.join(ref) + '\n' if ref else ''
    p += f'将以下文本翻译为{"越南语" if lang == "vi" else "英语"}，注意只需要输出翻译后的结果，不要额外解释：\n\n{text}'
    return f'<｜hy_begin▁of▁sentence｜><｜hy_User｜>{p}<｜hy_Assistant｜>'


# ---------------------------------------------------------------- Âm thanh
def decode_to_pcm(path, pcm, job):
    import av
    from av.audio.resampler import AudioResampler
    with av.open(path) as c:
        if not c.streams.audio:
            raise UserError('Tệp này không có phần âm thanh.')
        st = c.streams.audio[0]
        total = float(c.duration / av.time_base) if c.duration else 0
        if total > MAX_HOURS * 3600:
            raise UserError(f'Tệp dài hơn {MAX_HOURS} tiếng. Hãy cắt nhỏ rồi thử lại.')
        rs, n, last = AudioResampler(format='s16', layout='mono', rate=SR), 0, 0
        with open(pcm, 'wb') as out:
            def put(frames):
                nonlocal n
                for x in frames:
                    a = x.to_ndarray().reshape(-1)
                    out.write(a.tobytes())
                    n += a.size
            for packet in c.demux(st):
                try:
                    frames = packet.decode()
                except av.error.InvalidDataError:  # bỏ qua gói hỏng giữa tệp
                    continue
                for fr in frames:
                    fr.pts = None
                    put(rs.resample(fr))
                if time.time() - last > 1:
                    last = time.time()
                    job.check()
                    if n > MAX_HOURS * 3600 * SR:
                        raise UserError(f'Tệp dài hơn {MAX_HOURS} tiếng. Hãy cắt nhỏ rồi thử lại.')
                    job.set(progress=min(0.99, n / SR / total) if total else 0)
            put(rs.resample(None))
    if n < SR // 2:
        raise UserError('Tệp âm thanh trống hoặc quá ngắn.')
    return n


def next_cut(pcm, start):
    """Điểm cắt: cửa sổ 0,3 giây nhỏ tiếng nhất trong 40 giây cuối của đoạn."""
    import numpy as np
    end = start + CHUNK * SR
    if end + 30 * SR >= len(pcm):
        return len(pcm)
    lo = end - 40 * SR
    w = int(0.3 * SR)
    x = np.asarray(pcm[lo:end], dtype=np.float32)
    x = x[:len(x) // w * w].reshape(-1, w)
    return lo + int((x ** 2).mean(1).argmin()) * w + w // 2


# ---------------------------------------------------------------- Chữ và mốc giờ
def size(t):
    return len(tach_cau.words_of(t))


def tidy(t):
    t = unicodedata.normalize('NFKC', t).strip()
    t = re.sub(r'(?<=[\u3400-\u9fff])\s+(?=[\u3400-\u9fff])', '，', t)
    return t.replace(',', '，').replace('?', '？').replace('!', '！').strip('，')


def word_times(words, text, off):
    """Mốc giờ của từng tiếng trong câu, lấy từ mốc từng từ của mô hình chép lời."""
    at = []
    for w in words or []:
        n = len(tach_cau.words_of(tidy(w.word)))
        d = (w.end - w.start) / max(1, n)
        at += [(round(off + w.start + d * i, 2), round(off + w.start + d * (i + 1), 2)) for i in range(n)]
    return at if len(at) == len(tach_cau.words_of(text)) else None


# ---------------------------------------------------------------- Công việc
class UserError(Exception):
    pass


class Cancelled(Exception):
    pass


class Job:
    KEEP = ('id', 'name', 'title', 'ext', 'hot', 'power', 'state', 'progress', 'duration', 'segs', 'sample', 'raw', 'created', 'error', 'file', 'eta', 'rid')

    def __init__(self, **kw):
        self.__dict__.update(id=uuid.uuid4().hex[:12], name='', title='', ext='.bin', hot='', power=True, state='upload', progress=0,
                             duration=0, segs=[], raw=[], sample=0, created=int(time.time() * 1000), error='', file='', eta=0, rid='')
        self.__dict__.update({k: v for k, v in kw.items() if k in self.KEEP})
        self.stop = False

    @property
    def dir(self):
        return os.path.join(TMP, self.id)

    @property
    def audio(self):
        return os.path.join(self.dir, 'audio' + self.ext)

    def set(self, **kw):
        self.__dict__.update(kw)

    def check(self):
        if self.stop:
            raise Cancelled()

    def save(self):
        os.makedirs(self.dir, exist_ok=True)
        p = os.path.join(self.dir, 'job.json')
        with open(p + '.moi', 'w', encoding='utf-8') as f:
            json.dump({k: getattr(self, k) for k in self.KEEP}, f, ensure_ascii=False)
        os.replace(p + '.moi', p)

    def public(self, segs=False):
        d = {k: getattr(self, k) for k in ('id', 'name', 'title', 'state', 'progress', 'duration', 'created', 'error', 'file', 'eta', 'rid')}
        d['lines'] = len(self.segs) or len(self.raw)
        d['done'] = sum(1 for s in self.segs if s.get('vi'))
        if segs:
            d['segs'] = self.segs
        return d

    def result(self):
        return {'app': 'hoa-ngu-ghi-am', 'v': 2, 'cs': 1, 'id': self.rid or 'r-' + self.id, 'title': self.title, 'name': self.name,
                'created': self.created, 'duration': self.duration, 'lines': self.segs}


class Engine:
    def __init__(self):
        self.jobs, self.q, self.models = {}, queue.Queue(), Models()
        self.terms, self.punct = Terms(), None
        os.makedirs(TMP, exist_ok=True)
        os.makedirs(OUT, exist_ok=True)
        for p in sorted(glob.glob(os.path.join(TMP, '*', 'job.json'))):
            try:
                j = Job(**json.load(open(p, encoding='utf-8')))
            except (ValueError, OSError):
                continue
            if j.state in ('queued', 'decode', 'asr', 'split', 'mt') and (j.rid or os.path.exists(j.audio)):
                log('Làm tiếp bài dang dở:', j.title)
                j.state = 'queued'
                self.jobs[j.id] = j
                self.q.put(('job', j))
            else:
                shutil.rmtree(os.path.dirname(p), ignore_errors=True)
        for d in os.listdir(TMP):  # dọn tệp tạm còn sót của bài lỗi hoặc đã hủy
            if d not in self.jobs:
                shutil.rmtree(os.path.join(TMP, d), ignore_errors=True)
        threading.Thread(target=self.work, daemon=True).start()

    def work(self):
        while True:
            try:
                kind, x = self.q.get(timeout=30)
            except queue.Empty:
                self.models.idle()
                continue
            if kind == 'mt':
                try:
                    x['out'] = {k: self.models.translate(x['items'], self.terms, k) for k in x['langs']}
                except Exception as e:  # trả lỗi về cho trang
                    x['err'] = str(e)
                x['ev'].set()
                continue
            try:
                self.run(x)
            except Cancelled:
                log('Đã hủy:', x.title)
                self.jobs.pop(x.id, None)
            except Exception as e:
                import traceback
                if not isinstance(e, UserError):
                    traceback.print_exc()
                msg = str(e)
                if 'out of memory' in msg.lower():
                    msg = 'Card đồ họa hết bộ nhớ. Hãy đóng trò chơi, phần mềm mô phỏng hoặc bớt tab trình duyệt rồi thử lại.'
                elif type(e).__module__.startswith('av'):
                    msg = 'Không đọc được tệp âm thanh này (tệp hỏng hoặc định dạng lạ). Hãy đổi sang MP3 hoặc M4A rồi thử lại.'
                x.set(state='error', error=msg)
                self.models.drop('asr')
                self.models.drop('mt')
            # Ra khỏi khối except thì tệp âm thanh tạm mới hết bị giữ, lúc đó mới xóa được trên Windows
            gc.collect()
            shutil.rmtree(x.dir, ignore_errors=True)
            if os.path.exists(x.dir):
                log('Chưa xóa được tệp tạm, sẽ xóa ở lần mở sau:', x.dir)

    def run(self, j):
        j.check()
        if not j.rid:
            self.listen(j)
        if not j.segs:
            j.set(state='split', progress=0, eta=0)
            if self.punct is None:
                self.punct = tach_cau.Punct(PUNCT_DIR, DICT)
            j.segs = tach_cau.resplit(j.raw, self.punct)
            if not j.segs:
                raise UserError('Không có câu tiếng nói nào trong bài này.')
            j.save()
        j.set(state='mt', progress=0, eta=0)
        t0, todo = time.time(), [i for i, s in enumerate(j.segs) if not s.get('en')]
        for k in range(0, len(todo), 16):
            j.check()
            part = todo[k:k + 16]
            for lang in ('vi', 'en'):
                for i, v in zip(part, self.models.translate([j.segs[i]['zh'] for i in part], self.terms, lang)):
                    j.segs[i][lang] = v or '…'
            f = (k + len(part)) / len(todo)
            j.set(progress=f, eta=round((time.time() - t0) / f * (1 - f)))
            if k % 160 == 0:
                j.save()
        safe = re.sub(r'[\\/:*?"<>|\x00-\x1f]+', '_', j.title)[:60].strip(' .') or 'ghi-am'
        name = time.strftime('%Y-%m-%d_%H%M%S_', time.localtime(j.created / 1000)) + safe + '.json'
        with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
            json.dump(j.result(), f, ensure_ascii=False)
        j.set(state='done', progress=1, eta=0, file=name)
        log('Xong:', j.title, len(j.segs), 'câu')

    def listen(self, j):
        """Âm thanh -> j.raw: các mảnh chữ có mốc giờ từng tiếng."""
        import numpy as np
        pcm_path = os.path.join(j.dir, 'pcm')
        mark = os.path.join(j.dir, 'pcm.ok')
        if not os.path.exists(mark):
            j.set(state='decode', progress=0)
            decode_to_pcm(j.audio, pcm_path, j)
            open(mark, 'w').close()
        pcm = np.memmap(pcm_path, dtype=np.int16, mode='r')
        j.set(duration=round(len(pcm) / SR, 1))
        t0, s0 = time.time(), j.sample
        if j.sample < len(pcm):
            model = self.models.get_asr()
            segs = None
            hot = ' '.join(x for x in ((Terms.HOT if j.power else ''), j.hot) if x) or None
            j.set(state='asr', progress=j.sample / len(pcm))
            while j.sample < len(pcm):
                end = next_cut(pcm, j.sample)
                x = np.asarray(pcm[j.sample:end], dtype=np.float32) / 32768
                off = j.sample / SR
                segs, _ = model.transcribe(x, language='zh', beam_size=5, vad_filter=True, condition_on_previous_text=False, hotwords=hot, word_timestamps=True)
                new = []
                for s in segs:
                    j.check()
                    t = tidy(s.text)
                    same = [r for r in (j.raw + new)[-3:] if r['zh0'] == t]
                    if not size(t) or s.compression_ratio > 2.6 or len(same) == 3:
                        continue
                    f = self.terms.fix(t) if j.power else t
                    ws = s.words or []
                    new.append({'s': round(off + (ws[0].start if ws else s.start), 2), 'e': round(off + (ws[-1].end if ws else s.end), 2), 'zh': f, 'zh0': t,
                                'w': word_times(ws, f, off), 'p': round(float(np.exp(s.avg_logprob)), 2)})
                    done = (j.sample + s.end * SR - s0) / max(1, len(pcm) - s0)
                    j.set(progress=(j.sample + s.end * SR) / len(pcm), eta=round((time.time() - t0) / max(done, 1e-6) * (1 - done)))
                j.raw += new
                j.sample = int(end)
                self.models.used = time.time()
                j.save()
            del model, segs  # bỏ hết tham chiếu, nếu không card không trả lại bộ nhớ cho mô hình dịch
        if not j.raw:
            raise UserError('Không nghe thấy tiếng nói nào trong tệp này.')
        del pcm
        gc.collect()


# ---------------------------------------------------------------- HTTP
class Handler(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    engine = None
    allowed = {WEB, f'http://127.0.0.1:{PORT}', f'http://localhost:{PORT}'}
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.webmanifest': 'application/manifest+json',
                      '.json': 'application/json', '.txt': 'text/plain; charset=utf-8'}

    def __init__(self, *a, **k):
        super().__init__(*a, directory=SITE, **k)

    def log_message(self, *a):
        pass

    # Chỉ nhận yêu cầu từ trang của mình: chặn trang lạ gọi vào máy
    def guard(self):
        if self.headers.get('Host') not in (f'127.0.0.1:{PORT}', f'localhost:{PORT}'):
            self.send_json({'error': 'host'}, 403)
            return False
        o = self.headers.get('Origin')
        if o is not None and o not in self.allowed:
            self.send_json({'error': 'origin'}, 403)
            return False
        if o is None and self.path.startswith('/api/') and self.headers.get('Sec-Fetch-Site') not in (None, 'same-origin', 'none'):
            self.send_json({'error': 'origin'}, 403)
            return False
        return True

    def cors(self):
        o = self.headers.get('Origin')
        if o in self.allowed:
            self.send_header('Access-Control-Allow-Origin', o)
            self.send_header('Vary', 'Origin')

    def send_json(self, d, code=200):
        b = json.dumps(d, ensure_ascii=False).encode()
        self.send_response(code)
        self.cors()
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(b)))
        if code >= 400:
            self.send_header('Connection', 'close')
            self.close_connection = True
        self.end_headers()
        self.wfile.write(b)

    def body(self, limit=4_000_000):
        n = int(self.headers.get('Content-Length') or 0)
        if n > limit:
            raise UserError('Nội dung quá lớn.')
        d = json.loads(self.rfile.read(n) or b'{}')
        if not isinstance(d, dict):
            raise UserError('Nội dung không đúng dạng.')
        return d

    def do_OPTIONS(self):
        if not self.guard():
            return
        self.send_response(204)
        self.cors()
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Access-Control-Allow-Private-Network', 'true')
        self.send_header('Access-Control-Max-Age', '600')
        self.send_header('Content-Length', '0')
        self.end_headers()

    def do_GET(self):
        if not self.guard():
            return
        p = unquote(urlparse(self.path).path)
        if p.startswith('/api/'):
            return self.api('GET', p)
        parts = [x.lower().rstrip(' .') for x in re.split(r'[\\/]+', p) if x]
        if any(x.startswith('.') or x in ('ghi-am', 'source') or ':' in x or '~' in x for x in parts):
            return self.send_json({'error': 'not found'}, 404)
        return super().do_GET()

    do_HEAD = do_GET

    def do_POST(self):
        if self.guard():
            self.api('POST', urlparse(self.path).path)

    def do_PUT(self):
        if self.guard():
            self.api('PUT', urlparse(self.path).path)

    def do_DELETE(self):
        if self.guard():
            self.api('DELETE', urlparse(self.path).path)

    def api(self, method, path):
        try:
            self.route(method, path.strip('/').split('/')[1:])
        except UserError as e:
            self.send_json({'error': str(e)}, 400)
        except (ValueError, KeyError, TypeError, AttributeError) as e:
            self.send_json({'error': 'Yêu cầu không hợp lệ: ' + str(e)}, 400)
        except ConnectionError:
            self.close_connection = True

    def route(self, m, a):
        en = self.engine
        if m == 'GET' and a == ['status']:
            res = [os.path.basename(p) for p in sorted(glob.glob(os.path.join(OUT, '*.json')), reverse=True)[:50]]
            return self.send_json({'ok': True, 'v': VERSION, 'device': en.models.device(), 'jobs': [j.public() for j in list(en.jobs.values())], 'results': res})
        if m == 'GET' and len(a) == 2 and a[0] == 'results':
            name = os.path.basename(unquote(a[1]).replace('\\', '/'))
            p = os.path.join(OUT, name)
            if not name.endswith('.json') or not os.path.isfile(p):
                return self.send_json({'error': 'Không tìm thấy.'}, 404)
            return self.send_json(json.load(open(p, encoding='utf-8')))
        if m == 'POST' and a == ['jobs']:
            d = self.body()
            name = str(d.get('name') or 'ghi-am')[:200]
            ext = os.path.splitext(name)[1].lower()
            j = Job(name=name, title=str(d.get('title') or os.path.splitext(name)[0])[:120], hot=str(d.get('hot') or '')[:300],
                    power=bool(d.get('power', True)), ext=ext if re.fullmatch(r'\.[a-z0-9]{1,5}', ext) else '.bin')
            if d.get('lines'):  # bài đã có chữ: chỉ chia câu và dịch lại
                num = lambda x: float(x) if isinstance(x, (int, float)) else 0.0
                j.raw = [{'s': num(x.get('s')), 'e': num(x.get('e')), 'zh': self.engine.terms.fix(tidy(str(x['zh'])[:600])) if j.power else tidy(str(x['zh'])[:600]),
                          'p': num(x.get('p', 1))} for x in d['lines'][:20000]]
                j.duration = num(d.get('duration'))
                j.rid = str(d['rid'])
                if not re.fullmatch(r'r-[a-z0-9]{4,20}', j.rid) or not any(size(x['zh']) for x in j.raw):
                    raise UserError('Bài này không có chữ để chia câu.')
                j.state = 'queued'
            en.jobs[j.id] = j
            j.save()
            if j.rid:
                en.q.put(('job', j))
            return self.send_json(j.public())
        if len(a) >= 2 and a[0] == 'jobs':
            j = en.jobs.get(a[1])
            if not j:
                return self.send_json({'error': 'Không còn bài này trên máy nghe.'}, 404)
            if m == 'PUT' and a[2:] == ['audio'] and j.state == 'upload':
                n = int(self.headers.get('Content-Length') or 0)
                if not n:
                    raise UserError('Tệp trống.')
                if shutil.disk_usage(TMP).free < n + 2_000_000_000:
                    raise UserError('Ổ đĩa sắp đầy, cần trống ít nhất 2 GB.')
                with open(j.audio, 'wb') as f:
                    left = n
                    while left:
                        b = self.rfile.read(min(1 << 20, left))
                        if not b:
                            raise ConnectionError('đứt giữa chừng')
                        f.write(b)
                        left -= len(b)
                j.set(state='queued')
                j.save()
                en.q.put(('job', j))
                return self.send_json(j.public())
            if m == 'GET':
                return self.send_json(j.public(segs=parse_qs(urlparse(self.path).query).get('segs') == ['1']))
            if m == 'DELETE':
                j.stop = True
                if j.state == 'queued':
                    en.jobs.pop(j.id, None)  # tệp tạm được dọn khi tới lượt
                if j.state in ('upload', 'done', 'error'):
                    en.jobs.pop(j.id, None)
                    shutil.rmtree(j.dir, ignore_errors=True)
                return self.send_json({'ok': True})
        if m == 'POST' and a == ['translate']:
            d = self.body()
            items = [str(x)[:600] for x in d['items']][:200]
            if any(j.state in ('queued', 'decode', 'asr', 'split', 'mt') for j in list(en.jobs.values())):
                return self.send_json({'error': 'Máy nghe đang bận xử lý một bài khác.', 'busy': True}, 409)
            x = {'items': items, 'langs': ('vi', 'en') if d.get('en') else ('vi',), 'ev': threading.Event()}
            en.q.put(('mt', x))
            if not x['ev'].wait(240) or 'err' in x:
                raise UserError('Không dịch được: ' + x.get('err', 'quá lâu'))
            return self.send_json(x['out'])
        self.send_json({'error': 'Không có chức năng này.'}, 404)


class Server(ThreadingHTTPServer):
    allow_reuse_address = False  # Windows: nếu bật thì mở được hai máy nghe cùng lúc
    daemon_threads = True

    def server_bind(self):
        if hasattr(socket, 'SO_EXCLUSIVEADDRUSE'):
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()


# ---------------------------------------------------------------- Cài đặt
def setup():
    from huggingface_hub import snapshot_download
    if not os.path.exists(os.path.join(PUNCT_DIR, 'model.onnx')):
        log('Tải mô hình đặt dấu câu (0,3 GB)…')
        snapshot_download('csukuangfj/sherpa-onnx-punct-ct-transformer-zh-en-vocab272727-2024-04-12', revision='432aeba669265e7aeb06b9359753419683b38597',
                          allow_patterns=['model.onnx'], local_dir=PUNCT_DIR)
    if not os.path.exists(os.path.join(ASR_DIR, 'model.bin')):
        log('Tải mô hình chép lời Breeze-ASR-25 (1,5 GB)…')
        snapshot_download('shdennlin/breeze-asr-25-ct2', revision='70660216b01a6f6b7b8c5690767a4763df61755f',
                          allow_patterns=['int8_float16/*'], local_dir=os.path.join(MODELS, 'asr'))
    if not os.path.exists(os.path.join(MT_DIR, 'model.bin')):
        import chuyen_doi_dich
        src = os.path.join(MODELS, 'dich-goc')
        log('Tải mô hình dịch Hy-MT3 (3,6 GB, xóa bản gốc sau khi chuyển đổi)…')
        snapshot_download('tencent/Hy-MT3-1.8B', revision='3e6f986e50bc409f31168973183bf653b236174d',
                          allow_patterns=['config.json', 'tokenizer.json', 'model.safetensors'], local_dir=src)
        log('Chuyển đổi mô hình dịch…')
        chuyen_doi_dich.convert(src, MT_DIR)
        gc.collect()
        shutil.rmtree(src, ignore_errors=True)
    log('Đã đủ mô hình.')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--setup', action='store_true')
    ap.add_argument('--open', action='store_true')
    o = ap.parse_args()
    if o.setup:
        return setup()
    for p in (ASR_DIR, MT_DIR):
        if not os.path.exists(os.path.join(p, 'model.bin')):
            sys.exit('Chưa có mô hình. Hãy chạy cai-dat.bat trước.')
    if not os.path.exists(os.path.join(PUNCT_DIR, 'model.onnx')):
        setup()  # máy đã cài bản cũ: chỉ tải thêm phần còn thiếu
    try:
        srv = Server(('127.0.0.1', PORT), Handler)
    except OSError:
        log('Máy nghe đã chạy sẵn ở cửa sổ khác.')
        if o.open:
            webbrowser.open(PAGE)
        return
    Handler.engine = Engine()
    log(f'Máy nghe ghi âm đang chạy ({Models.device()}). Giữ cửa sổ này mở; đóng cửa sổ để tắt.')
    log('Trang học:', PAGE)
    log(f'Dự phòng  : http://127.0.0.1:{PORT}/#rec')
    if o.open:
        webbrowser.open(PAGE)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    main()

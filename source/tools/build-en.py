# Tạo nghĩa tiếng Anh từ CC-CEDICT (CC BY-SA 4.0, qua gói npm cedict-json). Chạy ở thư mục gốc của kho:
#   python source/tools/build-en.py <đường dẫn cedict.json>
#   data/en-2.txt       : mỗi dòng ứng với một mục từ trong data/dict.txt (cùng thứ tự)
#   source/js/data-en.js: nghĩa ngắn cho các từ trong tools/words.txt ("từ|pinyin"); nghĩa viết tay ở tools/en-extra.json
# Sửa dữ liệu thì đổi số trong tên tệp (en-3.txt…), vì trình duyệt giữ data/ mãi trong bộ nhớ.
import json, re, sys, io, unicodedata
rd = lambda f: io.open(f, encoding='utf-8').read()
ced = json.loads(rd(sys.argv[1])); vv = lambda p: p.replace('u:', 'v').replace('U:', 'V').replace('ü', 'v')
exact, simp, low, by_t = {}, {}, {}, {}
for e in ced:
    t, p = e['traditional'], vv(e['pinyin'])
    simp.setdefault((t, e['simplified'], p), e); exact.setdefault((t, p), e); low.setdefault((t, p.lower()), []).append(e); by_t.setdefault(t, []).append(e)
up = lambda p: p[:1].isupper(); bare = lambda p: re.sub(r'[\d\s]', '', vv(p).lower())
def same_case(l, p): return next((x for x in l if up(x['pinyin']) == up(p)), l[0] if l else None)   # 水 Shui3 (họ) và 水 shui3 (nước) là hai mục khác nhau
en, hit = [], 0
for l in rd('data/dict.txt').split('\n'):
    if not l or l.startswith('#'): continue
    c = l.rstrip('\r').split('\t'); p = vv(c[2])
    e = simp.get((c[0], c[1] or c[0], p)) or exact.get((c[0], p)) or same_case(low.get((c[0], p.lower()), []), p) or same_case([x for x in by_t.get(c[0], []) if bare(x['pinyin']) == bare(p)], p)
    if e: hit += 1
    en.append('/'.join(e['english']) if e else '')
io.open('data/en-2.txt', 'w', encoding='utf-8', newline='\n').write('\n'.join(en) + '\n'); print('en-2.txt', len(en), 'khớp', hit)

MARK = {1: '\u0304', 2: '\u0301', 3: '\u030c', 4: '\u0300'}; INV = {v: k for k, v in MARK.items()}
def num(p):  # "zhōng guó" -> "zhong1guo2"; thanh nhẹ = 5
    o = ''
    for s in p.lower().split():
        t, b = 5, ''
        for ch in unicodedata.normalize('NFD', s):
            if ch in INV: t = INV[ch]
            elif ch == '\u0308': b = b[:-1] + 'v'
            else: b += ch
        o += b + str(t)
    return o
def mark(s):  # "zhong1" -> "zhōng"
    m = re.match(r'^([A-Za-zü:]+)([1-5])$', s)
    if not m: return s
    b = m[1].replace('u:', 'ü'); t = int(m[2]); l = b.lower()
    if t == 5: return b
    k = l.find('a') if 'a' in l else l.find('e') if 'e' in l else l.find('ou') if 'ou' in l else max(i for i, ch in enumerate(l) if ch in 'iouü') if re.search('[iouü]', l) else -1
    return unicodedata.normalize('NFC', b[:k + 1] + MARK[t] + b[k + 1:]) if k >= 0 else b
def plain(s):  # "漢字|汉字[han4 zi4]" -> "漢字 (hàn zì)"
    s = re.sub(r'\s*\(CL:[^)]*\)|\((?:literary, or )?bound form\);? ?', '', s); s = re.sub(r'([\u3400-\u9fff·]+)\|[\u3400-\u9fff·]+', r'\1', s)
    f = lambda p: re.sub(r'[A-Za-zü:]+[1-5]', lambda m: mark(m[0]), p)
    s = re.sub(r'([\u3400-\u9fff])\[([^\]]*[1-5])\]', lambda m: m[1] + ' (' + f(m[2]) + ')', s); return re.sub(r'\[([^\]]*[1-5])\]', lambda m: f(m[1]), s)
SKIP = re.compile(r'^(CL:|variant of|old variant of|erhua variant|Japanese variant|used in|see |also pr\.|also written|abbr\. for|surname |Taiwan pr\.|\(old\)|\(archaic\)|Kangxi radical)')
OVR = json.loads(rd('source/tools/en-extra.json')); out, miss = {}, []
for w, py in [l.split('|') for l in rd('source/tools/words.txt').split('\n') if '|' in l]:
    if w in out: continue
    if w in OVR: out[w] = OVR[w]; continue
    n = num(py); c = sorted(by_t.get(w, []), key=lambda x: (bare(x['pinyin']) != re.sub(r'\d', '', n), up(x['pinyin']), vv(x['pinyin']).lower().replace(' ', '') != n))
    g = ''
    for e in c:
        s = [plain(x) for x in e['english'] if x.strip() and not SKIP.match(x)]
        if not s: continue
        g = '; '.join(s[:3])
        if len(g) > 70: g = '; '.join(s[:2]) if len('; '.join(s[:2])) <= 70 else s[0] if len(s[0]) <= 80 else s[0][:76].rsplit(' ', 1)[0] + '…'
        break
    if not g and c: g = plain('; '.join(x for x in c[0]['english'] if not x.startswith('CL:'))[:80])
    if g: out[w] = g
    else: miss.append(w)
io.open('source/js/data-en.js', 'w', encoding='utf-8', newline='\n').write('/* Nghĩa tiếng Anh ngắn cho từ của khóa học, lấy từ CC-CEDICT (CC BY-SA 4.0) và bổ sung thủ công (tools/en-extra.json). Tạo bằng tools/build-en.py */\nwindow.LEX_EN = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('từ khóa học', len(out), 'thiếu', len(miss), ' '.join(miss))

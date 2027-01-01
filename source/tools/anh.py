"""Dựng từ điển Anh – Việt – Trung cho khu Tiếng Anh: data/anh-3.txt
    python source/tools/anh.py THƯ_MỤC     (thư mục chứa ecdict.csv, lemma.txt, cmu.dict, vi.jsonl; cần pip install opencc-python-reimplemented)
Nguồn, tải về trước:
  ecdict.csv, lemma.en.txt   https://github.com/skywind3000/ECDICT (MIT): nghĩa tiếng Trung, thứ hạng tần suất, biến thể
  cmudict.dict               https://github.com/cmusphinx/cmudict (giấy phép kiểu BSD): cách đọc giọng Mỹ, đổi sang IPA ở đây
  vi.jsonl                   https://kaikki.org/viwiktionary/ mục Tiếng Anh (CC BY-SA 4.0): nghĩa tiếng Việt từ Wiktionary tiếng Việt
Mỗi dòng: từ \\t IPA \\t nghĩa Việt \\t nghĩa Trung (phồn thể) \\t hạng tần suất \\t biến thể cách nhau bằng dấu phẩy. Xếp theo độ thông dụng.
Sửa nội dung thì đổi tên tệp (anh-4.txt) ở đây, trong js/en-tudien.js, js/app-offline.js và tools/en-ipa.py, vì trình duyệt giữ tệp cũ mãi."""
import collections, csv, io, json, os, re, sys
from opencc import OpenCC
SRC = sys.argv[1]; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'data', 'anh-3.txt'); csv.field_size_limit(10**7)
sys.stdout.reconfigure(encoding='utf-8'); cc = OpenCC('s2twp'); P = lambda f: os.path.join(SRC, f)
# ---------- ARPABET → IPA giọng Mỹ ----------
V = {'AA': 'ɑ', 'AE': 'æ', 'AH': 'ʌ', 'AO': 'ɔ', 'AW': 'aʊ', 'AY': 'aɪ', 'EH': 'ɛ', 'ER': 'ɝ', 'EY': 'eɪ', 'IH': 'ɪ', 'IY': 'i', 'OW': 'oʊ', 'OY': 'ɔɪ', 'UH': 'ʊ', 'UW': 'u'}
K = {'B': 'b', 'CH': 'tʃ', 'D': 'd', 'DH': 'ð', 'F': 'f', 'G': 'ɡ', 'HH': 'h', 'JH': 'dʒ', 'K': 'k', 'L': 'l', 'M': 'm', 'N': 'n', 'NG': 'ŋ', 'P': 'p', 'R': 'r', 'S': 's', 'SH': 'ʃ', 'T': 't', 'TH': 'θ', 'V': 'v', 'W': 'w', 'Y': 'j', 'Z': 'z', 'ZH': 'ʒ'}
ON = set('B CH D DH F G HH JH K L M N P R S SH T TH V W Y Z ZH'.split()) | {tuple(x.split()) for x in 'P L|P R|P Y|B L|B R|B Y|T R|T W|T Y|D R|D W|D Y|K L|K R|K W|K Y|G L|G R|G W|F L|F R|F Y|TH R|TH W|SH R|S P|S T|S K|S M|S N|S L|S W|S F|V Y|M Y|N Y|HH Y|L Y|S P R|S P L|S P Y|S T R|S T Y|S K R|S K W|S K Y|S K L'.split('|')}
def ipa(ph):
    syl, cur = [], []                     # chia âm tiết: phụ âm đứng trước nguyên âm lấy nhiều nhất có thể
    for p in ph:
        if p[-1].isdigit():
            on = []
            while cur and (tuple([cur[-1]] + on) in ON if on else cur[-1] in ON): on.insert(0, cur.pop())
            if syl: syl[-1][2] += cur
            elif cur: on = cur + on
            syl.append([on, p, []]); cur = []
        else: cur.append(p)
    if not syl: return ''
    syl[-1][2] += cur; out = ''; main = max([i for i, x in enumerate(syl) if x[1][-1] == '1'] or [0])  # trọng âm phụ đứng ngay sau trọng âm chính: từ điển thường không ghi
    for i, (on, v, co) in enumerate(syl):
        s, n = v[-1], v[:-1]; s = '2' if s == '1' and i != main else '3' if s == '2' and i == main + 1 else s; x = 'ə' if n == 'AH' and s == '0' else 'ɚ' if n == 'ER' and s == '0' else V[n]
        out += ('ˈ' if s == '1' and len(syl) > 1 else 'ˌ' if s == '2' else '') + ''.join(K[c] for c in on) + x + ''.join(K[c] for c in co)
    return out
# Chữ có hai cách đọc: ghi cách đọc của nghĩa thông dụng
TWO = {'lead': 'lid', 'live': 'lɪv', 'read': 'rid', 'use': 'juz', 'close': 'kloʊz', 'wind': 'wɪnd', 'tear': 'tɛr', 'bow': 'boʊ', 'row': 'roʊ', 'minute': 'ˈmɪnət', 'desert': 'ˈdɛzɚt', 'object': 'ˈɑbdʒɛkt', 'record': 'ˈrɛkɚd', 'present': 'ˈprɛzənt', 'the': 'ðə', 'a': 'ə', 'an': 'ən', 'to': 'tu', 'of': 'əv', 'and': 'ænd', 'for': 'fɔr', 'resume': 'rɪˈzum', 'route': 'rut', 'either': 'ˈiðɚ', 'neither': 'ˈniðɚ', 'often': 'ˈɔfən', 'content': 'ˈkɑntɛnt', 'project': 'ˈprɑdʒɛkt', 'increase': 'ɪnˈkris', 'decrease': 'dɪˈkris', 'excuse': 'ɪkˈskjuz', 'separate': 'ˈsɛprət', 'estimate': 'ˈɛstəˌmeɪt', 'house': 'haʊs', 'advice': 'ədˈvaɪs', 'abstract': 'ˈæbstrækt'}
cmu = {}
for l in io.open(P('cmu.dict'), encoding='utf-8'):
    l = l.split('#')[0].split()
    if l and '(' not in l[0]: cmu[l[0]] = ipa(l[1:])
# ---------- Nghĩa tiếng Việt ----------
POS = {'noun': 'n.', 'verb': 'v.', 'adj': 'adj.', 'adv': 'adv.', 'prep': 'prep.', 'conj': 'conj.', 'pron': 'pron.', 'intj': 'int.', 'num': 'num.', 'det': 'det.'}
vi = collections.defaultdict(lambda: collections.OrderedDict())
for l in io.open(P('vi.jsonl'), encoding='utf-8'):
    d = json.loads(l); w = d.get('word', ''); p = POS.get(d.get('pos'))
    if not p or not re.match(r"^[A-Za-z][A-Za-z'\- ]*$", w): continue
    for s in d.get('senses', []):
        for g in s.get('glosses') or []:
            for _ in range(3): g = re.sub(r'\([^()]*\)', ' ', g)           # bỏ chú thích trong ngoặc, kể cả ngoặc lồng nhau và ngoặc hỏng
            g = re.sub(r'\s+([,;])', r'\1', re.sub(r'\s+', ' ', re.sub(r'[()]|\.\.+|…', ' ', g))).strip(' .,;:')
            if not g or len(g) > 90 or re.search(r'^(Dạng|Phân từ|Quá khứ|Số nhiều|Động từ|Hiện tại|Xem )|dạng (số nhiều|quá khứ)|\b(số nhiều|quá khứ|phân từ) của', g, re.I): continue
            L = vi[w].setdefault(p, [])
            if g[0].isupper() and not g[1:2].isupper() and not w[0].isupper(): g = g[0].lower() + g[1:]
            if g not in L and not any(g in x for x in L): L.append(g)
# Sửa tay: từ chức năng và từ mà Wiktionary ghi nghĩa hiếm lên đầu (từ|nghĩa Việt|nghĩa Trung)
FIXF = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'anh-sua.txt'); FIX = {l.split('|')[0]: l.strip().split('|')[1:] for l in io.open(FIXF, encoding='utf-8') if '|' in l and l[0] != '#'}
FIXL = {k.lower(): f for k, f in FIX.items()}   # “monday” sửa cho cả “Monday”
PC = {'n': 'n.', 'v': 'v.', 'j': 'adj.', 'r': 'adv.', 'a': 'adj.'}
def vmean(w, pos='', tr=''):
    d = vi.get(w) or vi.get(w.capitalize()) or {}; o = []; share = {PC[x[0]]: int(x[2:]) for x in pos.split('/') if x[:1] in PC and x[2:].isdigit()}
    zo = [{'vt': 'v', 'vi': 'v', 'a': 'adj', 'ad': 'adv', 'interj': 'int'}.get(m, m) + '.' for m in re.findall(r'(?:^|\\n|\n)\s*([a-z]+)\.', tr)]  # không có số liệu từ loại: theo thứ tự của nghĩa tiếng Trung
    items = sorted(d.items(), key=lambda x: -share.get(x[0], 1) if share else zo.index(x[0]) if x[0] in zo else 9); items = [x for x in items if not share or share.get(x[0], 0) >= 12 or x[0] not in PC.values()] or items
    for p, L in items[:3]:
        t = ''
        for g in L[:3]:
            if len(t) + len(g) > 58 and t: break
            t += ('; ' if t else '') + g
        o.append(p + ' ' + t)
    return ' / '.join(o)
# ---------- Nghĩa tiếng Trung, tần suất ----------
ZP = r'^(n|v|vt|vi|a|adj|ad|adv|prep|conj|pron|num|art|int|interj|aux|abbr|pl|det)\.\s*'
def zmean(t):
    o = []
    for l in t.replace('\\n', '\n').split('\n'):
        l = l.strip()
        if not l or l.startswith('[') or re.match(r'^(abbr|suf|pref)\.', l): continue
        m = re.match(ZP, l); body = re.sub(ZP, '', l); p = m[1] if m else ''; p = {'vt': 'v', 'vi': 'v', 'a': 'adj', 'ad': 'adv', 'interj': 'int'}.get(p, p)
        parts = [x.strip() for x in re.split(r'[,，;；]', re.sub(r'<[^>]*>|\[[^\]]*\]', '', body)) if x.strip()]
        if parts: o.append([p, parts[:4]])
    m = collections.OrderedDict()
    for p, x in o: m.setdefault(p, []).extend(y for y in x if y not in m.get(p, []))
    return cc.convert(' / '.join((p + '. ' if p else '') + '、'.join(x[:4]) for p, x in list(m.items())[:3]))
rows, form_of = [], {}
for r in csv.DictReader(io.open(P('ecdict.csv'), encoding='utf-8')):
    w = r['word']
    if not re.match(r"^[A-Za-z][A-Za-z'\-]*$", w) or len(w) > 24: continue
    f, b = int(r['frq'] or 0), int(r['bnc'] or 0); rank = min([x for x in (f, b) if x] or [0]); tag = r['tag']
    ex = dict(x.split(':', 1) for x in (r['exchange'] or '').split('/') if ':' in x)
    if '0' in ex and ex['0'].lower() != w.lower(): form_of.setdefault(w.lower(), ex['0'])
    rows.append((w, rank, tag, r['translation'], ex, r['pos'] or ''))
skip = {w for w, *_ in rows if w.lower() in form_of}
best = {}
for w, rank, tag, tr, ex, ps in rows:
    k = w.lower()
    if not tr or not (0 < rank <= 24000 or re.search('zk|gk|cet|toefl|ielts|gre', tag)): continue
    if w in skip and not vi.get(w): continue               # chỉ là một dạng chia: để tra về từ gốc
    if w[0].isupper() and not (vi.get(w) and rank and rank < 9000): continue
    if k in best and best[k][1] and (not rank or best[k][1] <= rank): continue
    best[k] = (w, rank, tr, ex, ps)
# Từ sửa tay mà ECDICT bỏ sót hoặc không xếp hạng: thêm vào, miễn là có đủ nghĩa Trung
seen = {r[0].lower(): r for r in rows}
for w, f in FIX.items():
    if w.lower() not in best and len(f) > 1 and f[1]: q = seen.get(w.lower()); best[w.lower()] = (w, (q and q[1]) or 7000, '', q[4] if q else {}, '')
TAY = {'breadboard': 'ˈbrɛdˌbɔrd', 'through-hole': 'ˈθru hoʊl', 'overshoot': 'ˌoʊvɚˈʃut', 'topology': 'təˈpɑlədʒi', 'wi-fi': 'ˈwaɪˌfaɪ', 'heads-up': 'ˈhɛdzˌʌp', 'datasheet': 'ˈdeɪtəˌʃit', 'mosfet': 'ˈmɔsˌfɛt', 'multimeter': 'ˈmʌltiˌmitɚ', 'surface-mount': 'ˈsɝfəs maʊnt', 'inductor': 'ɪnˈdʌktɚ', 'oscilloscope': 'əˈsɪləˌskoʊp', 'kilohertz': 'ˈkɪləˌhɝts', 'overcurrent': 'ˌoʊvɚˈkɝənt', 'oolong': 'ˈuˌlɔŋ', 'derating': 'ˌdiˈreɪtɪŋ', 'electrolytic': 'ɪˌlɛktrəˈlɪtɪk', 'passbook': 'ˈpæsˌbʊk', 'teahouse': 'ˈtiˌhaʊs', 'firmware': 'ˈfɝmˌwɛr', 'barcode': 'ˈbɑrˌkoʊd', 'reschedule': 'riˈskɛdʒul', 'debug': 'diˈbʌɡ', 'taipei': 'ˌtaɪˈpeɪ', 'vietnam': 'viˌɛtˈnɑm', 'tainan': 'ˈtaɪˈnɑn'}
TAY.update((l.split('|')[0].lower(), l.strip().split('|')[1]) for l in io.open(os.path.join(os.path.dirname(FIXF), 'anh-doc.txt'), encoding='utf-8') if '|' in l and l[0] != '#')
CAP = set('monday tuesday wednesday thursday friday saturday sunday january february april june july september october november december vietnamese taiwanese chinese japanese english american british european french german russian korean spanish italian african asian australian canadian indian christmas taiwan vietnam japan china korea'.split())
out, n = [], collections.Counter()
for k, (w, rank, tr, ex, ps) in best.items():
    v, z = vmean(w, ps, tr), zmean(tr)
    f = FIX.get(w) or FIXL.get(k)
    if f: v = f[0]; z = f[1] if len(f) > 1 and f[1] else z
    v, z = (re.sub(r'\s+', ' ', t) for t in (v, z))
    p = TWO.get(k) or TAY.get(k) or cmu.get(k, '')
    if not p and '-' in k: q = [cmu.get(x) for x in k.split('-')]; p = ''.join(q) if all(q) else ''
    if not v and not z: continue
    fs = [x for t in 'pdi3srt' for x in [ex.get(t, '')] if x and x.lower() != k and re.match(r"^[A-Za-z'\-]+$", x)]
    if k in CAP: w = k.capitalize()
    n['tu'] += 1; n['co Viet'] += bool(v); n['co IPA'] += bool(p); n['co Trung'] += bool(z); out.append((rank or 99999, w, p, v, z, ','.join(dict.fromkeys(fs))))
out.sort(key=lambda x: (x[0], x[1]))
with io.open(OUT, 'w', encoding='utf-8', newline='\n') as f:
    f.write('# Từ điển Anh–Việt–Trung dựng bằng source/tools/anh.py. Nghĩa Việt: Wiktionary tiếng Việt (CC BY-SA 4.0); nghĩa Trung, tần suất: ECDICT (MIT); cách đọc: CMUdict (BSD)\n')
    for rank, w, p, v, z, fs in out: f.write('\t'.join([w, p, v, z, str(rank if rank < 99999 else 0), fs]) + '\n')
print(dict(n), os.path.getsize(OUT) // 1024, 'KB')

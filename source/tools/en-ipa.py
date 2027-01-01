"""Cách đọc (IPA) của từ khóa trong khu Tiếng Anh: js/en-ipa.js, lấy từ data/anh-4.txt.  python tools/en-ipa.py
Chạy lại sau khi thêm từ vào en-tu, en-canh (+), en-nganh, en-am. In ra từ chưa có cách đọc để ghi tay vào TAY bên dưới."""
import io, json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8'); H = os.path.dirname(os.path.abspath(__file__)); J = lambda f: io.open(os.path.join(H, '..', 'js', f), encoding='utf-8').read()
TAY = {'inverter': 'ɪnˈvɝtɚ', 'multimeter': 'ˈmʌltiˌmitɚ', 'surface-mount': 'ˈsɝfəs maʊnt', 'breadboard': 'ˈbrɛdˌbɔrd', 'through-hole': 'ˈθru hoʊl', 'overshoot': 'ˌoʊvɚˈʃut', 'troubleshoot': 'ˈtrʌbəlˌʃut', 'topology': 'təˈpɑlədʒi', 'wi-fi': 'ˈwaɪˌfaɪ', 'led': 'ˌɛl i ˈdi', 'tv': 'ˌtiˈvi', 'photograph': 'ˈfoʊtəˌɡræf', 'heads-up': 'ˈhɛdzˌʌp', 'id': 'ˌaɪˈdi', 'datasheet': 'ˈdeɪtəˌʃit', 'mosfet': 'ˈmɔsˌfɛt', 'parents': 'ˈpɛrənts', 'compared': 'kəmˈpɛrd'}
ipa, base = {}, {}
# Không có cmu.dict thì dạng chia (works, watched…) lấy lại từ bản đã dựng lần trước, để chạy lại không làm mất cách đọc nào
OLD = dict(x.split(':', 1) for x in re.search(r'= "(.*)";', J('en-ipa.js'))[1].split('|'))
for l in io.open(os.path.join(H, '..', '..', 'data', 'anh-4.txt'), encoding='utf-8'):
    c = l.rstrip('\n').split('\t')
    if l[0] == '#' or len(c) < 6: continue
    ipa[c[0].lower()] = c[1]
    for f in c[5].split(','): base.setdefault(f.lower(), c[0].lower())
cmu = {}
if len(sys.argv) > 1:   # có cmu.dict thì lấy cả dạng chia (works, watched…)
    src = io.open(os.path.join(H, 'anh.py'), encoding='utf-8').read(); g = {'sys': type(sys)('x')}; code = src[src.index('V = {'):src.index('cmu = {}\n')]; exec(code, g)
    for l in io.open(sys.argv[1], encoding='utf-8'):
        l = l.split('#')[0].split()
        if l and '(' not in l[0]: cmu[l[0]] = l[1:]
def one(w):
    k = w.lower()
    if k in TAY: return TAY[k]
    if ipa.get(k): return ipa[k]
    if k in cmu: return g['ipa'](cmu[k])
    if k.endswith("'s") and one(k[:-2]): return one(k[:-2]) + 'z'
    return ''
words = []
words += [x.split(':')[1] for l in J('en-tu.js').split('\n') if '|' in l and ':' in l for x in l.split('|')[1:]]
words += [l[2:].split(' = ')[0] for l in J('en-canh.js').split('\n') if l.startswith('+ ')]
words += [l.split(' = ')[0] for l in J('en-nganh.js').split('\n') if ' = ' in l and l[0] not in '>/ ' and not l.startswith('window')]
am = J('en-am.js')
for m in re.findall(r"'((?:[a-zA-Z]+ [a-zA-Z]+\|)+[a-zA-Z]+ [a-zA-Z]+)'", am): words += re.split(r'[ |]', m)
for m in re.findall(r"'((?:[a-z]+:\S{1,2}\|)+[a-z]+:\S{1,2})'", am): words += [x.split(':')[0] for x in m.split('|')]
words += [x.split(':')[0].replace('·', '') for x in re.search(r"\n    w: '([^']+)'", am)[1].split('|')]
words += re.findall(r"\['[^']{1,2}', '([a-z]+)', '", am)
o, miss = {}, set()
for w in dict.fromkeys(words):
    p = [one(x) for x in w.split()]
    if all(p): o[w] = ' '.join(p)
    elif OLD.get(w): o[w] = OLD[w]
    else: miss |= {x for x, y in zip(w.split(), p) if not y}
with io.open(os.path.join(H, '..', 'js', 'en-ipa.js'), 'w', encoding='utf-8', newline='\n') as f:
    f.write('/* Dựng bằng tools/en-ipa.py. Đừng sửa tay. */\nwindow.EN_IPA = ' + json.dumps('|'.join(a + ':' + b for a, b in o.items()), ensure_ascii=False) + ';\n')
print(len(o), 'từ; thiếu:', sorted(miss))

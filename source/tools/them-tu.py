"""Thêm từ vào từ điển của khóa học: python source/tools/them-tu.py TỆP.txt   (chạy ở đâu cũng được)
Mỗi dòng một từ:  chữ phồn thể|pinyin theo cách đọc Đài Loan, cách nhau từng âm|nghĩa tiếng Việt|nghĩa tiếng Anh
    洗板子|xǐ bǎn zi|gửi làm mạch in|to have a circuit board fabricated
Ghi vào: js/data-lexicon.js, js/data-en.js, tools/words.txt, tools/en-extra.json. Từ đã có (cùng chữ, cùng pinyin) thì chỉ sửa nghĩa tiếng Anh nếu có ghi.
Xong thì chạy am.py (âm Hán Việt), dựng lại trang (build.js) rồi chạy content.py, read1.py."""
import io, json, os, re, sys, unicodedata
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); P = lambda *a: os.path.join(R, *a)
rd = lambda f: io.open(f, encoding='utf-8').read().replace('\r\n', '\n')
def wr(f, s): io.open(f, 'w', encoding='utf-8', newline='\n').write(s)
for o in (sys.stdout, sys.stderr): o.reconfigure(encoding='utf-8')
lex, en, words = rd(P('js', 'data-lexicon.js')), rd(P('js', 'data-en.js')), rd(P('tools', 'words.txt')); extra = json.loads(rd(P('tools', 'en-extra.json')))
have = {tuple(l.split('|')[:2]) for l in lex.split('\n') if l.count('|') >= 2 and not l.startswith('#')}; one = {w for w, _ in have}
i = en.index('window.LEX_EN = ') + len('window.LEX_EN = '); j = en.rindex('}') + 1; E = json.loads(en[i:j]); new = []; fix = 0
for n, l in enumerate(rd(sys.argv[1]).split('\n'), 1):
    if not l.strip() or l.startswith('#'): continue
    c = [x.strip() for x in l.split('|')]
    if len(c) != 4 or not all(c): sys.exit(f'dòng {n}: cần đủ 4 phần, cách nhau bằng |: {l}')
    w, py, vi, e = c; han = re.findall(r'[\u3400-\u9fff]', w)
    if len(han) == len(w) and len(py.split()) != len(han): sys.exit(f'dòng {n}: {w} có {len(han)} chữ mà pinyin có {len(py.split())} âm')
    if re.search(r'\d', unicodedata.normalize('NFD', py)): sys.exit(f'dòng {n}: ghi pinyin bằng dấu thanh, không ghi số')
    if (w, py) not in have:
        if w in one: print('  thêm cách đọc khác:', w, py)
        new.append((w, py, vi)); have.add((w, py)); one.add(w)
    else: fix += 1
    E[w] = extra[w] = e
if new:
    k = lex.rindex('`;'); lex = lex[:k] + ''.join('|'.join(x) + '\n' for x in new) + lex[k:]; wr(P('js', 'data-lexicon.js'), lex)
    wr(P('tools', 'words.txt'), words.rstrip('\n') + '\n' + ''.join(f'{w}|{py}\n' for w, py, _ in new))
wr(P('js', 'data-en.js'), en[:i] + json.dumps(E, ensure_ascii=False, separators=(',', ':')) + en[j:])
wr(P('tools', 'en-extra.json'), '{\n' + ',\n'.join(json.dumps(k, ensure_ascii=False) + ': ' + json.dumps(v, ensure_ascii=False) for k, v in extra.items()) + '\n}\n')
print('thêm', len(new), 'từ; đã có sẵn', fix)
if new: print('Chạy tiếp: python source/tools/am.py  (âm Hán Việt của từ mới)')

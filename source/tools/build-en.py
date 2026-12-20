# Tạo nghĩa tiếng Anh từ CC-CEDICT (CC BY-SA 4.0, qua gói npm cedict-json):
#   data/en.txt  : mỗi dòng ứng với một mục từ trong data/dict.txt (cùng thứ tự)
#   js/data-en.js: nghĩa ngắn cho các từ trong từ điển khóa học (LEXICON_TEXT)
import json, re, sys, unicodedata
src = sys.argv[1]
ced = json.load(open(src))
by_tp, by_t = {}, {}
for e in ced:
    by_tp.setdefault((e['traditional'], e['pinyin'].lower().replace('u:', 'v')), e)
    by_t.setdefault(e['traditional'], []).append(e)
def norm_py(p): return p.lower().replace('u:', 'v').replace('ü', 'v')
def senses(e):
    out = []
    for s in e['english']:
        s = s.strip()
        if not s or s.startswith('CL:'): continue
        out.append(s)
    return out
# 1) en.txt
lines = [l.rstrip('\n') for l in open('data/dict.txt', encoding='utf-8')]
en, hit = [], 0
for l in lines:
    if not l or l.startswith('#'): continue
    c = l.split('\t')
    e = by_tp.get((c[0], norm_py(c[2])))
    if not e:
        cand = by_t.get(c[0], [])
        e = next((x for x in cand if re.sub(r'\d', '', norm_py(x['pinyin'])) == re.sub(r'\d', '', norm_py(c[2]))), None)
    if e: hit += 1
    en.append('/'.join(e['english']) if e else '')
open('data/en.txt', 'w', encoding='utf-8').write('\n'.join(en) + '\n')
print('en.txt', len(en), 'matched', hit)
# 2) data-en.js cho từ của khóa học, chủ đề có hình, bài học (danh sách do node xuất ra: tools/words.txt "từ|pinyin")
TONE = {'ā':('a',1),'á':('a',2),'ǎ':('a',3),'à':('a',4),'ē':('e',1),'é':('e',2),'ě':('e',3),'è':('e',4),'ī':('i',1),'í':('i',2),'ǐ':('i',3),'ì':('i',4),'ō':('o',1),'ó':('o',2),'ǒ':('o',3),'ò':('o',4),'ū':('u',1),'ú':('u',2),'ǔ':('u',3),'ù':('u',4),'ǖ':('v',1),'ǘ':('v',2),'ǚ':('v',3),'ǜ':('v',4),'ü':('v',0)}
def numbered(p):  # "zhōng guó" -> "zhong1guo2"; thanh nhẹ = 5
    out = []
    for syl in unicodedata.normalize('NFC', p.lower()).split():
        t, b = 5, ''
        for ch in syl:
            if ch in TONE: b += TONE[ch][0]; t = TONE[ch][1] or t
            else: b += ch
        out.append(b + str(t))
    return ''.join(out)
OVR = json.load(open('tools/en-extra.json', encoding='utf-8'))
words = [l.split('|') for l in open(sys.argv[2], encoding='utf-8').read().split('\n') if '|' in l]
out, miss = {}, []
for w, py in words:
    if w in out: continue
    if w in OVR: out[w] = OVR[w]; continue
    cand = by_t.get(w, [])
    np_ = numbered(py) if py else ''
    e = (next((x for x in cand if norm_py(x['pinyin']).replace(' ', '') == np_), None)
         or next((x for x in cand if re.sub(r'[\d\s]', '', norm_py(x['pinyin'])) == re.sub(r'\d', '', np_)), None)
         or (cand[0] if cand else None))
    if not e: miss.append(w); continue
    s = senses(e)
    s = [x for x in s if not re.match(r'^(variant of|old variant of|used in|see |also pr\.|also written|abbr\. for|surname )', x)] or s
    g = '; '.join(s[:3])
    if len(g) > 70: g = '; '.join(s[:2]) if len('; '.join(s[:2])) <= 70 else (s[0] if len(s[0]) <= 80 else s[0][:76].rsplit(' ', 1)[0] + '…')
    if g: out[w] = g
js = '/* Nghĩa tiếng Anh ngắn cho từ của khóa học, lấy từ CC-CEDICT (CC BY-SA 4.0) và bổ sung thủ công (tools/en-extra.json). Tạo bằng tools/build-en.py */\nwindow.LEX_EN = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'
open('js/data-en.js', 'w', encoding='utf-8').write(js)
print('lexicon en', len(out), 'missing', len(miss))
print(' '.join(miss))

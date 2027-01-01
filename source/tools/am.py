"""Dựng dữ liệu âm: js/data-hv.js (âm Hán Việt của chữ trong khóa học) và js/data-am.js (bảng âm có chữ ví dụ).
Chạy lại sau khi thêm từ bằng them-tu.py:  python source/tools/am.py
- Âm Hán Việt lấy từ data/hanviet.json theo đúng cách đọc của từ; chỗ từ điển chọn âm Nôm hoặc âm ít dùng thì sửa ở FIX, RD, WORD dưới đây.
- Bảng âm: mỗi âm, mỗi thanh một chữ thông dụng CHỈ CÓ MỘT cách đọc, để giọng của máy không đọc nhầm."""
import collections, io, json, os, re, sys, unicodedata
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); J = lambda f: os.path.join(R, 'js', f)
DATA = os.path.join(R, '..', 'data'); rd = lambda f: io.open(f, encoding='utf-8').read().replace('\r\n', '\n')
def wr(f, s): io.open(f, 'w', encoding='utf-8', newline='\n').write(s)
for o in (sys.stdout, sys.stderr): o.reconfigure(encoding='utf-8')
MARK = {c: (b, i + 1) for b, l in zip('aeiouv', ['āáǎà', 'ēéěè', 'īíǐì', 'ōóǒò', 'ūúǔù', 'ǖǘǚǜ']) for i, c in enumerate(l)}
def num(s):
    b, t = '', 5
    for c in s.lower():
        if c in MARK: b += MARK[c][0]; t = MARK[c][1]
        else: b += 'v' if c == 'ü' else c
    return b + str(t)
HV = json.loads(rd(os.path.join(DATA, 'hanviet.json')))

# ---------- Hán Việt ----------
FIX = dict(x.split(':') for x in '喝:hát 讀:độc 更:cánh 幕:mạc 切:thiết 刷:loát 椰:gia 掰:bài 歹:đãi 圾:cấp 爬:bà 訝:nhạ 撐:sanh 藉:tạ 顆:khoả 潮:triều 箱:sương 句:cú 荷:hà 空:không 轉:chuyển 份:phận 斂:liễm 奧:áo 扶:phù 傅:phó 劃:hoạch 司:tư 唸:niệm 您:nâm 受:thụ 冷:lãnh 籠:lung 絲:ti 獎:tưởng 扛:giang 旋:toàn'.split())
RD = {('種', 'zhong4'): 'chúng', ('率', 'lv4'): 'suất', ('畫', 'hua4'): 'hoạ'}
WORD = {'計畫': 'kế hoạch', '計劃': 'kế hoạch', '容易': 'dung dị', '好不容易': 'hảo bất dung dị', '簡易': 'giản dị', '小姐': 'tiểu thư', '林小姐': 'lâm tiểu thư', '意思': 'ý tứ', '有意思': 'hữu ý tứ', '不好意思': 'bất hảo ý tứ', '公司': 'công ty', '本公司': 'bản công ty', '貴公司': 'quý công ty', '上司': 'thượng ty', '判斷': 'phán đoán', '診斷': 'chẩn đoán', '計畫': 'kế hoạch', '玻璃': 'pha lê', '大使': 'đại sứ', '天使': 'thiên sứ'}
MUTE = set('喔耶喂嗯欸哦啦嘛嗎呢吧啊呃咦哇呵哈哎呀齁咧嗨囉唷蛤')  # thán từ, trợ từ: âm Hán Việt không giúp gì
def opts(c, n):
    o = HV.get(c) or {}
    for k in (n, n.replace('v', 'u:'), '*'):
        if k in o: return o[k]
    same = [v for k, v in o.items() if k[:-1].replace('u:', 'v') == n[:-1]]  # cách đọc Đài Loan khác thanh
    return (same or list(o.values()) or [''])[0]
def am(w, py):
    if w in WORD: return WORD[w].split()
    s = py.split(); s = s if len(s) == len(w) else [''] * len(w); out = []
    for c, p in zip(w, s): n = num(p) if p else ''; out.append(RD.get((c, n)) or FIX.get(c) or opts(c, n).split(',')[0])
    return out
words = collections.OrderedDict(); gloss = {}
for l in rd(J('data-lexicon.js')).split('\n'):
    p = l.strip().split('|')
    if len(p) >= 3 and re.match(r'^[㐀-鿿]+$', p[0]): words.setdefault(p[0], p[1]); gloss.setdefault(p[0], p[2])
for m in re.finditer(r"\['([㐀-鿿]+)', '([^']+)', '([^']+)'", rd(J('data-topics.js'))): words.setdefault(m[1], m[2]); gloss.setdefault(m[1], m[3])
count = collections.defaultdict(collections.Counter); got = {}
for w, py in words.items():
    got[w] = am(w, py)
    if w not in WORD:
        for c, a in zip(w, got[w]):
            if a and c not in MUTE: count[c][a] += 1
base = {c: n.most_common(1)[0][0] for c, n in count.items()}
odd = [(w, ' '.join(a)) for w, a in got.items() if all(c in base for c in w) and a != [base[c] for c in w]]
# Từ mà âm Hán Việt cũng chính là tiếng Việt (電話 điện thoại): nghe ra âm là đoán được nghĩa. Bỏ tên người, tên đất
dic = collections.defaultdict(str)
for l in rd(os.path.join(DATA, 'dict.txt')).split('\n'):
    p = l.split('\t')
    if len(p) >= 5: dic[p[0]] += ' / ' + unicodedata.normalize('NFC', p[3].lower())
SKIP = set('台灣 臺灣 台北 台中 台南 新竹 墾丁 士林 安平 阮明 美玲 大家 最後 阿熊 小美 平溪 台東 澎湖 玉山 鹿野 高雄 左營 嘉義 阿蘭 阿俊 全友 河內 花蓮 桃園 通道 生氣 出口 立即 才能 方向 緊張 通知 放生 獅子 來賓 溫泉 作業 存在 登記 保護 所有 決策 各位 減少 普及 指教 施工 部分 深入 過高 一定 身分 稱呼 保守 紅茶 行李 宿舍 審查 展覽'.split())
tv = lambda s: s.replace('uỷ', 'ủy').replace('uý', 'úy').replace('uỳ', 'ùy').replace('oá', 'óa').replace('oà', 'òa').replace('oả', 'ỏa').replace('oạ', 'ọa')
def same(w):
    h = ' '.join(got[w]); v = gloss[w].lower() + dic[w]; return h in v or tv(h) in v
cog = [w for w in words if len(w) == 2 and w not in SKIP and not set(w) & MUTE and same(w)]
# ---------- Quy tắc Hán Việt ↔ pinyin: đếm trên đúng các chữ của khóa học ----------
DAU = {'\u0300': 'huyền', '\u0301': 'sắc', '\u0309': 'hỏi', '\u0303': 'ngã', '\u0323': 'nặng'}
def cut(a):
    n = unicodedata.normalize('NFD', a); t = next((DAU[c] for c in n if c in DAU), 'ngang'); b = unicodedata.normalize('NFC', ''.join(c for c in n if c not in DAU))
    m = re.match(r'^(ngh|ng|nh|ch|tr|th|ph|kh|gh|gi|qu|[bcdđghklmnprstvx])?(.*)$', b); e = re.search(r'(ng|nh|ch|[mnptc])$', m[2]); return t, {'ngh': 'ng', 'k': 'c'}.get(m[1], m[1]) or '', e[1] if e else ''
pair = {}
for w, py in words.items():
    s = py.split()
    if len(s) == len(w):
        for c, p, a in zip(w, s, got[w]):
            if a and c not in MUTE and num(p)[-1] != '5': pair.setdefault((c, a), num(p))
E_, T_, I_ = (collections.defaultdict(collections.Counter) for _ in range(3))
for (c, a), n in pair.items():
    t, i, e = cut(a); m = re.match(r'^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(.*?)(ng|n)?([1-4])$', n); stop = e in ('p', 't', 'c', 'ch')
    E_['tắc' if stop else {'nh': 'ng'}.get(e, e) or '-'][m[3] or '-'] += 1; I_[i or '-'][m[1] or '-'] += 1
    T_[t + ' tắc' if stop else t + ' mũi' if t == 'ngang' and i in ('m', 'n', 'nh', 'ng', 'l', 'd', 'v') else t][m[4]] += 1
rule = {k: {a: dict(b.most_common(5)) for a, b in v.items()} for k, v in (('duoi', E_), ('dau', T_), ('am', I_))}
wr(J('data-hv.js'), "/* Âm Hán Việt, do tools/am.py dựng từ data/hanviet.json (hanviet-pinyin-words, MIT) và bảng sửa tay. Đừng sửa tệp này.\n   c: chữ và âm hay gặp nhất · w: từ có âm khác thế · v: từ mà âm Hán Việt cũng là tiếng Việt, nghe là đoán được\n   r: đếm trên các chữ của khóa học: đuôi, dấu, âm đầu Hán Việt thành gì trong pinyin */\n"
   + 'window.HV = ' + json.dumps({'c': ' '.join(c + a for c, a in base.items()), 'w': '|'.join(w + ' ' + a for w, a in odd), 'v': ' '.join(cog), 'r': rule}, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('Hán Việt:', len(base), 'chữ,', len(odd), 'từ đọc khác,', len(cog), 'từ trùng tiếng Việt')

# ---------- Bảng âm ----------
TW = re.compile(r'Đài Loan'); BAD = re.compile(r'biến thể|dùng trong|dùng cho phiên âm|dương vật|mua dâm|đánh rắm|giun|đất cổ|\(cũ\)|\(cổ\)')
reads, first, rank = collections.defaultdict(set), {}, {}
for l in rd(os.path.join(DATA, 'dict.txt')).split('\n'):
    p = l.split('\t')
    if len(p) < 5 or len(p[0]) != 1 or re.match(r'[A-Z]', p[2]): continue
    c, n = p[0], p[2].replace('u:', 'v')
    if TW.search(p[3]): reads[c].add('?')
    reads[c].add(n); first.setdefault(c, (n, p[3])); rank.setdefault(c, int(p[4] or 99999) or 99999)
course = collections.Counter(c for w in words for c in w)
GL = {}; PICK = {}  # âm+thanh → chữ chọn tay khi chữ máy chọn không hợp
for x in open(os.path.join(R, 'tools', 'am-chon.txt'), encoding='utf-8').read().split() if os.path.exists(os.path.join(R, 'tools', 'am-chon.txt')) else []: k, v = x.split('='); PICK[k] = v[0]; GL[v[0]] = v[2:].replace('_', ' ') or GL.get(v[0], '')
tab = collections.defaultdict(lambda: ['', '', '', ''])
best = {}
for c, r in reads.items():
    r5 = {x for x in r if not x.endswith('5')}
    if len(r5) != 1 or '?' in r or BAD.search(first[c][1]): continue
    n = next(iter(r5)); s = (0 if c in gloss else 1 if c in course else 2, rank[c])
    if n[-1] in '1234' and (s[0] < 2 or rank[c] < 7000) and (n not in best or s < best[n][0]): best[n] = (s, c)
for n, c in PICK.items():
    if c == '-': best.pop(n, None)
    else: best[n] = ((0, 0), c)
def mean(c):
    g = GL.get(c) or gloss.get(c) or c in first and re.sub(r'\([^)]*\)|\[[^\]]*\]', '', first[c][1]).split('/')[0].split(';')[0]
    if not g: print('  am-chon.txt: chưa có nghĩa của', c); return ''
    return re.sub(r'\s+', ' ', g.split(';')[0]).strip(' ,.')[:30]
for n, (s, c) in best.items(): tab[n[:-1]][int(n[-1]) - 1] = c + mean(c).replace('|', ' ')
skip = {x for x in tab if not re.match(r'^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[aeiouv]', x) or x in ('o', 'yo', 'ei', 'lo', 'm', 'n', 'ng', 'hm', 'hng', 'r')}
rows = [(k, v) for k, v in sorted(tab.items()) if k not in skip]
wr(J('data-am.js'), "/* Bảng âm, do tools/am.py dựng. Mỗi âm: thanh 1|2|3|4, mỗi ô là một chữ chỉ có một cách đọc kèm nghĩa; ô trống là không có chữ thông dụng. Đừng sửa tệp này. */\n"
   + 'window.AM = ' + json.dumps({k: '|'.join(v) for k, v in rows}, ensure_ascii=False, separators=(',', ':')) + ';\n')
STD = ('a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo da dai dan dang dao de dei deng di dian diao die ding diu dong dou du duan dui dun duo e en er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke ken keng kong kou ku kua kuai kuan kuang kui kun kuo la lai lan lang lao le lei leng li lian liang liao lie lin ling liu long lou lu luan lun luo lv lve ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nu nuan nuo nv nve ou pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ran rang rao re ren reng ri rong rou ru ruan rui run ruo sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ya yan yang yao ye yi yin ying yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo').split()
have = {k for k, _ in rows}; print('Âm chưa có chữ:', ' '.join(x for x in STD if x not in have)); print('Âm lạ:', ' '.join(x for x in have if x not in STD))
print('Bảng âm:', len(rows), 'âm,', sum(1 for _, v in rows for x in v if x), 'ô có chữ')

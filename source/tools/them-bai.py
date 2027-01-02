"""Thêm bài đọc, bài nghe vào js/data-skills.js:  python source/tools/them-bai.py TỆP.txt   (bài trùng mã thì bỏ qua)
    @read mã|cấp|thể loại|tên|hình            rồi từng đoạn ba dòng: Trung, Việt, Anh (đoạn đầu là tựa bài)
    @listen mã|cấp|tên|loại|hình|người=tên Việt,người=tên Việt    rồi mỗi dòng: người|Trung|Việt|Anh
    ? loại|câu hỏi|đáp án đúng|sai|sai|giải thích      đọc: content, argument, nuance, intent · nghe: main, detail, infer
Hình là emoji có trong data-pics.js. Xong thì chạy sen.py, build.js, content.py; content.py báo thiếu từ nào thì thêm bằng them-tu.py."""
import io, json, os, re, sys
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); P = lambda *a: os.path.join(R, *a); sys.stdout.reconfigure(encoding='utf-8')
rd = lambda f: io.open(f, encoding='utf-8', newline='').read()
def wr(f, s): io.open(f, 'w', encoding='utf-8', newline='').write(s)
J = lambda x: json.dumps(x, ensure_ascii=False); sk, sen, dd = rd(P('js', 'data-skills.js')), json.loads(rd(P('tools', 'sen.json'))), rd(P('js', 'data-daily.js')); n = 0
for blk in re.split(r'(?m)^@', rd(sys.argv[1]).replace('\r\n', '\n'))[1:]:
    L = [l for l in blk.split('\n') if l.strip()]; kind, h = L[0].split(' ', 1); h = h.split('|'); qs, body = [], []
    for l in L[1:]:
        if l.startswith('? '):
            c = l[2:].split('|'); assert len(c) == 6, l; qs.append({'t': c[0], 'q': c[1], 'o': c[2:5], 'a': 0, 'why': c[5]})
        else: body.append(l)
    if f'id: {J(h[0])}' in sk or f"id: '{h[0]}'" in sk: print('đã có', h[0]); continue
    Q = ',\n'.join('      ' + J(q) for q in qs)
    if kind == 'read':
        assert len(body) % 3 == 0, h[0]; zh, vi, en, pic = body[::3], body[1::3], body[2::3], h[4]; at = "    id: 'r-pe1'"
        o = '  {\n    id: %s, level: %s, genre: %s, title: %s,\n    paras: %s,\n    vi: %s,\n' % (*map(J, h[:4]), J(zh), J(vi)); pairs = zip(vi, en)
    else:
        rows = [l.split('|') for l in body]; assert all(len(r) == 4 for r in rows), h[0]; pic = h[4]; at = "    id: 'l-pe"
        o = '  {\n    id: %s, level: %s, title: %s, kind: %s, speakers: %s,\n    lines: [\n%s\n    ],\n' % (*map(J, h[:4]), J(dict(x.split('=') for x in h[5].split(','))), ',\n'.join('      ' + J(r[:3]) for r in rows)); pairs = [(r[2], r[3]) for r in rows]
    i = sk.index(at); i = sk.rindex('  {\n', 0, i); sk = sk[:i] + o + '    questions: [\n' + Q + '\n    ]\n  },\n' + sk[i:]
    for v, e in pairs: sen.setdefault(v, e)
    a = "'l-a1': " if kind == 'listen' else "'r-a1': "; assert dd.count(a) == 1; dd = dd.replace(a, f"'{h[0]}': '{pic}', " + a); n += 1
wr(P('js', 'data-skills.js'), sk); wr(P('tools', 'sen.json'), json.dumps(sen, ensure_ascii=False, indent=0) + '\n'); wr(P('js', 'data-daily.js'), dd); print('thêm', n, 'bài')

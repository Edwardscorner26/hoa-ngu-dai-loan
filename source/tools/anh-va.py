"""Chép các nghĩa sửa tay trong anh-sua.txt vào từ điển Anh đang dùng, không cần tải lại nguồn 180 MB như anh.py.
    python source/tools/anh-va.py CŨ MỚI        ví dụ: anh-va.py anh-2.txt anh-3.txt
Dựng lại từ nguồn bằng anh.py xong cũng chạy tệp này một lần để dọn rác.
Tên tệp phải đổi mỗi lần sửa (trình duyệt giữ tệp cũ mãi): đổi cả trong js/en-tudien.js, js/app-offline.js, tools/anh.py, tools/en-ipa.py, tests/anh.py, site-src/sw.js."""
import io, os, re, sys
sys.stdout.reconfigure(encoding='utf-8'); H = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(H, '..', '..', 'data'); old, new = sys.argv[1:3]
fix = {}
for l in io.open(os.path.join(H, 'anh-sua.txt'), encoding='utf-8'):
    c = l.rstrip('\n').split('|')
    if len(c) < 2 or l[0] == '#': continue
    fix[c[0]] = c[1:]
low = {k.lower(): v for k, v in fix.items()}; seen, n, out = set(), 0, []
for l in io.open(os.path.join(D, old), encoding='utf-8'):
    c = l.rstrip('\n').split('\t')
    if l[0] != '#' and len(c) == 6:
        f = fix.get(c[0]) or low.get(c[0].lower())
        if f:
            seen.add(c[0].lower()); a = (f[0], f[1] if len(f) > 1 and f[1] else c[3]); n += a != (c[2], c[3]); c[2], c[3] = a
        else:   # rác còn sót của Wiktionary: [[|]], [[pháp><thgt]], thgt, [từ thế kỷ…]
            v = re.sub(r'\s+', ' ', re.sub(r'\[\[[^\]]*\]\]|\[[^\]]*\]?|\bthgt\b|\{[^}]*\}|[{}\]]|\s&(?=[;,]|$)', ' ', c[2])); v = re.sub(r'\s+([;,.])', r'\1', v).strip(' ;,'); n += v != c[2]; c[2] = v
    out.append('\t'.join(c))
# Từ chưa có: thêm ở hạng 7000 như anh.py, miễn là có cách đọc trong anh-doc.txt
doc = dict(l.strip().split('|')[:2] for l in io.open(os.path.join(H, 'anh-doc.txt'), encoding='utf-8') if '|' in l and l[0] != '#')
add = [k for k in fix if k.lower() not in seen and k in doc]; seen |= {k.lower() for k in add}
at = next(i for i, l in enumerate(out) if l[0] != '#' and (int(l.split('\t')[4]) > 7000 or l.split('\t')[4] == '0')); out[at:at] = ['\t'.join([k, doc[k], fix[k][0], fix[k][1], '7000', '']) for k in add]; print('thêm', len(add))
with io.open(os.path.join(D, new), 'w', encoding='utf-8', newline='\n') as f: f.write('\n'.join(out) + '\n')
print('sửa', n, 'mục; số dòng', len(out)); print('không có trong từ điển:', sorted(set(low) - seen))

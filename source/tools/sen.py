"""Bản dịch tiếng Anh của mọi câu ví dụ, bài khóa, bài nghe, hội thoại: js/data-sen.js
    python tools/sen.py            dựng lại js/data-sen.js từ tools/sen.json
tools/sen.json: {câu tiếng Việt: câu tiếng Anh}. App.tr() tra theo câu tiếng Việt nên chỗ gọi không phải đổi gì.
Sửa một câu tiếng Việt trong bài thì sửa luôn khóa ở đây; tests/anh.py liệt kê câu còn thiếu."""
import io, json, os
H = os.path.dirname(os.path.abspath(__file__)); D = '0123456789abcdefghijklmnopqrstuvwxyz'
def key(s):
    h = 2166136261; u = s.encode('utf-16-le')
    for i in range(0, len(u), 2): h = ((h ^ (u[i] | u[i + 1] << 8)) * 16777619) & 0xffffffff
    o = ''
    while h: o = D[h % 36] + o; h //= 36
    return o or '0'
if __name__ == '__main__':
    d = json.load(io.open(os.path.join(H, 'sen.json'), encoding='utf-8')); k = {}
    for v, e in d.items():
        assert key(v) not in k or k[key(v)] == e, ('trùng khóa', v); k[key(v)] = e
        assert '\n' not in e and '\t' not in e, e
    with io.open(os.path.join(H, '..', 'js', 'data-sen.js'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('/* Dựng bằng tools/sen.py từ tools/sen.json: bản tiếng Anh của từng câu, khóa là mã băm của câu tiếng Việt. Đừng sửa tay. */\nwindow.SEN_TEXT = ' + json.dumps('\n'.join(a + '\t' + b for a, b in k.items()), ensure_ascii=False) + ';\n')
    print(len(k), 'câu')

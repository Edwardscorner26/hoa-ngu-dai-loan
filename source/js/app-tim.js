/* Tìm trong trang: gõ vào ô tra từ mà trùng tên một mục, một bài, một mẫu câu thì hiện lối vào ngay trên kết quả từ điển.
   Ba mươi mục trong menu thì khó nhớ cái gì nằm ở đâu; gõ “bảng âm”, “in giấy”, “mặc dù”, “taxi” là tới. */
(function () {
  'use strict';
  const C = window.Core, esc = C.esc, A = window.App, W = window;
  const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9㐀-鿿]+/g, ' ').trim();
  // Chữ người ta hay gõ để tìm một mục, ngoài tên của mục đó
  const MORE = { dau: 'trò chơi game thi đấu thách đấu', nhai: 'shadowing video youtube phim bài hát nói đuổi', am: 'pinyin chú âm bopomofo thanh điệu phát âm bảng chữ cái', hv: 'hán việt', prefs: 'cài đặt giọng đọc cỡ chữ nền tối tốc độ phiên âm', offline: 'mất mạng cài ứng dụng app', me: 'đăng nhập tài khoản đổi tên sao lưu', sync: 'đồng bộ sao lưu', lop: 'lớp học bạn bè bảng xếp hạng', review: 'ôn tập thẻ từ flashcard', notes: 'sổ tay danh sách từ giáo trình excel', rec: 'ghi âm record chép lời', exam: 'thi tocfl đề thi luyện thi', plan: 'nhắc học lịch kế hoạch', viet: 'viết chữ nét chữ thứ tự nét', grammar: 'ngữ pháp cấu trúc', topics: 'từ vựng hình chủ đề', listen: 'luyện nghe', read: 'luyện đọc', noi: 'luyện nói micro', write: 'viết bài văn', day: 'đố vui', self: 'tự đánh giá trình độ' };
  const PAGES = [['in', 'In giấy tập viết', 'in pdf giấy ô ly tập viết worksheet'], ['mau', 'Kho mẫu câu', 'ngữ pháp mẫu câu cấu trúc'], ['check', 'Kiểm tra trình độ', 'xếp lớp trình độ đầu vào'], ['doi-tuan', 'Tuần đầu ở Đài Loan', 'mới sang nhập cảnh'], ['doi-nhan', 'Đọc tin nhắn', 'line nhắn tin chat'], ['doi-bien', 'Biển hiệu, nhãn, hóa đơn', 'biển báo đọc chữ'], ['doi-gia', 'Nghe giá tiền', 'số tiền giá'], ['doi-so', 'Nghe số, ghi số điện thoại', 'số đếm điện thoại'], ['doi-tat', 'Chữ tắt, chữ lóng', 'tiếng lóng slang viết tắt'], ['doi-mach', 'Tiếng lóng dân lab', 'lab điện tử kỹ sư'], ['facts', 'Chuyện Đài Loan', 'văn hóa']];
  const GRAM = { suiran: 'mặc dù tuy nhiên nhưng', yinwei: 'bởi vì cho nên', ba: 'đem lấy', bei: 'bị được bị động', yue: 'càng ngày càng', bi: 'hơn so sánh hơn', ruguo: 'nếu giả sử', leguo: 'đã rồi từng quá khứ', zhengzai: 'đang tiếp diễn', xiang: 'muốn biết có thể được phép', liang: 'lượng từ cái con chiếc', yidan: 'một khi', yuqi: 'thà còn hơn', weile: 'để mục đích', genju: 'dựa vào theo', kuaiyao: 'sắp', yibian: 'vừa vừa' };
  let IDX = null;
  function build() {
    const o = [], add = (k, r, t, s, w) => o.push({ k, r, t, f: fold(t), s: ' ' + fold(t + ' ' + (s || '')) + ' ', w });
    A.GROUPS.forEach(g => g[1].forEach(n => { if (n[0] !== 'dict' && (n[0] !== 'pro' || A.showPro())) add('Mục', n[0], n[1], (MORE[n[0]] || ''), 5); })); A.GROUPS_EN.forEach(g => g[1].forEach(n => { if (/^en/.test(n[0])) add('Tiếng Anh', n[0], n[1], 'tiếng anh english ' + (MORE[n[0].slice(3)] || ''), 1); })); PAGES.forEach(p => add('Mục', p[0], p[1], p[2], 5));
    W.LESSONS.filter(l => A.showPro() || !l.pro).forEach(l => add('Bài ' + l.level, 'lesson-' + l.id, l.title, '', 3)); W.DOI.scenes.forEach(s => add('Ngoài đời', 'doi-' + s.id, s.t, s.zh + ' ' + s.goal, 3)); W.TOPICS.filter(t => A.showPro() || !t.pro).forEach(t => add('Chủ đề', 'topic-' + t.id, t.title, '', 3)); W.TRIPS.forEach(t => add('Phiêu lưu', 'trip-' + t.id, t.place, t.zh + ' ' + t.t, 2));
    W.GRAMMAR.forEach(g => add('Cấu trúc', 'grammar-' + g.id, g.name, g.zh + ' ' + (GRAM[g.id] || ''), 2)); A.MAU.forEach(m => add('Mẫu câu', 'mau-q-' + encodeURIComponent(m.p), m.p + ': ' + m.vi, m.k, 2)); return o;
  }
  A.find = (q, n) => {
    const f = fold(q); if (f.length < 2 && !/[㐀-鿿]/.test(f)) return []; IDX = IDX || build(); const ws = f.split(' '), han = /^[㐀-鿿]+$/.test(f);
    return IDX.map(x => { let p = 0; if (han) { if (f.length > 1 ? x.s.includes(f) : x.s.includes(' ' + f + ' ')) p = 4; } else p = x.f === f ? 9 : f.length > 2 && x.f.startsWith(f) ? 6 : x.s.includes(' ' + f + ' ') ? 4 : ws.length > 1 && ws.every(w => x.s.includes(' ' + w + ' ')) ? 2 : 0; return p ? { x, p: p + x.w / 10 } : null; }).filter(Boolean).sort((a, b) => b.p - a.p).slice(0, n || 4).map(z => z.x);
  };
  // Gõ một từ tiếng Anh ở ô tra tiếng Hoa: mời sang từ điển Anh. Chữ trông như pinyin thì thôi
  const PIN = /^(?:(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[aeiouvü]{1,3}(?:ng|n|r)?\d?\s?)+$/i, engl = q => /^[a-z][a-z' -]{2,}$/i.test(q.trim()) && !PIN.test(q.trim());
  A.findHTML = q => { const l = A.find(q).concat(engl(q) ? [{ r: 'en-dict-' + encodeURIComponent(q.trim()), k: 'Từ điển Anh', t: q.trim() }] : []); return l.length ? `<nav class="hits" aria-label="Trong trang này"><span class="small muted">Trong trang này</span>${l.map(x => `<a class="chip-btn" href="#${esc(x.r)}"><small>${esc(x.k)}</small>${A.vz(x.t)}</a>`).join('')}</nav>` : ''; };
})();

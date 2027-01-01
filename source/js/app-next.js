/* Học liền mạch: xong một phần là có ngay lối sang phần kế, làm lại, hoặc thoát. Người học không phải quay ra danh sách rồi chọn lại.
   A.nextOf(địa chỉ)      phần kế tiếp { r: địa chỉ, t: tên, k: cách gọi }, theo đúng thứ tự danh sách chứa phần đó
   A.after(địa chỉ, tùy)  thanh “Tiếp theo · Làm lại · Thoát” đặt cuối mọi phần; trên điện thoại thanh này dính ở đáy màn hình
   A.doneBox(…)           khung kết quả hiện ngay dưới câu hỏi (trang nghe, trang đọc)
   A.pager(địa chỉ)       hai nút Bài trước, Bài sau ở chân các trang nghe, đọc, viết, cấu trúc */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, W = window, { $ } = A;
  const LV = 'A1A2B1B2C1C2', byLv = l => l.slice().sort((a, b) => LV.indexOf(a.level) - LV.indexOf(b.level)), play = k => (A.playOf(k) || {}).best, seen = x => A.showPro() || !x.pro;
  const lessons = () => W.LESSONS.filter(seen), NAME = { lanh: 'Một chữ, mấy độ?', tat: 'Chữ tắt, chữ lóng', cap: 'Sách dạy, ngoài đời' };
  // Bài học nên làm kế tiếp (theo trình độ): nơi đi tiếp hợp lý khi một mục phụ đã hết
  const lesson1 = () => { const l = A.nextLesson(); return l ? { r: 'lesson-' + l.id, t: l.title, k: 'Học bài' } : { r: 'exam', t: 'Luyện thi TOCFL', k: 'Xong hết bài học rồi, giờ thì' }; };
  A.toLesson = lesson1;
  // l: danh sách [địa chỉ, tên, xong chưa] · seq: đi đúng thứ tự, không nhảy qua phần đã học · then: đi đâu khi hết danh sách · out: thoát về đâu
  const KIND = {
    lesson: { k: 'Bài tiếp theo', seq: 1, out: 'path', l: () => lessons().map(l => ['lesson-' + l.id, l.title]), then: () => ({ r: 'exam', t: 'Luyện thi TOCFL', k: 'Hết bài rồi, giờ thì' }) },
    basic: { k: 'Ga tiếp theo', seq: 1, out: 'path', l: () => W.BASICS.map(b => ['basic-' + b.id, b.t]), then: lesson1 },
    trip: { k: 'Chặng tiếp theo', seq: 1, out: 'trip', l: () => W.TRIPS.map(t => ['trip-' + t.id, t.place + ': ' + t.t]), then: () => ({ r: 'doi-tuan', t: 'Tuần đầu ở Đài Loan', k: 'Đi hết vòng đảo rồi, giờ thì' }) },
    grammar: { k: 'Cấu trúc tiếp theo', seq: 1, out: 'grammar', l: () => W.GRAMMAR.map(g => ['grammar-' + g.id, g.name]), then: lesson1 },
    listen: { k: 'Bài nghe tiếp theo', out: 'listen', l: () => byLv(W.LISTENING.filter(seen)).map(x => ['listen-' + x.id, x.title, S.state.listening[x.id]]) },
    read: { k: 'Bài đọc tiếp theo', out: 'read', l: () => byLv(W.READING.filter(seen)).map(x => ['read-' + x.id, x.title, S.state.reading[x.id]]) },
    write: { k: 'Đề viết tiếp theo', out: 'write', l: () => W.WRITING.filter(seen).map(x => ['write-' + x.id, x.title, ((S.state.writing[x.id] || {}).versions || []).length]) },
    exam: { k: 'Đề tiếp theo', out: 'exam', l: () => W.EXAMS.map(x => ['exam-' + x.id, x.title, (((S.state.exams || {})[x.id] || {}).attempts || []).length]) },
    topic: { k: 'Chủ đề tiếp theo', out: 'topics', l: () => W.TOPICS.filter(seen).map(t => ['topic-' + t.id, t.title, ((S.state.topicBest || {})[t.id] || {}).quiz !== undefined]) },
    pro: { k: 'Chủ đề tiếp theo', seq: 1, out: 'pro', l: () => W.PRO_TOPICS.map(t => ['pro-' + t.id, t.title]) },
    noi: { k: 'Bộ câu tiếp theo', out: 'noi', l: r => {
      const doi = W.DOI.scenes.map(s => ['noi-doi-' + s.id, s.t, play('noi:doi-' + s.id)]);
      return r.startsWith('noi-lesson-') ? lessons().map(l => ['noi-lesson-' + l.id, l.title, play('noi:lesson-' + l.id)]) : r.startsWith('noi-trip-') ? W.TRIPS.map(t => ['noi-trip-' + t.id, t.place, play('noi:trip-' + t.id)]) : r === 'noi-first' ? [['noi-first', '20 câu sống còn', 1]].concat(doi) : doi; } },
    am: { k: 'Bài tai tiếp theo', out: 'am', l: () => A.amSets().map(s => ['am-' + s.id, s.t, play('am:' + s.id)]) },
    hv: { k: 'Phần tiếp theo', seq: 1, out: 'hv', l: () => A.hvParts().map(s => ['hv-' + s.id, s.t]), then: () => ({ r: 'dau', t: 'Đấu từ với 阿熊', k: 'Xong Hán Việt rồi, giờ thì' }) },
    mau: { k: 'Cấp tiếp theo', seq: 1, out: 'mau', l: () => A.mauSets().map(x => ['mau-' + x[0], x[1]]), then: lesson1 },
    nhai: { k: 'Bài nhại tiếp theo', out: 'nhai', l: () => A.nhaiList().map(x => ['nhai-' + x[0], x[1], play('nhai:' + x[0])]) },
    // Khu Ngoài đời: tình huống, rồi tin nhắn, đọc chữ, tập tai, từ và câu
    doi: { k: 'Phần tiếp theo', out: 'doi', l: () => W.DOI.scenes.map(s => s.id).concat(W.CHATS.chats.map(c => 'nhan-' + c.id), ['lanh', 'tat', 'bien'], A.doiEars(), ['cap', 'mach', 'dai']).map(id => ['doi-' + id, NAME[id] || A.doiItem(id).t, play('doi:' + id)]) }
  };
  A.addKind = o => Object.assign(KIND, o); // khu Tiếng Anh khai báo thêm: 'en-bai', 'en-canh'…
  const kindOf = r => { const p = String(r).split('-'); return KIND[p[0] === 'en' ? p.slice(0, 2).join('-') : p[0]]; };
  A.nextOf = route => {
    const K = kindOf(route); if (!K) return null;
    if (route.startsWith('doi-') && A.weekStep) { const w = A.weekStep(route.slice(4)); if (w) return w; } // đang theo Tuần đầu ở Đài Loan thì đi theo tuần đó
    const l = K.l(route), i = l.findIndex(x => x[0] === route), after = l.slice(i + 1), before = l.slice(0, Math.max(0, i));
    const n = K.seq ? after[0] : after.find(x => !x[2]) || before.find(x => !x[2]) || (K.then ? null : after[0] || before[0]);
    return n ? { r: n[0], t: n[1], k: K.k } : K.then ? K.then() : null;
  };

  // o: { next: phần kế tự chọn ({ r } là địa chỉ, { id } là nút bấm), again: mã nút Làm lại, againT: chữ trên nút đó, more: nút thêm, out: địa chỉ khi thoát }
  A.after = (route, o) => {
    o = o || {}; const n = o.next === undefined ? A.nextOf(route) : o.next, out = o.out || (kindOf(route) || {}).out || 'home', inner = n && `<span><small>${esc(n.k || 'Tiếp theo')}</small><b>${A.vz(n.t)}</b></span>${A.icon('next')}`;
    A.hold(); // vừa bấm “Tiếp” ở câu cuối: chạm thừa một nhịp không được nhảy luôn sang phần kế
    if (n && matchMedia('(pointer: fine)').matches) setTimeout(() => { const b = $('.aft-n'); if (b && !$('.modal-wrap')) b.focus({ preventScroll: true }); }, 90); // máy tính: Enter là đi tiếp
    return `<nav class="aft" aria-label="Làm gì tiếp">${n ? (n.id ? `<button type="button" class="btn primary aft-n" id="${n.id}">${inner}</button>` : `<a class="btn primary aft-n" href="#${n.r}">${inner}</a>`) : ''}<div class="aft-r">${o.more || ''}${o.again ? `<button type="button" class="btn" id="${o.again}">${o.againT || 'Làm lại'}</button>` : ''}<a class="btn ghost aft-x" href="#${out}">Thoát</a></div></nav>`;
  };
  A.doneBox = (box, route, ok, all, o) => {
    const old = $('.done-b', box), pg = $('.pager'), d = document.createElement('section'); if (old) old.remove(); if (pg) pg.hidden = true; d.className = 'step done-b'; d.innerHTML = A.finish(ok >= all * .6, `Đúng ${ok}/${all} câu`, (o || {}).sub || '') + A.after(route, Object.assign({ again: 'dbAgain' }, o)); box.append(d); A.enter(d, 1); A.reveal(d);
    const b = $('#dbAgain', d); if (b) b.onclick = () => A.rerender(); return d;
  };
  A.pager = route => {
    const K = kindOf(route), l = K.l(route), i = l.findIndex(x => x[0] === route), a = l[i - 1], b = l[i + 1];
    return `<nav class="pager" aria-label="Bài trước, bài sau">${a ? `<a class="pg-a" href="#${a[0]}"><small>Bài trước</small><b>${A.vz(a[1])}</b></a>` : '<span></span>'}${b ? `<a class="pg-b" href="#${b[0]}"><small>Bài sau</small><b>${A.vz(b[1])}</b></a>` : ''}</nav>`;
  };
})();

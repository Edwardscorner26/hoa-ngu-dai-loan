/* Biển, nhãn, giấy dán ngoài đời: xem như một bức tường đầy giấy, chạm để hiểu, rồi đố. Nội dung ở data-signs.js, khung đố ở app-chat.js */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, G = window.SIGNS, { $, $$ } = A, view = () => $('#view'), icon = A.icon;
  const CAT = [['', 'Tất cả'], ['quan', 'Quán, cửa hàng'], ['nhan', 'Nhãn, hóa đơn'], ['duong', 'Đường phố'], ['nha', 'Nhà trọ, lab']];
  const NO = '<svg class="sg-no" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15.500" fill="none" stroke="#c8281f" stroke-width="5"/><path d="M9.500 9.500l21 21" stroke="#c8281f" stroke-width="5"/></svg>', WARN = '<svg class="sg-no" viewBox="0 0 40 36" aria-hidden="true"><path d="M20 2l18 32H2z" fill="#15191d"/><path d="M20 13v10M20 27.500v1.500" stroke="#ffcf2e" stroke-width="4" stroke-linecap="round"/></svg>';
  const TOP = { no: NO, hazard: WARN, door: '<i class="sg-h"></i>', cup: '<i class="sg-h"></i>' };
  A.sign = (s, big) => `<span class="sgn k-${s.k}${big ? ' lg' : ''}" lang="zh-Hant-TW">${TOP[s.k] || ''}<span class="sg-in">${s.l.map(l => `<span class="s-${l[0]}">${esc(l[1])}</span>`).join('')}</span></span>`;
  A.signs = (quizPage, vz, zh, first) => {
    A.setLast('doi-bien', 'Biển, nhãn, giấy dán'); A.clip.load('bien'); let cat = ''; const list = () => G.filter(s => !cat || s.g === cat);
    const lines = s => `<ul class="sg-l">${s.l.map(l => `<li>${zh(l[1])}<span class="tr">${esc(l[2])}</span></li>`).join('')}</ul>`, say = s => `<p class="sg-s"><small>Nói miệng thì</small>${zh(s.s[0])} ${A.sayClip('r', s.s[0], '', { real: 1 })}<span class="tr">${esc(s.s[1])}</span></p>`;
    const page = () => {
      view().innerHTML = `<a class="back" href="#doi">${icon('back')} Ngoài đời</a><h1>Biển, nhãn, giấy dán</h1><p class="lead">Chữ trên giấy dán ngắn và trang trọng, khác hẳn lời nói: <span lang="zh-Hant-TW">今天沒開</span> viết ra thành <span lang="zh-Hant-TW">本日公休</span>. Chạm vào từng tấm để xem nghĩa. Đề đọc TOCFL Band A cũng có bài dùng mẩu thông báo, quảng cáo ngắn như thế.</p>
        <div class="row gap wrap between"><div class="segc doi-cat" role="group" aria-label="Lọc theo nơi gặp">${CAT.map(c => `<button type="button" data-c="${c[0]}" class="${c[0] === cat ? 'on' : ''}" aria-pressed="${c[0] === cat}">${c[1]}</button>`).join('')}</div><button type="button" class="btn primary" id="sgQ">Đố nhanh</button></div>
        <div class="wall">${G.map((s, i) => `<button type="button" class="sg-b" data-s="${i}" data-cat="${s.g}" aria-label="${esc(s.l.map(l => l[1]).join(' '))}">${A.sign(s)}</button>`).join('')}</div>`;
      view().onclick = ev => {
        const c = ev.target.closest('[data-c]'), b = ev.target.closest('.sg-b');
        if (c) { cat = c.dataset.c; $$('[data-c]').forEach(x => { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', x === c); }); $$('.sg-b').forEach(x => { x.hidden = !!cat && x.dataset.cat !== cat; }); return; }
        if (b) { show(G[+b.dataset.s]); return; }
        if (ev.target.closest('#sgQ')) play();
      };
    };
    const show = s => A.modal(`<div class="sg-big">${A.sign(s, 1)}</div>${lines(s)}${say(s)}<p>${vz(s.x)}</p>`, { title: s.l.length > 1 && s.l[0][0] === 's' && s.k !== 'bins' ? s.l[1][2] : s.l[0][2] });
    const play = () => { quizPage('bien', 'Biển, nhãn, giấy dán', ['doi', 'Ngoài đời'], '', () => C.shuffle(list()).slice(0, 10).map(s => ({ ask: s.q, cls: 'one', html: `<div class="sg-big">${A.sign(s, 1)}</div>`, ops: s.o.map((t, n) => ({ h: `<span>${vz(t)}</span>`, ok: !n })), why: `${lines(s)}${say(s)}<span class="sg-w">${vz(s.x)}</span>` })), 'Ra đường thử đọc mọi tờ giấy dán trên cửa kính nhé.'); $('#eG').click(); };
    page(); if (first && G[+first]) setTimeout(() => { if ($('.wall') && !$('.modal-wrap')) show(G[+first]); }, 260);
  };
})();

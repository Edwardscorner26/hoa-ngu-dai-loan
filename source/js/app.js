/* Ứng dụng: khung, điều hướng, thành phần dùng chung, tổng quan, lộ trình, bài học */
(function () {
  'use strict';
  const C = window.Core, Gr = window.Grader, S = C.Store, esc = C.esc;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const G = id => window.GRAMMAR.find(g => g.id === id);
  const L = id => window.LESSONS.find(l => l.id === id);
  const view = () => $('#view');

  const App = window.App = {
    G, L, $, $$,
    annMode() { return S.state.settings.ann || 'pinyin'; },
    onSpeechChange() { const b = $('#voiceNote'); if (b) b.innerHTML = App.lang === 'en' ? speechNoteEn() : speechNote(); $$('[data-say]').forEach(x => { x.disabled = !C.Speech.available(x.dataset.l); }); },
    onAIChange() { $$('.ai-only').forEach(x => { x.hidden = !Gr.AI.mode(); }); $$('.ai-label').forEach(x => { x.textContent = Gr.AI.label(); }); }
  };

  /* ---------- Chỉ mục bài tập ---------- */
  const EX = {};
  window.LESSONS.forEach(l => {
    l.order.forEach((o, k) => { EX[`${l.id}:o${k}`] = { id: `${l.id}:o${k}`, kind: 'order', lesson: l.id, s: o.s, data: o }; });
    l.type.forEach((t, k) => { EX[`${l.id}:t${k}`] = { id: `${l.id}:t${k}`, kind: 'type', lesson: l.id, s: t.s, data: t }; });
  });
  App.EX = EX;

  /* ---------- Hiển thị chữ Hán ---------- */
  App.zh = (text, o) => { o = o || {}; return `<span class="zh${o.big ? ' big' : ''}${o.cls ? ' ' + o.cls : ''}" lang="zh-Hant-TW">${C.ruby(text, { gloss: o.gloss })}</span>`; };
  App.vz = s => esc(s).replace(/([㐀-鿿㄀-ㄯ][㐀-鿿㄀-ㄯ，、… ～]*)/g, '<span lang="zh-Hant-TW">$1</span>'); // chữ Việt có chen chữ Hán: bọc phần chữ Hán để dùng đúng phông
  // Bản dịch của một câu: tiếng Việt, kèm tiếng Anh nếu có (data-sen.js, tra theo mã băm của câu tiếng Việt). Hiện dòng nào là do nút Dịch
  const fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h.toString(36); }; let SEN = null;
  App.sen = vi => { if (!SEN) { if (!window.SEN_TEXT) return ''; SEN = new Map(window.SEN_TEXT.split('\n').map(l => l.split('\t'))); } return SEN.get(fnv(vi)) || ''; };
  App.trIn = vi => { const e = App.sen(vi); return e ? `<span class="t1">${esc(vi)}</span><span class="t2" lang="en">${esc(e)}</span>` : esc(vi); };
  App.tr = (vi, o) => vi ? `<p class="tr${o && o.inline ? ' inline' : ''}" title="Nhấn để hiện/ẩn bản dịch">${App.trIn(vi)}</p>` : '';
  // Nghĩa tiếng Anh (phụ, ẩn được trong Cài đặt)
  App.enOf = w => (window.LEX_EN && window.LEX_EN[w]) || (window.Dict && window.Dict.enFor ? window.Dict.enFor(w) : '');
  // Học tiếng Hoa qua tiếng Anh (nút Dịch chọn “Anh”): nghĩa của từ, đề bài cũng hiện bằng tiếng Anh. Không có nghĩa Anh thì giữ tiếng Việt
  const viaEn = () => { const s = S.state.settings; return s.noVi === true && s.en !== false; };
  App.mean = (w, vi) => (viaEn() && String(App.enOf(w) || '').split(/[;/]/)[0].trim()) || vi || '';
  App.en = (w, inline) => { const t = App.enOf(w); return t ? (inline ? ` <span class="en" lang="en">${esc(t)}</span>` : `<div class="en v-en" lang="en">${esc(t)}</div>`) : ''; };
  App.say = (text, label) => `<button class="say" type="button" data-say="${esc(text)}" ${C.Speech.available() ? '' : 'disabled'} aria-label="Nghe">${icon('play')}${label ? `<span>${label}</span>` : ''}</button>`;
  // Nút nghe tiếng Anh
  App.sayEn = (text, label, slow) => `<button class="say${slow ? ' slow' : ''}" type="button" data-l="en" data-say="${esc(text)}"${slow ? ' data-rate="0.65"' : ''} ${C.Speech.available('en') ? '' : 'disabled'} aria-label="Nghe${slow ? ' chậm' : ''}">${icon(slow ? 'slow' : 'play')}${label ? `<span>${label}</span>` : ''}</button>`;
  App.saySlow = text => `<button class="say slow" type="button" data-say="${esc(text)}" data-rate="0.6" ${C.Speech.available() ? '' : 'disabled'} aria-label="Nghe chậm">${icon('slow')}<span>Chậm</span></button>`;
  function icon(n) {
    const p = {
      play: '<path d="M7 5v14l11-7z"/>', slow: '<path d="M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0zm8-4v4l3 2"/>', home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', path: '<path d="M5 19c4 0 4-6 7-6s3 6 7 6M5 5h3M16 5h3"/><circle cx="12" cy="7" r="2"/>',
      review: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/>', book: '<path d="M5 4h9a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4z"/>', grammar: '<path d="M4 6h16M4 12h10M4 18h7"/>', vocab: '<path d="M5 5h14v14H5z M9 9h6M9 13h4"/>',
      ear: '<path d="M8 10a4 4 0 1 1 8 0c0 3-3 4-3 7a2 2 0 0 1-4 0"/>', read: '<path d="M3 6c3-1 6-1 9 1 3-2 6-2 9-1v12c-3-1-6-1-9 1-3-2-6-2-9-1z"/>', brush: '<path d="M5 5h14v14H5zM12 8v8M8 11h8M9.5 16l2.5-5 2.5 5"/>', pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>', bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
      alert: '<path d="M12 4l9 16H3zM12 10v4M12 17v.5"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4.500 4.500-6 8-6s7 1.500 8 6"/>', users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 19c.8-4 3.500-5.500 6.500-5.500s5.700 1.500 6.500 5.500M15.500 5a3.500 3.500 0 0 1 0 6.500M17.500 13.800c2 .6 3.500 2.200 4 5.200"/>', plus: '<path d="M12 5v14M5 12h14"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', map: '<path d="M4 7l5-3 6 3 5-3v13l-5 3-6-3-5 3zM9 4v13M15 7v13"/>', gift: '<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>', more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
      swords: '<path d="M5 4l11 11M4 4v3l9 9M14 18l4-4M17 17l3 3M19 4L8 15M20 4v3l-9 9M10 18l-4-4M7 17l-3 3"/>', echo: '<path d="M4 10v4h3l5 4V6L7 10zM15.5 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>', wave: '<path d="M3 12h2l2-6 4 13 4-15 3 11 1-3h2"/>', bridge: '<path d="M3 18V8M21 18V8M3 14h18M3 8c2 4 5 5 9 5s7-1 9-5M8 13v1M12 13v1M16 13v1"/>', print: '<path d="M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z"/>',
      check: '<path d="M5 12l5 5 9-10"/>', down: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', share: '<path d="M12 15V4M8 8l4-4 4 4M6 12H5v8h14v-8h-1"/>', chat: '<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>', rec: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>', flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>', search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>', star: '<path d="M12 4l2.5 5 5.5.8-4 3.9.9 5.5L12 16.6 7.1 19.2 8 13.7 4 9.8l5.5-.8z"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', skills: '<path d="M4 18V8M10 18V5M16 18v-7M22 18H2"/>'
    }[n] || '';
    return `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  }
  App.icon = icon;
  function speechNote() {
    if (!C.Speech.ready) return '';
    if (!C.Speech.available()) return `<div class="notice warn"><b>Không tìm thấy giọng đọc tiếng Hoa.</b> Phần nghe chuyển sang chế độ dự phòng: bạn đọc pinyin rồi đoán chữ, các phần khác vẫn dùng bình thường. Để có giọng Đài Loan: Windows cài gói giọng “中文(台灣)”, macOS/iOS tải giọng “Mei-Jia”, Android cài giọng “國語(台灣)” trong Google TTS.</div>`;
    if (C.Speech.note) return `<div class="notice">${esc(C.Speech.note)}</div>`;
    return '';
  }
  App.speechNote = speechNote;
  const speechNoteEn = App.speechNoteEn = () => !C.Speech.ready || C.Speech.available('en') ? '' : '<div class="notice warn"><b>Máy này chưa có giọng đọc tiếng Anh.</b> Các phần nghe sẽ hiện chữ thay thế. Để có giọng: Windows vào Cài đặt, Thời gian và ngôn ngữ, Giọng nói, thêm giọng “English (United States)”; Android cài “Speech Services by Google”; iPhone có sẵn, chỉ cần mở lại trang.</div>';
  const RATE_VI = { 0.6: 'rất chậm', 0.75: 'chậm', 0.8: 'hơi chậm', 0.9: 'vừa', 1: 'bình thường', 1.25: 'hơi nhanh', 1.5: 'nhanh', 1.75: 'khá nhanh', 2: 'rất nhanh' };
  App.rateOpts = (cur, short) => Array.from(new Set(C.Speech.RATES.concat(+cur || []))).sort((a, b) => a - b).map(x => `<option value="${x}" ${x === +cur ? 'selected' : ''}>${x}×${!short && RATE_VI[x] ? ` (${RATE_VI[x]})` : ''}</option>`).join('');

  /* ---------- Tiến độ, lỗi, độ thành thạo ---------- */
  App.mastery = sid => (S.state.structures[sid] || {}).mastery || 0;
  App.introduced = sid => !!(S.state.structures[sid] || {}).introduced;
  App.markIntroduced = sid => { const s = S.state.structures[sid] = S.state.structures[sid] || { mastery: 0, attempts: 0, correct: 0 }; if (!s.introduced) { s.introduced = Date.now(); S.save(); } };
  App.recordAttempt = (sid, ok, hintUsed) => {
    const s = S.state.structures[sid] = S.state.structures[sid] || { mastery: 0, attempts: 0, correct: 0, introduced: Date.now() };
    s.attempts++; if (ok) s.correct++;
    s.mastery = Math.max(0, Math.min(100, s.mastery + (ok ? (hintUsed ? 6 : 12) : -8)));
    S.save();
  };
  App.hintLevel = (sid, idx) => {
    const m = S.state.settings.hints;
    if (m === 'always') return 3; if (m === 'off') return 0;
    const ms = App.mastery(sid); const base = ms < 30 ? 3 : ms < 60 ? 2 : ms < 85 ? 1 : 0;
    return Math.max(0, Math.min(3, base - Math.floor((idx || 0) / 2)));
  };
  App.logError = e => {
    const list = S.state.errors;
    let ex = e.ref ? list.find(x => x.ref === e.ref && !x.resolved) : null;
    if (ex) { Object.assign(ex, { t: Date.now(), mod: Date.now(), user: e.user, correct: e.correct, cats: e.cats, msgs: e.msgs, box: 0, due: Date.now() }); ex.count++; }
    else list.push(Object.assign({ id: C.uid(), t: Date.now(), count: 1, box: 0, due: Date.now(), resolved: false }, e));
    S.save();
  };
  App.reviewResult = (ref, ok) => {
    const e = S.state.errors.find(x => x.ref === ref && !x.resolved); if (!e) return;
    e.mod = Date.now();
    if (ok) { e.box++; e.due = Date.now() + [1, 3, 7, 14][Math.min(e.box - 1, 3)] * C.DAY; if (e.box >= 3) e.resolved = true; }
    else { e.box = 0; e.due = Date.now(); e.count++; }
    S.save();
  };
  App.exResult = (id, ok) => { const r = S.state.ex[id] = S.state.ex[id] || { tries: 0, ok: 0 }; r.tries++; if (ok) r.ok++; r.last = Date.now(); r.lastOk = ok; };
  App.setLast = (route, title) => { S.state.last = { route, title, t: Date.now() }; S.save(); };

  /* ---------- Đánh dấu “đã thuộc” ---------- */
  App.STATUS_VI = { new: 'Chưa học', learning: 'Đang học', known: 'Đã nhớ', mastered: 'Đã thuộc' };
  App.masterBtn = (w, small) => { const on = C.SRS.isMastered(w); return `<button type="button" class="mbtn${on ? ' on' : ''}${small ? ' sm' : ''}" data-master="${esc(w)}" aria-pressed="${on}" title="${on ? 'Bấm để học lại từ này' : 'Đánh dấu đã thuộc: không đưa vào ôn tập nữa'}">${icon('check')}<span>${on ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}</span></button>`; };
  App.setMastered = (words, on) => {
    words.forEach(w => C.SRS.master(w, on)); S.save();
    words.forEach(w => $$(`[data-master="${CSS.escape(w)}"]`).forEach(b => { const nb = document.createElement('div'); nb.innerHTML = App.masterBtn(w, b.classList.contains('sm')); b.replaceWith(nb.firstChild); }));
    words.forEach(w => $$(`.vcard[data-w="${CSS.escape(w)}"]`).forEach(c => c.classList.toggle('mastered', on)));
    if (App.onMasterChange) App.onMasterChange();
  };

  /* ---------- Chuyển cảnh ----------
     Nội dung mới luôn được vẽ xong ngay; hiệu ứng chỉ chạy đè lên, không ai phải chờ. Bấm dồn dập thì bỏ hiệu ứng, không xếp hàng. */
  const calm = matchMedia('(prefers-reduced-motion: reduce)'); let lastIn = -1e9, held = -1e9;
  // els: phần vừa vẽ lại; dx: 1 = sang bước sau (từ phải vào), -1 = lùi lại (từ trái vào), 0 = hiện dần
  App.enter = (els, dx) => {
    const t = performance.now(), fast = t - lastIn < 240; lastIn = held = t;
    [].concat(els).forEach(el => {
      if (!el) return; if (el._in) el._in.cancel(); el._in = null;
      if (fast || calm.matches || document.hidden || !el.animate) return;
      el._in = el.animate([{ opacity: .3, transform: dx ? `translateX(${dx}rem)` : 'translateY(.4rem)' }, { opacity: 1, transform: 'none' }], { duration: 200, easing: 'cubic-bezier(.2, .7, .3, 1)' });
      el._in.onfinish = () => { el._in = null; };
    });
  };
  // Chạm đúp: lần chạm thứ hai rơi vào đáp án vừa hiện ra dưới ngón tay thì không tính (chưa ai kịp đọc trong 0,25 giây)
  // Phiên âm đứng riêng (thẻ từ, lời giải): đổi kiểu và ẩn hiện theo nút Phiên âm, giống phiên âm trên đầu chữ
  App.py = p => p ? `<span class="d-py p2">${C.ann2(p)}</span>` : '';
  App.hold = () => { held = performance.now(); };
  document.addEventListener('click', ev => { if (ev.isTrusted && ev.detail && performance.now() - held < 250 && ev.target.closest('[data-o],[data-g],.pk,.aft a,.aft button')) { ev.preventDefault(); ev.stopImmediatePropagation(); } }, true);

  /* ---------- Hộp thoại ---------- */
  const drop = w => { if (w.className !== 'modal-wrap') return; w.className = 'modal-out'; w.setAttribute('aria-hidden', 'true'); setTimeout(() => w.remove(), 150); };
  App.dropModal = drop;
  let backT = 0;
  App.modal = (html, opts) => {
    opts = opts || {};
    const wrap = document.createElement('div'); wrap.className = 'modal-wrap';
    wrap.innerHTML = `<div class="modal${opts.wide ? ' wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(opts.title || 'Chi tiết')}"><div class="modal-head"><h3>${esc(opts.title || '')}</h3><button class="icon-btn" data-close aria-label="Đóng">${icon('x')}</button></div><div class="modal-body">${html}</div></div>`;
    document.body.appendChild(wrap);
    const from = document.activeElement, born = performance.now();
    const close = () => { document.removeEventListener('keydown', onKey); if (wrap.className !== 'modal-wrap') return; drop(wrap); if (from && from.isConnected && from !== document.body) from.focus({ preventScroll: true }); if (opts.onClose) opts.onClose(); if (!touch || !history.state || history.state.box !== boxId) return;
      // Bỏ mục lịch sử của hộp thoại. Chờ một nhịp: nếu người dùng mở ngay hộp khác thì dùng lại mục đó, vì lùi lịch sử chạy trễ sẽ đóng nhầm hộp vừa mở
      if ($('.modal-wrap')) return history.back(); clearTimeout(backT); backT = setTimeout(() => { if (!$('.modal-wrap') && history.state && history.state.box) history.back(); }, 220); };
    // Trên điện thoại, nút Quay lại đóng hộp thoại chứ không rời trang
    const touch = matchMedia('(pointer: coarse)').matches, boxId = wrap.dataset.box = C.uid(); if (touch) try { clearTimeout(backT); const st = Object.assign({}, history.state, { box: boxId }); if (history.state && history.state.box && $$('.modal-wrap').length < 2) history.replaceState(st, ''); else history.pushState(st, ''); } catch (e) { /* bỏ qua */ }
    const onKey = ev => { if (!wrap.isConnected) return document.removeEventListener('keydown', onKey); if (ev.key === 'Escape' && $$('.modal-wrap').pop() === wrap) { ev.stopImmediatePropagation(); close(); } }; // hai hộp chồng nhau (chạm một từ trong hộp đang mở): chỉ đóng hộp trên cùng
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('click', ev => { if (ev.target.closest('[data-close]') || (ev.target === wrap && performance.now() - born > 350)) close(); }); // chạm đúp vào từ: lần thứ hai không đóng ngay hộp thoại vừa mở
    setTimeout(() => { const f = wrap.querySelector('[data-close]'); if (f) f.focus(); }, 30);
    return { el: wrap.querySelector('.modal-body'), close };
  };
  // Vừa bấm một nút và kết quả hiện bên dưới: cuộn vừa đủ để thấy, không để nằm khuất dưới màn hình
  App.reveal = el => {
    if (!el) return; requestAnimationFrame(() => {
      if (!el.isConnected) return; const r = el.getBoundingClientRect(), stuck = s => $$(s).filter(x => { const c = getComputedStyle(x); return c.display !== 'none' && (c.position === 'sticky' || c.position === 'fixed'); });
      const top = stuck('.topbar,.exam-top,.rec-bar').reduce((h, x) => h + x.offsetHeight, 8), bot = innerHeight - stuck('.tabs,.step-nav').reduce((h, x) => h + x.offsetHeight, 8);
      const d = r.top < top ? r.top - top : r.bottom > bot ? Math.min(r.bottom - bot, r.top - top) : 0;
      if (Math.abs(d) > 2) window.scrollBy({ top: d, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  };
  App.toast = msg => { $$('.toast').forEach(x => x.remove()); const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.classList.add('out'), 2200); setTimeout(() => t.remove(), 2700); };

  /* ---------- Thẻ cấu trúc (dùng ở bài học, thư viện, xem lại khi làm bài) ---------- */
  App.formulaHTML = g => g.formulas.map(f => `<div class="formula"><span class="f-name">${esc(f.name)}</span><div class="f-parts">${f.parts.map(([r, t], i) => `${i ? '<span class="plus">+</span>' : ''}<span class="chip role-${(window.ROLES[r] || {}).c || 'cl'}"><small>${esc((window.ROLES[r] || {}).vi || r)}</small><b lang="zh-Hant-TW">${esc(t)}</b></span>`).join('')}</div></div>`).join('');
  const mark = vi => /\?\s*$/.test(vi || '') ? '？' : /!\s*$/.test(vi || '') ? '！' : '。'; // dấu cuối câu theo câu tiếng Việt
  App.breakdownHTML = (g, reveal) => {
    const parts = g.breakdown.parts;
    return `<div class="bd-sentence" lang="zh-Hant-TW">${parts.map(([t, r], i) => `<button type="button" class="bd-part role-${(window.ROLES[r] || {}).c || 'cl'}${reveal === undefined || i < reveal ? ' on' : ''}" data-bd="${i}"><span class="bd-zh">${App.zh(t)}</span><small>${esc((window.ROLES[r] || {}).vi || r)}</small></button>`).join('')}<span class="bd-end">${(g.breakdown.zh.match(/[。？！]$/) || ['。'])[0]}</span></div>`;
  };
  App.structureCard = (g, opts) => {
    opts = opts || {};
    return `<div class="s-card">
      <div class="s-head">${window.App.lvl(g.level)}<h3>${esc(g.name)}</h3><div class="s-zh" lang="zh-Hant-TW">${esc(g.zh)}</div></div>
      <p class="lead">${esc(g.purpose)}</p>
      <h4>Công thức</h4>${App.formulaHTML(g)}
      <h4>Câu mẫu phân tích</h4>${App.breakdownHTML(g)}
      <ul class="bd-notes">${g.breakdown.parts.map(([t, r, n]) => `<li><span class="chip mini role-${(window.ROLES[r] || {}).c}">${esc(t)}</span> ${esc(n)}</li>`).join('')}</ul>
      ${App.tr(g.breakdown.vi)}
      ${opts.short ? '' : `<h4>Ví dụ</h4><div class="ex-list">${g.examples.map(e => exampleRow(e)).join('')}</div>`}
      <div class="callouts"><div class="callout"><h5>So với tiếng Việt</h5><p>${esc(g.compareVi)}</p></div><div class="callout tw"><h5>Cách dùng ở Đài Loan</h5><p>${esc(g.taiwan)}</p></div>${App.gramReal(g.id)}</div>
      <h4>Lỗi hay gặp</h4><ul class="pitfalls">${g.pitfalls.map(p => `<li lang="zh-Hant-TW">${esc(p)}</li>`).join('')}</ul>
      <div class="memo"><b>Mẹo nhớ:</b> ${esc(g.memo)}</div>
    </div>`;
  };
  function exampleRow(e) {
    const lv = ['', 'Đơn giản', 'Trung bình', 'Nâng cao'][e.lv] || '';
    return `<div class="ex-row"><span class="ex-lv lv${e.lv}">${lv}</span><div class="ex-main">${App.zh(e.zh)}${App.tr(e.vi)}</div><div class="ex-act">${App.say(e.zh)}</div></div>`;
  }
  App.exampleRow = exampleRow;
  App.showStructure = sid => { const g = G(sid); if (!g) return; App.modal(App.structureCard(g, { short: false }), { title: 'Xem lại cấu trúc', wide: true }); };

  /* ---------- Bộ gõ pinyin tích hợp ---------- */
  const PUNCT = { ',': '，', '.': '。', '?': '？', '!': '！', ';': '；', ':': '：' };
  App.mountIME = (target, opts) => {
    opts = opts || {};
    const box = document.createElement('div'); box.className = 'ime';
    const iid = 'ime-' + C.uid();
    box.innerHTML = `<label for="${iid}">Gõ pinyin <span class="muted">(số 1–5 là thanh điệu, dấu cách chọn từ đầu tiên)</span></label><input id="${iid}" class="ime-in" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="vd: wo3 shi4 hoặc woshi"><div class="cands" role="listbox" aria-label="Chữ gợi ý"></div>`;
    target.insertAdjacentElement('afterend', box);
    const inp = box.querySelector('input'), cands = box.querySelector('.cands');
    const state = { commits: [], sel: 0, list: [] };
    function insert(text) {
      target.focus({ preventScroll: true });
      const s = target.selectionStart ?? target.value.length, e = target.selectionEnd ?? target.value.length;
      target.setRangeText(text, s, e, 'end');
      target.dispatchEvent(new Event('input', { bubbles: true }));
      inp.focus({ preventScroll: true });
    }
    function choose(i) {
      const c = state.list[i]; if (!c) return;
      const { rest, typed } = C.imeConsume(inp.value, c);
      insert(c.e.w);
      state.commits.push({ chars: c.e.w, py: c.e.py, typedTones: C.typedTones(typed, c.e.py) });
      inp.value = rest.replace(/^\s+/, ''); refresh();
    }
    function refresh() {
      const buf = inp.value;
      state.list = C.imeCandidates(buf, 9); state.sel = 0;
      if (!buf.trim()) { cands.innerHTML = ''; return; }
      if (!state.list.length) { cands.innerHTML = `<span class="muted small">Không có “${esc(buf)}” trong từ điển khóa học. Bạn có thể dùng bộ gõ tiếng Hoa của máy để gõ trực tiếp vào ô phía trên.</span>`; return; }
      cands.innerHTML = state.list.map((c, i) => `<button type="button" class="cand${i === state.sel ? ' sel' : ''}${c.mismatch ? ' mm' : ''}" data-i="${i}" title="${esc(c.e.vi)}"><b lang="zh-Hant-TW">${esc(c.e.w)}</b><small>${esc(c.e.py)}</small></button>`).join('');
    }
    function paint() { $$('.cand', cands).forEach((b, i) => b.classList.toggle('sel', i === state.sel)); }
    inp.addEventListener('input', () => {
      let v = inp.value;
      const last = v.slice(-1);
      if (PUNCT[last] || /[，。？！]/.test(last)) {
        const head = v.slice(0, -1);
        if (head.trim() && state.list.length) { inp.value = head; refresh(); choose(0); }
        insert(PUNCT[last] || last); inp.value = ''; refresh(); return;
      }
      if (last === ' ') { inp.value = v.slice(0, -1); refresh(); if (inp.value.trim()) choose(0); return; }
      if (/^\d$/.test(v)) { inp.value = ''; insert(v); refresh(); return; }
      refresh();
    });
    inp.addEventListener('keydown', ev => {
      if (ev.key === 'Enter') { ev.preventDefault(); if (inp.value.trim() && state.list.length) choose(state.sel); else if (opts.onEnter) opts.onEnter(); }
      else if (ev.key === 'Backspace' && !inp.value) {
        ev.preventDefault();
        const s = target.selectionStart ?? target.value.length;
        if (s > 0) { target.setRangeText('', s - 1, s, 'end'); target.dispatchEvent(new Event('input', { bubbles: true })); const lc = state.commits[state.commits.length - 1]; if (lc) { lc.chars = lc.chars.slice(0, -1); if (!lc.chars) state.commits.pop(); } }
      } else if ((ev.key === 'ArrowRight' || ev.key === 'ArrowDown') && state.list.length) { ev.preventDefault(); state.sel = (state.sel + 1) % state.list.length; paint(); }
      else if ((ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') && state.list.length) { ev.preventDefault(); state.sel = (state.sel - 1 + state.list.length) % state.list.length; paint(); }
    });
    cands.addEventListener('click', ev => { const b = ev.target.closest('.cand'); if (b) choose(+b.dataset.i); });
    return { input: inp, commits: () => state.commits, reset() { state.commits = []; inp.value = ''; refresh(); }, focus() { inp.focus(); } };
  };

  /* ---------- Bài ghép câu ---------- */
  // opts: {hint: 0..3, onResult(ok, res, hintUsed)}
  App.mountOrder = (el, ex, opts) => {
    const parts = Gr.parseParts(ex.p);
    const extra = ex.extra ? Gr.parseParts(ex.extra) : [];
    const tiles = C.shuffle(parts.concat(extra).map((p, i) => ({ id: i, t: p.t, r: p.r })));
    // tránh trường hợp xáo trộn trùng đáp án
    if (tiles.map(x => x.t).join('') === parts.map(x => x.t).join('') && tiles.length > 1) tiles.push(tiles.shift());
    const st = { ans: [], hint: opts.hint, hintUsed: false, done: false, tries: 0 };
    const roleOf = r => window.ROLES[r] || { vi: r, c: 'cl' };
    function render() {
      const showRoles = st.hint >= 3; const showFrame = st.hint >= 2 || st.frameShown;
      el.innerHTML = `
        <div class="task-vi"><span class="muted small">Sắp xếp thành câu có nghĩa:</span><p>${App.trIn(ex.vi)}</p></div>
        ${showFrame ? `<div class="frame" aria-label="Khung câu">${parts.map(p => `<span class="slot role-${roleOf(p.r).c}">${esc(roleOf(p.r).vi)}</span>`).join('<span class="arrow">→</span>')}</div>` : ''}
        <div class="answer-zone" data-zone="ans" aria-label="Câu của bạn">${st.ans.length ? st.ans.map(id => tileHTML(tiles.find(x => x.id === id), showRoles, true)).join('') : '<span class="placeholder">Chạm hoặc kéo các mảnh xuống đây theo thứ tự</span>'}</div>
        <div class="bank" data-zone="bank" aria-label="Các mảnh">${tiles.filter(x => !st.ans.includes(x.id)).map(x => tileHTML(x, showRoles, false)).join('') || '<span class="muted small">Đã dùng hết các mảnh</span>'}</div>
        ${extra.length ? '<p class="muted small">Có thể có một mảnh thừa không cần dùng.</p>' : ''}
        <div class="row gap wrap">
          <button class="btn primary" data-act="check" ${st.ans.length < parts.length || st.done ? 'disabled' : ''}>Kiểm tra</button>
          <button class="btn ghost" data-act="clear" ${st.done ? 'disabled' : ''}>Làm lại</button>
          ${!showFrame && !st.done ? '<button class="btn ghost" data-act="frame">Xem khung câu</button>' : ''}
          ${!showRoles && !st.done && st.hint >= 1 ? '<button class="btn ghost" data-act="roles">Hiện vai trò từ</button>' : ''}
          <button class="btn ghost" data-act="structure">Xem lại cấu trúc</button>
        </div>
        <div class="feedback" aria-live="polite"></div>`;
    }
    function tileHTML(x, showRoles, inAns) {
      return `<button type="button" class="tile${showRoles ? ' role-' + roleOf(x.r).c + ' show-role' : ''}" data-id="${x.id}" ${st.done ? 'disabled' : ''} aria-label="${esc(x.t)}${inAns ? ' (bấm để bỏ ra)' : ''}"><span lang="zh-Hant-TW">${esc(x.t)}</span><small class="tpy">${C.ann2(C.pinyinOf(x.t))}</small>${showRoles ? `<em>${esc(roleOf(x.r).vi)}</em>` : ''}</button>`;
    }
    function feedback(res) {
      const fb = $('.feedback', el);
      const target = res.target.join('');
      if (res.ok) {
        fb.innerHTML = `<div class="fb ok">${App.bear('yay', 'sm')}<div>${App.cheer(true)}${App.zh(target + mark(ex.vi))} ${App.say(target + mark(ex.vi))}${res.isAlt && res.note ? `<p class="small">Cách sắp xếp này cũng tự nhiên. ${esc(res.note)}</p>` : ''}${App.tr(ex.vi)}</div></div>`;
      } else {
        fb.innerHTML = `<div class="fb bad">${App.bear('oops', 'sm')}<div>${App.cheer(false, true)}<b>Chưa đúng.</b>
          <ul class="issues">${res.issues.map(i => `<li><span class="cat cat-${i.cat}">${esc(Gr.CAT[i.cat] || '')}</span> ${esc(i.msg)}</li>`).join('')}</ul>
          <div class="row gap wrap"><button class="btn" data-act="retry">Thử lại</button><button class="btn ghost" data-act="reveal">Xem đáp án</button></div></div></div>`;
      }
    }
    function check() {
      const seq = st.ans.map(id => tiles.find(x => x.id === id).t);
      const res = Gr.gradeOrder(ex, seq); st.tries++;
      // đánh dấu vị trí sai
      if (!res.ok) { const zone = $('[data-zone="ans"]', el); $$('.tile', zone).forEach((b, i) => b.classList.toggle('wrong', res.wrong.includes(i))); }
      feedback(res);
      if (res.ok) { st.done = true; $$('.tile', el).forEach(b => b.disabled = true); $('[data-act="check"]', el).disabled = true; }
      opts.onResult && opts.onResult(res.ok, res, st.hintUsed || st.hint >= 2, st.tries, seq.join('')); App.reveal($('.feedback', el));
    }
    render();
    el.addEventListener('click', ev => {
      const t = ev.target.closest('.tile');
      if (t && !st.done && !dragMoved) {
        const id = +t.dataset.id;
        if (st.ans.includes(id)) st.ans = st.ans.filter(x => x !== id); else st.ans.push(id);
        render(); return;
      }
      const a = ev.target.closest('[data-act]'); if (!a) return;
      const act = a.dataset.act;
      if (act === 'check') check();
      else if (act === 'clear') { st.ans = []; render(); }
      else if (act === 'frame') { st.frameShown = true; st.hintUsed = true; render(); }
      else if (act === 'roles') { st.hint = 3; st.hintUsed = true; render(); }
      else if (act === 'structure') { st.hintUsed = true; App.showStructure(ex.s); }
      else if (act === 'retry') { st.ans = []; render(); }
      else if (act === 'reveal') {
        st.done = true; const parts2 = parts.map(p => tiles.find(x => x.t === p.t && true));
        st.ans = []; const used = new Set(); parts.forEach(p => { const tl = tiles.find(x => x.t === p.t && !used.has(x.id)); used.add(tl.id); st.ans.push(tl.id); });
        void parts2; render();
        $('.feedback', el).innerHTML = `<div class="fb info"><div><b>Đáp án:</b> ${App.zh(parts.map(p => p.t).join('') + mark(ex.vi))} ${App.say(parts.map(p => p.t).join('') + mark(ex.vi))}${App.tr(ex.vi)}${ex.why ? `<p class="small">${esc(ex.why)}</p>` : ''}</div></div>`;
        opts.onReveal && opts.onReveal(); App.reveal($('.feedback', el));
      }
    });
    // Kéo thả bằng con trỏ (chuột, cảm ứng)
    let drag = null, dragMoved = false;
    el.addEventListener('pointerdown', ev => {
      const t = ev.target.closest('.tile'); if (!t || st.done) return;
      drag = { id: +t.dataset.id, x: ev.clientX, y: ev.clientY, el: t, ghost: null }; dragMoved = false;
      window.addEventListener('pointermove', onMove, { passive: false }); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
    });
    function onMove(ev) {
      if (!drag) return;
      if (!dragMoved && Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) < 8) return;
      if (!dragMoved) { dragMoved = true; drag.ghost = drag.el.cloneNode(true); drag.ghost.classList.add('ghost'); document.body.appendChild(drag.ghost); drag.el.classList.add('dragging'); }
      ev.preventDefault();
      drag.ghost.style.left = ev.clientX + 'px'; drag.ghost.style.top = ev.clientY + 'px';
    }
    function onUp(ev) {
      window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp);
      if (!drag) return;
      const d = drag; drag = null;
      if (!dragMoved) return;
      d.ghost && d.ghost.remove();
      const under = document.elementFromPoint(ev.clientX, ev.clientY);
      const zone = under && under.closest('[data-zone]');
      if (zone && el.contains(zone)) {
        st.ans = st.ans.filter(x => x !== d.id);
        if (zone.dataset.zone === 'ans') {
          const others = $$('.tile', zone).filter(b => +b.dataset.id !== d.id);
          let idx = others.length;
          for (let i = 0; i < others.length; i++) { const r = others[i].getBoundingClientRect(); if (ev.clientY < r.bottom && (ev.clientY < r.top || ev.clientX < r.left + r.width / 2)) { idx = i; break; } }
          st.ans.splice(idx, 0, d.id);
        }
        render();
      } else d.el.classList.remove('dragging');
      setTimeout(() => { dragMoved = false; }, 0);
    }
    return st;
  };

  /* ---------- Bài gõ pinyin ---------- */
  App.mountTyping = (el, ex, opts) => {
    const st = { hint: opts.hint, hintUsed: false, done: false, tries: 0, frameShown: false, bankShown: false };
    const words = C.shuffle(Array.from(new Set(C.segment(Gr.norm(ex.a[0])).filter(t => t.han).map(t => t.w))));
    const fid = 'type-' + C.uid();
    el.innerHTML = `
      <div class="task-vi"><span class="muted small">Viết câu tiếng Hoa có nghĩa:</span><p>${App.trIn(ex.vi)}</p></div>
      <div class="hints"></div>
      <label class="sr" for="${fid}">Câu trả lời</label>
      <input id="${fid}" class="zh-input" type="text" lang="zh-Hant-TW" autocomplete="off" placeholder="Câu trả lời bằng chữ phồn thể">
      <div class="row gap wrap">
        <button class="btn primary" data-act="check">Kiểm tra</button>
        <button class="btn ghost" data-act="structure">Xem lại cấu trúc</button>
      </div>
      <div class="feedback" aria-live="polite"></div>`;
    const input = $('.zh-input', el);
    const ime = App.mountIME(input, { onEnter: () => check() });
    function hints() {
      const h = $('.hints', el);
      const showFrame = st.hint >= 2 || st.frameShown, showBank = st.hint >= 3 || st.bankShown;
      h.innerHTML = `${showFrame ? `<div class="frame-text"><span class="muted small">Khung câu:</span> <b lang="zh-Hant-TW">${esc(ex.frame || '')}</b></div>` : ''}
        ${showBank ? `<div class="wordbank"><span class="muted small">Từ cần dùng (không theo thứ tự):</span> ${words.map(w => { const e = C.lookup(w); return `<span class="wb" lang="zh-Hant-TW">${esc(w)}<small>${esc(e ? e.py : '')}</small></span>`; }).join('')}</div>` : ''}
        <div class="row gap wrap">${!showFrame && !st.done ? '<button class="btn ghost sm" data-act="frame">Xem khung câu</button>' : ''}${!showBank && !st.done && st.hint >= 1 ? '<button class="btn ghost sm" data-act="bank">Xem từ cần dùng</button>' : ''}</div>`;
    }
    hints();
    function check() {
      if (st.done) return;
      const res = Gr.gradeTyping(ex, input.value, ime.commits());
      if (res.empty) { $('.feedback', el).innerHTML = `<div class="fb info">Hãy gõ câu trả lời trước.</div>`; App.reveal($('.feedback', el)); return; }
      st.tries++;
      const fb = $('.feedback', el);
      if (res.ok) {
        st.done = true;
        const tw = res.issues.length ? `<ul class="issues">${res.issues.map(i => `<li><span class="cat cat-${i.cat}">${Gr.CAT[i.cat]}</span> ${esc(i.msg)}</li>`).join('')}</ul>` : '';
        fb.innerHTML = `<div class="fb ok">${App.bear('yay', 'sm')}<div>${App.cheer(true)}${App.zh(res.answer)} ${App.say(res.answer)}${res.isAlt && res.note ? `<p class="small">${esc(res.note)} Đáp án tự nhiên nhất: <span lang="zh-Hant-TW">${esc(ex.a[0])}</span></p>` : ''}${tw}</div></div>`;
      } else {
        const diffU = res.U ? res.U.map((ch, i) => `<span class="${res.markU[i] ? '' : 'del'}">${esc(ch)}</span>`).join('') : esc(input.value);
        const diffA = res.A ? res.A.map((ch, i) => `<span class="${res.markA[i] ? '' : 'ins'}">${esc(ch)}</span>`).join('') : '';
        const g = G(ex.s);
        fb.innerHTML = `<div class="fb bad">${App.bear('oops', 'sm')}<div>${App.cheer(false, true)}<b>Chưa đúng.</b>
          <div class="diff"><div><span class="muted small">Câu của bạn</span><p class="zh-line" lang="zh-Hant-TW">${diffU}</p></div><div><span class="muted small">Đáp án tự nhiên nhất</span><p class="zh-line" lang="zh-Hant-TW">${diffA}</p></div></div>
          <ul class="issues">${res.issues.map(i => `<li><span class="cat cat-${i.cat}">${esc(Gr.CAT[i.cat] || '')}</span> ${esc(i.msg)}</li>`).join('')}</ul>
          ${g ? `<p class="memo small"><b>Mẹo nhớ:</b> ${esc(g.memo)}</p>` : ''}
          <div class="row gap wrap"><button class="btn" data-act="retry">Sửa và thử lại</button><button class="btn ghost" data-act="reveal">Xem đáp án</button></div></div></div>`;
      }
      opts.onResult && opts.onResult(res.ok, res, st.hintUsed || st.hint >= 2, st.tries, input.value); App.reveal(fb);
    }
    el.addEventListener('click', ev => {
      const a = ev.target.closest('[data-act]'); if (!a) return;
      const act = a.dataset.act;
      if (act === 'check') check();
      else if (act === 'frame') { st.frameShown = true; st.hintUsed = true; hints(); }
      else if (act === 'bank') { st.bankShown = true; st.hintUsed = true; hints(); }
      else if (act === 'structure') { st.hintUsed = true; App.showStructure(ex.s); }
      else if (act === 'retry') { $('.feedback', el).innerHTML = ''; ime.focus(); }
      else if (act === 'reveal') {
        st.done = true;
        $('.feedback', el).innerHTML = `<div class="fb info"><div><b>Đáp án tự nhiên nhất:</b> ${App.zh(ex.a[0])} ${App.say(ex.a[0])}${(ex.alts || []).length ? `<p class="small">Cũng chấp nhận: ${(ex.alts || []).map(a => `<span lang="zh-Hant-TW">${esc(a.a)}</span>`).join(' · ')}</p>` : ''}${ex.why ? `<p class="small">${esc(ex.why)}</p>` : ''}</div></div>`;
        opts.onReveal && opts.onReveal(); App.reveal($('.feedback', el));
      }
    });
    return st;
  };

  /* ---------- Điều hướng ---------- */
  const onClaude = !!(window.claude && window.claude.use);
  const GROUPS = App.GROUPS = [
    ['', [['dict', 'Tra từ', 'search', 'Trung – Việt – Anh, viết tay để tra'], ['home', 'Tổng quan', 'home', 'Việc hôm nay, chuỗi ngày, tem']]],
    ['Học', [['path', 'Lộ trình', 'path', 'Nhập môn và bài học từ A1 đến C2'], ['trip', 'Phiêu lưu', 'map', '12 truyện tương tác vòng quanh Đài Loan'], ['doi', 'Ngoài đời', 'chat', 'Người ta nói thật thế nào, đáp lại ngay'], ['topics', 'Chủ đề có hình', 'image', 'Từ vựng theo chủ đề, trò chơi'], ['dau', 'Đấu từ', 'swords', 'Đua 20 từ với gấu, với bạn bè'], ['day', 'Đố vui mỗi ngày', 'gift', 'Năm câu mỗi ngày, ai cũng cùng đề']]],
    ['Luyện', [['review', 'Ôn tập', 'review', 'Thẻ từ đến hạn, câu từng làm sai'], ['listen', 'Nghe', 'ear', 'Hội thoại, bản tin, chép chính tả'], ['noi', 'Nói', 'mic', 'Nói theo mẫu, nghe lại giọng mình'], ['nhai', 'Nhại theo', 'echo', 'Nói đuổi từng câu, cả video YouTube'], ['read', 'Đọc', 'read', 'Tin nhắn, email, tin tức'], ['docbai', 'Phòng đọc', 'read', 'Dán bài bất kỳ, chạm từ ra nghĩa'], ['viet', 'Luyện viết chữ', 'brush', 'Viết từng nét bằng tay, chấm ngay'], ['write', 'Viết bài', 'pen', 'Từ câu đến báo cáo, có chữa bài'], ['exam', 'Luyện thi TOCFL', 'flag', 'Đề nghe, đọc, thi thử tính giờ']]],
    ['Kho của tôi', [['notes', 'Sổ tay', 'star', 'Từ đã lưu khi tra cứu'], ['vocab', 'Từ vựng', 'vocab', 'Danh sách và thẻ ôn'], ['kho', 'Kho 10.000 từ', 'vocab', 'Đo vốn từ, học theo độ thông dụng tới cấp C'], ['grammar', 'Cấu trúc câu', 'grammar', 'Cấu trúc học kỹ, kho mẫu câu tra nhanh'], ['am', 'Bảng âm', 'wave', 'Mọi âm, bốn thanh, tập tai'], ['hv', 'Cầu Hán Việt', 'bridge', 'Từ âm Hán Việt đoán ra pinyin'], ['errors', 'Sổ lỗi', 'alert', 'Lỗi theo loại, làm lại'], ['rec', 'Học từ ghi âm', 'rec', 'Chép lời, dịch, lọc từ mới từ bản ghi âm'], ['pro', 'Chuyên ngành', 'bolt', 'Điện tử công suất']]],
    ['Cá nhân', [['self', 'Tự đánh giá', 'eye', 'Một phút mỗi tuần, biết nên luyện gì'], ['plan', 'Kế hoạch & nhắc học', 'bell', 'Lộ trình theo tuần, nhắc qua lịch']].concat(onClaude ? [['sync', 'Đồng bộ', 'review', 'Laptop và điện thoại, hai tài khoản']] : [['lop', 'Lớp học', 'users', 'Rủ bạn bè, xem điểm tuần'], ['me', 'Tài khoản', 'user', 'Đăng nhập, đổi người học'], ['offline', 'Học không cần mạng', 'down', 'Cài lên máy, tải sẵn từ điển']], [['prefs', 'Cài đặt', 'gear', 'Phiên âm, giọng đọc, sao lưu']])]
  ];
  /* ---------- Hai bên của trang: tiếng Hoa và tiếng Anh ----------
     Địa chỉ bắt đầu bằng “en” thuộc bên tiếng Anh; mục cá nhân (SHARED) dùng chung, đứng ở bên nào thì menu giữ nguyên bên đó.
     Điểm, chuỗi ngày, tài khoản là một. Lần sau mở trang thì về đúng bên đã học lần trước. */
  const GROUPS_EN = [
    ['', [['en-dict', 'Tra từ Anh', 'search', 'Anh – Việt – Trung, 25.000 từ, có phiên âm'], ['en', 'Tổng quan', 'home', 'Việc hôm nay, học tiếp từ chỗ dừng']]],
    ['Học', [['en-path', 'Lộ trình', 'path', '28 bài theo tình huống, từ A1 đến C1'], ['en-canh', 'Hội thoại', 'chat', 'Đóng vai trong tình huống đời thật'], ['en-topics', 'Chủ đề có hình', 'image', 'Từ vựng có hình, Anh – Việt – Trung'], ['en-mau', 'Mẫu câu', 'grammar', 'Khung câu hay dùng, lỗi người Việt hay mắc'], ['en-am', 'Phát âm', 'wave', 'Cặp âm dễ lẫn, âm cuối, trọng âm, nói lướt'], ['en-pro', 'Tiếng Anh kỹ thuật', 'bolt', 'Điện tử công suất, bài báo, thuyết trình, email']]],
    ['Luyện', [['en-review', 'Ôn tập', 'review', 'Thẻ từ tiếng Anh đến hạn'], ['en-nghe', 'Nghe chép', 'ear', 'Nghe câu thật, gõ lại từng từ'], ['en-nhai', 'Nhại theo', 'echo', 'Nói đuổi, cả video YouTube tiếng Anh'], ['en-doc', 'Đọc song ngữ', 'read', 'Một bài, hai bản Anh và Trung đối chiếu'], ['en-dau', 'Đấu từ', 'swords', 'Đua 20 từ tiếng Anh với gấu, với bạn'], ['en-test', 'Đo vốn từ', 'eye', 'Ước tính bạn biết bao nhiêu từ tiếng Anh']]],
    ['Kho của tôi', [['en-notes', 'Từ đã lưu', 'star', 'Mọi từ tiếng Anh bạn đang học']]],
    GROUPS[GROUPS.length - 1].map((x, i) => i ? x.filter(n => !['self', 'plan'].includes(n[0])) : x)
  ];
  const NAV = GROUPS.concat(GROUPS_EN).flatMap(g => g[1]);
  const TABS = { zh: [['dict', 'Tra từ', 'search'], ['home', 'Tổng quan', 'home'], ['path', 'Lộ trình', 'path'], ['review', 'Ôn tập', 'review'], ['more', 'Thêm', 'more']], en: [['en-dict', 'Tra từ', 'search'], ['en', 'Tổng quan', 'home'], ['en-path', 'Lộ trình', 'path'], ['en-review', 'Ôn tập', 'review'], ['more', 'Thêm', 'more']] };
  const LANG = 'hn-ben', SHARED = /^(prefs|me|lop|sync|offline|more)$/, isEn = r => /^en(-|$)/.test(r);
  App.lang = 'zh'; App.groups = () => App.lang === 'en' ? GROUPS_EN : GROUPS; App.GROUPS_EN = GROUPS_EN;
  // Hai bên soi gương nhau: đang ở Chủ đề thì bấm English là tới Chủ đề của bên tiếng Anh
  const PAIR = { home: 'en', path: 'en-path', topics: 'en-topics', dict: 'en-dict', review: 'en-review', doi: 'en-canh', grammar: 'en-mau', am: 'en-am', pro: 'en-pro', listen: 'en-nghe', nhai: 'en-nhai', read: 'en-doc', dau: 'en-dau', check: 'en-test', vocab: 'en-notes' }, BACK = Object.assign(Object.fromEntries(Object.entries(PAIR).map(x => [x[1], x[0]])), { 'en-bai': 'path', 'en-w': 'dict', 'en-noi': 'noi', 'en-topic': 'topics' });
  const MIRROR = Object.assign({ mau: 'en-mau', notes: 'en-notes', noi: 'en-canh', w: 'en-dict', c: 'en-dict', topic: 'en-topics', lesson: 'en-path', basic: 'en-path', trip: 'en-canh' }, PAIR);
  App.mirror = (h, to) => {
    const m = /^(en-topic|topic|en-doc|read)-(.+)$/.exec(h); if (m && isEn(h) !== (to === 'en')) return ({ 'en-topic': 'topic', topic: 'en-topic', 'en-doc': 'read', read: 'en-doc' })[m[1]] + '-' + m[2];
    if (to === 'en') return isEn(h) ? h : SHARED.test(h) ? 'en' : MIRROR[h.split('-')[0]] || 'en'; if (!isEn(h)) return SHARED.test(h) ? 'home' : h; const k = Object.keys(BACK).filter(x => h === x || h.startsWith(x + '-')).sort((a, b) => b.length - a.length)[0]; return BACK[k] || 'home';
  };
  function setLang(l) { if (l === App.lang) return; App.lang = l; C.local.set(LANG, l); document.documentElement.dataset.ben = l; paintNav(); paintToggles(); }
  // Phần chuyên ngành: người dùng có từ trước vẫn thấy; người mới thì ẩn, bật trong Cài đặt
  App.showPro = () => { const st = S.state; return st.settings.pro === true || (st.settings.pro !== false && (st.gen === 1 || Object.keys(st.lessons).some(k => k.startsWith('pe-')))); };
  const RAIL = { home: 'Tổng quan', topics: 'Chủ đề', grammar: 'Cấu trúc', rec: 'Ghi âm', viet: 'Viết chữ', pro: 'Ngành', exam: 'TOCFL', plan: 'Kế hoạch', offline: 'Ngoại tuyến', trip: 'Phiêu lưu', day: 'Đố vui', lop: 'Lớp học', me: 'Tài khoản', self: 'Tự chấm', dau: 'Đấu từ', nhai: 'Nhại', am: 'Bảng âm', hv: 'Hán Việt', 'en-dict': 'Tra từ', en: 'Tổng quan', 'en-topics': 'Chủ đề', 'en-pro': 'Kỹ thuật', 'en-doc': 'Song ngữ', 'en-test': 'Vốn từ', 'en-notes': 'Đã lưu' };
  // Lối tắt ở trang chủ: mục hay dùng lên trước
  const USED = 'hn-hay-dung'; const used = () => { try { return JSON.parse(C.local.get(USED) || '{}'); } catch (e) { return {}; } };
  const countUse = r => { if (['home', 'en', 'more', 'prefs'].includes(r) || !NAV.some(n => n[0] === r)) return; const u = used(); u[r] = (u[r] || 0) + 1; try { C.local.set(USED, JSON.stringify(u)); } catch (e) { /* bỏ qua */ } };
  App.shortcuts = l0 => { const u = used(), base = l0 || ['doi', 'trip', 'review', 'dau', 'topics', 'day', 'dict', 'noi', 'listen', 'exam', 'viet', 'vocab', 'notes', 'read', 'grammar', 'write', 'rec', 'pro', 'plan', 'errors', 'lop', 'sync', 'path']; const l = base.filter(r => NAV.some(n => n[0] === r)).sort((x, y) => (u[y] || 0) - (u[x] || 0) || base.indexOf(x) - base.indexOf(y)).slice(0, 8);
    return `<nav class="quick" aria-label="Lối tắt">${l.map(r => { const n = NAV.find(z => z[0] === r); return `<a href="#${r}" class="h-${App.hueOf(r)}">${icon(n[2])}<span>${RAIL[r] || n[1]}</span></a>`; }).join('')}</nav>`; };
  // Nhớ chỗ đang đọc: bấm Quay lại thì về đúng vị trí cũ
  const POS = 'hn-vi-tri'; let pos = {}, key = '', lastY = 0; try { pos = JSON.parse(sessionStorage.getItem(POS) || '{}'); history.scrollRestoration = 'manual'; } catch (e) { /* bỏ qua */ }
  addEventListener('scroll', () => { lastY = scrollY; }, { passive: true });
  const keep = () => { if (!key) return; pos[key] = lastY; try { const ks = Object.keys(pos); if (ks.length > 60) delete pos[ks[0]]; sessionStorage.setItem(POS, JSON.stringify(pos)); } catch (e) { /* bỏ qua */ } };
  addEventListener('pagehide', keep);
  function goTo(y) { // trang tải dữ liệu sau thì chờ đủ dài rồi mới cuộn; người dùng chạm vào thì thôi
    window.scrollTo(0, y); if (y < 50) return; const t0 = Date.now(); let stop = false; const off = () => { stop = true; }; ['wheel', 'touchstart', 'keydown'].forEach(e => addEventListener(e, off, { once: true, passive: true }));
    const at = location.hash; (function again() { if (stop || location.hash !== at || Date.now() - t0 > 2000) return; if (Math.abs(scrollY - y) > 4) window.scrollTo(0, y); else if (Date.now() - t0 > 600) return; requestAnimationFrame(again); })();
  }
  // Tiến độ từ máy khác về: chỉ các trang tổng hợp dưới đây được tự vẽ lại. Đang ở trong một bài, một từ, một bài đọc thì để yên, kẻo mất chỗ đang học
  const FRESH = /^(home|path|review|vocab|topics|doi|doi-tuan|doi-nhan|trip|listen|read|write|pro|exam|noi|plan|errors|grammar|notes|thu|me|lop(-.+)?|sync|self|day|en(-(path|canh|topics|mau|am|pro|review|notes|doc|nghe|nhai))?)?$/;
  App.busy = () => { const v = view(), f = document.activeElement; return !!v && (!FRESH.test(location.hash.slice(1)) || document.documentElement.classList.contains('focus') || !!C.Speech.job || !!$('[data-quit],.exam-top,.g-top,.ex-box,.rl-e,.wp,.learn-card,.aft,.q input:checked', v) || !!(f && v.contains(f) && f.matches('input,textarea') && f.value) || !!$('.modal-wrap') || !!$$('textarea', v).some(t => t.value)); };
  /* ---------- Giữ chỗ ----------
     Đang làm dở mà rời trang (tra một từ, bấm nhầm mục khác, lỡ tay bấm lui): cất nguyên phần đang làm, quay lại là đúng câu đó, chữ đang gõ vẫn còn.
     Bấm “Thoát” là thoát thật nên không cất. Phần nào phải nối lại tiếng hay hoạt cảnh thì đặt App.onReturn lúc bắt đầu. */
  let kept = null, shown = '', quitAt = -9e9; const ON = ['onclick', 'onchange', 'oninput', 'onsubmit', 'onkeydown'];
  const midway = v => { const t = $('#timer', v); return !!v.firstElementChild && (document.documentElement.classList.contains('focus') || !!$('[data-quit],.exam-top,.g-top,.learn-card,.q input:checked', v)) && !$('.aft,.lv-big,.rec-b.on', v) && (!t || !/^\s*(Còn|$)/.test(t.textContent)) && !/^#viet-/.test(shown); }; // trang rỗng: địa chỉ vừa bị chuyển sang trang khác, không có gì để giữ; thi thử có tính giờ thì đã có bài làm dở riêng
  document.addEventListener('click', ev => { const t = ev.target; if (t.closest('.back,[data-quit]')) { quitAt = performance.now(); App.spot.clear(); } const n = t.closest('.aft-n'); if (n && kept && n.getAttribute('href') === kept.hash) kept = null; }, true);
  /* Trang bị tải lại giữa chừng (điện thoại hay tự đóng thẻ khi chuyển sang ứng dụng khác): phần đang làm ghi lại bước của nó, mở lại là đi tiếp từ đó.
     Bấm Thoát, bấm × trên dải vàng, hoặc làm xong thì xóa. Mỗi lúc chỉ nhớ một phần. */
  const SPOT = 'hn-dang-lam';
  App.spot = {
    put(r, o) { try { C.local.set(SPOT, JSON.stringify(Object.assign({ r, t: Date.now() }, o))); } catch (e) { /* đầy bộ nhớ thì thôi */ } },
    take(r) { let x = null; try { x = JSON.parse(C.local.get(SPOT)); } catch (e) { /* hỏng thì bỏ */ } if (!x || x.r !== r || !(Date.now() - x.t < 3 * C.DAY)) return null; App.toast('Tiếp tục từ chỗ bạn đang làm dở.'); return x; },
    clear(r) { if (!r) return C.local.del(SPOT); try { if (JSON.parse(C.local.get(SPOT)).r === r) C.local.del(SPOT); } catch (e) { /* không có gì */ } }
  };
  function paintKept() {
    const b = $('#kept'); b.hidden = !kept; if (kept) $('b', b).textContent = kept.title;
  }
  App.routes = {};
  /* ---------- Mở trang nhanh ----------
     Bản web riêng chia hai phần. Phần đầu nằm ngay trong index.html, đủ cho trang chủ của người mới và trận đấu từ mở bằng link.
     Phần sau (sau-….js: hình, từ điển, đề thi, ghi âm…) tải tiếp ngay sau đó; trong lúc chờ thì window.SAU = 1. Bản claude.ai gồm một tệp nên không có bước này. */
  const EARLY = new Set(['home', 'dau', 'dau-x']), todo = []; let holding = '', lost = false;
  // Khu Tiếng Anh là phần thứ ba (en-….js), chỉ tải khi mở tới. Bản một tệp thì đã nằm sẵn trong trang
  const GOI = window.GOI || {}, packs = {};
  App.need = n => !GOI[n] ? Promise.resolve() : packs[n] || (packs[n] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = GOI[n]; s.onload = () => { GOI[n] = ''; ok(); }; s.onerror = () => { packs[n] = null; s.remove(); no(new Error('net')); }; document.head.append(s); }));
  const hold = () => {
    holding = location.hash || '#home'; App.focus(false);
    view().innerHTML = lost ? `<div class="notice warn"><b>Chưa tải xong trang.</b> Mạng chập chờn hoặc vừa có bản mới. <button type="button" class="btn sm" id="ldA">Tải lại</button></div>` : `<section class="pre" role="status">${App.bear('tea')}<h1>Đang mở…</h1><p>Lần đầu nên phải tải thêm một chút.</p><span class="load-b"><i></i></span></section>`;
    const b = $('#ldA'); if (b) b.onclick = () => location.reload();
  };
  const holdPack = at => { hold(); holding = ''; App.need('en').then(() => setTimeout(() => { if ((location.hash || '#home') === at) route('late'); }, 0), () => { if ((location.hash || '#home') !== at) return; view().innerHTML = `<div class="notice warn"><b>Chưa tải được khu Tiếng Anh.</b> ${navigator.onLine === false ? 'Máy đang không có mạng.' : 'Mạng chập chờn hoặc vừa có bản mới.'} <button type="button" class="btn sm" id="ldP">Thử lại</button></div>`; $('#ldP').onclick = () => navigator.onLine === false ? route('top') : location.reload(); }); };
  App.soon = f => { if (window.SAU) todo.push(f); else f(); }; // việc cần phần sau: làm ngay nếu đã có, không thì xếp hàng
  App.late = () => {
    window.SAU = 0; try { sessionStorage.removeItem('hn-tai-lai'); } catch (e) { /* bỏ qua */ }
    App.fillPics(); if (kept) kept.nodes.forEach(n => { if (n.querySelectorAll) App.fillPics(n); });
    paintToggles(); const at = holding; holding = ''; if (at && at === (location.hash || '#home')) route('late'); todo.splice(0).forEach(f => f());
  };
  App.lateFail = () => { // tệp phần sau không tải được: thường là vừa có bản mới nên tên tệp đã đổi, tải lại trang một lần là xong
    let n = '1'; try { n = sessionStorage.getItem('hn-tai-lai'); sessionStorage.setItem('hn-tai-lai', '1'); } catch (e) { /* bỏ qua */ } if (!n && navigator.onLine !== false) return location.reload(); lost = true; if (holding) hold(); else App.toast('Chưa tải xong trang. Hãy tải lại khi có mạng.');
  };
  /* Danh sách dài: sắp chữ có phiên âm tốn sức nhất, nên chỉ sắp ngay phần đầu (hơn một màn hình), phần sau sắp dần mỗi khung hình một ít.
     Người học thấy trang liền, bấm gì cũng nhận ngay. Gọi sau khi vẽ: App.ease(phần vừa vẽ) */
  const ROWS = '.dlist > *, .facts > *, .trips > *, .item-list > *, #mX > *, .vtable > *, .vocab-grid > *, .pair'; let easing = null;
  App.ease = root => {
    if (easing) easing(); const L = $$(ROWS, root).slice(innerWidth < 700 ? 7 : 14); if (L.length < 3) return; L.forEach(e => e.classList.add('later'));
    let id = 0, n = 6; const all = () => { cancelAnimationFrame(id); easing = null; L.splice(0).forEach(e => e.classList.remove('later')); }; easing = all;
    const step = () => { const t = performance.now(); L.splice(0, n).forEach(e => e.classList.remove('later')); void root.offsetHeight; const d = performance.now() - t; n = Math.max(4, Math.min(60, Math.round(n * (d < 5 ? 1.8 : d > 11 ? .6 : 1)))); if (L.length) id = requestAnimationFrame(step); else easing = null; };
    id = requestAnimationFrame(() => { id = requestAnimationFrame(step); }); if (document.hidden) all();
  };
  function route(how) {
    how = typeof how === 'string' ? how : ''; const y0 = scrollY; if (!how) keep();
    let h = (location.hash || '#home').slice(1) || 'home'; if (!key && h === 'home' && C.local.get(LANG) === 'en') { h = 'en'; history.replaceState(history.state, '', '#en'); } // lần trước học bên tiếng Anh thì mở lại bên đó
    let name = h, arg = ''; const me = /^(en-(?:bai|canh|topic|mau|am|pro|nghe|nhai|noi|doc|dau|dict|w))-(.+)$/.exec(h);
    const m = h.match(/^(lesson|grammar|listen|read|write|pro|w|c|topic|exam|rec|viet|lop|trip|basic|noi|doi|am|hv|dau|bo|in|nhai|mau|kho|docbai)-(.+)$/) || me; if (m) { name = m[1] + '-x'; arg = m[2]; }
    const fn = App.routes[name] || App.routes.home;
    C.Speech.stop(); trClose();
    const first = !key; if (!first && how !== 'late') $$('.modal-wrap').forEach(drop); /* lần vẽ đầu tiên, hoặc phần sau vừa tải xong: hộp “Ai đang học?” đang mở, để yên */ let isBack = false;
    const v = view(), at = location.hash || '#home', re = !how && kept && kept.hash === at ? kept : null; // re: quay lại phần đang làm dở
    if (!how && !first && at !== shown && performance.now() - quitAt > 500 && midway(v)) { const l = [App.at, S.state.last].find(x => x && '#' + x.route === shown), nav = NAV.find(n => '#' + n[0] === shown) || NAV.find(n => '#' + n[0] === shown.split('-')[0]); kept = { hash: shown, nodes: Array.from(v.childNodes), on: ON.map(k => v[k]), cls: v.className, focus: document.documentElement.classList.contains('focus'), y: lastY, title: l ? l.title : nav ? nav[1] : 'Phần đang làm', back: App.onReturn }; } else if (kept && kept.hash === at) kept = null;
    if (easing) easing(); v.replaceChildren(); ON.forEach(k => { v[k] = null; }); shown = at; App.onReturn = null;
    if (isEn(h) || (!key && SHARED.test(h) && C.local.get(LANG) === 'en')) setLang('en'); else if (!SHARED.test(h)) setLang('zh');
    const base = name.replace('-x', ''), hue = App.hueOf(base); v.style.cssText = ''; v.className = 'h-' + hue; v.dataset.h = hue; // màu riêng của từng mục
    document.body.classList.toggle('wide', name === 'rec-x'); App.focus(FOCUS.includes(name));
    if (re) { v.append(...re.nodes); ON.forEach((k, i) => { v[k] = re.on[i]; }); v.className = re.cls; App.focus(re.focus); App.onReturn = re.back; } else if (window.SAU && !EARLY.has(name)) { hold(); if (isEn(name)) App.need('en').catch(() => { }); } else if (isEn(name) && GOI.en) holdPack(at); else { holding = ''; try { fn(arg); } catch (e) { if (!window.SAU) throw e; App.miss = String(e); hold(); } }
    if (!re) App.ease(v); paintKept(); if (!how && !arg) countUse(base);
    const UP = { 'en-w': 'en-dict', 'en-bai': 'en-path', 'en-topic': 'en-topics', mau: 'grammar', bo: 'notes', in: 'viet', basic: 'path', facts: 'day', check: 'path', sync: onClaude ? 'sync' : 'me' };
    const tabOf = isEn(base) ? { en: 'en', 'en-dict': 'en-dict', 'en-w': 'en-dict', 'en-path': 'en-path', 'en-bai': 'en-path', 'en-review': 'en-review' }[base] || 'more' : { mau: 'more', dau: 'more', bo: 'dict', in: 'more', nhai: 'more', am: 'more', hv: 'more', doi: 'path', noi: 'more', self: 'more', check: 'home', me: 'more', lop: 'more', trip: 'path', basic: 'path', day: 'home', thu: 'home', facts: 'home', listen: 'more', read: 'more', write: 'more', skills: 'more', grammar: 'more', vocab: 'more', pro: 'more', errors: 'more', prefs: 'more', more: 'more', notes: 'dict', w: 'dict', c: 'dict', lesson: 'path', topics: 'more', topic: 'more', sync: 'more', exam: 'more', plan: 'more', rec: 'more', viet: 'more', offline: 'more' }[base] || base;
    $$('.nav a').forEach(a => a.classList.toggle('active', a.dataset.r === base || (base === 'lesson' && a.dataset.r === 'path') || ((base === 'w' || base === 'c') && a.dataset.r === 'dict') || (base === 'topic' && a.dataset.r === 'topics') || a.dataset.r === UP[base])); const act = $('.nav a.active'), grp = act && act.closest('.nav-g.shut'); if (grp) grp.classList.add('peek'); $$('.nav-g.peek').forEach(x => { if (x !== grp) x.classList.remove('peek'); }); if (act && act.offsetParent) { const n = $('.nav'), r = act.getBoundingClientRect(), z = n.getBoundingClientRect(); if (r.top < z.top || r.bottom > z.bottom) n.scrollTop += r.top - z.top - z.height / 2; }
    $$('.tabs a').forEach(a => a.classList.toggle('active', a.dataset.r === tabOf));
    if (how === 'keep') goTo(y0);
    else {
      let back = 0; try { const s = history.state; if (s && s.hn) { isBack = !how; key = s.hn; back = how ? 0 : pos[key] || 0; } else { key = C.uid(); history.replaceState({ hn: key }, ''); } } catch (e) { /* bỏ qua */ }
      if (name === 'rec-x' && !how) { /* trang ghi âm tự về câu đang nghe */ window.scrollTo(0, 0); } else goTo(re ? re.y : back);
    }
    if (re) { const nx = $('.step-nav.auto #nx', v); if (nx && !nx.disabled) nx.click(); if (re.back) re.back(); }
    if (!$('.modal-wrap')) view().focus({ preventScroll: true }); if (how !== 'keep' && !first) App.enter(v, how ? 0 : isBack ? -1 : arg ? 1 : 0);
  }
  // Đang trong bài: điện thoại ẩn thanh dưới cho rộng chỗ và đỡ bấm nhầm; xong bài thì hiện lại
  const FOCUS = ['lesson-x', 'trip-x', 'basic-x', 'noi-x'];
  App.focus = on => document.documentElement.classList.toggle('focus', !!on);
  App.go = r => { if (location.hash === '#' + r) route('top'); else location.hash = r; };
  App.rerender = () => route('top');

  // Nhóm mục trong menu: bấm tiêu đề để gập lại, nhớ cho lần sau
  const shut = () => { try { return JSON.parse(C.local.get('hn-gap')) || []; } catch (e) { return []; } };
  function fold(b) { const g = b.dataset.g, l = shut(), on = !l.includes(g); C.local.set('hn-gap', JSON.stringify(on ? l.concat(g) : l.filter(x => x !== g))); b.parentElement.classList.toggle('shut', on); b.setAttribute('aria-expanded', !on); }
  // Menu, thanh dưới, tên trang: vẽ lại khi đổi bên
  function paintNav() {
    const en = App.lang === 'en', sh = shut();
    $('#brand').innerHTML = en ? '<span class="seal ben-en" aria-hidden="true">En</span><span class="brand-t"><b>Học tiếng Anh</b><small>giọng Mỹ · kèm tiếng Trung</small></span>' : '<span class="seal" lang="zh-Hant-TW">華</span><span class="brand-t"><b>Học Hoa Ngữ</b><small>phồn thể · Đài Loan</small></span>'; $('#brand').href = en ? '#en' : '#home'; $('#brand').setAttribute('aria-label', en ? 'Tổng quan tiếng Anh' : 'Tổng quan tiếng Hoa');
    $('#tq').placeholder = en ? 'Tra từ: tiếng Anh, tiếng Việt, 中文' : 'Tra từ hoặc tìm bài: 漢字, pinyin, tiếng Việt';
    $$('#langSw button').forEach(b => { const on = b.dataset.lang === App.lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('.nav').innerHTML = App.groups().map(([g, l]) => `<div class="nav-g${sh.includes(g) ? ' shut' : ''}">${g ? `<button type="button" class="nav-h" data-g="${g}" aria-expanded="${!sh.includes(g)}">${g}${icon('next')}</button>` : ''}${l.map(([r, t, i]) => `<a href="#${r}" class="h-${App.hueOf(r)}${r === 'pro' ? ' pro-l' : ''}" data-r="${r}" title="${t}">${icon(i)}<span class="n-l">${t}</span><span class="n-s" aria-hidden="true">${RAIL[r] || t}</span></a>`).join('')}</div>`).join('') + `<p class="nav-foot">${en ? 'Từ điển dùng dữ liệu mở của Wiktionary, ECDICT và CMUdict. Nghĩa của từ hiếm có thể chưa hay.' : 'Mục tiêu dài hạn: TOCFL C2. Lộ trình giúp bạn tiến tới mục tiêu này, nhưng không thể bảo đảm kết quả thi.'}</p>`;
    $('.tabs').innerHTML = TABS[App.lang].map(([r, t, i]) => `<a href="#${r}" class="h-${App.hueOf(r)}" data-r="${r}">${icon(i)}<span>${t}</span></a>`).join('');
  }
  function shell() {
    document.getElementById('app').innerHTML = `
      <a class="skip" href="#view">Bỏ qua điều hướng</a>
      <header class="topbar">
        <div class="top-l"><a class="brand" id="brand" href="#home"></a><div class="lang-sw" id="langSw" role="group" aria-label="Bạn đang học"><button type="button" data-lang="zh" aria-label="Học tiếng Hoa"><span class="lg" lang="zh-Hant-TW">中文</span><span class="sm" lang="zh-Hant-TW">中</span></button><button type="button" data-lang="en" aria-label="Học tiếng Anh"><span class="lg">English</span><span class="sm">EN</span></button></div></div>
        <form class="top-search" id="topSearch" role="search"><label class="sr" for="tq">Tra từ</label><input id="tq" type="search" autocomplete="off"></form>
        <div class="top-tools">
          <button class="pill" id="annBtn" type="button" title="Đổi kiểu phiên âm"></button>
          <button class="pill" id="trBtn" type="button" title="Hiện/ẩn bản dịch"></button>
          <a class="sync" id="syncSt" href="${window.claude && window.claude.use ? '#sync' : '#me'}" title="Lưu và đồng bộ tiến độ"></a>
          ${window.claude && window.claude.use ? '' : '<button class="who-btn" id="whoBtn" type="button" title="Người học và tài khoản" aria-label="Người học và tài khoản"></button>'}
        </div>
      </header>
      <nav class="nav" aria-label="Điều hướng chính"></nav>
      <div class="kept" id="kept" hidden><button type="button" id="keptGo">${icon('back')}<span><small>Đang làm dở, quay lại</small><b></b></span></button><button type="button" class="icon-btn" id="keptX" aria-label="Bỏ, không làm tiếp">${icon('x')}</button></div>
      <main id="view" tabindex="-1"></main>
      <nav class="tabs" aria-label="Điều hướng nhanh"></nav>`; paintNav();
    $('#keptGo').addEventListener('click', () => { if (kept) location.hash = kept.hash; }); $('#keptX').addEventListener('click', () => { kept = null; App.spot.clear(); paintKept(); });
    paintToggles(); App.watchHead(view()); $('.nav').addEventListener('click', ev => { const b = ev.target.closest('.nav-h'); if (b) fold(b); });
    $('.skip').addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); view().focus(); });
    // Hai nút này chỉ đổi cách hiện, không bao giờ vẽ lại trang: đang làm bài, đang nghe, đang gõ dở vẫn y nguyên
    const unveil = () => $$('.shown,.reveal', view()).forEach(x => x.classList.remove('shown', 'reveal'));
    $('#annBtn').addEventListener('click', () => { const order = ['pinyin', 'zhuyin', 'both', 'none'], s = S.state.settings; s.ann = order[(order.indexOf(s.ann) + 1) % order.length]; unveil(); S.save(); paintToggles(); });
    // Nút Dịch: bấm là ẩn, hiện ngay như trước; dải nhỏ hiện ra bên dưới để chọn dịch ra tiếng nào, tự tắt sau vài giây
    $('#trBtn').addEventListener('click', () => { const s = S.state.settings; s.showTrans = !s.showTrans; unveil(); S.save(); paintToggles(); trMenu(); });
    $('#langSw').addEventListener('click', ev => { const b = ev.target.closest('[data-lang]'); if (!b || b.dataset.lang === App.lang) return; App.go(App.mirror((location.hash || '#home').slice(1), b.dataset.lang)); });
    $('#topSearch').addEventListener('submit', ev => { ev.preventDefault(); const q = $('#tq').value.trim(); if (!q) return; $('#tq').value = ''; if (App.lang === 'en') return App.go('en-dict-' + encodeURIComponent(q)); if (window.SAU) App.go('dict'); App.soon(() => App.topSearch(q)); });
  }
  /* Dịch ra tiếng nào. Bên tiếng Hoa: Việt, Anh. Bên tiếng Anh: Việt, Trung.
     Cài đặt: showTrans (ẩn hiện, chung hai bên); en / zh2: có dòng thứ hai không; noVi / noVi2: bỏ dòng tiếng Việt */
  const TRK = l => (l || App.lang) === 'en' ? ['zh2', 'noVi2', 'Trung'] : ['en', 'noVi', 'Anh'];
  App.trMode = (m, l) => { const s = S.state.settings, [a, b] = TRK(l); if (m) { s.showTrans = m !== 'off'; if (m !== 'off') { s[a] = m !== 'vi'; s[b] = m === 'x'; } S.save(); paintToggles(); if (s.en !== false && window.Dict && window.Dict.ready) window.Dict.loadEn(); if (App.onTrMode) App.onTrMode(); } return !s.showTrans ? 'off' : s[a] === false ? 'vi' : s[b] ? 'x' : 'vx'; };
  App.trOpts = l => { const x = TRK(l)[2]; return [['vx', 'Việt + ' + x], ['vi', 'Việt'], ['x', x], ['off', 'Ẩn']]; };
  let trT = 0; const trClose = () => { clearTimeout(trT); const m = $('#trM'); if (m) m.remove(); };
  function trMenu() {
    trClose(); const m = document.createElement('div'); m.id = 'trM'; m.className = 'tr-m'; m.setAttribute('role', 'group'); m.setAttribute('aria-label', 'Dịch ra tiếng nào');
    const draw = () => { const c = App.trMode(); m.innerHTML = `<span>Dịch ra</span>${App.trOpts().map(o => `<button type="button" data-tm="${o[0]}" class="${o[0] === c ? 'on' : ''}" aria-pressed="${o[0] === c}">${o[1]}</button>`).join('')}`; }; draw(); $('#trBtn').after(m);
    const arm = ms => { clearTimeout(trT); trT = setTimeout(trClose, ms); }; arm(4200); m.onpointerenter = () => clearTimeout(trT); m.onpointerleave = () => arm(1500); m.onclick = ev => { const b = ev.target.closest('[data-tm]'); if (!b) return; App.trMode(b.dataset.tm); draw(); arm(1300); };
  }
  document.addEventListener('pointerdown', ev => { if ($('#trM') && !ev.target.closest('#trM,#trBtn')) trClose(); }, true);
  function paintToggles() {
    const s = S.state.settings;
    const lab = { pinyin: 'Pinyin', zhuyin: 'Chú âm ㄅㄆㄇ', both: 'Pinyin + chú âm', none: 'Ẩn phiên âm' }[s.ann];
    $('#annBtn').innerHTML = `<span class="muted">Phiên âm:</span> ${lab}`;
    const mode = App.trMode(), mt = App.trOpts().find(x => x[0] === mode)[1]; $('#trBtn').innerHTML = `Dịch<span class="tr-s">: ${s.showTrans ? mt : 'ẩn'}</span>`; $('#trBtn').classList.toggle('off', !s.showTrans); $('#trBtn').setAttribute('aria-label', `Bản dịch: ${s.showTrans ? mt : 'ẩn'}`);
    document.body.classList.toggle('only-vi', mode === 'vi'); document.body.classList.toggle('only-x', mode === 'x'); $('#annBtn').hidden = App.lang === 'en' && s.zh2 === false;
    document.body.classList.toggle('hide-tr', !s.showTrans);
    ['zhuyin', 'both'].forEach(k => document.body.classList.toggle('ann-' + k, s.ann === k)); if ($('#pAnn')) $('#pAnn').value = s.ann; if ($('#pTr')) $('#pTr').checked = s.showTrans; ['zh', 'en'].forEach(l => { const e = $('#pT-' + l); if (e && s.showTrans) e.value = App.trMode('', l); });
    document.body.classList.toggle('hide-rt', s.ann === 'none'); document.body.classList.toggle('hide-en', App.lang === 'zh' && s.en === false); document.body.classList.toggle('hide-hv', s.hv === false); document.body.classList.toggle('no-pro', !App.showPro());
    const st = $('#syncSt'); if (st) { st.textContent = S.full ? 'Chưa lưu được!' : App.syncLabel ? App.syncLabel() : 'Lưu trên trình duyệt này'; st.classList.toggle('bad-t', S.full); }
  }
  App.paintToggles = paintToggles;

  addEventListener('popstate', () => { const id = (history.state || {}).box; $$('.modal-wrap').forEach(x => { if (x.dataset.box !== id) drop(x); }); });
  document.addEventListener('click', ev => { // liên kết trong hộp thoại: thay chỗ hộp thoại trong lịch sử, bấm Quay lại về đúng trang trước
    const a = ev.target.closest('.modal-wrap a[href^="#"]'); if (!a || !(history.state && history.state.box) || ev.ctrlKey || ev.metaKey) return;
    ev.preventDefault(); ev.stopPropagation(); const h = a.getAttribute('href'); $$('.modal-wrap').forEach(drop); if (h === location.hash) history.back(); else location.replace(h);
  }, true);
  // Sự kiện toàn cục
  document.addEventListener('click', ev => {
    if (document.body.classList.contains('hide-rt')) { const t = ev.target, p = t.closest('.p2') || (t.closest('.wchip') && $('.p2', t.closest('.wchip'))); if (p) p.classList.toggle('shown'); } // đang ẩn phiên âm: chạm để xem
    const s = ev.target.closest('[data-say]');
    if (s) { ev.preventDefault(); s.classList.add('playing'); (App.playEl ? App.playEl(s) : C.Speech.speak(s.dataset.say, s.dataset.rate ? +s.dataset.rate : undefined, 0, s.dataset.l)).then(ok => { s.classList.remove('playing'); if (!ok && !s.dataset.clip && !C.Speech.available(s.dataset.l)) App.toast(`Trình duyệt này chưa có giọng đọc tiếng ${s.dataset.l === 'en' ? 'Anh' : 'Hoa'}.`); }); return; }
    // Bấm lại liên kết của trang đang mở (vd: đang ôn thẻ ở #vocab) thì tải lại trang đó
    const sameLink = ev.target.closest('a[href^="#"]'); if (sameLink && sameLink.getAttribute('href') === (location.hash || '#home')) { ev.preventDefault(); route('top'); return; }
    const mb = ev.target.closest('[data-master]');
    if (mb) { ev.preventDefault(); ev.stopPropagation(); const w = mb.dataset.master; const on = !C.SRS.isMastered(w); App.setMastered([w], on); App.toast(on ? `Đã thuộc 「${w}」: từ này sẽ không vào ôn tập nữa.` : `Đã đưa 「${w}」 trở lại danh sách ôn tập.`); return; }
    const tr = ev.target.closest('.tr,.rl-vi,.rl-en'); if (tr && document.body.classList.contains('hide-tr')) { tr.classList.toggle('shown'); return; }
    const et = ev.target.closest('[lang="en"]'); if (et && !et.closest('button,a,label,input,textarea,summary,select')) { const t = App.wordAt(ev.clientX, ev.clientY); if (t) return App.enWord(t); }
    // Chạm vào chữ: đang ẩn phiên âm thì hiện phiên âm của câu trước, chạm lần nữa mới mở nghĩa của từ. Mở trong hộp nhỏ nên không rời bài đang làm
    const z = ev.target.closest('.zh'), w = ev.target.closest('.w'), hid = document.body.classList.contains('hide-rt'); if (z && hid && (!w || !z.classList.contains('reveal'))) { z.classList.toggle('reveal'); return; }
    if (w && w.dataset.w && !w.closest('button,a,label')) App.wordModal(w.dataset.w);
  });
  // Chữ tiếng Anh ở đâu cũng chạm được: tìm từ nằm đúng dưới ngón tay rồi mở thẻ nghĩa
  App.wordAt = (x, y) => {
    let n = null, o = 0; if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (p) { n = p.offsetNode; o = p.offset; } } else if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (r) { n = r.startContainer; o = r.startOffset; } }
    if (!n || n.nodeType !== 3) return ''; const re = /[A-Za-z]+(?:['’-][A-Za-z]+)*/g; let m; while ((m = re.exec(n.data))) if (o >= m.index && o <= m.index + m[0].length) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); if (Array.from(r.getClientRects()).some(b => x >= b.left - 5 && x <= b.right + 5 && y >= b.top - 4 && y <= b.bottom + 4)) return m[0]; } return '';
  };
  App.enWord = w => { const t = setTimeout(() => App.toast('Đang mở từ điển Anh…'), 350); return App.need('en').then(() => { clearTimeout(t); window.En.pop(w); }, () => { clearTimeout(t); App.toast('Chưa tải được từ điển Anh. Hãy thử lại khi có mạng.'); }); };
  document.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.matches && ev.target.matches('.w[data-w]')) App.wordModal(ev.target.dataset.w); });

  /* ---------- Tổng quan ---------- */
  const rankLv = id => window.LEVELS.findIndex(l => l.id === id);
  // Bài nên học tiếp: từ cấp hợp với kết quả kiểm tra trình độ trở lên
  App.nextLesson = () => { const st = S.state, un = window.LESSONS.filter(l => !(st.lessons[l.id] || {}).done), from = rankLv(App.levelOf()); return un.find(l => !l.pro && rankLv(l.level) >= from) || un.find(l => !l.pro) || (App.showPro() ? un[0] : null); };
  // Việc tiếp theo: bài đang dở thì học tiếp, xong rồi thì sang bài kế trong cùng mạch (nhập môn, phiêu lưu, bài học)
  App.resume = () => {
    const st = S.state, x = st.last, L1 = () => { const n = App.nextLesson(); return n && { href: 'lesson-' + n.id, t: n.title }; }, B1 = () => { const n = App.nextBasic(); return n && { href: 'basic-' + n.id, t: 'Nhập môn: ' + n.t, g: n.goal }; };
    if (!x) return { next: B1() || L1() }; const k = x.route.split('-')[0], id = x.route.slice(k.length + 1);
    if (k === 'lesson' && (st.lessons[id] || {}).done) return { was: x.title, next: L1() };
    if (k === 'basic' && App.playOf('basic:' + id)) return { was: x.title, next: B1() || L1() };
    if (k === 'doi' && App.playOf('doi:' + id)) { const s = window.DOI.scenes, n = s.find(z => !App.playOf('doi:' + z.id)); return { was: x.title, next: n ? { href: 'doi-' + n.id, t: n.t } : B1() || L1() }; }
    if (['hv', 'am', 'nhai', 'mau'].includes(k) && App.playOf(k + ':' + id)) { const n = App.nextOf(x.route); return { was: x.title, next: n && !App.playOf(n.r.replace('-', ':')) ? { href: n.r, t: n.t } : B1() || L1() }; }
    if (k === 'noi' && App.playOf('noi:' + id)) return { was: x.title, next: B1() || L1() };
    if (k === 'trip' && App.playOf('trip:' + id)) { const n = App.tripNext(); return { was: x.title, next: n ? { href: 'trip-' + n.id, t: `Đi tiếp tới ${n.place}` } : L1() }; }
    return { now: x };
  };
  // Lối sang bên tiếng Anh, đặt ở trang chủ tiếng Hoa
  App.enCard = () => { const n = Object.keys(S.state.play || {}).filter(k => k.startsWith('en:bai:')).length; return `<a class="en-go" href="#en"><span class="seal ben-en" aria-hidden="true">En</span><span><b>${n ? 'Học tiếp tiếng Anh' : 'Học thêm tiếng Anh, ngay ở đây'}</b><small>${n ? `Đã xong ${n}/21 bài` : 'Hội thoại, phát âm, tiếng Anh kỹ thuật. Câu nào cũng có tiếng Trung đi kèm'}</small></span>${icon('next')}</a>`; };
  App.routes.home = () => {
    const st = S.state, work = Object.keys(st.lessons).length || Object.keys(st.vocab).length || Object.keys(st.play || {}).length;
    const topics = window.TOPICS.filter(t => !t.pro || App.showPro()), levels = `<section class="block"><div class="row gap wrap between"><h2>Lộ trình theo cấp TOCFL</h2><a class="btn sm" href="#path">Mở bản đồ</a></div><div class="lvl-row">${window.LEVELS.map(lv => {
      const ls = window.LESSONS.filter(l => l.level === lv.id && !l.pro); const d = ls.filter(l => (st.lessons[l.id] || {}).done).length;
      return `<a class="lvl-card l-${lv.id}${ls.length && d === ls.length ? ' full' : ''}" href="#path"><span class="stn"><b>${lv.id}</b></span><b lang="zh-Hant-TW">${esc(lv.name.split(' · ')[1] || '')}</b><small>${esc(lv.name.split(' · ')[0])} · ${d}/${ls.length} bài</small><span class="meter"><i style="width:${ls.length ? d / ls.length * 100 : 0}%"></i></span></a>`;
    }).join('')}</div></section>`;
    const pics = l => `<section class="block"><div class="row gap wrap between"><h2>Từ vựng theo chủ đề có hình</h2><a class="btn sm" href="#topics">Xem tất cả ${topics.length} chủ đề</a></div><div class="topic-grid2 four">${l.map(t => App.topicCard(t)).join('')}</div></section>`;
    if (!work) { // người mới tinh: một việc duy nhất để bắt đầu, rồi mới tới phần chọn
      view().innerHTML = `${App.hero('Nói câu tiếng Hoa đầu tiên trong 1 phút', 'Gọi một ly trà sữa ở Đài Loan cùng gấu <span lang="zh-Hant-TW">阿熊</span>. Miễn phí, không cần đăng ký.', '<a class="btn sun" href="#trip-boba">Bắt đầu ngay</a><a class="btn glass" href="#check">Tôi đã biết tiếng Hoa</a>')}
        <div id="voiceNote">${speechNote()}</div>${App.whatNext()}${App.enCard()}<div class="duo">${App.dayCard()}${App.tripTease()}</div>${pics(topics.slice(0, 4))}${levels}`;
      return;
    }
    const lessonsDone = window.LESSONS.filter(l => (st.lessons[l.id] || {}).done).length;
    const introduced = window.GRAMMAR.filter(g => App.introduced(g.id)).length;
    const known = Object.keys(st.vocab).filter(w => ['known', 'mastered'].includes(C.SRS.status(w))).length;
    const learning = Object.keys(st.vocab).length;
    const dueErr = st.errors.filter(e => !e.resolved && e.due <= Date.now() && App.EX[e.ref]).length;
    const dueVoc = C.SRS.due().length;
    const next = App.nextLesson();
    const cats = {}; st.errors.filter(e => !e.resolved).forEach(e => (e.cats || []).forEach(c => { if (c !== 'note') cats[c] = (cats[c] || 0) + 1; }));
    const catList = Object.entries(cats).sort((a, b) => b[1] - a[1]);
    const maxC = catList.length ? catList[0][1] : 1;
    const days = []; for (let i = 13; i >= 0; i--) { const d = C.day(i); days.push([d, st.days[d] || 0]); }
    const maxD = Math.max(1, ...days.map(d => d[1]));
    const R = App.resume(), nx = R.next, me = (st.me || {}).name, due = dueErr + dueVoc;
    const btns = `${R.now ? `<a class="btn sun" href="#${esc(R.now.route)}">Tiếp tục học</a>` : nx ? `<a class="btn sun" href="#${nx.href}">${esc(nx.t)}</a>` : ''}${due ? `<a class="btn glass" href="#review">Ôn tập (${due})</a>` : ''}${next && R.now && R.now.route !== 'lesson-' + next.id ? `<a class="btn glass" href="#lesson-${next.id}">Bài tiếp theo: ${esc(next.title)}</a>` : ''}`;
    const dot = t => /[?!.…]$/.test(t) ? '' : '.', hi = R.now ? ['Tiếp tục từ chỗ bạn dừng lại', `Lần trước bạn đang học: <b>${esc(R.now.title)}</b>${dot(R.now.title)}`] : R.was ? [me ? `Học tiếp nào, ${esc(me)}!` : 'Học tiếp nào!', `Bạn vừa xong: <b>${esc(R.was)}</b>${dot(R.was)}${nx ? '' : ' Bạn đã học hết các bài, giờ là lúc ôn và luyện đề.'}`] : App.playOf('trip:boba') ? ['Bạn gọi được ly trà sữa đầu tiên rồi!', nx && nx.g ? `Tiếp theo: ${esc(nx.g)}` : 'Giờ vào bài học đầu tiên nhé.'] : ['Bắt đầu học tiếng Hoa Đài Loan', nx && nx.g ? `Bắt đầu từ phát âm: ${esc(nx.g)}` : 'Mỗi bài mở đầu bằng một mẩu chuyện, rồi tới cấu trúc câu, từ vựng và luyện tập.'];
    view().innerHTML = `
      ${App.hero(hi[0], hi[1], btns)}
      <div class="xp-row week" id="xpBadge">${App.weekStrip()}</div>
      <div id="clsCard"></div>
      <div class="duo">${App.doiCard()}${App.dayCard()}${App.tripTease()}</div>
      ${App.enCard()}
      ${App.selfCard()}
      ${App.shortcuts()}
      <div id="voiceNote">${speechNote()}</div>
      ${pics(topics.slice().sort((x, y) => App.topicSeen(x) - App.topicSeen(y)).slice(0, 4))}
      ${levels}
      ${App.stampBook()}
      <section class="stats">
        <div class="stat"><b>${lessonsDone}<small>/${window.LESSONS.length}</small></b><span>Bài đã hoàn thành</span></div>
        <div class="stat"><b>${introduced}<small>/${window.GRAMMAR.length}</small></b><span>Cấu trúc đã học</span></div>
        <div class="stat"><b>${known}<small>/${learning}</small></b><span>Từ đã nhớ hoặc đã thuộc / tổng số từ đang học</span></div>
        <div class="stat ${dueErr ? 'attn' : ''}"><b>${dueErr}</b><span>Câu sai cần làm lại</span></div>
      </section>
      <div class="grid2">
        <section class="panel"><h2>Lỗi thường gặp của bạn</h2>
          ${catList.length ? `<div class="bars">${catList.map(([c, n]) => `<a class="bar-row" href="#errors"><span>${Gr.CAT[c]}</span><span class="bar"><i class="cat-bg-${c}" style="width:${Math.round(n / maxC * 100)}%"></i></span><b>${n}</b></a>`).join('')}</div><a class="btn sm" href="#review">Ôn theo lỗi</a>` : '<p class="muted">Chưa có lỗi nào được ghi lại. Khi làm bài, các lỗi sẽ được nhóm theo loại ở đây để tạo bài ôn riêng.</p>'}
        </section>
        <section class="panel"><h2>Hoạt động 14 ngày</h2>
          <div class="spark" role="img" aria-label="Số hoạt động học mỗi ngày trong 14 ngày qua">${days.map(([d, n]) => `<span title="${d}: ${n} lượt"><i style="height:${Math.max(4, Math.round(n / maxD * 100))}%" class="${n ? 'on' : ''}"></i></span>`).join('')}</div>
          <p class="muted small">Mỗi cột là một ngày; cột ngoài cùng bên phải là hôm nay.</p>
        </section>
      </div>
      ${App.showPro() ? `<a class="pro-card" href="#pro">${App.picHTML ? App.picHTML('c:inverter') : ''}<span><b>Chuyên ngành: điện tử công suất</b><small>Từ vựng và cách diễn đạt kỹ thuật ở nhiều cấp, từ câu đơn giản đến báo cáo thử nghiệm.</small></span>${icon('next')}</a>` : ''}`;
    App.checkStamps(900); if (App.classCard) App.classCard();
  };

  /* ---------- Lộ trình ---------- */
  App.routes.path = () => {
    const st = S.state, left = window.LESSONS.filter(l => !(st.lessons[l.id] || {}).done), here = left.find(l => (st.lessons[l.id] || {}).max) || (Object.keys(st.lessons).length || App.levelOf() > '0' ? App.nextLesson() : null); // bài đang học dở, không có thì bài kế
    view().innerHTML = `<h1>Lộ trình học</h1>
      <p class="lead">Mỗi cấp TOCFL là một tuyến tàu, mỗi bài là một ga. Đi theo thứ tự hoặc chọn ga bất kỳ đều được.</p>
      <div class="row gap wrap">${here ? `<button type="button" class="btn primary" id="toHere">Tới ga của tôi: ${here.level} ${esc(here.title)}</button>` : ''}<a class="btn" href="#check">Kiểm tra trình độ</a><a class="btn" href="#trip">Truyện phiêu lưu</a></div>
      ${App.basicsLine()}
      ${window.LEVELS.map(lv => {
        const ls = window.LESSONS.filter(l => l.level === lv.id && (!l.pro || App.showPro()));
        const nd = ls.filter(l => (st.lessons[l.id] || {}).done).length, shut = ls.length && !ls.includes(here) && (nd === ls.length || (lv.id < App.levelOf() && !ls.some(l => (st.lessons[l.id] || {}).max && !(st.lessons[l.id] || {}).done)));
        return `<${shut ? 'details' : 'section'} class="level l-${lv.id}">${shut ? `<summary>${window.App.lvl(lv.id, 1)}<span><h2>${esc(lv.band)} · ${esc(lv.name)}</h2><small class="muted">${nd === ls.length ? `Đã xong cả ${nd} bài.` : `Bạn đã qua phần kiểm tra cấp này. Đã học ${nd}/${ls.length} bài.`}</small></span>${icon('next')}</summary>` : `<div class="level-head">${window.App.lvl(lv.id, 1)}<div><h2>${esc(lv.band)} · ${esc(lv.name)}</h2><p class="muted small">${esc(lv.desc)} Từ vựng tham khảo: ${esc(lv.vocab)}.</p></div></div>`}
        <div class="lesson-list metro">${ls.map((l, i) => lessonCard(l, st, i, l === here)).join('') || '<p class="muted small">Chưa có bài mẫu ở cấp này.</p>'}</div></${shut ? 'details' : 'section'}>`;
      }).join('')}
      <p class="muted small">Ghi chú: phân cấp dựa trên mô tả công khai của TOCFL (Band A–C, cấp 1–6). Lượng bài hiện có là bài mẫu minh họa; mục tiêu C2 cần nhiều văn bản dài và luyện tập hơn nữa.</p>`;
    const th = $('#toHere'); if (th) th.onclick = () => { const c = $('.lesson-card.here'); if (c) { c.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); c.focus({ preventScroll: true }); } };
  };
  function lessonCard(l, st, i, here) {
    const p = st.lessons[l.id] || {}; const steps = buildSteps(l).length;
    const pct = p.done ? 100 : Math.round(((p.max || 0) / steps) * 100);
    return `<a class="lesson-card l-${l.level}${p.done ? ' done' : ''}${here ? ' here' : ''}" href="#lesson-${l.id}">
      ${i === undefined ? '' : `<span class="stn"><b>${l.level}</b><i>${String(i + 1).padStart(2, '0')}</i></span>`}${p.done ? '<span class="seal-ok" lang="zh-Hant-TW" aria-hidden="true">完成</span>' : ''}
      <div class="lc-top">${i === undefined ? App.lvl(l.level) : ''}${here ? '<span class="tag here-t">Bạn đang ở ga này</span>' : ''}${l.pro ? '<span class="tag pro">Chuyên ngành</span>' : ''}${p.done ? '<span class="tag ok">Đã xong</span>' : pct ? `<span class="tag">${pct}%</span>` : ''}</div>
      <h3>${esc(l.title)}</h3><p class="small muted">${esc(l.goal)}</p>
      <div class="lc-s">${l.structures.map(s => `<span class="chip mini" lang="zh-Hant-TW">${esc(G(s).zh)}</span>`).join('')}</div>
      <span class="meter"><i style="width:${pct}%"></i></span></a>`;
  }
  App.lessonCard = lessonCard;

  /* ---------- Bài học ---------- */
  function buildSteps(l) {
    const s = window.HOOKS[l.id] ? [{ t: 'hook' }] : [];
    l.structures.forEach(id => { s.push({ t: 'intro', s: id }, { t: 'breakdown', s: id }, { t: 'examples', s: id }); });
    s.push({ t: 'vocab' }, { t: 'warm' });
    l.order.forEach((o, k) => s.push({ t: 'order', k, s: o.s }));
    l.type.forEach((o, k) => s.push({ t: 'type', k, s: o.s }));
    s.push({ t: 'create' }, { t: 'summary' });
    return s;
  }
  App.buildSteps = buildSteps;
  const STEP_LABEL = { hook: 'Nghe chuyện', warm: 'Kiểm nhanh', intro: 'Cấu trúc', breakdown: 'Phân tích', examples: 'Ví dụ', vocab: 'Từ vựng', order: 'Ghép câu', type: 'Gõ câu', create: 'Tự đặt câu', summary: 'Tổng kết' };

  App.routes['lesson-x'] = id => {
    const l = L(id); if (!l) return App.go('path');
    const steps = buildSteps(l);
    const p = S.state.lessons[id] = S.state.lessons[id] || { step: 0, max: 0, results: {}, errors: [], v: 2 };
    if (!p.v) { const k = 3 * l.structures.length, f = i => i > k ? i + 2 : i + 1; if (p.max) { p.max = f(p.max); p.step = p.step ? f(p.step) : 0; } p.v = 2; } // bài học dở từ trước khi có phần nghe chuyện và kiểm nhanh: giữ đúng chỗ đang học
    if (p.step >= steps.length) p.step = 0;
    App.setLast('lesson-' + id, `${l.level} · ${l.title}`); view().classList.add('l-' + l.level);
    let cur = p.step;
    function canGo(i) { return i <= (p.max || 0); }
    function render() {
      const s = steps[cur];
      view().innerHTML = `
        <div class="lesson-head"><a class="back" href="#path">${icon('back')} Lộ trình</a><div>${window.App.lvl(l.level)} <b>${esc(l.title)}</b></div></div>
        <ol class="stepper" aria-label="Các bước của bài">${steps.map((x, i) => `<li><button type="button" class="${i === cur ? 'cur' : ''} ${i < (p.max || 0) || p.done ? 'seen' : ''}" data-step="${i}" ${canGo(i) || p.done ? '' : 'disabled'} title="${STEP_LABEL[x.t]}${x.k !== undefined ? ' ' + (x.k + 1) : ''}"><span class="sr">${STEP_LABEL[x.t]}</span></button></li>`).join('')}</ol>
        <p class="step-label">Bước ${cur + 1}/${steps.length}: <b>${STEP_LABEL[s.t]}${s.k !== undefined ? ' ' + (s.k + 1) : ''}</b>${s.s && s.t !== 'intro' && s.t !== 'breakdown' && s.t !== 'examples' ? ` · <button class="linkish" data-show-s="${s.s}">Xem lại cấu trúc ${esc(G(s.s).zh)}</button>` : ''}</p>
        <section class="step" id="stepBody"></section>
        ${s.t === 'summary' ? App.after('lesson-' + id) : `<div class="step-nav"><button class="btn ghost" data-nav="prev" ${cur === 0 ? 'disabled' : ''}>${icon('back')} Bước trước</button><button class="btn primary" data-nav="next">Tiếp tục ${icon('next')}</button></div>`}`;
      const body = $('#stepBody'); App.focus(s.t !== 'summary');
      STEP[s.t](body, s, l, p, unlockNext);
      const nextBtn = $('[data-nav="next"]');
      if (nextBtn && !(cur < (p.max || 0) || p.done || s.free)) nextBtn.disabled = !s.unlocked;
    }
    function unlockNext() { const s = steps[cur]; s.unlocked = true; const nb = $('[data-nav="next"]'); if (nb) nb.disabled = false; }
    function move(i) {
      if (i < 0 || i >= steps.length) return; const dir = i < cur ? -1 : 1;
      const s = steps[cur];
      if (i > cur) {
        if (['intro', 'breakdown', 'vocab'].includes(s.t)) s.unlocked = true;
        if (s.t === 'examples') App.markIntroduced(s.s);
        if (s.t === 'vocab') l.vocab.forEach(v => C.SRS.card(v[0]));
      }
      cur = i; p.step = i; p.max = Math.max(p.max || 0, i); if (App.markDaily) App.markDaily('lesson'); S.save(); render(); window.scrollTo(0, 0); App.enter($('#stepBody'), dir);
    }
    view().onclick = ev => {
      const n = ev.target.closest('[data-nav]'); if (n) { move(cur + (n.dataset.nav === 'next' ? 1 : -1)); return; }
      const st = ev.target.closest('[data-step]'); if (st) { move(+st.dataset.step); return; }
      const ss = ev.target.closest('[data-show-s]'); if (ss) App.showStructure(ss.dataset.showS);
    };
    App.lessonMove = move;
    render();
  };

  const STEP = {
    hook(body, s, l, p, unlock) {
      const h = window.HOOKS[l.id]; s.unlocked = true; unlock(); let k = 0;
      body.innerHTML = `<div class="hook"><div class="stg-p">${App.scene(h.scene)}<div class="stg-b">${App.bear('tea')}</div><div class="stg-n">${App.npc(h.npc)}</div></div><div class="hook-c"><p class="muted small">Nghe một mẩu chuyện trước, chưa hiểu hết cũng không sao. Cả bài khoảng ${Math.round(buildSteps(l).length * .8 / 5) * 5} phút, nghỉ giữa chừng thì lần sau học tiếp từ chỗ đó.</p><div class="hook-l" aria-live="polite"></div><div class="hook-q"></div></div></div>`;
      const box = $('.hook-l', body), q = $('.hook-q', body), more = () => {
        const x = h.l[k++]; $('.stg-n', body).classList.toggle('dim', x[0] !== 'n'); $('.stg-b', body).classList.toggle('dim', x[0] === 'n'); box.insertAdjacentHTML('beforeend', App.bubble(x[0], h.npc, x[1], x[2])); if (k > 1) { App.enter(box.lastElementChild, 0); App.reveal(box.lastElementChild); if (C.Speech.available()) C.Speech.speak(x[1]); }
        if (k < h.l.length) { q.innerHTML = `<div class="stg-x"><button class="btn" id="hkN">Câu tiếp ${icon('next')}</button></div>`; $('#hkN', q).onclick = more; return; }
        const ops = C.shuffle(h.q.slice(1)); q.innerHTML = `<p class="ask">${esc(h.q[0]).replace(/阿熊|小美/g, m => `<span lang="zh-Hant-TW">${m}</span>`)}</p><div class="picks short">${ops.map((o, i) => `<button type="button" class="pk" data-n="${i}"><span>${esc(o)}</span></button>`).join('')}</div>`; App.hold(); App.reveal(q);
      };
      body.onclick = ev => { const b = ev.target.closest('.pk'); if (!b || b.disabled) return; const ok = b.textContent === h.q[1]; b.classList.add(ok ? 'yes' : 'no'); if (ok) { $$('.pk', q).forEach(z => { z.disabled = true; }); $('.stg-b', body).innerHTML = App.bear('yay'); if (!p.hk) { p.hk = 1; App.addXP(3, body); } } else b.disabled = true; };
      more();
    },
    warm(body, s, l, p, unlock) {
      const ws = l.vocab.map(v => v[0]).filter(w => (C.lookup(w) || {}).vi), vi = w => App.mean(w, C.lookup(w).vi), pick = C.shuffle(ws).slice(0, 5), voice = C.Speech.available(); if (p.wq) { s.unlocked = true; unlock(); }
      if (ws.length < 4) { s.unlocked = true; unlock(); body.innerHTML = '<p>Bài này ít từ, mời bạn sang bước sau.</p>'; return; }
      App.quickQuiz(body, pick.map((w, i) => { const e = C.lookup(w), other = App.decoys(w, ws, 3), why = `<b lang="zh-Hant-TW">${esc(w)}</b> <span class="d-py">${esc(e.py)}</span> · ${esc(vi(w))}`;
        return i % 2 ? { ask: 'Chọn chữ cho nghĩa này', html: `<p class="q-vi center-t">${esc(vi(w))}</p>`, after: w, why, ops: [w].concat(other).map((x, j) => ({ ok: !j, h: `<span class="pk-z" lang="zh-Hant-TW">${esc(x)}</span>` })) }
          : { ask: voice ? 'Nghe và chọn nghĩa' : 'Chữ này nghĩa là gì?', say: voice ? w : '', html: voice ? `<div class="center-t"><button type="button" class="btn primary big-play" data-say="${esc(w)}">${icon('play')} Nghe lại</button></div>` : `<p class="q-zh" lang="zh-Hant-TW">${esc(w)}</p>`, why, ops: [w].concat(other).map((x, j) => ({ ok: !j, t: vi(x) })) }; }),
        (ok, all) => { s.unlocked = true; unlock(); if (!p.wq) { p.wq = 1; App.addXP(ok * 2, body); } S.save(); body.innerHTML = `${App.finish(ok >= 3, `Đúng ${ok}/${all}`, ok === all ? 'Bạn nhớ hết rồi. Sang phần ghép câu thôi!' : 'Từ nào quên cứ quay lại bước Từ vựng xem thêm.')}`; App.enter(body, 1); });
    },
    intro(body, s, l, p, unlock) {
      const g = G(s.s); s.unlocked = true; unlock();
      body.innerHTML = `<div class="s-head">${window.App.lvl(g.level)}<h2>${esc(g.name)}</h2><div class="s-zh big" lang="zh-Hant-TW">${esc(g.zh)}</div></div>
        <div class="panel flat"><h4>Dùng để làm gì?</h4><p class="lead">${esc(g.purpose)}</p><h4>Khi nào dùng?</h4><ul>${g.when.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div>
        <h4>Công thức</h4>${App.formulaHTML(g)}
        <div class="callouts"><div class="callout"><h5>So với tiếng Việt</h5><p>${esc(g.compareVi)}</p></div><div class="callout tw"><h5>Cách dùng ở Đài Loan</h5><p>${esc(g.taiwan)}</p></div>${App.gramReal(g.id)}</div>
        <div class="memo"><b>Mẹo nhớ:</b> ${esc(g.memo)}</div>`;
    },
    breakdown(body, s, l, p, unlock) {
      const g = G(s.s); let shown = 1; const n = g.breakdown.parts.length;
      function draw() {
        body.innerHTML = `<h2>Phân tích câu mẫu</h2><p class="muted">Bấm “Hiện phần tiếp theo” để xem từng thành phần và vai trò của nó.</p>
          <div class="bd-wrap">${App.breakdownHTML(g, shown)} ${App.say(g.breakdown.zh)} ${App.saySlow(g.breakdown.zh)}</div>
          <ol class="bd-steps">${g.breakdown.parts.slice(0, shown).map(([t, r, note]) => `<li><span class="chip role-${window.ROLES[r].c}"><small>${esc(window.ROLES[r].vi)}</small><b lang="zh-Hant-TW">${esc(t)}</b></span><p>${esc(note)}</p></li>`).join('')}</ol>
          ${shown < n ? '<button class="btn" data-more>Hiện phần tiếp theo</button>' : App.tr(g.breakdown.vi) + `<h4>Lỗi hay gặp</h4><ul class="pitfalls">${g.pitfalls.map(x => `<li lang="zh-Hant-TW">${esc(x)}</li>`).join('')}</ul>`}`;
        if (shown >= n) { s.unlocked = true; unlock(); }
      }
      draw();
      body.onclick = ev => { if (ev.target.closest('[data-more]')) { shown++; draw(); } else { const b = ev.target.closest('[data-bd]'); if (b && +b.dataset.bd >= shown) { shown = +b.dataset.bd + 1; draw(); } } };
    },
    examples(body, s, l, p, unlock) {
      const g = G(s.s); s.unlocked = true; unlock();
      const groups = [1, 2, 3].map(lv => [lv, g.examples.filter(e => e.lv === lv)]).filter(x => x[1].length);
      body.innerHTML = `<h2>Ví dụ từ dễ đến khó</h2><p class="muted">Nghe từng câu, che bản dịch (nút “Dịch” ở trên) để tự kiểm tra.</p>
        ${groups.map(([lv, ex]) => `<h4>${['', 'Đơn giản', 'Trung bình', 'Nâng cao'][lv]}</h4><div class="ex-list">${ex.map(e => App.exampleRow(e)).join('')}</div>`).join('')}
        <div class="notice">Sau bước này cấu trúc <b lang="zh-Hant-TW">${esc(g.zh)}</b> được tính là đã học, và các bài ghép câu, gõ câu với cấu trúc này sẽ mở ra.</div>`;
    },
    vocab(body, s, l, p, unlock) {
      s.unlocked = true; unlock();
      let hide = false; try { hide = C.local.get('tocfl-tw-hide-mastered') === '1'; } catch (e) { /* bỏ qua */ }
      const words = l.vocab.map(v => v[0]);
      const draw = () => {
        const n = words.filter(w => C.SRS.isMastered(w)).length;
        body.innerHTML = `<h2>Từ vựng của bài</h2>
          <p class="muted">Các từ chưa thuộc sẽ được thêm vào thẻ ôn tập khi bạn bấm Tiếp tục. Từ nào đã thuộc, bấm “Đánh dấu đã thuộc” để bỏ qua: từ đó sẽ không xuất hiện trong ôn tập nữa.</p>
          <div class="row gap wrap vocab-tools"><span class="small"><b>${n}/${words.length}</b> từ đã thuộc</span>
            <button class="btn sm" data-all="1" ${n === words.length ? 'disabled' : ''}>Tôi đã thuộc cả bài</button>
            ${n ? `<button class="btn sm ghost" data-all="0">Bỏ đánh dấu cả bài</button><label class="check small"><input type="checkbox" id="hideM" ${hide ? 'checked' : ''}> Ẩn từ đã thuộc</label>` : ''}</div>
          ${n === words.length ? '<div class="notice">Bạn đã thuộc toàn bộ từ của bài. Có thể bấm Tiếp tục để sang phần luyện câu.</div>' : ''}
          <div class="vocab-grid${hide ? ' hide-mastered' : ''}">${l.vocab.map(v => App.vocabCard(v[0], v[1], v[2], v[3])).join('')}</div>`;
      };
      draw();
      body.onclick = ev => { const b = ev.target.closest('[data-all]'); if (b) { App.setMastered(words, b.dataset.all === '1'); draw(); } };
      body.onchange = ev => { if (ev.target.id === 'hideM') { hide = ev.target.checked; try { C.local.set('tocfl-tw-hide-mastered', hide ? '1' : '0'); } catch (e) { /* bỏ qua */ } $('.vocab-grid', body).classList.toggle('hide-mastered', hide); } };
      App.onMasterChange = () => { if (document.body.contains(body)) draw(); };
    },
    order(body, s, l, p, unlock) {
      const ex = l.order[s.k]; const id = `${l.id}:o${s.k}`;
      const prev = p.results[id];
      const hint = App.hintLevel(ex.s, s.k);
      body.innerHTML = `<div class="ex-box"></div>${hintBadge(hint)}`;
      App.mountOrder($('.ex-box', body), ex, {
        hint,
        onResult(ok, res, hintUsed, tries, user) {
          App.exResult(id, ok);
          if (tries === 1) App.recordAttempt(ex.s, ok, hintUsed);
          if (!ok && tries === 1) { App.logError({ kind: 'order', ref: id, sid: ex.s, lesson: l.id, user, correct: res.target.join(''), cats: res.cats, msgs: res.issues.map(i => i.msg) }); p.errors = (p.errors || []).concat(id); }
          if (ok) { p.results[id] = p.results[id] || (tries === 1 ? 'ok' : 'retry'); s.unlocked = true; unlock(); if (tries === 1 && App.addXP) App.addXP(10, body); }
          S.save();
        },
        onReveal() { p.results[id] = p.results[id] || 'shown'; s.unlocked = true; unlock(); S.save(); }
      });
      if (prev) { s.unlocked = true; unlock(); }
    },
    type(body, s, l, p, unlock) {
      const ex = l.type[s.k]; const id = `${l.id}:t${s.k}`;
      const hint = App.hintLevel(ex.s, s.k);
      body.innerHTML = `<div class="ex-box"></div>${hintBadge(hint)}`;
      App.mountTyping($('.ex-box', body), ex, {
        hint,
        onResult(ok, res, hintUsed, tries, user) {
          App.exResult(id, ok);
          if (tries === 1) App.recordAttempt(ex.s, ok, hintUsed);
          if (!ok && tries === 1) { App.logError({ kind: 'type', ref: id, sid: ex.s, lesson: l.id, user, correct: res.answer, cats: res.cats, msgs: res.issues.map(i => i.msg) }); p.errors = (p.errors || []).concat(id); }
          if (ok) { p.results[id] = p.results[id] || (tries === 1 ? 'ok' : 'retry'); s.unlocked = true; unlock(); if (tries === 1 && App.addXP) App.addXP(10, body); if (res.cats.includes('tone')) App.logError({ kind: 'tone', ref: id + ':tone', sid: ex.s, lesson: l.id, user, correct: res.answer, cats: ['tone'], msgs: res.issues.map(i => i.msg) }); }
          S.save();
        },
        onReveal() { p.results[id] = p.results[id] || 'shown'; s.unlocked = true; unlock(); S.save(); }
      });
      if (p.results[id]) { s.unlocked = true; unlock(); }
    },
    create(body, s, l, p, unlock) {
      const names = l.structures.map(id => `<span lang="zh-Hant-TW">${esc(G(id).zh)}</span>`).join(' và ');
      body.innerHTML = `<h2>Tự đặt câu mới</h2>
        <p class="lead">${esc(l.create.prompt)}</p>
        <p class="muted small">Hãy tự viết, không nhìn lại ví dụ. Bạn có thể dùng bộ gõ pinyin bên dưới hoặc bộ gõ tiếng Hoa của máy. Cấu trúc cần dùng: ${names}.</p>
        <label class="sr" for="createIn">Câu của bạn</label>
        <textarea id="createIn" class="zh-input area" lang="zh-Hant-TW" rows="3" placeholder="Viết 1–2 câu, cuối câu gõ 。 hoặc ？"></textarea>
        <div class="row gap wrap"><button class="btn primary" data-act="check">Kiểm tra</button><button class="btn ai-only" data-act="ai" ${Gr.AI.mode() ? '' : 'hidden'}>Nhờ Claude chữa</button><button class="btn ghost" data-act="structure">Xem lại cấu trúc</button></div>
        <div class="feedback" aria-live="polite"></div>
        <div class="models" hidden><h4>Câu tham khảo</h4>${l.create.models.map(m => `<div class="ex-row"><div class="ex-main">${App.zh(m)}</div><div class="ex-act">${App.say(m)}</div></div>`).join('')}
          <div class="selfcheck"><h4>Tự đánh giá</h4><label><input type="checkbox" class="sc"> Câu của tôi đúng công thức đã học</label><label><input type="checkbox" class="sc"> Tôi tự nghĩ nội dung, không chép ví dụ</label><label><input type="checkbox" class="sc"> Tôi đọc to câu của mình được</label></div></div>`;
      const ta = $('#createIn', body); App.mountIME(ta, {});
      const prev = (S.state.created || []).filter(c => c.lesson === l.id).slice(-1)[0];
      if (prev) { ta.value = prev.text; s.unlocked = true; unlock(); }
      body.onclick = async ev => {
        const a = ev.target.closest('[data-act]'); if (!a) return;
        if (a.dataset.act === 'structure') return App.showStructure(l.structures[0]);
        const text = ta.value.trim(); const fb = $('.feedback', body);
        if (!text) { fb.innerHTML = '<div class="fb info">Hãy viết ít nhất một câu.</div>'; App.reveal(fb); return; }
        if (a.dataset.act === 'check') {
          const sentences = C.cut(text);
          const results = sentences.map(se => ({ se, r: Gr.checkFree(se, l.structures, l.create.models) }));
          const used = new Set(results.flatMap(x => x.r.passed.map(g => g.id))), rest = l.structures.filter(id => !used.has(id));
          if (!used.size) results.forEach(x => { x.r.issues = x.r.miss.concat(x.r.issues); });
          fb.innerHTML = results.map(({ se, r }) => {
            const errs = r.issues.filter(i => i.cat !== 'note');
            return `<div class="fb ${errs.length ? 'bad' : 'ok'}">${icon(errs.length ? 'x' : 'check')}<div>${App.zh(se)}
              ${r.passed.length ? `<p class="small">Đã dùng đúng khung: ${r.passed.map(g => `<b lang="zh-Hant-TW">${esc(g.zh)}</b>`).join(', ')}.</p>` : ''}
              ${r.issues.length ? `<ul class="issues">${r.issues.map(i => `<li><span class="cat cat-${i.cat}">${esc(Gr.CAT[i.cat])}</span> ${esc(i.msg)}</li>`).join('')}</ul>` : '<p class="small">Không phát hiện lỗi theo các quy tắc tự động.</p>'}
              ${r.unknown.length ? `<p class="small muted">Có từ ngoài từ điển khóa học (${r.unknown.map(esc).join('、')}), nên phần chấm tự động chỉ kiểm tra cấu trúc và các lỗi thường gặp. ${Gr.AI.mode() ? 'Bấm “Nhờ Claude chữa” để được chấm kỹ hơn.' : ''}</p>` : ''}</div></div>`;
          }).join('') + (used.size && rest.length ? `<div class="fb info"><div>Bài này còn cấu trúc ${rest.map(id => `<b lang="zh-Hant-TW">${esc(G(id).zh)}</b>`).join(', ')}. Hãy thử viết thêm một câu với cấu trúc đó.</div></div>` : '') + `<p class="muted small">Bộ chấm tự động kiểm tra khung cấu trúc và các lỗi phổ biến của người Việt; nó không thay được giáo viên. ${Gr.AI.mode() ? '' : 'Muốn chấm kỹ về độ tự nhiên, hãy bật chức năng AI trong Cài đặt.'}</p>`;
          const anyErr = results.some(x => x.r.issues.some(i => i.cat !== 'note'));
          (used.size ? l.structures.filter(id => used.has(id)) : l.structures).forEach(sid => App.recordAttempt(sid, !anyErr, false));
          if (anyErr) App.logError({ kind: 'free', ref: 'free:' + l.id + ':' + C.uid(), sid: l.structures[0], lesson: l.id, user: text, correct: '', cats: Array.from(new Set(results.flatMap(x => x.r.issues.map(i => i.cat)).filter(c => c !== 'note'))), msgs: results.flatMap(x => x.r.issues.map(i => i.msg)) });
          S.state.created = (S.state.created || []).concat({ lesson: l.id, s: l.structures, text, t: Date.now(), ok: !anyErr }).slice(-200);
          S.save(); $('.models', body).hidden = false; s.unlocked = true; unlock(); App.reveal(fb);
        } else if (a.dataset.act === 'ai') {
          App.aiReview(fb, { text, task: l.create.prompt, level: l.level, kind: 'câu', structures: l.structures.map(id => G(id).zh).join(', ') });
          $('.models', body).hidden = false; s.unlocked = true; unlock();
        }
      };
    },
    summary(body, s, l, p) {
      body.onclick = ev => { const b = ev.target.closest('[data-how]'); if (!b) return; $$('[data-how]', body).forEach(x => x.classList.toggle('yes', x === b)); $('.how-r', body).innerHTML = App.onHow(l, p, +b.dataset.how); };
      const fresh = !p.done; p.done = true; p.doneAt = p.doneAt || Date.now(); S.save();
      const ids = l.order.map((o, k) => `${l.id}:o${k}`).concat(l.type.map((o, k) => `${l.id}:t${k}`));
      const okFirst = ids.filter(id => p.results[id] === 'ok').length;
      const errs = S.state.errors.filter(e => e.lesson === l.id && !e.resolved);
      const cats = {}; errs.forEach(e => (e.cats || []).forEach(c => { if (c !== 'note') cats[c] = (cats[c] || 0) + 1; }));
      body.innerHTML = `${App.finish(true, 'Xong bài: ' + esc(l.title))}
        <div class="stats"><div class="stat"><b>${okFirst}<small>/${ids.length}</small></b><span>Đúng ngay lần đầu</span></div>${l.structures.map(id => `<div class="stat"><b>${App.mastery(id)}%</b><span lang="zh-Hant-TW">${esc(G(id).zh)}</span></div>`).join('')}</div>
        ${Object.keys(cats).length ? `<h4>Lỗi trong bài này</h4><div class="chips">${Object.entries(cats).map(([c, n]) => `<span class="cat cat-${c}">${Gr.CAT[c]}: ${n}</span>`).join('')}</div><p class="muted small">Các câu sai đã được lưu vào Sổ lỗi và sẽ xuất hiện trong buổi ôn tập.</p>` : ids.some(id => !p.results[id]) ? `<p>Còn ${ids.filter(id => !p.results[id]).length} câu chưa làm. Chạm vào các vạch ở đầu trang để quay lại làm nốt.</p>` : okFirst < ids.length ? '<p>Mấy câu từng sai trong bài này bạn đã sửa được hết.</p>' : '<p>Bạn không mắc lỗi nào ở lần làm đầu tiên. Rất tốt!</p>'}
        ${App.askHow(l, p)}
        <div class="row gap wrap">${errs.length ? `<a class="btn" href="#review">Ôn lại lỗi của bài (${errs.length})</a>` : ''}<a class="btn" href="#noi-lesson-${l.id}">${icon('mic')} Luyện nói câu của bài</a></div>
        ${App.doiAfter ? App.doiAfter(l.id) : ''}`;
      if (fresh) { App.party(); App.checkStamps(1200); }
    }
  };
  function hintBadge(h) { return `<p class="muted small hint-lv">Mức gợi ý: ${['không gợi ý', 'gợi ý khi cần', 'có khung câu', 'đầy đủ'][h]}. Gợi ý giảm dần khi bạn làm đúng nhiều hơn.</p>`; }

  App.vocabCard = (w, ex, exVi, note) => {
    const e = C.lookup(w) || { py: '', vi: '' };
    const tw = window.CHECKS.MAINLAND.find(m => m[1] === w || m[1].split(' / ').includes(w));
    return `<div class="vcard${C.SRS.isMastered(w) ? ' mastered' : ''}" data-w="${esc(w)}">${App.pic ? App.pic(w, 'md') : ''}<div class="v-top"><span class="v-w" lang="zh-Hant-TW">${esc(w)}</span>${App.say(w)}</div>
      <div class="v-py">${esc(e.py)} <span class="zy" lang="zh-Hant-TW">${esc(C.toZhuyin(e.py))}</span></div>${App.hvTag(w)}<div class="v-vi">${esc(e.vi)}</div>${App.en(w)}
      ${ex ? `<div class="v-ex">${App.zh(ex)}${App.tr(exVi)}</div>` : ''}${note ? `<p class="v-note">${esc(note)}</p>` : ''}${tw ? `<p class="v-note tw">Đài Loan: <b lang="zh-Hant-TW">${esc(tw[1])}</b> · Đại lục: <span lang="zh-Hant-TW">${esc(tw[0])}</span></p>` : ''}<div class="v-foot">${App.masterBtn(w, true)}</div></div>`;
  };

  /* ---------- AI chữa bài ---------- */
  App.aiReview = async (fb, o, onDone) => {
    const holder = document.createElement('div'); holder.className = 'ai-box'; holder.innerHTML = `<p class="muted">Claude đang chữa bài…</p>`;
    fb.appendChild(holder); App.reveal(holder);
    try {
      const r = await Gr.AI.review(o);
      holder.innerHTML = App.renderAI(o.text, r); App.reveal(holder);
      if (r.edits.length) App.logError({ kind: 'ai', ref: 'ai:' + C.uid(), sid: '', lesson: '', user: o.text, correct: r.corrected, cats: Array.from(new Set(r.edits.map(e => e.category))), msgs: r.edits.map(e => `${e.original} → ${e.corrected}: ${e.explain}`) });
      onDone && onDone(r);
    } catch (e) {
      holder.innerHTML = `<div class="fb info">Không gọi được Claude (${esc(e.message === 'no-ai' ? 'chưa bật' : e.code || e.message || 'lỗi')}). Phần chấm theo quy tắc ở trên vẫn dùng được.</div>`;
    }
  };
  App.renderAI = (text, r) => {
    let marked = esc(text);
    r.edits.forEach((e, i) => { const o = esc(e.original); if (o && marked.includes(o)) marked = marked.replace(o, `<mark class="m-${esc(e.category)}" title="${esc(e.explain)}">${o}<sup>${i + 1}</sup></mark>`); });
    const sc = r.scores || {}; const names = { grammar: 'Ngữ pháp', word: 'Chọn từ', order: 'Trật tự câu', natural: 'Độ tự nhiên', register: 'Hợp ngữ cảnh' };
    return `<div class="ai-res"><h4>Claude chữa bài <span class="muted small ai-label">${esc(Gr.AI.label())}</span></h4>
      <div class="scores">${Object.keys(names).map(k => `<span class="score"><small>${names[k]}</small><b>${sc[k] ?? '–'}<small>/5</small></b></span>`).join('')}</div>
      <p>${esc(r.overall)}</p>
      <div class="orig"><span class="muted small">Bài gốc (phần cần sửa được đánh dấu)</span><p class="zh-line" lang="zh-Hant-TW">${marked}</p></div>
      ${r.edits.length ? `<ol class="edits">${r.edits.map(e => `<li><span class="cat cat-${esc(e.category)}">${esc(Gr.CAT[e.category] || e.category)}</span> <s lang="zh-Hant-TW">${esc(e.original)}</s> → <b lang="zh-Hant-TW">${esc(e.corrected)}</b><p class="small">${esc(e.explain)}</p>${e.tip ? `<p class="small memo">Mẹo: ${esc(e.tip)}</p>` : ''}</li>`).join('')}</ol>` : '<p>Không có lỗi cần sửa.</p>'}
      ${r.corrected ? `<div class="corr"><span class="muted small">Bản đã sửa</span>${App.zh(r.corrected)} ${App.say(r.corrected)}</div>` : ''}</div>`;
  };

  /* ---------- Khởi động ---------- */
  App.start = () => {
    C.loadLexicon(window.LEXICON_TEXT);
    if (App.initTopics) App.initTopics();
    S.load();
    shell();
    C.Speech.init();
    Gr.AI.init();
    let old = false; // tab khác vừa học: khi quay lại tab này thì vẽ lại trang cho đúng tiến độ
    S.listeners.push(kind => {
      paintToggles(); if (kind === 'remote' && !App.busy()) route('keep'); if (kind === 'tab') old = true;
      if (kind === 'full' && S.full) App.modal('<p>Bộ nhớ của trình duyệt đã đầy, hoặc bạn đang mở ở chế độ ẩn danh, nên <b>tiến độ từ lúc này chưa lưu được</b>.</p><ol><li>Đừng đóng trang này vội.</li><li>Mở <a href="#sync">Đồng bộ và sao lưu</a>, tải tệp sao lưu về máy.</li><li>Xóa bớt bản ghi âm cũ ở mục Học từ ghi âm, hoặc dữ liệu trang web khác trong trình duyệt. Trang tự lưu lại ngay khi có chỗ.</li></ol>', { title: 'Chưa lưu được tiến độ' });
    });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && old) { old = false; if (!App.busy()) route('keep'); } });
    if (App.startAccount) App.startAccount();
    S.connectRemote().then(() => { if (App.startSync) App.startSync(); });
    // Bấm nhiều mục liên tiếp trong một khung hình: chỉ vẽ trang cuối cùng
    // (máy đang bận vẽ thì tín hiệu khung hình có thể đến trễ, nên chờ tối đa 20 ms)
    let due = 0, dueT = 0; const go = () => { cancelAnimationFrame(due); clearTimeout(dueT); due = dueT = 0; route(); }; window.addEventListener('hashchange', () => { if (dueT) return; due = requestAnimationFrame(go); dueT = setTimeout(go, 20); });
    // Phím “/” hoặc Ctrl+K: tra từ từ bất kỳ trang nào
    document.addEventListener('keydown', ev => {
      if (!(ev.key === '/' && !ev.target.closest('input,textarea,select')) && !((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k')) return;
      ev.preventDefault(); const t = $('#dq') || $('#eq') || ($('#tq').offsetParent ? $('#tq') : null); if (t) { t.focus(); t.select(); } else App.go(App.lang === 'en' ? 'en-dict' : 'dict');
    });
    route();
    if (App.startOffline) App.startOffline();
  };
})();


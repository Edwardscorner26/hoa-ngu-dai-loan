/* Tra từ: tìm kiếm, viết tay, trang mục từ, trang chữ Hán (thứ tự nét, bộ thủ), sổ tay, lịch sử, dịch câu */
(function () {
  'use strict';
  const C = window.Core, Gr = window.Grader, S = C.Store, esc = C.esc, A = window.App, D = window.Dict;
  const { $, $$ } = A; const view = () => $('#view'); const icon = A.icon;
  const enc = w => Array.from(w).map(c => c.codePointAt(0).toString(16)).join('-');
  const decW = h => { try { return h.split('-').map(x => String.fromCodePoint(parseInt(x, 16))).join(''); } catch (e) { return ''; } };
  A.wordHref = w => '#w-' + enc(w);
  A.charHref = c => '#c-' + enc(c);
  A.dictQuery = '';
  try { A.dictQuery = localStorage.getItem('tocfl-tw-dq') || ''; } catch (e) { /* bỏ qua */ }

  function addHistory(q) {
    q = q.trim(); if (!q) return;
    const h = S.state.history = (S.state.history || []).filter(x => x.q !== q);
    h.unshift({ q, t: Date.now() }); if (h.length > 60) h.length = 60; S.save();
  }
  function loadingBox(msg) { return `<div class="dict-loading"><span class="spinner" aria-hidden="true"></span>${esc(msg || 'Đang tải từ điển (122.000 mục)…')}</div>`; }
  function withDict(el, fn) {
    if (!el) return; if (D.ready) return fn();
    el.innerHTML = loadingBox();
    const ok = () => { if (el.isConnected) fn(); }; // người dùng đã sang trang khác thì thôi
    D.load().then(ok, () => { if (el.isConnected) { el.innerHTML = `<div class="notice warn">${esc(D.error)} Các phần học khác vẫn dùng được. <button class="btn sm" data-again>Thử lại</button></div>`; $('[data-again]', el).onclick = () => withDict(el, fn); } });
  }

  /* ---------- Hàng kết quả ---------- */
  function groupRows(items) {
    const seen = new Map(); const out = [];
    items.forEach(i => { const t = D.T[i]; if (seen.has(t)) { seen.get(t).push(i); return; } const g = [i]; seen.set(t, g); out.push(g); });
    return out;
  }
  function rowHTML(g) {
    const i = g[0]; const w = D.T[i];
    const pys = Array.from(new Set(g.map(k => D.twPy(k).py))).slice(0, 3).join(', ');
    const hv = D.hvWord(w, D.P[i]);
    const tw = g.some(k => D.parseMeaning(k).twOnly);
    return `<a class="drow" href="${A.wordHref(w)}"><span class="d-w" lang="zh-Hant-TW">${esc(w)}</span><span class="d-mid"><span class="d-py">${esc(pys)}</span><span class="d-hv">${esc(hv.toUpperCase())}</span></span><span class="d-vi">${esc(g.map(k => D.short(k)).filter(Boolean).slice(0, 2).join(' · '))}${D.enShort(i) ? `<span class="en d-en" lang="en">${esc(D.enShort(i))}</span>` : ''}</span>${C.LEX.has(w) ? '<span class="tag pro">Khóa học</span>' : ''}${tw ? '<span class="tag">Đài Loan</span>' : ''}</a>`;
  }

  /* ---------- Trang tra từ ---------- */
  A.routes.dict = () => {
    view().innerHTML = `<div class="dict-head"><h1>Tra từ</h1><p class="muted small">Từ điển Trung–Việt phồn thể. Gõ chữ Hán, pinyin (<i>diannao</i>), âm Hán Việt (<i>điện não</i>), nghĩa tiếng Việt có dấu hoặc không dấu, hoặc tiếng Anh. Dán cả câu để phân tích từng từ.</p></div>
      <form class="dsearch" id="dform" role="search"><label class="sr" for="dq">Từ cần tra</label><input id="dq" type="search" autocomplete="off" lang="zh-Hant-TW" placeholder="Tra chữ Hán, pinyin, Hán Việt, tiếng Việt" value="${esc(A.dictQuery)}"><button type="button" class="icon-btn" id="hwBtn" aria-label="Viết tay" title="Viết tay">${icon('pen')}</button><button class="btn primary" type="submit">Tra</button></form>
      <div id="hwPad" hidden></div>
      <div id="dres" aria-live="polite"></div>`;
    const inp = $('#dq'); let tmr;
    const run = (save) => {
      const q = inp.value.trim(); A.dictQuery = q; try { localStorage.setItem('tocfl-tw-dq', q); } catch (e) { /* bỏ qua */ }
      withDict($('#dres'), () => {
        if (q && !D.idx && !D.isHanQuery(q)) { $('#dres').innerHTML = loadingBox('Đang chuẩn bị tra cứu lần đầu…'); D.prepare(true).then(() => { if (inp.isConnected && inp.value.trim() === q) run(save); }); return; }
        renderResults(q); if (save) addHistory(q);
      });
    };
    inp.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(() => run(false), 90); });
    $('#dform').addEventListener('submit', ev => { ev.preventDefault(); run(true); });
    $('#hwBtn').onclick = () => { const p = $('#hwPad'); p.hidden = !p.hidden; if (!p.hidden) mountHandwriting(p, ch => { inp.value += ch; run(true); }); };
    D.onEn = () => { const q = inp.value.trim(); if (inp.isConnected && q && !D.isHanQuery(q) && scrollY < 80) run(false); }; // nghĩa tiếng Anh vừa sẵn sàng
    run(false);
    if (!('ontouchstart' in window)) inp.focus();
  };
  function renderResults(q) {
    const box = $('#dres');
    if (!q) return renderHome(box);
    const r = D.search(q);
    let html = '';
    if (r.sentence) html += sentenceHTML(r.sentence, q);
    if (!D.isHanQuery(q) && q.split(/\s+/).length >= 3) html += `<div class="ai-only" ${Gr.AI.mode() ? '' : 'hidden'}><button class="btn" id="trVi">Dịch câu này sang tiếng Hoa (Đài Loan) bằng Claude</button><div id="trOut"></div></div>`;
    if (!r.sections.length && !r.sentence) html += `<p class="muted">Không tìm thấy “${esc(q)}”. Thử gõ pinyin không dấu, âm Hán Việt hoặc một nghĩa ngắn hơn.</p>`;
    r.sections.forEach(s => { const rows = groupRows(s.items); html += `<section class="dsec"><h2 class="dsec-t">${esc(s.title)} <span class="muted small">${rows.length}</span></h2><div class="dlist">${rows.slice(0, 50).map(rowHTML).join('')}</div></section>`; });
    box.innerHTML = html;
    const tv = $('#trVi'); if (tv) tv.onclick = () => aiTranslate(q, 'vi2zh', $('#trOut'));
    const tz = $('#trZh'); if (tz) tz.onclick = () => aiTranslate(q, 'zh2vi', $('#trOut2'));
    box.onclick = ev => { const a = ev.target.closest('a[href^="#w-"]'); if (a) addHistory(q); };
  }
  function sentenceHTML(seg, q) {
    return `<section class="dsec"><h2 class="dsec-t">Phân tích câu</h2><div class="seg">${seg.map(t => {
      if (!t.idx.length && !C.LEX.has(t.w)) return `<span class="seg-p">${esc(t.w)}</span>`;
      const i = t.idx[0]; const core = C.LEX.get(t.w);
      const py = core ? core[0].py : i !== undefined ? D.twPy(i).py : '';
      const vi = core ? core[0].vi : i !== undefined ? D.short(i) : '';
      return `<a class="seg-w" href="${A.wordHref(t.w)}"><span class="sw-py">${esc(py)}</span><b lang="zh-Hant-TW">${esc(t.w)}</b><span class="sw-hv">${esc(D.hvWord(t.w, i !== undefined ? D.P[i] : '').toUpperCase())}</span><span class="sw-vi">${esc(vi.split(';')[0].slice(0, 40))}</span></a>`;
    }).join('')}</div>
    <div class="row gap wrap">${A.say(q)}${A.saySlow(q)}<button class="btn sm ai-only" id="trZh" ${Gr.AI.mode() ? '' : 'hidden'}>Dịch cả câu bằng Claude</button></div><div id="trOut2"></div>
    <p class="muted small">Câu được tách tự động theo từ điển (khớp từ dài nhất), có thể chưa đúng ở một số chỗ.</p></section>`;
  }
  function renderHome(box) {
    const hist = (S.state.history || []).slice(0, 20);
    const pool = []; for (let i = 0; i < 4000 && i < D.T.length; i++) if (D.T[i].length === 2 && D.R[i]) pool.push(i);
    const day = Math.floor(Date.now() / C.DAY); const wd = pool.length ? pool[(day * 7919) % pool.length] : null;
    const nbs = S.state.notebooks || [];
    box.innerHTML = `${wd !== null ? `<section class="panel wotd"><p class="eyebrow">Từ của ngày</p><a class="wotd-w" href="${A.wordHref(D.T[wd])}" lang="zh-Hant-TW">${esc(D.T[wd])}</a><p><span class="d-py">${esc(D.twPy(wd).py)}</span> · <span class="d-hv">${esc(D.hvWord(D.T[wd], D.P[wd]).toUpperCase())}</span></p><p>${esc(D.short(wd))}</p></section>` : ''}
      <section class="panel"><h2>Lịch sử tra cứu</h2>${hist.length ? `<div class="chips">${hist.map(h => `<button class="chip-btn" data-q="${esc(h.q)}" lang="zh-Hant-TW">${esc(h.q)}</button>`).join('')}</div><button class="btn sm ghost" id="clrH">Xóa lịch sử</button>` : '<p class="muted">Chưa có. Thử tra: <button class="linkish" data-q="台灣">台灣</button>, <button class="linkish" data-q="dianrong">dianrong</button>, <button class="linkish" data-q="hiệu suất">hiệu suất</button>, <button class="linkish" data-q="biến áp">biến áp</button>.</p>'}</section>
      <section class="panel"><h2>Sổ tay</h2><div class="chips">${nbs.map(n => `<a class="chip-btn" href="#notes">${esc(n.name)} · ${n.words.length}</a>`).join('')}</div></section>
      <p class="muted small">Dữ liệu: CVDICT của Phong Phan (CC BY-SA 4.0, dịch từ CC-CEDICT), âm Hán Việt từ hanviet-pinyin-words (MIT), bộ thủ và cấu tạo chữ từ Make Me a Hanzi, thứ tự nét từ hanzi-writer-data (Arphic Public License), thứ tự tần suất theo SUBTLEX-CH. Nghĩa trong CVDICT được dịch máy rồi rà soát, nên có thể còn sai sót. Cách đọc Đài Loan lấy từ ghi chú của từ điển và từ điển khóa học; các từ khác hiển thị pinyin chuẩn chung.</p>`;
    box.onclick = ev => {
      const b = ev.target.closest('[data-q]'); if (b) { $('#dq').value = b.dataset.q; A.dictQuery = b.dataset.q; renderResults(b.dataset.q); addHistory(b.dataset.q); return; }
      if (ev.target.id === 'clrH') { S.state.history = []; S.save(); renderHome(box); }
    };
  }
  async function aiTranslate(text, dir, out) {
    out.innerHTML = '<p class="muted">Claude đang dịch…</p>';
    const key = dir + ':' + text; const cache = S.state.aiCache || (S.state.aiCache = {});
    try {
      let r = cache[key];
      if (!r) {
        const prompt = dir === 'vi2zh'
          ? `Dịch câu tiếng Việt sau sang tiếng Hoa phồn thể, cách nói tự nhiên ở Đài Loan (dùng từ vựng Đài Loan). Câu: """${text}"""\nTrả về DUY NHẤT JSON: {"translation":"câu chữ phồn thể","pinyin":"pinyin có dấu theo cách đọc Đài Loan","notes":"giải thích ngắn bằng tiếng Việt về cấu trúc hoặc từ đáng chú ý"}`
          : `Dịch câu tiếng Hoa sau sang tiếng Việt tự nhiên, cho người Việt học tiếng Hoa Đài Loan. Câu: """${text}"""\nTrả về DUY NHẤT JSON: {"translation":"bản dịch tiếng Việt","pinyin":"pinyin có dấu theo cách đọc Đài Loan","notes":"giải thích ngắn bằng tiếng Việt về cấu trúc hoặc từ đáng chú ý"}`;
        r = await Gr.AI.json(prompt, { type: 'object', additionalProperties: false, required: ['translation', 'pinyin', 'notes'], properties: { translation: { type: 'string' }, pinyin: { type: 'string' }, notes: { type: 'string' } } });
        cache[key] = r; const ks = Object.keys(cache); if (ks.length > 120) delete cache[ks[0]]; S.save();
      }
      out.innerHTML = `<div class="ai-res">${dir === 'vi2zh' ? A.zh(r.translation) + ' ' + A.say(r.translation) : `<p>${esc(r.translation)}</p>`}<p class="d-py">${esc(r.pinyin)}</p><p class="small">${esc(r.notes)}</p><p class="muted small">Bản dịch của Claude, nên đối chiếu khi dùng cho văn bản quan trọng.</p></div>`;
    } catch (e) { out.innerHTML = `<div class="fb info">Không dịch được (${esc(e.message === 'no-ai' ? 'chưa bật AI' : e.code || e.message)}).</div>`; }
  }

  /* ---------- Bảng viết tay ---------- */
  function mountHandwriting(box, onPick) {
    box.innerHTML = `<div class="hw"><div class="hw-canvas-wrap"><canvas id="hwCv" width="300" height="300" aria-label="Viết chữ Hán vào đây"></canvas><span class="hw-hint">Viết chữ vào ô, đúng thứ tự nét sẽ nhận diện tốt hơn</span></div>
      <div class="hw-side"><div class="hw-cands" id="hwC"><span class="muted small">Đang tải dữ liệu nhận dạng…</span></div><div class="row gap wrap"><button class="btn sm" id="hwUndo">Xóa nét cuối</button><button class="btn sm ghost" id="hwClr">Xóa hết</button></div><p class="muted small">Nhận dạng chạy ngay trên máy với khoảng 5.400 chữ phồn thể thông dụng.</p></div></div>`;
    const cv = $('#hwCv', box); const ctx = cv.getContext('2d'); const strokes = []; let cur = null;
    const dpr = window.devicePixelRatio || 1; cv.width = 300 * dpr; cv.height = 300 * dpr; ctx.scale(dpr, dpr);
    const css = getComputedStyle(document.documentElement);
    function draw() {
      ctx.clearRect(0, 0, 300, 300);
      ctx.strokeStyle = css.getPropertyValue('--line').trim() || '#ccc'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(150, 0); ctx.lineTo(150, 300); ctx.moveTo(0, 150); ctx.lineTo(300, 150); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = css.getPropertyValue('--ink').trim() || '#000'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      strokes.concat(cur ? [cur] : []).forEach(s => { ctx.beginPath(); s.forEach(([x, y], k) => k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); if (s.length === 1) ctx.lineTo(s[0][0] + .1, s[0][1]); ctx.stroke(); });
    }
    const pos = ev => { const r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) * 300 / r.width, (ev.clientY - r.top) * 300 / r.height]; };
    cv.addEventListener('pointerdown', ev => { ev.preventDefault(); cv.setPointerCapture(ev.pointerId); cur = [pos(ev)]; draw(); });
    cv.addEventListener('pointermove', ev => { if (!cur) return; cur.push(pos(ev)); draw(); });
    const end = () => { if (!cur) return; strokes.push(cur); cur = null; draw(); rec(); };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    function rec() {
      const c = $('#hwC', box); if (!D.hwData) return;
      const res = strokes.length ? D.recognize(strokes, 12) : [];
      c.innerHTML = res.length ? res.map(ch => `<button class="hw-c" data-ch="${esc(ch)}" lang="zh-Hant-TW">${esc(ch)}</button>`).join('') : '<span class="muted small">Chữ gợi ý sẽ hiện ở đây.</span>';
    }
    box.onclick = ev => {
      const b = ev.target.closest('[data-ch]'); if (b) { onPick(b.dataset.ch); strokes.length = 0; draw(); rec(); return; }
      if (ev.target.id === 'hwUndo') { strokes.pop(); draw(); rec(); }
      if (ev.target.id === 'hwClr') { strokes.length = 0; draw(); rec(); }
    };
    draw();
    D.loadHW().then(() => { if (cv.isConnected) rec(); }, () => { if (cv.isConnected) $('#hwC', box).innerHTML = `<span class="muted small">${esc(D.error || 'Không tải được dữ liệu nhận dạng.')}</span>`; });
  }

  /* ---------- Sổ tay ---------- */
  function wordInfo(w) {
    const own = (S.state.wordInfo || {})[w]; if (own && own.ex) return own;
    const e = C.LEX.get(w); if (e) return { py: e[0].py, vi: e[0].vi };
    const ids = D.ready ? D.entries(w) : []; if (ids.length) return { py: D.twPy(ids[0]).py, vi: D.short(ids[0]) };
    return (S.state.wordInfo || {})[w] || { py: '', vi: '' };
  }
  function saveInfo(w) { const inf = wordInfo(w); if (!C.LEX.has(w) && inf.py) { S.state.wordInfo = S.state.wordInfo || {}; S.state.wordInfo[w] = inf; } return inf; }
  A.addToNotebook = (w, nbId) => {
    const nb = (S.state.notebooks || []).find(n => n.id === nbId) || S.state.notebooks[0];
    if (!nb.words.some(x => x.w === w)) nb.words.unshift({ w, t: Date.now() });
    saveInfo(w); C.SRS.card(w); S.save(); return nb;
  };
  A.routes.notes = () => {
    let cur = (S.state.notebooks[0] || {}).id;
    function draw() {
      const nbs = S.state.notebooks; const nb = nbs.find(n => n.id === cur) || nbs[0];
      view().innerHTML = `<h1>Sổ tay từ vựng</h1><p class="lead">Lưu từ khi tra cứu, chia thành nhiều sổ và ôn bằng thẻ. Từ trong sổ cũng được đưa vào thẻ ôn tập lặp lại ngắt quãng.</p>
        <div class="chips">${nbs.map(n => `<button class="chip-btn ${n.id === nb.id ? 'on' : ''}" data-nb="${n.id}">${esc(n.name)} · ${n.words.length}</button>`).join('')}<button class="chip-btn" id="nbNew">+ Sổ mới</button></div>
        <div id="nbForm"></div>
        <div class="row gap wrap"><button class="btn primary" id="nbStudy" ${nb.words.length ? '' : 'disabled'}>Ôn sổ này bằng thẻ</button><button class="btn ghost" id="nbRen">Đổi tên</button>${nbs.length > 1 ? '<button class="btn ghost danger" id="nbDel">Xóa sổ</button>' : ''}</div>
        <div class="dlist nb-list">${nb.words.length ? nb.words.map(x => { const inf = wordInfo(x.w); return `<div class="drow nbrow"><a class="d-w" href="${A.wordHref(x.w)}" lang="zh-Hant-TW">${esc(x.w)}</a><span class="d-mid"><span class="d-py">${esc(inf.py)}</span></span><span class="d-vi">${esc(inf.vi)}${A.en(x.w, true)}</span>${A.masterBtn(x.w, true)}<button class="icon-btn" data-rm="${esc(x.w)}" aria-label="Bỏ khỏi sổ">${icon('x')}</button></div>`; }).join('') : '<p class="muted">Sổ này chưa có từ nào. Mở <a href="#dict">Tra từ</a>, tra một từ rồi bấm “Lưu vào sổ tay”.</p>'}</div>`;
      view().onclick = ev => {
        const t = ev.target.closest('[data-nb]'); if (t) { cur = t.dataset.nb; draw(); return; }
        const rm = ev.target.closest('[data-rm]'); if (rm) { nb.words = nb.words.filter(x => x.w !== rm.dataset.rm); S.save(); draw(); return; }
        const id = ev.target.id;
        if (id === 'nbNew' || id === 'nbRen') {
          $('#nbForm').innerHTML = `<form class="row gap wrap" id="nbF"><label class="sr" for="nbName">Tên sổ</label><input id="nbName" type="text" maxlength="40" placeholder="Tên sổ, vd: Linh kiện" value="${id === 'nbRen' ? esc(nb.name) : ''}"><button class="btn primary sm">${id === 'nbNew' ? 'Tạo sổ' : 'Lưu tên'}</button></form>`;
          $('#nbName').focus();
          $('#nbF').onsubmit = e => { e.preventDefault(); const name = $('#nbName').value.trim(); if (!name) return; if (id === 'nbNew') { const n = { id: 'nb-' + C.uid(), name, words: [] }; S.state.notebooks.push(n); cur = n.id; } else nb.name = name; S.save(); draw(); };
        }
        if (id === 'nbDel') { $('#nbForm').innerHTML = `<div class="fb bad"><div>Xóa sổ “${esc(nb.name)}”? Các từ vẫn còn trong thẻ ôn tập.<div class="row gap"><button class="btn sm danger" id="nbDelY">Xóa sổ</button><button class="btn sm ghost" id="nbDelN">Giữ lại</button></div></div></div>`; }
        if (id === 'nbDelY') { S.state.notebooks = S.state.notebooks.filter(n => n.id !== nb.id); cur = S.state.notebooks[0].id; S.save(); draw(); }
        if (id === 'nbDelN') $('#nbForm').innerHTML = '';
        if (id === 'nbStudy') { const ws = nb.words.filter(x => !C.SRS.isMastered(x.w)); if (!ws.length) return A.toast('Bạn đã thuộc mọi từ trong sổ này.'); A.runSession(C.shuffle(ws.map(x => ({ t: 'card', w: x.w }))).slice(0, 30)); }
      };
    }
    draw();
  };

  /* ---------- Trang mục từ ---------- */
  function contentExamples(w) {
    const out = []; const add = (zh, vi, src) => { if (out.length < 8 && zh.includes(w) && !out.some(o => o.zh === zh)) out.push({ zh, vi, src }); };
    window.GRAMMAR.forEach(g => g.examples.forEach(e => add(e.zh, e.vi, 'Cấu trúc ' + g.zh)));
    window.LESSONS.forEach(l => { l.vocab.forEach(v => v[1] && add(v[1], v[2], l.title)); l.type.forEach(t => add(t.a[0], t.vi, l.title)); });
    window.LISTENING.forEach(l => l.lines.forEach(x => add(x[1], x[2], 'Nghe: ' + l.title)));
    window.READING.forEach(r => r.paras.forEach(p => p.split(/(?<=[。！？])/).forEach(s => add(s.trim(), '', 'Đọc: ' + r.title))));
    return out;
  }
  A.routes['w-x'] = hex => {
    const w = decW(hex); if (!w) return A.go('dict');
    view().innerHTML = `<a class="back" href="#dict">${icon('back')} Tra từ</a><div id="wbody"></div>`;
    withDict($('#wbody'), () => renderWord(w));
  };
  function renderWord(w) {
    const ids = D.entries(w); const core = C.LEX.get(w);
    const chars = Array.from(w).filter(c => /[㐀-鿿豈-﫿]/.test(c));
    if (!ids.length && !core) { $('#wbody').innerHTML = `<h1 lang="zh-Hant-TW">${esc(w)}</h1><p class="muted">Từ này chưa có trong từ điển. Xem từng chữ:</p><div class="chips">${chars.map(c => `<a class="chip-btn" href="${A.charHref(c)}" lang="zh-Hant-TW">${esc(c)}</a>`).join('')}</div>`; return; }
    const simp = ids.length && D.S[ids[0]] !== w ? D.S[ids[0]] : '';
    const nbs = S.state.notebooks; const inNb = nbs.filter(n => n.words.some(x => x.w === w));
    // nhóm theo cách đọc
    const groups = new Map(); ids.forEach(i => { const k = D.P[i].toLowerCase(); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(i); });
    const firstPy = ids.length ? D.twPy(ids[0]).py : core[0].py;
    const vocabNote = (() => { for (const l of window.LESSONS) for (const v of l.vocab) if (v[0] === w) return { l, v }; return null; })();
    const mainland = window.CHECKS.MAINLAND.find(m => m[1] === w || m[1].split(' / ').includes(w)) || window.CHECKS.MAINLAND.find(m => m[0] === w);
    const ex = contentExamples(w);
    const comps = D.compounds(w, 30);
    const lessons = window.LESSONS.filter(l => l.vocab.some(v => v[0] === w));
    $('#wbody').innerHTML = `
      <header class="w-head">${A.pic ? A.pic(w, 'xl') : ''}<div class="w-big" lang="zh-Hant-TW">${esc(w)}</div>
        <div class="w-meta">${simp ? `<p class="muted small">Giản thể: <span lang="zh-Hans">${esc(simp)}</span></p>` : ''}
          <div class="row gap wrap">${A.say(w, 'Nghe')}${A.saySlow(w)}</div>
          <div class="row gap wrap"><label class="sr" for="nbSel">Chọn sổ tay</label><select id="nbSel">${nbs.map(n => `<option value="${n.id}">${esc(n.name)}</option>`).join('')}</select><button class="btn ${inNb.length ? '' : 'primary'} sm" id="saveW">${inNb.length ? 'Đã lưu · lưu thêm' : 'Lưu vào sổ tay'}</button>${A.masterBtn(w, true)}</div>
          ${inNb.length ? `<p class="muted small">Có trong: ${inNb.map(n => esc(n.name)).join(', ')}</p>` : ''}</div></header>
      ${core ? `<section class="panel flat"><h4>Trong khóa học</h4><p><span class="d-py big">${esc(core[0].py)}</span> <span class="zy">${esc(C.toZhuyin(core[0].py))}</span></p><p>${esc(core.map(e => e.vi).join('; '))}</p>${A.en(w)}${vocabNote && vocabNote.v[3] ? `<p class="v-note">${esc(vocabNote.v[3])}</p>` : ''}${lessons.length ? `<p class="small">Bài: ${lessons.map(l => `<a href="#lesson-${l.id}">${esc(l.level + ' · ' + l.title)}</a>`).join(', ')}</p>` : ''}</section>` : ''}
      ${mainland ? `<div class="notice">${mainland[1].split(' / ').includes(w) ? `Ở Đài Loan dùng <b lang="zh-Hant-TW">${esc(w)}</b>; đại lục thường nói <span lang="zh-Hant-TW">${esc(mainland[0])}</span> (${esc(mainland[2])}).` : `<b lang="zh-Hant-TW">${esc(w)}</b> là cách nói thường gặp ở đại lục. Ở Đài Loan thường dùng <a lang="zh-Hant-TW" href="${A.wordHref(mainland[1].split(' / ')[0])}">${esc(mainland[1])}</a> (${esc(mainland[2])}).`}</div>` : ''}
      ${Array.from(groups.values()).map((g, gi) => readingBlock(w, g, gi)).join('')}
      <section class="panel"><h2>Chữ Hán trong từ</h2><div class="charcards">${chars.map(c => `<a class="charcard" href="${A.charHref(c)}"><span class="cc-c" lang="zh-Hant-TW">${esc(c)}</span><span class="cc-hv">${esc((D.hv[c] ? D.hvChar(c, '') : '').split(',')[0].toUpperCase())}</span><span class="small muted">Thứ tự nét, bộ thủ →</span></a>`).join('')}</div>${chars.length === 1 ? '<div id="inlineStroke"></div>' : ''}</section>
      <section class="panel"><h2>Ví dụ</h2>${ex.length ? `<div class="ex-list">${ex.map(e => `<div class="ex-row"><div class="ex-main">${A.zh(e.zh)}${e.vi ? A.tr(e.vi) : ''}<p class="muted small">${esc(e.src)}</p></div><div class="ex-act">${A.say(e.zh)}</div></div>`).join('')}</div>` : '<p class="muted">Chưa có câu ví dụ trong khóa học.</p>'}
        <div class="ai-only" ${Gr.AI.mode() ? '' : 'hidden'}><button class="btn sm" id="aiEx">Đặt câu ví dụ kiểu Đài Loan bằng Claude</button><div id="aiExOut"></div></div></section>
      ${comps.length ? `<section class="panel"><h2>Từ ghép và cụm từ</h2><div class="dlist">${groupRows(comps).slice(0, 24).map(rowHTML).join('')}</div></section>` : ''}`;
    $('#saveW').onclick = () => { const nb = A.addToNotebook(w, $('#nbSel').value); A.toast('Đã lưu vào “' + nb.name + '”'); renderWord(w); };
    const ae = $('#aiEx'); if (ae) ae.onclick = () => aiExamples(w, firstPy, $('#aiExOut'));
    const cached = (S.state.aiCache || {})['ex:' + w]; if (cached) showAiEx(cached, $('#aiExOut'));
    if (chars.length === 1) strokeStrip(chars[0], $('#inlineStroke'));
    view().onclick = ev => { const a = ev.target.closest('a[href^="#w-"],a[href^="#c-"]'); if (a) C.Speech.stop(); };
  }
  function linkify(s) {
    // 漢字|汉字[pin1 yin1] hoặc 漢字[pin1] -> liên kết
    return esc(s).replace(/([㐀-鿿豈-﫿]+)(?:\|[㐀-鿿豈-﫿]+)?\[([^\]]+)\]/g, (m, t, p) => `<a href="${A.wordHref(t)}" lang="zh-Hant-TW">${t}</a> <span class="muted">${esc(D.mark(p))}</span>`)
      .replace(/(^|[^">\w])([㐀-鿿豈-﫿]{1,6})(?=[^<\w]|$)/g, (m, pre, t) => `${pre}<a href="${A.wordHref(t)}" lang="zh-Hant-TW">${t}</a>`);
  }
  function readingBlock(w, g, gi) {
    const i = g[0]; const tp = D.twPy(i); const cv = D.mark(D.P[i]);
    const parsed = g.map(k => D.parseMeaning(k));
    const senses = parsed.flatMap(p => p.senses); const measure = Array.from(new Set(parsed.flatMap(p => p.measure))); const notes = parsed.flatMap(p => p.notes);
    const tw = parsed.some(p => p.twOnly);
    return `<section class="panel reading"><div class="rd-head"><span class="d-py big">${esc(tp.py)}</span><span class="zy">${esc(C.toZhuyin(tp.py.toLowerCase()))}</span><span class="d-hv big">${esc(D.hvWord(w, D.P[i]).toUpperCase())}</span>${tp.tw && tp.py.toLowerCase() !== cv.toLowerCase() ? `<span class="tag pro" title="Cách đọc chuẩn chung: ${esc(cv)}">Cách đọc Đài Loan</span>` : ''}${tw ? '<span class="tag">Dùng ở Đài Loan</span>' : ''}${gi === 0 ? '' : A.say(w)}</div>
      ${tp.tw && tp.py.toLowerCase() !== cv.toLowerCase() ? `<p class="muted small">Cách đọc chuẩn chung (đại lục): ${esc(cv)}</p>` : ''}
      <ol class="senses">${senses.map(s => `<li>${linkify(s)}</li>`).join('')}</ol>
      ${D.E ? (() => { const en = Array.from(new Set(g.flatMap(k => D.enSenses(k)))); return en.length ? `<div class="en rd-en" lang="en"><span class="tag">English</span> ${esc(en.join('; '))}</div>` : ''; })() : ''}
      ${measure.length ? `<p class="small"><b>Lượng từ:</b> ${measure.map(m => `<a class="chip mini" href="${A.wordHref(m)}" lang="zh-Hant-TW">${esc(m)}</a>`).join(' ')}</p>` : ''}
      ${notes.length ? `<p class="small muted">${notes.map(esc).join(' · ')}</p>` : ''}</section>`;
  }
  async function aiExamples(w, py, out) {
    out.innerHTML = '<p class="muted">Claude đang đặt câu…</p>';
    try {
      const r = await Gr.AI.json(`Đặt 3 câu ví dụ ngắn, tự nhiên theo cách nói ở Đài Loan (chữ phồn thể), có dùng từ 「${w}」 (${py}), từ dễ đến khó, phù hợp người Việt học tiếng Hoa. Trả về DUY NHẤT JSON: {"examples":[{"zh":"câu chữ phồn thể","pinyin":"pinyin có dấu, cách đọc Đài Loan","vi":"nghĩa tiếng Việt"}]}`,
        { type: 'object', additionalProperties: false, required: ['examples'], properties: { examples: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['zh', 'pinyin', 'vi'], properties: { zh: { type: 'string' }, pinyin: { type: 'string' }, vi: { type: 'string' } } } } } });
      (S.state.aiCache = S.state.aiCache || {})['ex:' + w] = r; S.save(); showAiEx(r, out);
    } catch (e) { out.innerHTML = `<div class="fb info">Không gọi được Claude (${esc(e.message === 'no-ai' ? 'chưa bật AI' : e.code || e.message)}).</div>`; }
  }
  function showAiEx(r, out) {
    out.innerHTML = `<div class="ex-list">${(r.examples || []).map(e => `<div class="ex-row"><div class="ex-main"><p class="zh-line" lang="zh-Hant-TW">${esc(e.zh)}</p><p class="d-py small">${esc(e.pinyin)}</p>${A.tr(e.vi)}</div><div class="ex-act">${A.say(e.zh)}</div></div>`).join('')}</div><p class="muted small">Câu do Claude tạo.</p>`;
  }

  /* ---------- Thứ tự nét ---------- */
  function strokeSVG(data, k, size) {
    const paths = data.strokes.map((d, i) => `<path d="${d}" class="${i < k ? 'sk-done' : i === k ? 'sk-cur' : 'sk-todo'}"/>`).join('');
    return `<svg viewBox="0 0 1024 1024" width="${size}" height="${size}" class="sk" aria-hidden="true"><g transform="scale(1,-1) translate(0,-900)">${paths}</g></svg>`;
  }
  function strokeStrip(ch, el) {
    if (!el) return; el.innerHTML = '<p class="muted small">Đang tải thứ tự nét…</p>';
    D.strokeData(ch).then(d => {
      el.innerHTML = `<h4>Thứ tự nét (${d.strokes.length} nét)</h4><div class="strip">${d.strokes.map((_, k) => `<span class="strip-i">${strokeSVG(d, k, 64)}<small>${k + 1}</small></span>`).join('')}</div>`;
    }, e => { el.innerHTML = `<p class="muted small">${esc(e.message || 'Không có dữ liệu nét')}</p>`; });
  }
  let hwLib = null;
  function loadWriter() {
    if (window.HanziWriter) return Promise.resolve(window.HanziWriter);
    if (hwLib) return hwLib;
    const add = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = () => window.HanziWriter ? res(window.HanziWriter) : rej(new Error('no lib')); s.onerror = () => rej(new Error('load')); document.head.appendChild(s); });
    // Ưu tiên bản đi kèm (nhanh, dùng được khi mất mạng); bị chặn thì lấy từ CDN
    hwLib = add('vendor/hanzi-writer.min.js').catch(() => add('https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.3/dist/hanzi-writer.min.js')).catch(() => { hwLib = null; throw new Error('Không tải được thư viện vẽ nét'); });
    return hwLib;
  }

  /* ---------- Trang chữ Hán ---------- */
  A.routes['c-x'] = hex => {
    const ch = Array.from(decW(hex))[0]; if (!ch) return A.go('dict');
    view().innerHTML = `<a class="back" href="#dict">${icon('back')} Tra từ</a><div id="cbody"></div>`;
    withDict($('#cbody'), () => { const at = $('#cbody'), go = () => { if (at && at.isConnected) renderChar(ch); }; D.loadChars().then(go, go); });
  };
  function renderChar(ch) {
    const info = D.charInfo(ch); const rad = window.findRadical(info.radical, info.decomp);
    const ids = D.entries(ch); const reads = Array.from(new Set(ids.map(i => D.twPy(i).py)));
    const comps = D.compounds(ch, 40);
    const etym = { pictophonetic: 'Hình thanh', ideographic: 'Hội ý', pictographic: 'Tượng hình' }[info.etym] || '';
    const parts = Array.from(info.decomp || '').filter(c => /[㐀-鿿豈-﫿⺀-⿟]/.test(c) && c !== '？');
    $('#cbody').innerHTML = `
      <div class="char-top">
        <div class="writer-box"><div id="writer" class="writer" aria-label="Hoạt hình thứ tự nét chữ ${esc(ch)}"></div>
          <div class="row gap wrap center"><button class="btn sm primary" id="wAnim">Xem viết</button><button class="btn sm" id="wLoop">Lặp lại</button><button class="btn sm" id="wQuiz">Luyện viết</button><button class="btn sm ghost" id="wOut">Ẩn/hiện viền</button></div>
          <p class="muted small center-t" id="wMsg"></p></div>
        <div class="char-info"><div class="w-big sm" lang="zh-Hant-TW">${esc(ch)}</div>
          <table class="kv"><tbody>
            <tr><th>Hán Việt</th><td class="d-hv">${esc(info.hv.join(', ').toUpperCase() || '—')}</td></tr>
            <tr><th>Pinyin</th><td><span class="d-py">${esc(reads.join(', ') || '—')}</span> <span class="zy">${esc(reads.slice(0, 2).map(p => C.toZhuyin(p.toLowerCase())).join(' / '))}</span> ${A.say(ch)}</td></tr>
            <tr><th>Số nét</th><td>${info.strokes || '—'}</td></tr>
            <tr><th>Bộ thủ</th><td>${rad ? `<span class="rad" lang="zh-Hant-TW">${esc(rad.c)}</span>${rad.v.length ? ` <span class="muted" lang="zh-Hant-TW">(${esc(rad.v.join(' '))})</span>` : ''} · bộ ${rad.n} · <b>${esc(rad.hv.toUpperCase())}</b>: ${esc(rad.vi)}` : esc(info.radical || '—')}</td></tr>
            ${parts.length ? `<tr><th>Cấu tạo</th><td>${parts.map(p => `<a class="chip mini" href="${A.charHref(p)}" lang="zh-Hant-TW">${esc(p)}</a>`).join(' ')}${etym ? ` <span class="muted small">${etym}${info.sem ? `: phần nghĩa <span lang="zh-Hant-TW">${esc(info.sem)}</span>` : ''}${info.phon ? `, phần âm <span lang="zh-Hant-TW">${esc(info.phon)}</span>` : ''}</span>` : ''}</td></tr>` : ''}
          </tbody></table>
          <a class="btn sm" href="${A.wordHref(ch)}">Xem nghĩa đầy đủ</a></div>
      </div>
      <div id="strip"></div>
      <section class="panel"><h2>Nghĩa</h2>${ids.length ? `<ol class="senses">${ids.slice(0, 6).map(i => `<li><span class="d-py">${esc(D.twPy(i).py)}</span> ${linkify(D.parseMeaning(i).senses.join('; '))}</li>`).join('')}</ol>` : '<p class="muted">Chưa có nghĩa riêng cho chữ này.</p>'}</section>
      ${comps.length ? `<section class="panel"><h2>Từ thông dụng có chữ <span lang="zh-Hant-TW">${esc(ch)}</span></h2><div class="dlist">${groupRows(comps).slice(0, 30).map(rowHTML).join('')}</div></section>` : ''}
      <p class="muted small">Thứ tự nét theo dữ liệu Make Me a Hanzi / hanzi-writer-data. Dạng chữ chuẩn ở Đài Loan (theo Bộ Giáo dục) có thể khác đôi chút ở một số nét.</p>`;
    strokeStrip(ch, $('#strip'));
    let writer = null, outline = true;
    const css = getComputedStyle(document.documentElement);
    const size = Math.min(280, $('#writer').clientWidth || 280);
    const here = $('#writer'); loadWriter().then(HW => {
      if (!here.isConnected) return;
      writer = HW.create('writer', ch, {
        width: size, height: size, padding: 12, showOutline: true, strokeAnimationSpeed: 1, delayBetweenStrokes: 250,
        strokeColor: css.getPropertyValue('--ink').trim(), outlineColor: css.getPropertyValue('--line').trim(), radicalColor: css.getPropertyValue('--seal').trim(), highlightColor: css.getPropertyValue('--accent').trim(), drawingColor: css.getPropertyValue('--accent').trim(),
        charDataLoader: (c, ok, bad) => { D.strokeData(c).then(ok, bad); },
        onLoadCharDataError: () => { if (here.isConnected) $('#wMsg').textContent = 'Không có dữ liệu nét cho chữ này.'; }
      });
    }, e => { if (here.isConnected) $('#wMsg').textContent = e.message + '. Các bước nét bên dưới vẫn xem được.'; });
    $('#cbody').onclick = ev => {
      if (!writer) return;
      const id = ev.target.id;
      if (id === 'wAnim') { writer.cancelQuiz(); writer.animateCharacter(); $('#wMsg').textContent = ''; }
      if (id === 'wLoop') { writer.cancelQuiz(); writer.loopCharacterAnimation(); }
      if (id === 'wOut') { outline = !outline; outline ? writer.showOutline() : writer.hideOutline(); }
      if (id === 'wQuiz') {
        let miss = 0; $('#wMsg').textContent = 'Viết từng nét vào ô theo đúng thứ tự. Sai 2 lần sẽ có gợi ý.';
        writer.quiz({ showHintAfterMisses: 2, onMistake: () => { miss++; }, onComplete: s => { $('#wMsg').textContent = `Xong! Sai ${s.totalMistakes} lần.`; C.SRS.card(ch); saveInfo(ch); S.save(); } });
      }
    };
  }

  /* ---------- Ô tìm kiếm trên thanh trên cùng ---------- */
  A.topSearch = q => { A.dictQuery = q; try { localStorage.setItem('tocfl-tw-dq', q); } catch (e) { /* bỏ qua */ } addHistory(q); A.go('dict'); };
})();


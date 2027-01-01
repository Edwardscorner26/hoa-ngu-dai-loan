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
  try { A.dictQuery = C.local.get('tocfl-tw-dq') || ''; } catch (e) { /* bỏ qua */ }

  function addHistory(q) {
    q = q.trim(); if (!q) return;
    const h = S.state.history = (S.state.history || []).filter(x => x.q !== q);
    h.unshift({ q, t: Date.now() }); if (h.length > 60) h.length = 60; S.save();
  }
  function loadingBox(msg) { return `<div class="dict-loading"><span class="spinner" aria-hidden="true"></span>${esc(msg || 'Đang tải từ điển, chỉ lần đầu mới phải chờ…')}${msg ? '' : ` <b class="dict-pc">${D.part()}%</b>`}</div>`; }
  D.onPart = () => { const b = $('.dict-pc'); if (b) b.textContent = D.part() + '%'; };
  function withDict(el, fn) {
    // Từ điển mới về một phần: cho xem ngay, về đủ thì gọi lại fn(true) để bổ sung
    const rest = () => { if (!D.full) D.whole().then(() => { if (el.isConnected) fn(true); }, () => { if (el.isConnected) fn(true); }); };
    if (!el) return; if (D.ready) { fn(); return rest(); }
    el.innerHTML = loadingBox();
    const ok = () => { if (el.isConnected) { fn(); rest(); } }; // người dùng đã sang trang khác thì thôi
    D.load().then(ok, () => { if (el.isConnected) { el.innerHTML = `<div class="notice warn">${esc(D.error)} Các phần học khác vẫn dùng được. <button class="btn sm" data-again>Thử lại</button></div>`; $('[data-again]', el).onclick = () => withDict(el, fn); } });
  }

  /* ---------- Hàng kết quả ---------- */
  function groupRows(items) {
    const seen = new Map(); const out = [];
    items.forEach(i => { const t = D.T[i]; if (seen.has(t)) { seen.get(t).push(i); return; } const g = [i]; seen.set(t, g); out.push(g); });
    return out;
  }
  const rowVi = (w, vi) => C.LEX.has(w) && (!vi || /^(biến thể|dạng cũ)/.test(vi)) ? C.LEX.get(w)[0].vi : vi; // 計畫: nói nghĩa, đừng chỉ nói “biến thể của 計劃”
  /* Kho từ của khóa học (từ Đài Loan, chuyên ngành, tiếng lóng) có nhiều từ mà từ điển lớn không có, hoặc có mà nghĩa khác: tìm thêm ở đó */
  const bare = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'), pyKey = s => bare(String(s || '').toLowerCase().normalize('NFD').replace(/u\u0308/g, 'v')).replace(/[^a-z]/g, '');
  const TONED = /[à-ỹăâđêôơư]/i, cutv = s => { const o = s.replace(/\([^)]*\)/g, ' ').split(/[;,/]/).map(x => x.trim().replace(/\s+/g, ' ')).filter(Boolean); (s.match(/\([^)]*\)/g) || []).forEach(x => o.push('~ ' + x.slice(1, -1) + ' ~')); return o; }; let LI = null;
  const lexIdx = () => LI || (LI = Array.from(C.LEX, ([w, a]) => { const vi = a[0].vi.toLowerCase(), hv = ((A.hv && A.hv(w)) || '').toLowerCase(), en = ((window.LEX_EN || {})[w] || '').toLowerCase(); return { w, e: a[0], pk: a.map(x => pyKey(x.py)), vi: cutv(vi), vf: cutv(bare(vi)), hv, hf: bare(hv), en: cutv(en).map(x => x.replace(/^to /, '')) }; }));
  const part = (l, q) => { let s = 0; for (const x of l) { if (x === q) return l.length === 1 ? 4.5 : 4; if (x.startsWith(q + ' ')) s = 3; else if (!s && (' ' + x + ' ').includes(' ' + q + ' ')) s = 2; } return s; };
  A.lexFind = (q0, have) => {
    const q = q0.trim().toLowerCase(), o = []; if (!q) return o;
    if (D.isHanQuery(q)) { const h = q.replace(/[\s，。！？、；：,.!?]/g, ''); for (const x of lexIdx()) if (x.w.includes(h) && !D.byW.has(x.w)) o.push([x.w === h ? 4 : x.w.startsWith(h) ? 3 : 2, x]); }
    else if (q.length > 1) {
      const tone = TONED.test(q), b = bare(q), k = !tone && /^[a-zü\s'1-5]+$/.test(q) ? pyKey(q) : '';
      for (const x of lexIdx()) { let s = tone ? part(x.vi, q) : Math.max(part(x.vf, b), part(x.en, q)); if (k && s < 4) s = Math.max(s, x.pk.includes(k) ? 4 : k.length > 3 && x.pk.some(y => y.startsWith(k)) ? 2 : 0); if (s < 3 && (tone ? x.hv === q : x.hf === b)) s = 3; if (s && !(have && have.has(x.w))) o.push([s, x]); }
    }
    const top = o.reduce((m, x) => Math.max(m, x[0]), 0); return o.filter(x => x[0] >= Math.max(2, top - 1)).sort((a, c) => c[0] - a[0] || a[1].w.length - c[1].w.length).slice(0, 12).map(x => x[1]);
  };
  const rowLex = x => `<a class="drow" href="${A.wordHref(x.w)}"><span class="d-w" lang="zh-Hant-TW">${esc(x.w)}</span><span class="d-mid"><span class="d-py">${esc(x.e.py)}</span><span class="d-hv">${esc(x.hv.toUpperCase())}</span></span><span class="d-vi">${esc(x.e.vi)}${A.enOf(x.w) ? `<span class="en d-en" lang="en">${esc(A.enOf(x.w))}</span>` : ''}</span><span class="tag pro">Khóa học</span></a>`;
  function rowHTML(g) {
    const i = g[0]; const w = D.T[i];
    const pys = Array.from(new Set(g.map(k => D.twPy(k).py))).slice(0, 3).join(', ');
    const hv = D.hvWord(w, D.P[i]);
    const tw = g.some(k => D.parseMeaning(k).twOnly);
    return `<a class="drow" href="${A.wordHref(w)}"><span class="d-w" lang="zh-Hant-TW">${esc(w)}</span><span class="d-mid"><span class="d-py">${esc(pys)}</span><span class="d-hv">${esc(hv.toUpperCase())}</span></span><span class="d-vi">${esc(rowVi(w, g.map(k => D.short(k)).filter(Boolean).slice(0, 2).join(' · ')))}${D.enShort(i) ? `<span class="en d-en" lang="en">${esc(D.enShort(i))}</span>` : ''}</span>${C.LEX.has(w) ? '<span class="tag pro">Khóa học</span>' : ''}${tw ? '<span class="tag">Đài Loan</span>' : ''}</a>`;
  }

  /* ---------- Trang tra từ ---------- */
  A.routes.dict = () => {
    view().innerHTML = `<div class="dict-head"><h1>Tra từ</h1><p class="muted small">Từ điển Trung–Việt phồn thể. Gõ chữ Hán, pinyin (<i>diannao</i>), âm Hán Việt (<i>điện não</i>), nghĩa tiếng Việt có dấu hoặc không dấu, hoặc tiếng Anh. Dán cả câu để phân tích từng từ.</p></div>
      <form class="dsearch" id="dform" role="search"><label class="sr" for="dq">Từ cần tra</label><input id="dq" type="search" autocomplete="off" lang="zh-Hant-TW" placeholder="Tra chữ Hán, pinyin, Hán Việt, tiếng Việt" value="${esc(A.dictQuery)}"><button type="button" class="icon-btn" id="hwBtn" aria-label="Viết tay" title="Viết tay">${icon('pen')}</button><button class="btn primary" type="submit">Tra</button></form>
      <div id="hwPad" hidden></div>
      <div id="dhit"></div><div id="dres" aria-live="polite"></div>`;
    const inp = $('#dq'); let tmr;
    const run = (save) => {
      const q = inp.value.trim(); A.dictQuery = q; try { C.local.set('tocfl-tw-dq', q); } catch (e) { /* bỏ qua */ }
      const lead = $('.dict-head p'); if (lead) lead.hidden = !!q && innerWidth < 700; // điện thoại: đang tra thì nhường chỗ cho kết quả
      const H = $('#dhit'); if (H) H.innerHTML = q ? A.findHTML(q) : '';
      withDict($('#dres'), again => {
        if (again && (inp.value.trim() !== q || (scrollY > 80 && !$('.dict-none')))) { const m = $('.dict-more'); if (m) m.remove(); return; } // đang đọc dở kết quả thì để yên
        if (q && !D.idx && !D.isHanQuery(q)) { $('#dres').innerHTML = loadingBox('Đang chuẩn bị tra cứu lần đầu…'); D.prepare(true).then(() => { if (inp.isConnected && inp.value.trim() === q) run(save); }); return; }
        renderResults(q); if (save) addHistory(q);
      });
    };
    inp.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(() => run(false), 90); });
    $('#dform').addEventListener('submit', ev => { ev.preventDefault(); run(true); });
    $('#hwBtn').onclick = () => { const p = $('#hwPad'); p.hidden = !p.hidden; $('#dform').classList.toggle('flow', !p.hidden); if (!p.hidden) mountHandwriting(p, ch => { inp.value += ch; run(true); }); };
    D.onEn = () => { const q = inp.value.trim(); if (inp.isConnected && q && !D.isHanQuery(q) && scrollY < 80) run(false); }; // nghĩa tiếng Anh vừa sẵn sàng
    run(false);
    if (!('ontouchstart' in window)) inp.focus();
  };
  function renderResults(q) {
    const box = $('#dres');
    if (!q) return renderHome(box);
    const r = D.search(q);
    const have = new Set(); r.sections.slice(0, 1).forEach(s => groupRows(s.items).slice(0, 6).forEach(g => have.add(D.T[g[0]]))); const lx = A.lexFind(q, have), one = r.sentence && r.sentence.length === 1 && lx.length && lx[0].w === r.sentence[0].w; // cả ô là đúng một từ của khóa học thì khỏi tách câu
    let html = '';
    if (r.sentence && !one) html += sentenceHTML(r.sentence, q);
    if (lx.length) html += `<section class="dsec"><h2 class="dsec-t">Trong kho từ khóa học <span class="muted small">${lx.length}</span></h2><div class="dlist">${lx.map(rowLex).join('')}</div></section>`;
    if (!D.isHanQuery(q) && q.split(/\s+/).length >= 3) html += `<div class="ai-only" ${Gr.AI.mode() ? '' : 'hidden'}><button class="btn" id="trVi">Dịch câu này sang tiếng Hoa (Đài Loan) bằng Claude</button><div id="trOut"></div></div>`;
    if (!r.sections.length && !r.sentence && !lx.length) html += `<p class="muted">Không tìm thấy “${esc(q)}”. Thử gõ pinyin không dấu, âm Hán Việt hoặc một nghĩa ngắn hơn.</p>`;
    if (!D.full && !lx.length && (r.sentence || !r.sections.length) && Array.from(q).length < 8) html = `<p class="muted dict-none">Chưa thấy “${esc(q)}” trong phần từ thông dụng đã tải.</p>` + html.replace(/<p class="muted">Không tìm thấy[^]*?<\/p>/, '');
    if (!D.full) html += `<p class="muted small dict-more">${D.error ? 'Chưa tải hết từ điển vì mất mạng, nên từ ít gặp có thể thiếu.' : `Đang tải nốt từ điển <b class="dict-pc">${D.part()}%</b>. Từ ít gặp sẽ hiện thêm khi tải xong.`}</p>`;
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
      return `<a class="seg-w" href="${A.wordHref(t.w)}"><span class="sw-py">${esc(py)}</span><b lang="zh-Hant-TW">${esc(t.w)}</b><span class="sw-hv">${esc((i !== undefined ? D.hvWord(t.w, D.P[i]) : (A.hv && A.hv(t.w)) || D.hvWord(t.w, '')).toUpperCase())}</span><span class="sw-vi">${esc(vi.split(';')[0].slice(0, 40))}</span></a>`;
    }).join('')}</div>
    <div class="row gap wrap">${A.say(q)}${A.saySlow(q)}<button class="btn sm ai-only" id="trZh" ${Gr.AI.mode() ? '' : 'hidden'}>Dịch cả câu bằng Claude</button></div><div id="trOut2"></div>
    <p class="muted small">Câu được tách tự động theo từ điển (khớp từ dài nhất), có thể chưa đúng ở một số chỗ.</p></section>`;
  }
  function renderHome(box) {
    const hist = (S.state.history || []).slice(0, 20);
    const pool = []; for (let i = 0; i < 4000 && i < D.T.length; i++) if (D.T[i].length === 2 && D.R[i] && D.byW.get(D.T[i])[0] === i && !/^[A-Z]/.test(D.P[i]) && !/tục|chửi|khốn|ngu |mẹ kiếp|tình dục|điếm|cứt|đĩ|giết|xác |chết|ma túy|biến thể|xem |hậu tố|trợ từ/.test(D.M[i])) pool.push(i);
    const day = Math.floor(Date.now() / C.DAY); const wd = pool.length ? pool[(day * 7919) % pool.length] : null;
    const nbs = S.state.notebooks || [];
    box.innerHTML = `${wd !== null ? `<section class="panel wotd"><p class="eyebrow">Từ của ngày</p><a class="wotd-w" href="${A.wordHref(D.T[wd])}" lang="zh-Hant-TW">${esc(D.T[wd])}</a><p><span class="d-py">${esc(D.twPy(wd).py)}</span> · <span class="d-hv">${esc(D.hvWord(D.T[wd], D.P[wd]).toUpperCase())}</span></p><p>${esc(D.short(wd))}</p></section>` : ''}
      <section class="panel"><h2>Lịch sử tra cứu</h2>${hist.length ? `<div class="chips">${hist.map(h => `<button class="chip-btn" data-q="${esc(h.q)}" lang="zh-Hant-TW">${esc(h.q)}</button>`).join('')}</div><button class="btn sm ghost" id="clrH">Xóa lịch sử</button>` : '<p class="muted">Chưa có. Thử tra: <button class="linkish" data-q="台灣">台灣</button>, <button class="linkish" data-q="dianrong">dianrong</button>, <button class="linkish" data-q="hiệu suất">hiệu suất</button>, <button class="linkish" data-q="biến áp">biến áp</button>.</p>'}</section>
      <section class="panel"><h2>Sổ tay</h2><div class="chips">${nbs.map(n => `<a class="chip-btn" href="#notes">${esc(n.name)} · ${n.words.length}</a>`).join('')}</div></section>
      <p class="muted small">Dữ liệu: CVDICT của Phong Phan (CC BY-SA 4.0, dịch từ CC-CEDICT), âm Hán Việt từ hanviet-pinyin-words (MIT), bộ thủ và cấu tạo chữ từ Make Me a Hanzi, thứ tự nét từ hanzi-writer-data (Arphic Public License), thứ tự tần suất theo SUBTLEX-CH. Nghĩa trong CVDICT được dịch máy rồi rà soát, nên có thể còn sai sót. Cách đọc Đài Loan lấy từ ghi chú của từ điển và từ điển khóa học; các từ khác hiển thị pinyin chuẩn chung.</p>`;
    box.onclick = ev => {
      const b = ev.target.closest('[data-q]'); if (b) { $('#dq').value = b.dataset.q; A.dictQuery = b.dataset.q; renderResults(b.dataset.q); addHistory(b.dataset.q); return; }
      if (ev.target.id === 'clrH') { S.forget('h'); S.state.history = []; S.save(); renderHome(box); }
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
    box.innerHTML = `<div class="hw"><div class="hw-canvas-wrap"><div id="hwBox" role="img" aria-label="Viết chữ Hán vào đây"></div><span class="hw-hint">Viết tự nhiên, viết dính nét cũng được</span></div>
      <div class="hw-side"><div class="hw-cands" id="hwC"><span class="muted small">Đang tải dữ liệu nhận dạng…</span></div><div class="row gap wrap"><button class="btn sm" id="hwUndo">Xóa nét cuối</button><button class="btn sm ghost" id="hwClr">Xóa hết</button></div><p class="muted small">Nhận dạng chạy ngay trên máy với khoảng 5.400 chữ phồn thể thông dụng.</p></div></div>`;
    const css = getComputedStyle(document.documentElement), strokes = []; let tmr = 0, pad = null;
    pad = A.ink($('#hwBox', box), { size: 300, width: 7, color: () => css.getPropertyValue('--ink').trim() || '#000', onStart: () => clearTimeout(tmr), onStroke: s => { strokes.push(s); later(); }, onResize: () => { if (pad) pad.paint(strokes); } });
    // đợi tay nghỉ một chút rồi mới nhận dạng, để không làm khựng nét đang viết
    const later = () => { clearTimeout(tmr); tmr = setTimeout(() => { if (pad.drawing || !box.isConnected) return; rec(); }, 60); };
    function rec() {
      const c = $('#hwC', box); if (!D.hwData || !c) return;
      const res = strokes.length ? D.recognize(strokes, 12) : [];
      c.innerHTML = res.length ? res.map(ch => `<button class="hw-c" data-ch="${esc(ch)}" lang="zh-Hant-TW">${esc(ch)}</button>`).join('') : '<span class="muted small">Chữ gợi ý sẽ hiện ở đây.</span>';
    }
    box.onclick = ev => {
      const b = ev.target.closest('[data-ch]'); if (b) { onPick(b.dataset.ch); strokes.length = 0; pad.clear(); rec(); return; }
      if (ev.target.id === 'hwUndo') { strokes.pop(); pad.paint(strokes); rec(); }
      if (ev.target.id === 'hwClr') { strokes.length = 0; pad.clear(); rec(); }
    };
    A.showPad($('#hwBox', box));
    D.loadHW().then(() => { if (pad.cv.isConnected) rec(); }, () => { if (pad.cv.isConnected) $('#hwC', box).innerHTML = `<span class="muted small">${esc(D.error || 'Không tải được dữ liệu nhận dạng.')}</span>`; });
  }

  /* ---------- Sổ tay ---------- */
  function wordInfo(w) {
    const own = (S.state.wordInfo || {})[w]; if (own && own.ex) return own;
    const e = C.LEX.get(w); if (e) return { py: e[0].py, vi: e[0].vi };
    const ids = D.ready ? D.entries(w) : []; if (ids.length) return { py: D.twPy(ids[0]).py, vi: D.short(ids[0]) };
    return (S.state.wordInfo || {})[w] || { py: '', vi: '' };
  }
  function saveInfo(w) { const inf = wordInfo(w); if (!C.LEX.has(w) && inf.py) { S.state.wordInfo = S.state.wordInfo || {}; S.state.wordInfo[w] = inf; } return inf; }
  A.wordInfo = wordInfo; A.saveInfo = saveInfo; A.decW = decW; A.vietHref = w => '#viet-' + enc(w); A.withDict = withDict;
  A.addToNotebook = (w, nbId) => {
    const nb = (S.state.notebooks || []).find(n => n.id === nbId) || S.state.notebooks[0];
    if (!nb.words.some(x => x.w === w)) nb.words.unshift({ w, t: Date.now() });
    saveInfo(w); C.SRS.card(w); S.save(); return nb;
  };
  A.routes.notes = () => {
    let cur = A.openNb || (S.state.notebooks[0] || {}).id; A.openNb = '';
    function draw() {
      const nbs = S.state.notebooks; const nb = nbs.find(n => n.id === cur) || nbs[0];
      view().innerHTML = `<h1>Sổ tay từ vựng</h1><p class="lead">Lưu từ khi tra cứu, hoặc dán cả danh sách từ mới của giáo trình, của lớp vào. Mỗi sổ là một bộ từ riêng để ôn thẻ, chơi, đấu, in ra tập viết.</p>
        <div class="chips">${nbs.map(n => `<button class="chip-btn ${n.id === nb.id ? 'on' : ''}" data-nb="${n.id}">${esc(n.name)} · ${n.words.length}</button>`).join('')}<button class="chip-btn" id="nbNew">+ Sổ mới</button></div>
        <div id="nbForm"></div>
        <div class="row gap wrap"><button class="btn primary" id="nbStudy" ${nb.words.length ? '' : 'disabled'}>Ôn sổ này bằng thẻ</button><button class="btn${nb.words.length ? '' : ' primary'}" id="nbPaste">${icon('plus')} Dán danh sách từ</button></div>
        ${nb.words.length > 3 ? `<div class="nb-do"><button type="button" class="chip-btn" id="nbPlay">${icon('star')} Trò chơi 10 câu</button>${nb.words.length >= 12 ? `<button type="button" class="chip-btn" id="nbDuel">${icon('swords')} Đấu từ</button>` : ''}<a class="chip-btn" href="#in-so-${esc(nb.id)}">${icon('print')} In giấy tập viết</a><button type="button" class="chip-btn" id="nbShare">${icon('share')} Gửi sổ cho bạn bè</button><button type="button" class="chip-btn" id="nbCopy">${icon('down')} Chép ra Excel</button></div>` : ''}
        <div class="row gap wrap"><button class="btn ghost" id="nbRen">Đổi tên</button>${nbs.length > 1 ? '<button class="btn ghost danger" id="nbDel">Xóa sổ</button>' : ''}</div>
        <div class="dlist nb-list">${nb.words.length ? nb.words.map(x => { const inf = wordInfo(x.w); return `<div class="drow nbrow"><a class="d-w" href="${A.wordHref(x.w)}" lang="zh-Hant-TW">${esc(x.w)}</a><span class="d-mid"><span class="d-py">${esc(inf.py)}</span>${A.hvTag(x.w)}</span><span class="d-vi">${esc(inf.vi)}${A.en(x.w, true)}</span>${A.masterBtn(x.w, true)}<button class="icon-btn" data-rm="${esc(x.w)}" aria-label="Bỏ khỏi sổ">${icon('x')}</button></div>`; }).join('') : '<p class="muted">Sổ này chưa có từ nào. Dán danh sách từ mới vào bằng nút ở trên, hoặc mở <a href="#dict">Tra từ</a>, tra một từ rồi bấm “Lưu vào sổ tay”.</p>'}</div>`;
      view().onclick = ev => {
        const t = ev.target.closest('[data-nb]'); if (t) { cur = t.dataset.nb; draw(); return; }
        const rm = ev.target.closest('[data-rm]'); if (rm) { S.forget('w|' + nb.id + '|' + rm.dataset.rm); nb.words = nb.words.filter(x => x.w !== rm.dataset.rm); S.save(); draw(); return; }
        const id = (ev.target.closest('button') || ev.target).id, list = nb.words.map(x => x.w);
        if (id === 'nbPaste') return A.pasteWords(nb.id, draw); if (id === 'nbPlay') return A.playWords(list, nb.name, ['notes', 'Sổ tay'], 'notes', nb.id); if (id === 'nbDuel') return A.duel('so:' + nb.id); if (id === 'nbShare') return void A.shareWords(nb.name, list); if (id === 'nbCopy') return A.copyWords(list);
        if (id === 'nbNew' || id === 'nbRen') {
          $('#nbForm').innerHTML = `<form class="row gap wrap" id="nbF"><label class="sr" for="nbName">Tên sổ</label><input id="nbName" type="text" maxlength="40" placeholder="Tên sổ, vd: Linh kiện" value="${id === 'nbRen' ? esc(nb.name) : ''}"><button class="btn primary sm">${id === 'nbNew' ? 'Tạo sổ' : 'Lưu tên'}</button></form>`;
          $('#nbName').focus();
          $('#nbF').onsubmit = e => { e.preventDefault(); const name = $('#nbName').value.trim(); if (!name) return; if (id === 'nbNew') { const n = { id: 'nb-' + C.uid(), name, words: [] }; S.state.notebooks.push(n); cur = n.id; } else { nb.name = name; nb.mod = Date.now(); } S.save(); draw(); };
        }
        if (id === 'nbDel') { $('#nbForm').innerHTML = `<div class="fb bad"><div>Xóa sổ “${esc(nb.name)}”? Các từ vẫn còn trong thẻ ôn tập.<div class="row gap"><button class="btn sm danger" id="nbDelY">Xóa sổ</button><button class="btn sm ghost" id="nbDelN">Giữ lại</button></div></div></div>`; }
        if (id === 'nbDelY') { S.forget('n|' + nb.id); S.state.notebooks = S.state.notebooks.filter(n => n.id !== nb.id); cur = S.state.notebooks[0].id; S.save(); draw(); }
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
    window.READING.forEach(r => r.paras.forEach(p => C.cut(p).forEach(s => add(s, '', 'Đọc: ' + r.title))));
    return out;
  }
  A.routes['w-x'] = hex => {
    const w = decW(hex); if (!w) return A.go('dict');
    view().innerHTML = `<a class="back" href="#dict">${icon('back')} Tra từ</a><div id="wbody"></div>`;
    withDict($('#wbody'), again => { if (!again || scrollY < 80 || $('.dict-loading')) renderWord(w); });
  };
  function renderWord(w) {
    const ids = D.entries(w); const core = C.LEX.get(w);
    const chars = Array.from(w).filter(c => /[㐀-鿿豈-﫿]/.test(c));
    if (!ids.length && !core && !D.full && !D.error) { $('#wbody').innerHTML = loadingBox(); return; }
    if (!ids.length && !core) { $('#wbody').innerHTML = `<h1 lang="zh-Hant-TW">${esc(w)}</h1><p class="muted">Từ này chưa có trong từ điển. Xem từng chữ:</p><div class="chips">${chars.map(c => `<a class="chip-btn" href="${A.charHref(c)}" lang="zh-Hant-TW">${esc(c)}</a>`).join('')}</div>`; return; }
    const simp = ids.length && D.S[ids[0]] !== w ? D.S[ids[0]] : '';
    const nbs = S.state.notebooks; const inNb = nbs.filter(n => n.words.some(x => x.w === w));
    // nhóm theo cách đọc
    const groups = new Map(); ids.forEach(i => { const k = D.P[i].toLowerCase(); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(i); });
    const firstPy = ids.length ? D.twPy(ids[0]).py : core[0].py;
    const vocabNote = (() => { for (const l of window.LESSONS) for (const v of l.vocab) if (v[0] === w) return { l, v }; return null; })();
    const mainland = window.CHECKS.MAINLAND.find(m => m[1] === w || m[1].split(' / ').includes(w)) || window.CHECKS.MAINLAND.find(m => m[0] === w);
    const ex = contentExamples(w), life = A.doiExamples ? A.doiExamples(w) : '';
    const comps = D.compounds(w, 30);
    const lessons = window.LESSONS.filter(l => l.vocab.some(v => v[0] === w));
    $('#wbody').innerHTML = `
      <header class="w-head">${A.pic ? A.pic(w, 'xl') : ''}<div class="w-big" lang="zh-Hant-TW" role="heading" aria-level="1">${esc(w)}</div>
        <div class="w-meta">${simp ? `<p class="muted small">Giản thể: <span lang="zh-Hans">${esc(simp)}</span></p>` : ''}
          <div class="row gap wrap">${A.say(w, 'Nghe')}${A.saySlow(w)}</div>
          <div class="row gap wrap"><label class="sr" for="nbSel">Chọn sổ tay</label><select id="nbSel">${nbs.map(n => `<option value="${n.id}">${esc(n.name)}</option>`).join('')}</select><button class="btn ${inNb.length ? '' : 'primary'} sm" id="saveW">${inNb.length ? 'Đã lưu · lưu thêm' : 'Lưu vào sổ tay'}</button>${A.masterBtn(w, true)}</div>
          ${inNb.length ? `<p class="muted small">Có trong: ${inNb.map(n => esc(n.name)).join(', ')}</p>` : ''}</div></header>
      ${core ? `<section class="panel flat"><h4>Trong khóa học</h4><p><span class="d-py big">${esc(core[0].py)}</span> <span class="zy">${esc(C.toZhuyin(core[0].py))}</span></p><p>${esc(core.map(e => e.vi).join('; '))}</p>${A.en(w)}${vocabNote && vocabNote.v[3] ? `<p class="v-note">${esc(vocabNote.v[3])}</p>` : ''}${lessons.length ? `<p class="small">Bài: ${lessons.map(l => `<a href="#lesson-${l.id}">${esc(l.level + ' · ' + l.title)}</a>`).join(', ')}</p>` : ''}</section>` : ''}
      ${mainland ? `<div class="notice">${mainland[1].split(' / ').includes(w) ? `Ở Đài Loan dùng <b lang="zh-Hant-TW">${esc(w)}</b>; đại lục thường nói <span lang="zh-Hant-TW">${esc(mainland[0])}</span> (${esc(mainland[2])}).` : `<b lang="zh-Hant-TW">${esc(w)}</b> là cách nói thường gặp ở đại lục. Ở Đài Loan thường dùng <a lang="zh-Hant-TW" href="${A.wordHref(mainland[1].split(' / ')[0])}">${esc(mainland[1])}</a> (${esc(mainland[2])}).`}</div>` : ''}
      ${Array.from(groups.values()).map((g, gi) => readingBlock(w, g, gi)).join('')}
      <section class="panel"><h2>Chữ Hán trong từ</h2><div class="charcards">${chars.map(c => `<a class="charcard" href="${A.charHref(c)}"><span class="cc-c" lang="zh-Hant-TW">${esc(c)}</span><span class="cc-hv">${esc((D.hv[c] ? D.hvChar(c, '') : '').split(',')[0].toUpperCase())}</span><span class="small muted">Thứ tự nét, bộ thủ →</span></a>`).join('')}</div>${chars.length ? `<p><a class="btn sm" href="#viet-${enc(w)}">${icon('pen')} Luyện viết ${chars.length > 1 ? 'cả từ' : 'chữ này'}</a></p>` : ''}${chars.length === 1 ? '<div id="inlineStroke"></div>' : ''}</section>
      ${life ? `<section class="panel"><h2>Gặp ngoài đời</h2><div class="ex-list">${life}</div></section>` : ''}
      <section class="panel"${!ex.length && life && !Gr.AI.mode() ? ' hidden' : ''}><h2>Ví dụ</h2>${ex.length ? `<div class="ex-list">${ex.map(e => `<div class="ex-row"><div class="ex-main">${A.zh(e.zh)}${e.vi ? A.tr(e.vi) : ''}<p class="muted small">${esc(e.src)}</p></div><div class="ex-act">${A.say(e.zh)}</div></div>`).join('')}</div>` : '<p class="muted">Chưa có câu ví dụ trong khóa học.</p>'}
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
    return esc(D.trad(s)).replace(/([㐀-鿿豈-﫿]+)(?:\|[㐀-鿿豈-﫿]+)?\[([^\]]+)\]/g, (m, t, p) => `<a href="${A.wordHref(t)}" lang="zh-Hant-TW">${t}</a> <span class="muted">${esc(D.marks(p))}</span>`)
      .replace(/(^|[^">\w])([㐀-鿿豈-﫿]{1,6})(?=[^<\w]|$)/g, (m, pre, t) => `${pre}<a href="${A.wordHref(t)}" lang="zh-Hant-TW">${t}</a>`).replace(/\[([^\]<>]*[1-5])\]/g, (m, p) => `<span class="d-py">${D.marks(p)}</span>`);
  }
  function readingBlock(w, g, gi) {
    const i = g[0]; const tp = D.twPy(i); const cv = D.mark(D.P[i]);
    const parsed = g.map(k => D.parseMeaning(k));
    const senses = parsed.flatMap(p => p.senses); const measure = Array.from(new Set(parsed.flatMap(p => p.measure))); const notes = parsed.flatMap(p => p.notes);
    const tw = parsed.some(p => p.twOnly);
    return `<section class="panel reading"><div class="rd-head"><span class="d-py big">${esc(tp.py)}</span><span class="zy">${esc(C.toZhuyin(tp.py.toLowerCase()))}</span><span class="d-hv big">${esc(D.hvWord(w, D.P[i]).toUpperCase())}</span>${tp.tw && tp.py.toLowerCase() !== cv.toLowerCase() ? `<span class="tag pro" title="Cách đọc chuẩn chung: ${esc(cv)}">Cách đọc Đài Loan</span>` : tp.full ? '<span class="tag" title="Người Đài Loan ít dùng thanh nhẹ">Đọc đủ thanh</span>' : ''}${tw ? '<span class="tag">Dùng ở Đài Loan</span>' : ''}${gi === 0 ? '' : A.say(w)}</div>
      ${(tp.tw || tp.full) && tp.py.toLowerCase() !== cv.toLowerCase() ? `<p class="muted small">Cách đọc chuẩn chung (đại lục): ${esc(cv)}</p>` : ''}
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
        <div class="writer-box" id="wPad"></div>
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
    A.writePad($('#wPad'), { ch, onDone: r => { C.SRS.card(ch); saveInfo(ch); A.logWrite(r); S.save(); } });
    if (innerHeight < 520) A.showPad($('.wp-box'));
  }

  /* ---------- Ô tìm kiếm trên thanh trên cùng ---------- */
  A.topSearch = q => { A.dictQuery = q; try { C.local.set('tocfl-tw-dq', q); } catch (e) { /* bỏ qua */ } addHistory(q); A.go('dict'); };
})();


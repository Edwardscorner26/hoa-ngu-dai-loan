/* Ôn tập, từ vựng, thư viện cấu trúc, sổ lỗi, trang trung chuyển */
(function () {
  'use strict';
  const C = window.Core, Gr = window.Grader, S = C.Store, esc = C.esc, A = window.App;
  const { $, $$ } = A; const view = () => $('#view'); const icon = A.icon;

  /* ---------- Ôn tập ---------- */
  function learnedEx() { return Object.values(A.EX).filter(x => A.introduced(x.s)); }
  function buildSession(kind, cat) {
    const st = S.state, now = Date.now(); const q = [];
    const dueErr = st.errors.filter(e => !e.resolved && e.due <= now && A.EX[e.ref]);
    if (kind === 'mix' || kind === 'errors') dueErr.sort((a, b) => b.count - a.count).slice(0, kind === 'errors' ? 12 : 5).forEach(e => q.push({ t: 'ex', ex: A.EX[e.ref], ref: e.ref, why: 'Bạn từng làm sai câu này' }));
    if (kind === 'cat') {
      st.errors.filter(e => !e.resolved && A.EX[e.ref] && (e.cats || []).includes(cat)).slice(0, 6).forEach(e => q.push({ t: 'ex', ex: A.EX[e.ref], ref: e.ref, why: 'Lỗi ' + Gr.CAT[cat].toLowerCase() }));
      // bài cùng dạng lỗi
      const pool = learnedEx().filter(x => !q.some(y => y.ex.id === x.id)).filter(x => cat === 'order' ? x.kind === 'order' : cat === 'particle' ? /[了過得的嗎吧]/.test(x.kind === 'order' ? x.data.p : x.data.a[0]) : cat === 'hanzi' || cat === 'tone' || cat === 'vocab' ? x.kind === 'type' : true);
      C.shuffle(pool).slice(0, Math.max(0, 8 - q.length)).forEach(x => q.push({ t: 'ex', ex: x, why: 'Luyện thêm dạng ' + Gr.CAT[cat].toLowerCase() }));
    }
    if (kind === 'mix') {
      // cấu trúc yếu
      const weak = window.GRAMMAR.filter(g => A.introduced(g.id) && A.mastery(g.id) < 60).map(g => g.id);
      const pool = learnedEx().filter(x => weak.includes(x.s) && !q.some(y => y.ex.id === x.id));
      C.shuffle(pool).slice(0, 3).forEach(x => q.push({ t: 'ex', ex: x, why: 'Cấu trúc còn yếu: ' + A.G(x.s).zh }));
      C.SRS.due().slice(0, 6).forEach(w => q.push({ t: 'card', w }));
    }
    if (kind === 'vocab') C.SRS.due().slice(0, 20).forEach(w => q.push({ t: 'card', w }));
    if (kind === 'structure') { const pool = learnedEx().filter(x => x.s === cat); C.shuffle(pool).forEach(x => q.push({ t: 'ex', ex: x, why: 'Luyện cấu trúc ' + A.G(cat).zh })); }
    return C.shuffle(q.filter(x => x.t === 'ex')).concat(q.filter(x => x.t === 'card'));
  }
  A.routes.review = () => {
    const st = S.state, now = Date.now();
    const dueErr = st.errors.filter(e => !e.resolved && e.due <= now && A.EX[e.ref]).length;
    const dueVoc = C.SRS.due().length;
    const weak = window.GRAMMAR.filter(g => A.introduced(g.id) && A.mastery(g.id) < 60);
    const cats = {}; st.errors.filter(e => !e.resolved && A.EX[e.ref]).forEach(e => (e.cats || []).forEach(c => { if (c !== 'note') cats[c] = (cats[c] || 0) + 1; }));
    const anyLearned = window.GRAMMAR.some(g => A.introduced(g.id));
    view().innerHTML = `<h1>Ôn tập</h1>
      <p class="lead">Bài ôn được tạo từ những câu bạn từng làm sai, từ sắp quên và cấu trúc còn yếu. Chỉ dùng cấu trúc bạn đã học.</p>
      ${!anyLearned && !dueVoc ? `<div class="notice">Bạn chưa học cấu trúc nào. <a href="#lesson-a1-1">Bắt đầu bài đầu tiên</a> để có nội dung ôn tập.</div>` : ''}
      <div class="stats"><div class="stat ${dueErr ? 'attn' : ''}"><b>${dueErr}</b><span>Câu sai đến hạn làm lại</span></div><div class="stat"><b>${dueVoc}</b><span>Thẻ từ đến hạn</span></div><a class="stat" href="#vocab" id="mStat"><b>${Object.keys(st.vocab).filter(w => C.SRS.isMastered(w)).length}</b><span>Từ đã thuộc (không ôn nữa)</span></a><div class="stat"><b>${weak.length}</b><span>Cấu trúc dưới 60%</span></div></div>
      <div class="row gap wrap"><button class="btn primary" data-sess="mix" ${dueErr + dueVoc + weak.length ? '' : 'disabled'}>Bắt đầu buổi ôn hôm nay</button><button class="btn" data-sess="errors" ${dueErr ? '' : 'disabled'}>Chỉ làm lại câu sai</button><button class="btn" data-sess="vocab" ${dueVoc ? '' : 'disabled'}>Ôn thẻ từ</button></div>
      ${Object.keys(cats).length ? `<section class="panel"><h2>Ôn theo loại lỗi</h2><div class="cat-grid">${Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([c, n]) => `<button class="cat-card" data-sess="cat" data-cat="${c}"><span class="cat cat-${c}">${Gr.CAT[c]}</span><b>${n}</b><small>lỗi chưa khắc phục</small></button>`).join('')}</div></section>` : ''}
      ${weak.length ? `<section class="panel"><h2>Cấu trúc cần củng cố</h2><div class="chips">${weak.map(g => `<button class="chip-btn" data-sess="structure" data-cat="${g.id}"><span lang="zh-Hant-TW">${esc(g.zh)}</span> · ${A.mastery(g.id)}%</button>`).join('')}</div></section>` : ''}
      <div id="session"></div>`;
    view().onclick = ev => { const b = ev.target.closest('[data-sess]'); if (b) runSession(buildSession(b.dataset.sess, b.dataset.cat)); };
  };
  // Chấm thẻ xong thì tự sang thẻ kế, khỏi phải bấm thêm lần nữa
  function autoNext(nx) { setTimeout(() => { if (nx.isConnected) nx.click(); }, 320); }
  // Phím tắt khi ôn thẻ: cách để lật, 1–4 để chấm, S để nghe
  document.addEventListener('keydown', ev => {
    const f = $('.flash'); if (!f || ev.ctrlKey || ev.metaKey || ev.altKey || ev.target.closest('input,textarea,select') || $('.modal-wrap')) return;
    const flip = $('[data-flip]', f), k = ev.key.toLowerCase(); let b = null;
    if ((k === ' ' || k === 'enter') && flip && !flip.hidden) b = flip; else if (/^[1-4]$/.test(k) && flip && flip.hidden) b = $(`.grades [data-g="${k - 1}"]`, f); else if (k === 's') b = $('[data-say]', f);
    if (b) { ev.preventDefault(); b.click(); }
  });
  function runSession(q) {
    const box = view(); let i = 0, okN = 0;
    if (!q.length) { A.toast('Không có mục nào để ôn lúc này.'); return; }
    function next() {
      if (i >= q.length) {
        const good = okN >= q.length * .6; if (good) A.party();
        box.innerHTML = `<h1>Hoàn thành buổi ôn</h1>${A.finish(good, `Đúng ${okN}/${q.length} mục`)}<p class="muted">Câu làm đúng sẽ được hẹn ôn lại sau 1, 3, rồi 7 ngày; đúng ba lần liên tiếp thì lỗi được đánh dấu đã khắc phục.</p><div class="row gap"><a class="btn primary" href="#review">Về trang ôn tập</a><a class="btn ghost" href="#errors">Xem sổ lỗi</a></div>`;
        return;
      }
      const it = q[i];
      box.innerHTML = `<div class="lesson-head"><button class="back linkish" data-quit>${icon('back')} Thoát</button><div>Ôn tập · ${i + 1}/${q.length}</div></div><span class="meter"><i class="grow" style="width:${i / q.length * 100}%;--from:${Math.max(0, i - 1) / q.length * 100}%"></i></span><p class="muted small">${esc(it.why || '')}</p><section class="step" id="sb"></section><div class="step-nav${it.t === 'card' ? ' auto' : ''}"><span></span><button class="btn primary" id="nx" disabled>Tiếp ${icon('next')}</button></div>`;
      const sb = $('#sb'); const nx = $('#nx');
      const done = ok => { if (ok) okN++; nx.disabled = false; };
      if (it.t === 'card') flashcard(sb, it.w, g => { done(g >= 2); autoNext(nx); });
      else {
        const ex = it.ex; const hint = A.hintLevel(ex.s, 4);
        let first = true;
        const onResult = (ok, res, hintUsed, tries, user) => {
          A.exResult(ex.id, ok);
          if (first) { first = false; A.recordAttempt(ex.s, ok, hintUsed); if (it.ref) A.reviewResult(it.ref, ok); else if (!ok) A.logError({ kind: ex.kind, ref: ex.id, sid: ex.s, lesson: ex.lesson, user, correct: ex.kind === 'order' ? res.target.join('') : res.answer, cats: res.cats, msgs: res.issues.map(x => x.msg) }); }
          if (ok) { if (A.markDaily) A.markDaily('review'); done(tries === 1); if (tries === 1 && A.addXP) A.addXP(5, sb); }
        };
        const onReveal = () => { if (first) { first = false; if (it.ref) A.reviewResult(it.ref, false); } done(false); };
        if (ex.kind === 'order') A.mountOrder(sb, ex.data, { hint, onResult, onReveal }); else A.mountTyping(sb, ex.data, { hint, onResult, onReveal });
      }
      nx.onclick = () => { i++; next(); window.scrollTo(0, 0); }; A.enter(sb, i ? 1 : 0);
      $('[data-quit]').onclick = () => A.rerender();
    }
    box.onclick = null; next();
  }
  A.runSession = runSession;

  /* ---------- Thẻ từ ---------- */
  function flashcard(el, w, onGrade, reverse) {
    const e = C.lookup(w) || { py: '', vi: '' };
    const ex = findExample(w);
    if (C.SRS.isMastered(w)) { el.innerHTML = `<div class="flash"><div class="f-w" lang="zh-Hant-TW">${esc(w)}</div><p class="muted">Bạn đã đánh dấu thuộc từ này, nên bỏ qua.</p></div>`; onGrade(3); return; }
    el.innerHTML = `<div class="flash"><div class="f-front">${reverse ? `<p class="f-vi">${esc(e.vi)}</p>${A.en(w)}<p class="muted small">Nhớ lại chữ Hán và cách đọc</p>` : `<div class="f-w" lang="zh-Hant-TW">${esc(w)}</div>${A.say(w)}<p class="muted small">Bạn có nhớ cách đọc và nghĩa không?</p>`}</div>
      <div class="f-back" hidden>${A.pic ? A.pic(w, 'lg') : ''}<div class="f-w" lang="zh-Hant-TW">${esc(w)}</div><div class="v-py">${esc(e.py)} ${A.say(w)} <span class="zy">${esc(C.toZhuyin(e.py))}</span></div><div class="v-vi">${esc(e.vi)}</div>${A.en(w)}${ex ? `<div class="v-ex">${A.zh(ex.zh)}${A.tr(ex.vi)}</div>` : ''}</div>
      <div class="row gap wrap center"><button class="btn primary" data-flip>Xem đáp án</button><button class="btn ghost" data-g="m">Đã thuộc, bỏ qua</button></div>
      <div class="grades" hidden><button class="btn g0" data-g="0">Quên</button><button class="btn g1" data-g="1">Khó</button><button class="btn g2" data-g="2">Nhớ</button><button class="btn g3" data-g="3">Dễ</button></div>
      <p class="grades-m center-t" hidden><button class="linkish small" data-g="m">Tôi đã thuộc từ này, không cần ôn lại nữa</button></p><p class="muted small center-t keys">Phím tắt: cách để xem đáp án, 1–4 để chấm, S để nghe</p></div>`;
    el.onclick = ev => {
      if (ev.target.closest('[data-flip]')) { A.hold(); $('.f-back', el).hidden = false; $('.f-front', el).hidden = true; $('[data-flip]', el).hidden = true; const sk = $('[data-flip] + [data-g="m"]', el); if (sk) sk.hidden = true; $('.grades', el).hidden = false; $('.grades-m', el).hidden = false; if (reverse) C.Speech.speak(w); }
      const g = ev.target.closest('[data-g]'); if (!g || g.disabled) return;
      $$('[data-g]', el).forEach(b => b.disabled = true);
      if (g.dataset.g === 'm') { C.SRS.master(w, true); S.save(); $('.f-back', el).hidden = false; $('.grades-m', el).innerHTML = '<span class="small ok-t">Đã đánh dấu thuộc. Từ này sẽ không vào ôn tập nữa (bỏ đánh dấu ở trang Từ vựng).</span>'; $('.grades-m', el).hidden = false; onGrade(3); return; }
      C.SRS.grade(w, +g.dataset.g); if (A.markDaily) A.markDaily('review'); S.save(); onGrade(+g.dataset.g);
    };
  }
  A.flashcard = flashcard;
  function findExample(w) {
    const own = (S.state.wordInfo || {})[w]; if (own && own.ex) return own.ex; // câu trong bản ghi âm của người học
    for (const l of window.LESSONS) for (const v of l.vocab) if (v[0] === w && v[1]) return { zh: v[1], vi: v[2] };
    for (const g of window.GRAMMAR) for (const e of g.examples) if (e.zh.includes(w)) return e;
    for (const l of window.LISTENING) for (const x of l.lines) if (x[1].includes(w)) return { zh: x[1], vi: x[2] };
    return null;
  }
  A.findExample = findExample;

  /* ---------- Từ vựng ---------- */
  function allVocab() {
    const list = []; const seen = new Set();
    window.LESSONS.forEach(l => l.vocab.forEach(v => { if (!seen.has(v[0])) { seen.add(v[0]); list.push({ w: v[0], src: l.id, srcName: l.title, level: l.level, note: v[3] }); } }));
    window.PRO_TOPICS.forEach(t => t.terms.forEach(x => { if (!seen.has(x[0])) { seen.add(x[0]); list.push({ w: x[0], src: 'pro-' + t.id, srcName: t.title, level: 'Chuyên ngành', note: x[1] }); } }));
    return list;
  }
  A.allVocab = allVocab;
  A.routes.vocab = () => {
    const list = allVocab(); const st = { q: '', f: 'all', src: 'all' };
    try { const saved = JSON.parse(localStorage.getItem('tocfl-tw-vocab-filter') || 'null'); if (saved) Object.assign(st, saved); } catch (e) { /* bỏ qua */ }
    view().innerHTML = `<h1>Từ vựng</h1><p class="lead">${list.length} từ trong các bài học và chủ đề chuyên ngành. Từ được đưa vào thẻ ôn tập khi bạn học qua bước Từ vựng, hoặc khi bạn tự thêm.</p>
      <div class="row gap wrap"><button class="btn primary" id="cardsBtn">Ôn thẻ đến hạn (${C.SRS.due().length})</button><button class="btn" id="revBtn">Ôn ngược: nghĩa → chữ</button></div>
      <div class="filters"><label class="sr" for="vq">Tìm từ</label><input id="vq" type="search" placeholder="Tìm chữ Hán, pinyin không dấu hoặc nghĩa tiếng Việt" value="${esc(st.q)}">
      <label class="sr" for="vf">Trạng thái</label><select id="vf"><option value="all">Mọi trạng thái</option><option value="new">Chưa học</option><option value="learning">Đang học</option><option value="known">Đã nhớ</option><option value="mastered">Đã thuộc</option></select>
      <label class="sr" for="vs">Nguồn</label><select id="vs"><option value="all">Mọi bài</option>${window.LESSONS.map(l => `<option value="${l.id}">${l.level} · ${esc(l.title)}</option>`).join('')}${window.PRO_TOPICS.map(t => `<option value="pro-${t.id}">Chuyên ngành · ${esc(t.title)}</option>`).join('')}</select></div>
      <div class="row gap wrap vocab-tools" id="vbulk"></div>
      <div id="vlist" class="vtable"></div>`;
    $('#vf').value = st.f; $('#vs').value = st.src;
    function draw() {
      const q = st.q.trim().toLowerCase();
      const rows = list.filter(x => {
        const e = C.lookup(x.w) || { py: '', vi: '' }; const status = C.SRS.status(x.w);
        if (st.f !== 'all' && status !== st.f) return false; if (st.src !== 'all' && x.src !== st.src) return false;
        if (!q) return true; return x.w.includes(q) || e.vi.toLowerCase().includes(q) || C.toneless(e.py).includes(q.replace(/\s/g, '')) || e.py.includes(q);
      });
      $('#vlist').innerHTML = rows.length ? rows.map(x => { const e = C.lookup(x.w) || { py: '', vi: '' }; const s = C.SRS.status(x.w); return `<button class="vrow" data-w="${esc(x.w)}"><span class="v-w" lang="zh-Hant-TW">${esc(x.w)}</span><span class="v-py">${esc(e.py)}</span><span class="v-vi">${esc(e.vi)}${A.en(x.w, true)}</span><span class="tag ${s}">${A.STATUS_VI[s]}</span></button>`; }).join('') : '<p class="muted">Không có từ phù hợp.</p>';
      const notM = rows.filter(x => !C.SRS.isMastered(x.w)).length, isM = rows.length - notM;
      $('#vbulk').innerHTML = rows.length ? `<span class="small muted">${rows.length} từ đang hiển thị, ${isM} từ đã thuộc.</span>${notM ? `<button class="btn sm" data-bulk="1">Đánh dấu đã thuộc ${notM} từ này</button>` : ''}${isM ? `<button class="btn sm ghost" data-bulk="0">Học lại ${isM} từ đã thuộc</button>` : ''}` : '';
      $('#vbulk').onclick = ev => { const b = ev.target.closest('[data-bulk]'); if (b) { A.setMastered(rows.map(x => x.w), b.dataset.bulk === '1'); A.toast(b.dataset.bulk === '1' ? 'Đã đánh dấu thuộc. Các từ này sẽ không vào ôn tập nữa.' : 'Đã đưa các từ trở lại danh sách ôn tập.'); } };
      try { localStorage.setItem('tocfl-tw-vocab-filter', JSON.stringify(st)); } catch (e) { /* bỏ qua */ }
    }
    draw();
    $('#vq').oninput = e => { st.q = e.target.value; draw(); };
    $('#vf').onchange = e => { st.f = e.target.value; draw(); };
    $('#vs').onchange = e => { st.src = e.target.value; draw(); };
    $('#vlist').onclick = ev => { const r = ev.target.closest('[data-w]'); if (r) wordModal(r.dataset.w, draw); };
    A.onMasterChange = () => { if ($('#vlist')) draw(); };
    $('#cardsBtn').onclick = () => { const due = C.SRS.due(); if (!due.length) return A.toast('Chưa có thẻ nào đến hạn.'); runSession(due.slice(0, 20).map(w => ({ t: 'card', w }))); };
    $('#revBtn').onclick = () => {
      const pool = Object.keys(S.state.vocab).filter(w => !C.SRS.isMastered(w)); if (!pool.length) return A.toast('Chưa có từ nào cần ôn. Hãy học bước Từ vựng của một bài, hoặc bỏ đánh dấu “đã thuộc” ở một số từ.');
      const q = C.shuffle(pool).slice(0, 12); let i = 0; const box = view();
      const step = () => { if (i >= q.length) return A.rerender(); box.innerHTML = `<div class="lesson-head"><button class="back linkish" data-quit>${icon('back')} Thoát</button><div>Ôn ngược · ${i + 1}/${q.length}</div></div><section class="step" id="sb"></section><div class="step-nav auto"><span></span><button class="btn primary" id="nx" disabled>Tiếp ${icon('next')}</button></div>`; flashcard($('#sb'), q[i], () => { $('#nx').disabled = false; autoNext($('#nx')); }, true); $('#nx').onclick = () => { i++; step(); }; $('[data-quit]').onclick = () => A.rerender(); A.enter($('#sb'), i ? 1 : 0); };
      step();
    };
  };
  function wordModal(w, after) {
    const e = C.lookup(w) || { py: '', vi: '' }; const ex = findExample(w);
    const tw = window.CHECKS.MAINLAND.find(m => m[1] === w || m[1].split(' / ').includes(w));
    const meta = allVocab().find(x => x.w === w);
    const inSrs = !!S.state.vocab[w];
    const m = A.modal(`<div class="wm">${A.pic ? A.pic(w, 'lg') : ''}<div class="v-top"><span class="v-w big" lang="zh-Hant-TW">${esc(w)}</span>${A.say(w)}${A.saySlow(w)}</div>
      <p class="v-py">${esc(e.py)} · <span class="zy">${esc(C.toZhuyin(e.py))}</span></p><p class="v-vi">${esc(e.vi)}</p>${A.en(w)}
      ${meta && meta.note ? `<p class="v-note">${esc(meta.note)}</p>` : ''}
      ${tw ? `<p class="v-note tw">Đài Loan dùng <b lang="zh-Hant-TW">${esc(tw[1])}</b>; đại lục dùng <span lang="zh-Hant-TW">${esc(tw[0])}</span>.</p>` : ''}
      ${ex ? `<h4>Ví dụ</h4>${A.zh(ex.zh)}${A.tr(ex.vi)}` : ''}
      ${meta ? `<p class="muted small">Nguồn: ${esc(meta.srcName)}</p>` : ''}
      <div class="row gap wrap">${A.masterBtn(w)}<button class="btn ${inSrs ? '' : 'primary'}" id="addSrs">${inSrs ? 'Đã có trong thẻ ôn' : 'Thêm vào thẻ ôn tập'}</button><a class="btn" href="${A.wordHref(w)}">Xem trong từ điển</a></div></div>`, { title: 'Từ vựng' });
    $('#addSrs', m.el).onclick = ev => { C.SRS.card(w); S.save(); ev.target.textContent = 'Đã có trong thẻ ôn'; ev.target.classList.remove('primary'); after && after(); };
  }
  A.wordModal = wordModal;

  /* ---------- Thư viện cấu trúc ---------- */
  A.routes.grammar = () => {
    view().innerHTML = `<h1>Cấu trúc câu</h1><p class="lead">Tất cả cấu trúc trong khóa học. Cấu trúc đã học mới xuất hiện trong bài ôn và bài luyện tự do; bạn vẫn có thể đọc trước cấu trúc chưa học.</p>
      ${window.LEVELS.map(lv => { const gs = window.GRAMMAR.filter(g => g.level === lv.id); return gs.length ? `<section class="level l-${lv.id}"><h2>${window.App.lvl(lv.id)} ${esc(lv.name)}</h2><div class="g-list">${gs.map(g => `<a class="g-card" href="#grammar-${g.id}"><span class="g-zh" lang="zh-Hant-TW">${esc(g.zh)}</span><b>${esc(g.name)}</b>${g.pro ? '<span class="tag pro">Chuyên ngành</span>' : ''}<span class="g-st">${A.introduced(g.id) ? `<span class="meter sm"><i style="width:${A.mastery(g.id)}%"></i></span><small>${A.mastery(g.id)}% thành thạo</small>` : '<small class="muted">Chưa học</small>'}</span></a>`).join('')}</div></section>` : ''; }).join('')}`;
  };
  A.routes['grammar-x'] = id => {
    const g = A.G(id); if (!g) return A.go('grammar');
    const lessons = window.LESSONS.filter(l => l.structures.includes(id));
    const wrong = S.state.errors.filter(e => e.sid === id).sort((a, b) => b.t - a.t).slice(0, 20);
    const created = (S.state.created || []).filter(c => (c.s || []).includes(id)).slice(-10).reverse();
    view().innerHTML = `<a class="back" href="#grammar">${icon('back')} Cấu trúc câu</a>
      ${A.structureCard(g)}
      <section class="panel"><h2>Học và luyện</h2><div class="row gap wrap">${lessons.map(l => `<a class="btn" href="#lesson-${l.id}">Bài: ${esc(l.title)}</a>`).join('')}${A.introduced(id) ? `<button class="btn primary" id="practiceS">Luyện riêng cấu trúc này</button>` : '<span class="muted small">Học bài chứa cấu trúc này để mở phần luyện tập.</span>'}</div></section>
      <section class="panel"><h2>Lịch sử câu sai</h2>${wrong.length ? `<ul class="hist">${wrong.map(e => `<li><span class="muted small">${new Date(e.t).toLocaleDateString('vi-VN')}</span> <span class="zh-line del" lang="zh-Hant-TW">${esc(e.user)}</span>${e.correct ? ` → <span class="zh-line" lang="zh-Hant-TW">${esc(e.correct)}</span>` : ''} ${(e.cats || []).map(c => `<span class="cat cat-${c}">${Gr.CAT[c]}</span>`).join('')}${e.resolved ? ' <span class="tag ok">Đã khắc phục</span>' : ''}</li>`).join('')}</ul>` : '<p class="muted">Chưa có câu sai nào với cấu trúc này.</p>'}</section>
      <section class="panel"><h2>Câu bạn tự đặt</h2>${created.length ? created.map(c => `<div class="ex-row"><div class="ex-main">${A.zh(c.text)}</div><span class="tag ${c.ok ? 'ok' : ''}">${c.ok ? 'Không lỗi' : 'Có lỗi'}</span></div>`).join('') : '<p class="muted">Bạn chưa tự đặt câu nào với cấu trúc này.</p>'}</section>`;
    const b = $('#practiceS'); if (b) b.onclick = () => runSession(buildSession('structure', id));
  };

  /* ---------- Sổ lỗi ---------- */
  A.routes.errors = () => {
    let f = 'all', showResolved = false;
    function draw() {
      const all = S.state.errors.slice().sort((a, b) => b.t - a.t);
      const cats = {}; all.filter(e => !e.resolved).forEach(e => (e.cats || []).forEach(c => { cats[c] = (cats[c] || 0) + 1; }));
      const list = all.filter(e => (showResolved || !e.resolved) && (f === 'all' || (e.cats || []).includes(f)));
      view().innerHTML = `<h1>Sổ lỗi</h1><p class="lead">Mỗi lỗi được nhóm theo loại. Câu sai trong bài tập có thể làm lại ngay; đúng ba lần liên tiếp (cách nhau 1, 3, 7 ngày) thì lỗi được tính là đã khắc phục.</p>
        <div class="chips"><button class="chip-btn ${f === 'all' ? 'on' : ''}" data-f="all">Tất cả (${all.filter(e => !e.resolved).length})</button>${Object.keys(Gr.CAT).filter(c => c !== 'note').map(c => `<button class="chip-btn ${f === c ? 'on' : ''}" data-f="${c}"><span class="dot cat-bg-${c}"></span>${Gr.CAT[c]} (${cats[c] || 0})</button>`).join('')}</div>
        <label class="check"><input type="checkbox" id="showRes" ${showResolved ? 'checked' : ''}> Hiện cả lỗi đã khắc phục</label>
        <div class="err-list">${list.length ? list.map(e => errRow(e)).join('') : '<p class="muted">Không có lỗi nào trong mục này.</p>'}</div>`;
    }
    function errRow(e) {
      const ex = A.EX[e.ref] || A.EX[(e.ref || '').replace(/:tone$/, '')]; const g = A.G(e.sid);
      const kind = { order: 'Ghép câu', type: 'Gõ câu', free: 'Tự đặt câu', write: 'Bài viết', ai: 'Claude chữa', dict: 'Chính tả', tone: 'Thanh điệu' }[e.kind] || e.kind;
      return `<article class="err ${e.resolved ? 'resolved' : ''}"><div class="err-head"><span class="tag">${kind}</span>${(e.cats || []).filter(c => c !== 'note').map(c => `<span class="cat cat-${c}">${Gr.CAT[c]}</span>`).join('')}<span class="muted small">${new Date(e.t).toLocaleDateString('vi-VN')} · sai ${e.count} lần</span>${e.resolved ? '<span class="tag ok">Đã khắc phục</span>' : ''}</div>
        ${ex ? `<p class="small muted">${esc(ex.data.vi)}</p>` : ''}
        <div class="diff"><div><span class="muted small">Bạn viết</span><p class="zh-line" lang="zh-Hant-TW">${esc(e.user || '—')}</p></div>${e.correct ? `<div><span class="muted small">Đáp án</span><p class="zh-line" lang="zh-Hant-TW">${esc(e.correct)}</p></div>` : ''}</div>
        <details><summary>Giải thích</summary><ul class="issues">${(e.msgs || []).map(m => `<li>${esc(m)}</li>`).join('')}</ul></details>
        <div class="row gap wrap">${ex && !e.resolved ? `<button class="btn sm primary" data-retry="${esc(e.ref)}">Làm lại</button>` : ''}${!e.resolved ? `<button class="btn sm ghost" data-resolve="${esc(e.id)}">Đánh dấu đã khắc phục</button>` : ''}${g ? `<button class="btn sm ghost" data-show-s="${g.id}">Xem cấu trúc ${esc(g.zh)}</button>` : ''}</div></article>`;
    }
    draw();
    view().onclick = ev => {
      const fb = ev.target.closest('[data-f]'); if (fb) { f = fb.dataset.f; draw(); return; }
      const rs = ev.target.closest('[data-resolve]'); if (rs) { const e = S.state.errors.find(x => x.id === rs.dataset.resolve); if (e) { e.resolved = true; e.mod = Date.now(); S.save(); A.toast('Đã đánh dấu lỗi này là đã khắc phục.'); } draw(); return; }
      const r = ev.target.closest('[data-retry]'); if (r) { const ex = A.EX[r.dataset.retry] || A.EX[r.dataset.retry.replace(/:tone$/, '')]; runSession([{ t: 'ex', ex, ref: r.dataset.retry, why: 'Làm lại câu sai' }]); return; }
      const s = ev.target.closest('[data-show-s]'); if (s) A.showStructure(s.dataset.showS);
    };
    view().onchange = ev => { if (ev.target.id === 'showRes') { showResolved = ev.target.checked; draw(); } };
  };

  /* ---------- Trang trung chuyển (điện thoại) ---------- */
  A.routes.skills = () => {
    view().innerHTML = `<h1>Luyện kỹ năng</h1><div class="hub">
      <a class="hub-card h-listen" href="#listen">${icon('ear')}<b>Nghe</b><span>Hội thoại, bản tin, chép chính tả</span></a>
      <a class="hub-card h-read" href="#read">${icon('read')}<b>Đọc</b><span>Tin nhắn, email, tin tức, tài liệu kỹ thuật</span></a>
      <a class="hub-card h-viet" href="#viet">${icon('brush')}<b>Luyện viết chữ</b><span>Viết từng nét bằng tay, chấm ngay</span></a>
      <a class="hub-card h-write" href="#write">${icon('pen')}<b>Viết</b><span>Từ câu đến báo cáo, có chữa bài</span></a>
      <a class="hub-card h-pro" href="#pro">${icon('bolt')}<b>Chuyên ngành</b><span>Điện tử công suất</span></a></div>`;
  };
  A.routes.more = () => {
    view().innerHTML = `<h1>Thêm</h1><div class="hub compact">
      <a class="hub-card h-rec" href="#rec">${icon('mic')}<b>Học từ ghi âm</b><span>Chép lời, dịch, lọc từ mới từ bản ghi âm đến 3 tiếng</span></a>
      <a class="hub-card h-exam" href="#exam">${icon('flag')}<b>Luyện thi TOCFL</b><span>Đề luyện nghe – đọc, thi thử tính giờ, đoán dạng đề</span></a>
      <a class="hub-card h-plan" href="#plan">${icon('bell')}<b>Kế hoạch & nhắc học</b><span>Lộ trình theo tuần, việc hôm nay, nhắc qua lịch và email</span></a>
      <a class="hub-card h-listen" href="#listen">${icon('ear')}<b>Nghe</b><span>Hội thoại, bản tin, chép chính tả</span></a>
      <a class="hub-card h-read" href="#read">${icon('read')}<b>Đọc</b><span>Tin nhắn, email, tài liệu kỹ thuật</span></a>
      <a class="hub-card h-viet" href="#viet">${icon('brush')}<b>Luyện viết chữ</b><span>Viết từng nét bằng tay, chấm ngay</span></a>
      <a class="hub-card h-write" href="#write">${icon('pen')}<b>Viết</b><span>Từ câu đến báo cáo, có chữa bài</span></a>
      <a class="hub-card h-topics" href="#topics">${icon('image')}<b>Chủ đề có hình</b><span>Từ vựng theo chủ đề, trò chơi</span></a>
      <a class="hub-card h-notes" href="#notes">${icon('star')}<b>Sổ tay</b><span>Từ đã lưu khi tra cứu</span></a>
      <a class="hub-card h-grammar" href="#grammar">${icon('grammar')}<b>Cấu trúc câu</b><span>Thư viện, lịch sử câu sai</span></a>
      <a class="hub-card h-vocab" href="#vocab">${icon('vocab')}<b>Từ vựng</b><span>Danh sách và thẻ ôn</span></a>
      <a class="hub-card h-errors" href="#errors">${icon('alert')}<b>Sổ lỗi</b><span>Lỗi theo loại, làm lại</span></a>
      <a class="hub-card h-pro" href="#pro">${icon('bolt')}<b>Chuyên ngành</b><span>Điện tử công suất</span></a>
      <a class="hub-card h-sync" href="#sync">${icon('review')}<b>Đồng bộ</b><span>Laptop ↔ điện thoại, hai tài khoản</span></a>
      ${window.claude && window.claude.use ? '' : `<a class="hub-card h-offline" href="#offline">${icon('down')}<b>Học không cần mạng</b><span>Cài lên máy, tải sẵn từ điển</span></a>`}
      <a class="hub-card h-prefs" href="#prefs">${icon('gear')}<b>Cài đặt</b><span>Phiên âm, giọng đọc, AI, sao lưu</span></a></div>`;
  };
})();


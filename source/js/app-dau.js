/* Đấu từ: đua 20 từ với gấu, với lượt hay nhất của chính mình, hoặc với bạn bè qua một đường link. Không cần máy chủ:
   link chứa 20 từ và thời gian trả lời từng câu của người thách; người nhận chơi đúng bộ đó, đấu với “bản ghi” của người kia.
   Kết quả: S.state.play['dau:<đối thủ>'] = { best: 1 thua, 2 thắng, 3 thắng đậm; x: { w, l } } */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, { $, $$ } = A, view = () => $('#view'), icon = A.icon;
  const N = 20, TIME = 10, HP = 100, GHOST = 'hn-dau-bong', CFG = 'hn-dau';
  const rnd = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const mix = (l, r) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const getJ = k => { try { return JSON.parse(C.local.get(k)) || {}; } catch (e) { return {}; } }, putJ = (k, v) => { try { C.local.set(k, JSON.stringify(v)); } catch (e) { /* đầy bộ nhớ: bỏ qua */ } };
  const shortVi = v => String(v || '').split(';')[0].replace(/\s*\([^)]*\)/g, '').trim() || String(v || '');

  /* ---------- Bộ từ ---------- */
  const isWord = w => /^[㐀-鿿]{1,6}$/.test(w), ok = w => { const e = C.lookup(w); return isWord(w) && e && e.py && e.vi; };
  function setOf(id) { // → { t: tên, w: [từ] }
    const [k, r] = [id.split(':')[0], id.slice(id.indexOf(':') + 1)];
    if (k === 'lv') { const s = new Set(); window.LESSONS.filter(l => l.level === r && !l.pro).forEach(l => l.vocab.forEach(v => s.add(v[0]))); window.TOPICS.filter(t => t.level === r && !t.pro).forEach(t => t.words.forEach(x => s.add(x[0]))); return { t: 'Cấp ' + r, w: Array.from(s).filter(ok) }; }
    if (k === 'tp') { const t = window.TOPICS.find(x => x.id === r); return t && { t: t.title, w: t.words.map(x => x[0]).filter(ok) }; }
    if (k === 'so') { const n = (S.state.notebooks || []).find(x => x.id === r); return n && { t: 'Sổ: ' + n.name, w: n.words.map(x => x.w).filter(w => isWord(w) && A.wordInfo(w).py && A.wordInfo(w).vi) }; }
    if (k === 'on') return { t: 'Từ tôi đang học', w: Object.keys(S.state.vocab || {}).filter(w => !C.SRS.isMastered(w) && ok(w)) };
    return null;
  }
  const MIN = 12, sets = () => {
    const lv = window.LEVELS.map(l => l.id).filter(l => setOf('lv:' + l).w.length >= MIN), o = [];
    o.push(['Theo cấp', lv.map(l => ['lv:' + l, 'Cấp ' + l])]); const mine = []; if (setOf('on').w.length >= MIN) mine.push(['on:', 'Từ tôi đang học']); (S.state.notebooks || []).forEach(n => { if (setOf('so:' + n.id).w.length >= MIN) mine.push(['so:' + n.id, 'Sổ: ' + n.name]); }); if (mine.length) o.push(['Của tôi', mine]);
    o.push(['Theo chủ đề', window.TOPICS.filter(t => (A.showPro() || !t.pro) && setOf('tp:' + t.id).w.length >= MIN).map(t => ['tp:' + t.id, t.title])]); return o;
  };
  const info0 = (w, x) => { const e = (x && x[w]) || C.LEX.get(w) && C.lookup(w) || (A.wordInfo ? A.wordInfo(w) : null) || {}; return { py: e.py || '', vi: shortVi(e.vi) }; };

  const info = (w, x) => { const e = info0(w, x); return { py: e.py, vi: A.mean(w, e.vi) }; }; // chọn học qua tiếng Anh thì hỏi nghĩa bằng tiếng Anh

  /* ---------- Hai thứ tiếng ----------
     Bộ của từng thứ tiếng: sets, setOf, info (như trên), same: hai từ dễ lẫn, hear, say, word: hiện một từ, miss / good: ghi vào thẻ ôn,
     r: địa chỉ trang, k: khóa lưu kết quả. Bộ tiếng Anh ở en-hoc.js (E.kit) */
  const ZH = { r: 'dau', k: 'dau:', name: 'tiếng Hoa', lead: '', lang: 'zh-Hant-TW', sets, setOf, info, first: () => 'lv:' + (A.levelOf() > '0' ? A.levelOf() : 'A1'), ok: w => isWord(w) && ok(w), known: w => C.LEX.has(w), len: 6, good: w => isWord(w),
    same: (a, b, x) => A.clash(a, b) || info(a, x).vi.toLowerCase() === info(b, x).vi.toLowerCase(), hear: () => C.Speech.available(), say: w => C.Speech.speak(w, 1), mean: (w, x) => esc(info(w, x).vi), big: w => `<div class="q-zh" lang="zh-Hant-TW">${esc(w)}</div>`, opt: w => `<span class="ob-zh" lang="zh-Hant-TW">${esc(w)}</span>`, play: w => `data-say="${esc(w)}"`,
    line: (w, x) => { const e = info(w, x); return `<b lang="zh-Hant-TW">${esc(w)}</b> ${A.py(e.py)} ${A.hvTag(w)} · ${esc(e.vi)}`; }, chip: (w, x) => { const e = info(w, x); return `<button type="button" class="hv-w" data-w="${esc(w)}"><b lang="zh-Hant-TW">${esc(w)}</b><span class="d-py">${esc(e.py)}</span><span>${esc(e.vi)}</span></button>`; },
    missed: w => { if (C.lookup(w)) { C.SRS.card(w); C.SRS.grade(w, 0); } }, got: w => { if (S.state.vocab[w] && !C.SRS.isMastered(w) && S.state.vocab[w].due <= Date.now()) C.SRS.grade(w, 2); } };

  /* ---------- Đối thủ ---------- */
  // p: tỉ lệ đúng; a–b: trả lời trong khoảng mấy giây
  const BOT = [{ id: 'gau1', n: 'Gấu con', av: 1, d: 'Mới học, hay quên', p: .6, a: 4, b: 8.5 }, { id: 'gau2', n: '阿熊', av: 0, d: 'Nhanh vừa, sai ít', p: .78, a: 2.8, b: 6.2 }, { id: 'gau3', n: 'Gấu chúa', av: 8, d: 'Gần như không sai', p: .93, a: 1.6, b: 3.8 }];
  const rec = (id, K) => ((S.state.play || {})[(K || ZH).k + id] || {}).x || { w: 0, l: 0 };
  const hit = (good, t, row) => good ? 4 + Math.round(6 * (1 - Math.min(t, TIME) / TIME)) + (row >= 3 ? 2 : 0) : 0;

  /* ---------- Sảnh ---------- */
  A.routes.dau = () => A.duelLobby(ZH);
  A.duelLobby = K => {
    const CF = CFG + (K === ZH ? '' : '-' + K.r), G = K.sets(), cfg = getJ(CF), all = G.flatMap(g => g[1].map(x => x[0])); let set = all.includes(cfg.set) ? cfg.set : all.includes(K.first()) ? K.first() : all[0];
    const wins = BOT.reduce((n, b) => n + rec(b.id, K).w, 0) + rec('ban', K).w + rec('bong', K).w;
    view().innerHTML = `<h1>Đấu từ</h1><p class="lead">${K.lead}${N} từ, mỗi câu ${TIME} giây. Đúng thì ra đòn, càng nhanh đòn càng mạnh; đúng ba câu liền thì mạnh thêm. Hết máu trước là thua.</p>${wins ? `<p class="xp-row"><span class="xp-chip"><b>${wins}</b> trận thắng</span></p>` : ''}
      <label class="field dau-s">Đấu bằng từ nào<select id="dS">${G.map(g => `<optgroup label="${g[0]}">${g[1].map(x => `<option value="${esc(x[0])}" ${x[0] === set ? 'selected' : ''}>${esc(x[1])}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <h2>Chọn đối thủ</h2><div class="foes" id="dF"></div>
      <section class="panel dau-l"><h2>Thách bạn bè bằng link</h2><p>Đấu xong một trận bất kỳ, bấm <b>Thách bạn bè</b> để lấy link. Bạn của bạn mở ra là chơi đúng ${N} từ đó, đấu với thời gian của bạn. Hai người không cần có mạng cùng lúc, không cần tài khoản.</p></section>`;
    const draw = () => { const g = getJ(GHOST)[set]; $('#dF').innerHTML = BOT.map(b => { const r = rec(b.id, K); return `<button type="button" class="foe" data-b="${b.id}">${A.face(b.av)}<b ${/[㐀-鿿]/.test(b.n) ? 'lang="zh-Hant-TW"' : ''}>${b.n}</b><small>${b.d}</small><span class="foe-r">${r.w || r.l ? `${r.w} thắng · ${r.l} thua` : 'Chưa đấu'}</span></button>`; }).join('') + `<button type="button" class="foe" data-b="bong" ${g ? '' : 'disabled'}>${A.face(A.me().av, 'gh')}<b>Bóng của bạn</b><small>${g ? 'Lượt hay nhất của bạn với bộ từ này' : 'Đấu xong một trận với bộ từ này là có'}</small><span class="foe-r">${g ? `${g.r.filter(x => x > 0).length}/${g.r.length} câu đúng` : '…'}</span></button>`; };
    draw(); $('#dS').onchange = ev => { set = ev.target.value; putJ(CF, { set }); draw(); };
    $('#dF').onclick = ev => { const b = ev.target.closest('[data-b]'); if (!b || b.disabled) return; putJ(CF, { set }); start(K, set, b.dataset.b); };
  };
  // Mở trận: chọn từ, dựng câu trả lời của đối thủ
  function start(K, set, who, same) {
    const st = K.setOf(set); if (!st) return A.go(K.r); const seed = Math.floor(Math.random() * 1e9), r = rnd(seed), bot = BOT.find(b => b.id === who);
    if (who === 'bong') { const g = getJ(GHOST)[set]; if (!g) return A.go(K.r); return fight({ K, set, t: st.t, w: g.w, x: {}, seed, foe: { id: 'bong', n: 'Bóng của bạn', av: A.me().av, r: g.r }, redo: () => start(K, set, who) }); }
    const known = C.shuffle(st.w), w = same || known.slice(0, N); const a = w.map(() => r() < bot.p ? +(bot.a + r() * (bot.b - bot.a)).toFixed(1) : -(bot.a + r() * (bot.b - bot.a)).toFixed(1));
    fight({ K, set, t: st.t, w, x: {}, seed, foe: { id: bot.id, n: bot.n, av: bot.av === A.me().av ? 6 : bot.av, r: a }, redo: s => start(K, set, who, s) });
  }

  /* ---------- Trận đấu ----------
     r[k]: số giây trả lời câu k, âm là sai (hoặc hết giờ). m.w: các từ; m.foe.r: câu trả lời ghi sẵn của đối thủ */
  const TYPES = ['zv', 'nv', 'vz', 'zv', 'vz'];
  function fight(m) {
    const K = m.K, n = m.w.length, r = rnd(m.seed), qs = m.w.map((w, k) => { const ty = TYPES[Math.floor(r() * TYPES.length)], no = [w], same = (a, b) => K.same(a, b, m.x); mix(m.w, r).forEach(z => { if (no.length < 4 && !no.some(y => y === z || same(y, z))) no.push(z); }); return { w, ty, ops: mix(no, r) }; });
    const me = A.me(), my = { hp: HP, r: [], row: 0, dmg: 0 }, fo = { hp: HP, row: 0, dmg: 0 }, miss = []; let k = 0, el = 0, last = 0, tick = 0, lock = true, over = false, foeIn = false, hold = 0;
    A.focus(true); view().onclick = null; window.scrollTo(0, 0);
    const side = (c, name, av, zh) => `<div class="ds ${c}">${A.face(av)}<div><b class="ds-n"${zh ? ' lang="zh-Hant-TW"' : ''}>${esc(name)}</b><span class="hp" role="img" aria-label="Máu"><i></i></span><small class="hp-n">${HP}</small></div><span class="ds-d" aria-hidden="true"></span></div>`;
    view().innerHTML = `<div class="lesson-head"><a class="back" href="#${K.r}">${icon('back')} Thoát</a><div><b>${esc(m.t)}</b> · <span id="dK">1</span>/${n}</div></div><section class="duel" id="dU"><div class="ar">${side('me', me.name || 'Bạn', me.av)}<span class="vs" aria-hidden="true">VS</span>${side('fo', m.foe.n, m.foe.av, /[㐀-鿿]/.test(m.foe.n))}</div><div class="tm"><i></i></div><div class="step dq" id="dQ"></div></section>`;
    const root = $('#dU'), box = $('#dQ'), bar = $('.tm i', root), S1 = $('.ds.me', root), S2 = $('.ds.fo', root), hear = K.hear();
    const paint = (el2, s) => { $('.hp i', el2).style.transform = `scaleX(${Math.max(0, s.hp) / HP})`; $('.hp', el2).classList.toggle('low', s.hp <= 30); $('.hp-n', el2).textContent = Math.max(0, s.hp); };
    const bump = (from, to, d) => { const a = from === S1 ? 1 : -1, t = $('.ds-d', to); if (from.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) { $('.face', from).animate([{ transform: 'none' }, { transform: `translateX(${a * 1.1}rem) rotate(${a * 9}deg)`, offset: .4 }, { transform: 'none' }], { duration: 340, easing: 'ease-out' }); $('.face', to).animate([{ transform: 'none' }, { transform: `translateX(${a * .5}rem)` }, { transform: `translateX(${a * -.3}rem)` }, { transform: 'none' }], { duration: 320, delay: 120 }); } t.textContent = '−' + d; t.classList.remove('go'); void t.offsetWidth; t.classList.add('go'); };
    function draw() {
      const q = qs[k], ty = q.ty === 'nv' && !hear ? 'zv' : q.ty; el = 0; foeIn = false; S2.classList.remove('in'); $('#dK').textContent = k + 1; bar.style.transform = 'scaleX(1)'; bar.classList.remove('low');
      box.innerHTML = `<div class="dq-p">${ty === 'zv' ? K.big(q.w) : ty === 'nv' ? `<button type="button" class="btn primary big-play" ${K.play(q.w)}>${icon('play')} Nghe lại</button>` : `<p class="q-vi">${K.mean(q.w, m.x)}</p>`}</div><div class="opts">${q.ops.map(o => `<button type="button" class="opt-btn" data-o="${esc(o)}">${ty === 'vz' ? K.opt(o) : `<span>${K.mean(o, m.x)}</span>`}</button>`).join('')}</div><div class="dq-f" aria-live="polite"></div>`;
      A.enter([$('.dq-p', box), $('.opts', box)], k ? 1 : 0); lock = false; if (ty === 'nv') K.say(q.w); last = performance.now(); run();
    }
    // Đồng hồ chỉ chạy khi người chơi thật sự đang nhìn câu hỏi: mở hộp thoại, sang trang khác, chuyển thẻ thì dừng
    function run() { clearInterval(tick); tick = setInterval(step, 100); }
    function step() {
      if (over) return clearInterval(tick); if (!root.isConnected) { clearInterval(tick); return; } const now = performance.now(), d = Math.min(.25, (now - last) / 1000); last = now; if (lock || document.hidden || $('.modal-wrap')) return;
      el += d; bar.style.transform = `scaleX(${Math.max(0, 1 - el / TIME)})`; bar.classList.toggle('low', el > TIME - 3); if (!foeIn && el >= Math.abs(m.foe.r[k])) { foeIn = true; S2.classList.add('in'); } if (el >= TIME) answer(null);
    }
    A.onReturn = () => { last = performance.now(); if (over) return; run(); if (lock && hold) { const f = hold; hold = 0; f(); } };
    function answer(btn) {
      if (lock || over) return; lock = true; const q = qs[k], good = !!btn && btn.dataset.o === q.w, t = Math.max(.1, +el.toFixed(1)), f = m.foe.r[k]; my.r.push(good ? t : -t);
      $$('.opt-btn', box).forEach(x => { x.disabled = true; if (x.dataset.o === q.w) x.classList.add('right'); }); if (btn && !good) btn.classList.add('wrongopt');
      my.row = good ? my.row + 1 : 0; fo.row = f > 0 ? fo.row + 1 : 0; const a = hit(good, t, my.row), b = hit(f > 0, f, fo.row); S2.classList.add('in');
      // ai trả lời đúng trước thì ra đòn trước; đã gục thì không đánh trả được
      const mine = () => { if (a && my.hp > 0) { fo.hp -= a; my.dmg += a; bump(S1, S2, a); paint(S2, fo); } }, theirs = () => { if (b && fo.hp > 0) { my.hp -= b; fo.dmg += b; bump(S2, S1, b); paint(S1, my); } };
      const first = good && (f <= 0 || t <= f) ? [mine, theirs] : [theirs, mine]; first[0](); setTimeout(first[1], a && b ? 260 : 0);
      if (!good) { miss.push(q.w); K.missed(q.w); } else K.got(q.w); S.save();
      $('.dq-f', box).innerHTML = `<p class="dq-a ${good ? 'ok' : 'bad'}">${K.line(q.w, m.x)}</p><button type="button" class="btn sm" id="dX">${btn ? 'Tiếp' : 'Hết giờ, tiếp'} ${icon('next')}</button>`; if (q.ty !== 'nv' && hear && good) K.say(q.w);
      const at = k, go = () => { if (at !== k || over) return; if (!root.isConnected) { hold = go; return; } hold = 0; if (my.hp <= 0 || fo.hp <= 0 || k + 1 >= n) return end(); k++; draw(); }; setTimeout(() => { const x = $('#dX', box); if (x) x.onclick = go; }, 300); setTimeout(go, good ? 1150 : 2700);
    }
    box.onclick = ev => { const b = ev.target.closest('.opt-btn'); if (b && !b.disabled) answer(b); };
    const key = ev => { if (!root.isConnected) return; if (over) return document.removeEventListener('keydown', key); if (/^[1-4]$/.test(ev.key) && !ev.ctrlKey && !ev.altKey && !ev.metaKey && !$('.modal-wrap')) { const b = $$('.opt-btn', box)[ev.key - 1]; if (b && !b.disabled) { ev.preventDefault(); answer(b); } } }; document.addEventListener('keydown', key);
    function end() {
      over = true; clearInterval(tick); document.removeEventListener('keydown', key); A.onReturn = null; A.focus(false); const win = my.hp > fo.hp, tie = my.hp === fo.hp, ko = my.hp <= 0 || fo.hp <= 0, good = my.r.filter(x => x > 0).length, avg = good ? my.r.filter(x => x > 0).reduce((a, b) => a + b, 0) / good : 0, id = m.foe.id, old = rec(id, K);
      A.playSave(K.k + id, win ? (my.hp >= 50 ? 3 : 2) : 1, { w: old.w + (win ? 1 : 0), l: old.l + (win || tie ? 0 : 1) }); const xp = good + (win ? 15 : 5); A.addXP(xp); if (A.markDaily) A.markDaily('game'); if (win) A.party();
      const pts = l => l.reduce((o, x) => { o.row = x > 0 ? o.row + 1 : 0; o.s += hit(x > 0, x, o.row); return o; }, { s: 0, row: 0 }).s / l.length;
      if (m.set) { const g = getJ(GHOST), b = g[m.set]; if (my.r.length >= 8 && (!b || pts(my.r) > pts(b.r))) { g[m.set] = { w: m.w.slice(0, my.r.length), r: my.r, t: Date.now() }; const ks = Object.keys(g); if (ks.length > 30) delete g[ks[0]]; putJ(GHOST, g); } }
      const T = tie ? 'Hòa!' : win ? (ko ? `Hạ gục ở câu ${my.r.length}!` : 'Bạn thắng!') : ko ? `Bị hạ ở câu ${my.r.length}` : fo.hp - my.hp <= 12 ? 'Thua sát nút' : 'Thua trận này';
      view().innerHTML = `<a class="back" href="#${K.r}">${icon('back')} Đấu từ</a><section class="step">${A.finish(win, T, `Đúng <b>${good}/${my.r.length}</b>${good ? `, trung bình ${avg.toFixed(1).replace('.', ',')} giây mỗi câu` : ''}. Bạn nhận được <b>${xp} XP</b>.`)}
        <div class="du-r"><div>${A.face(me.av)}<b>${esc(me.name || 'Bạn')}</b><span class="hp"><i style="transform:scaleX(${Math.max(0, my.hp) / HP})"></i></span><small>còn ${Math.max(0, my.hp)} máu</small></div><div>${A.face(m.foe.av)}<b>${esc(m.foe.n)}</b><span class="hp"><i style="transform:scaleX(${Math.max(0, fo.hp) / HP})"></i></span><small>còn ${Math.max(0, fo.hp)} máu</small></div></div>
        ${my.r.length >= 8 ? `<div class="du-c"><p><b>${id === 'ban' ? `Gửi lại cho ${esc(m.foe.n)}` : 'Thách bạn bè trận này'}</b><br><span class="small">Bạn bè mở link, chơi đúng các từ này và đấu với thời gian của bạn.</span></p><button type="button" class="btn sun" id="dC">${icon('share')} ${id === 'ban' ? 'Gửi lời phục thù' : 'Thách bạn bè'}</button></div>` : ''}
        ${miss.length ? `<h3>Từ cần xem lại</h3><p class="muted small">Đã đưa vào thẻ ôn tập.</p><div class="hv-k">${Array.from(new Set(miss)).map(w => K.chip(w, m.x)).join('')}</div>` : ''}
        ${A.after(K.r, { out: K.r, next: id === 'ban' ? { r: K.r, t: 'Đấu từ với 阿熊', k: 'Chơi tiếp' } : { id: 'dN', t: id === 'bong' ? 'Đấu lại với bóng' : 'Trận mới, từ khác', k: win ? 'Thừa thắng xông lên' : 'Phục thù' }, again: id === 'bong' ? '' : 'dG', againT: 'Đấu lại các từ này' })}</section>`; window.scrollTo(0, 0); A.enter(view(), 1);
      const N1 = $('#dN'), G = $('#dG'), H = $('#dC'); if (N1) N1.onclick = () => m.redo(); if (G) G.onclick = () => m.redo(m.w); if (H) H.onclick = () => challenge(m, my.r, win, H);
    }
    paint(S1, my); paint(S2, fo); draw();
  }

  /* ---------- Lời thách: đóng gói vào link, mở ra và kiểm tra ---------- */
  const b64u = s => s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), unb = s => s.replace(/-/g, '+').replace(/_/g, '/');
  A.duel = set => { putJ(CFG, { set }); A.go('dau'); };
  A.pack = async o => { const g = await C.gz(JSON.stringify(o)); return (g.z ? 'z' : 'p') + b64u(C.b64.enc(g.bytes)); };
  A.unpack = async s => { if (!/^[zp][\w-]{8,24000}$/.test(s)) throw new Error('link'); return JSON.parse(await C.gunz(C.b64.dec(unb(s.slice(1))), s[0] === 'z')); };
  // Gửi đi: điện thoại mở bảng chia sẻ, máy tính chép vào bộ nhớ tạm
  A.sendLink = async (title, text, url, btn) => {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) try { await navigator.share({ title, text, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text + '\n' + url); A.toast('Đã chép link. Dán vào Zalo, LINE hay Messenger để gửi.'); } catch (e) { const m = A.modal(`<p>Chép link này rồi gửi:</p><textarea class="lk" rows="5" readonly>${esc(text + '\n' + url)}</textarea>`, { title }), t = $('textarea', m.el); t.focus(); t.select(); }
  };
  A.pageURL = () => window.claude && window.claude.use ? 'https://edwardscorner26.github.io/hoa-ngu-dai-loan/' : location.origin + location.pathname;
  function challenge(m, r, win, btn) {
    const K = m.K, me = A.me(), go = async name => { const x = {}; const w = m.w.slice(0, r.length); w.forEach(z => { if (!K.known(z)) { const e = (K === ZH ? info0 : K.info)(z, m.x); x[z] = [e.py, e.vi].concat(e.zh || []); } }); const code = await A.pack({ v: 1, n: name, a: me.av, t: m.t, w, r, s: m.seed, x }); A.sendLink('Đấu từ ' + K.name, `${name} thách bạn đấu ${w.length} từ ${K.name} (${m.t}). Dám nhận không?`, A.pageURL() + '#' + K.r + '-' + code, btn); };
    const d = A.modal(`<form id="cF"><label class="field">Tên hiện cho bạn bè thấy<input id="cN" type="text" maxlength="24" value="${esc(me.name)}" placeholder="Tên hoặc biệt danh" autocomplete="off"></label><p class="muted small">Link chứa tên này, ${r.length} từ và thời gian trả lời của bạn. Không có gì khác, và không gửi lên máy chủ nào.</p><button class="btn primary">Lấy link</button></form>`, { title: 'Thách bạn bè' });
    $('#cF', d.el).onsubmit = ev => { ev.preventDefault(); const nm = $('#cN', d.el).value.replace(/\s+/g, ' ').trim().slice(0, 24) || 'Một người bạn'; d.close(); go(nm); };
  }
  const clean = (o, K) => { // link do người khác gửi: chỉ nhận đúng kiểu dữ liệu, bỏ mọi thứ lạ
    if (!o || o.v !== 1 || !Array.isArray(o.w) || !Array.isArray(o.r)) return null; const str = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').slice(0, n), x = {}; Object.keys(o.x || {}).slice(0, N).forEach(w => { const e = o.x[w]; if (K.good(w) && Array.isArray(e)) x[w] = { py: str(e[0], 60), vi: str(e[1], 80), zh: str(e[2], 40) }; });
    const w = o.w.slice(0, N).map(z => str(z, K.len)), r = o.r.slice(0, N).map(Number); if (w.length < 4 || w.length !== r.length || w.some(z => !K.good(z) || !(x[z] || K.ok(z))) || r.some(t => !isFinite(t) || !t) || new Set(w).size !== w.length) return null;
    return { n: str(o.n, 24).trim() || 'Một người bạn', a: Math.abs(parseInt(o.a, 10)) || 0, t: str(o.t, 60), w, r: r.map(t => Math.sign(t) * Math.min(TIME, Math.abs(t))), s: parseInt(o.s, 10) || 1, x };
  };
  A.routes['dau-x'] = code => A.duelOpen(ZH, code);
  A.duelOpen = async (K, code) => {
    const at = location.hash; let o = null; view().innerHTML = '<p class="muted">Đang mở lời thách…</p>'; try { o = clean(await A.unpack(code), K); } catch (e) { /* link hỏng */ } if (location.hash !== at) return;
    if (!o) { view().innerHTML = `<a class="back" href="#${K.r}">${icon('back')} Đấu từ</a><div class="notice warn"><b>Link thách đấu này không mở được.</b> Có thể link bị cắt bớt khi gửi. Hãy xin lại link, hoặc đấu với gấu trước.</div><a class="btn primary" href="#${K.r}">Đấu với gấu</a>`; return; }
    const g = o.r.filter(t => t > 0).length;
    view().innerHTML = `<section class="step chal">${A.face(o.a)}<h1>${esc(o.n)} thách bạn đấu từ ${K.name}!</h1><p class="lead">${o.w.length} từ · ${esc(o.t)}. Mỗi câu ${TIME} giây, trả lời càng nhanh đòn càng mạnh.</p><p class="muted">${esc(o.n)} đã đúng ${g}/${o.w.length} câu.</p><div class="row gap wrap center"><button type="button" class="btn primary" id="dY">Nhận lời ${icon('next')}</button><a class="btn ghost" href="#${K.r}">Để sau</a></div></section>`;
    const go = () => fight({ K, set: '', t: o.t, w: o.w, x: o.x, seed: o.s, foe: { id: 'ban', n: o.n, av: o.a, r: o.r }, redo: go }); $('#dY').onclick = go;
  };
})();

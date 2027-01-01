/* Bảng âm: mọi âm tiết của tiếng Hoa xếp theo âm đầu, chạm là nghe đủ bốn thanh; kèm các bài tập tai cho cặp âm dễ lẫn.
   Dữ liệu AM (js/data-am.js) do tools/am.py dựng: mỗi ô là một chữ chỉ có một cách đọc, nên giọng của máy không đọc nhầm. */
(function () {
  'use strict';
  const C = window.Core, esc = C.esc, A = window.App, { $, $$ } = A, view = () => $('#view'), icon = A.icon;
  const T = {}; Object.keys(window.AM).forEach(k => { T[k] = window.AM[k].split('|').map(x => x ? [Array.from(x)[0], Array.from(x).slice(1).join('')] : null); });
  const initOf = s => (/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/.exec(s) || [''])[0], zy = (s, t) => C.sylToZhuyin(C.mark(s, t || 1)), py = (s, t) => C.mark(s, t);
  A.amHas = s => !!T[s];

  /* ---------- Cách đặt miệng của từng âm đầu, so với tiếng Việt ---------- */
  const TIP = { b: 'Gần như “p” nhẹ, không rung cổ.', p: 'Như “p” rồi bật hơi mạnh.', m: 'Như “m”.', f: 'Như “ph”.', d: 'Gần như “t”, không rung cổ.', t: 'Như “th” trong “thầy”.', n: 'Như “n”.', l: 'Như “l”.', g: 'Như “c” trong “cao”.', k: 'Như “c” rồi bật hơi mạnh.', h: 'Như “h”, hơi cọ ở cuống họng.', j: 'Như “ch”, miệng cười, lưỡi thẳng.', q: 'Như j rồi bật hơi.', x: 'Như “x”, miệng cười.', zh: 'Như “tr” cong lưỡi.', ch: 'Như zh rồi bật hơi.', sh: 'Như “s” cong lưỡi của giọng miền Nam.', r: 'Cong lưỡi như sh nhưng rung nhẹ, không đánh lưỡi.', z: 'Đầu lưỡi chạm sau răng rồi bật ra “ts”, không có hơi.', c: 'Như z rồi bật hơi.', s: 'Như “x”, đầu lưỡi sát răng.', '': 'Không có phụ âm đầu: y đọc như “i”, w đọc như “u”, yu tròn môi như “uy”.' };
  const INI = Object.keys(TIP);

  /* ---------- Bài tập tai ---------- */
  const swap = (a, b) => s => initOf(s) === a ? b + s.slice(a.length) : null, fin = (a, b) => s => s.endsWith(a) && !(a === 'n' && s.endsWith('ng')) ? s.slice(0, -a.length) + b : null;
  // f: từ một âm ra âm dễ lẫn với nó (null nếu âm đó không thuộc bài)
  const SET = [
    { id: 'thanh', t: 'Bốn thanh', d: 'Nghe một chữ, chọn đường đi của giọng' },
    { id: 'cap', t: 'Thanh của từ hai chữ', d: 'Khó hơn: hai thanh nối nhau trong một từ thật' },
    { id: 'hoi', t: 'Có bật hơi không', d: 'b p · d t · g k · j q · zh ch · z c', f: [['b', 'p'], ['d', 't'], ['g', 'k'], ['j', 'q'], ['zh', 'ch'], ['z', 'c']].flatMap(x => [swap(x[0], x[1]), swap(x[1], x[0])]) },
    { id: 'cong', t: 'Cong lưỡi hay thẳng lưỡi', d: 'zh z · ch c · sh s. Nhiều người Đài Loan nói hai bên gần như nhau', f: [['zh', 'z'], ['ch', 'c'], ['sh', 's']].flatMap(x => [swap(x[0], x[1]), swap(x[1], x[0])]) },
    { id: 'cuoi', t: 'Miệng cười hay thẳng lưỡi', d: 'ji zi · qi ci · xi si', f: [['j', 'z'], ['q', 'c'], ['x', 's']].flatMap(x => [x, [x[1], x[0]]]).map(x => s => s === x[0] + 'i' ? x[1] + 'i' : s === x[0] + 'u' && x[0] < 'r' || s === x[0] + 'un' ? x[1] + s.slice(1) : null) },
    { id: 'ng', t: 'Đuôi n hay ng', d: 'an ang · en eng · in ing. Người Đài Loan hay lẫn in với ing', f: [fin('n', 'ng'), fin('ng', 'n')] },
    { id: 'moi', t: 'u hay ü', d: 'nu nü · lu lü · wu yu', f: [s => ({ nu: 'nv', nv: 'nu', lu: 'lv', lv: 'lu', wu: 'yu', yu: 'wu', wan: 'yuan', yuan: 'wan', wen: 'yun', yun: 'wen' })[s] || null] },
    { id: 'rl', t: 'r, l hay n', d: 'ru lu · rang lang · nan lan', f: [['r', 'l'], ['l', 'r'], ['n', 'l'], ['l', 'n']].map(x => swap(x[0], x[1])) }
  ];
  A.amSets = () => SET;
  const bestOf = id => (A.playOf('am:' + id) || {}).best || 0;

  /* ---------- Trang bảng âm ---------- */
  A.routes.am = () => {
    const all = Object.keys(T), by = {}; all.forEach(s => { const i = initOf(s); (by[i] = by[i] || []).push(s); });
    const chip = i => `<button type="button" class="chip-btn" data-i="${i}"><b>${i || 'không có'}</b>${i ? ` <span lang="zh-Hant-TW">${zy(i + (/^(zh|ch|sh|[rzcs])$/.test(i) ? 'i' : 'a')).charAt(0)}</span>` : ''}</button>`;
    view().innerHTML = `<h1>Bảng âm</h1><p class="lead">${all.length} âm thông dụng, ghép với bốn thanh là đọc được gần như mọi chữ Hán. Chạm một âm để nghe; mỗi thanh kèm một chữ thật đọc như vậy.</p><div id="voiceNote">${A.speechNote()}</div>
      <section class="block"><h2>Tập tai</h2><div class="item-list">${SET.map(s => `<a class="item" href="#am-${s.id}"><div><b>${s.t}</b><small class="muted">${s.d}</small></div>${bestOf(s.id) ? A.stars3(bestOf(s.id)) : ''}</a>`).join('')}</div></section>
      <section class="block"><h2>Mọi âm, theo âm đầu</h2><div class="chips am-f" id="amF"><button type="button" class="chip-btn on" data-i="*">Tất cả</button>${INI.map(chip).join('')}</div>
      ${INI.map(i => `<section class="am-g" data-g="${i}"><h3><b>${i || 'y, w, nguyên âm'}</b>${i ? ` <span lang="zh-Hant-TW">${zy(i + (/^(zh|ch|sh|[rzcs])$/.test(i) ? 'i' : 'a')).charAt(0)}</span>` : ''}</h3><p class="small muted">${TIP[i]}</p><div class="am-r">${(by[i] || []).map(s => `<button type="button" class="am-s" data-s="${s}"><b>${s.replace(/v/g, 'ü')}</b><small lang="zh-Hant-TW">${zy(s)}</small></button>`).join('')}</div></section>`).join('')}</section>
      <div class="am-t" id="amT" hidden></div>`;
    const tray = $('#amT'); let cur = '', run = 0;
    const play = async s => { const me = ++run; for (let t = 1; t <= 4; t++) { const c = T[s][t - 1]; if (!c) continue; const b = $(`[data-t="${t}"]`, tray); $$('.on', tray).forEach(x => x.classList.remove('on')); if (b) b.classList.add('on'); if (!await C.Speech.speak(c[0], .8) || me !== run || !tray.isConnected) break; } if (me === run) $$('.am-c.on', tray).forEach(x => x.classList.remove('on')); };
    const open = s => {
      cur = s; $$('.am-s.on').forEach(x => x.classList.remove('on')); $(`.am-s[data-s="${s}"]`).classList.add('on'); tray.hidden = false;
      tray.innerHTML = `<div class="am-th"><b>${s.replace(/v/g, 'ü')}</b><span lang="zh-Hant-TW">${zy(s)}</span><button type="button" class="btn sm" id="amP">${icon('play')} Cả bốn thanh</button><button type="button" class="icon-btn" id="amX" aria-label="Đóng">${icon('x')}</button></div><div class="am-4">${[1, 2, 3, 4].map(t => { const c = T[s][t - 1]; return c ? `<button type="button" class="am-c" data-t="${t}"><span class="d-py">${py(s, t)}</span><b lang="zh-Hant-TW">${c[0]}</b><small>${esc(c[1])}</small></button>` : `<span class="am-c off"><span class="d-py">${py(s, t)}</span><small>ít gặp</small></span>`; }).join('')}</div>`; if (C.Speech.available()) play(s);
    };
    view().onclick = ev => {
      const f = ev.target.closest('[data-i]'); if (f) { $$('#amF .on').forEach(x => x.classList.remove('on')); f.classList.add('on'); $$('.am-g').forEach(g => { g.hidden = f.dataset.i !== '*' && g.dataset.g !== f.dataset.i; }); return; }
      const s = ev.target.closest('.am-s'); if (s) return open(s.dataset.s); const t = ev.target.closest('[data-t]'); if (t) { run++; $$('.am-c.on', tray).forEach(x => x.classList.remove('on')); return void C.Speech.speak(T[cur][t.dataset.t - 1][0], .8); }
      if (ev.target.closest('#amP')) play(cur); if (ev.target.closest('#amX')) { run++; C.Speech.stop(); tray.hidden = true; $$('.am-s.on').forEach(x => x.classList.remove('on')); }
    };
  };

  /* ---------- Chạy một bài tập tai ---------- */
  const again = (t, r) => `<div class="center-t"><button type="button" class="btn primary big-play" data-say="${esc(t)}" data-rate="${r || .75}">${icon('play')} Nghe lại</button></div>`, two = (a, b) => `<span class="am-2">${A.toneCurve(a)}${A.toneCurve(b)}</span><span>${a} – ${b}</span>`;
  const N = 10;
  function questions(S) {
    const keys = Object.keys(T);
    if (S.id === 'thanh') return C.shuffle(keys.flatMap(s => [1, 2, 3, 4].filter(t => T[s][t - 1]).map(t => [s, t]))).filter((x, i, l) => l.findIndex(y => y[0] === x[0]) === i).slice(0, N * 3).reduce((o, x) => { if (o.length < N && o.filter(y => y[1] === x[1]).length < 3) o.push(x); return o; }, []).map(([s, t]) => ({ ask: 'Giọng đi thế nào?', keep: true, cls: 'tn4', say: T[s][t - 1][0], rate: .75, html: again(T[s][t - 1][0]), ops: [1, 2, 3, 4].map(n => ({ t: A.toneName(n), ok: n === t, h: A.toneCurve(n) + `<span>${A.toneName(n)}</span>` })), why: `<b lang="zh-Hant-TW">${T[s][t - 1][0]}</b> ${A.py(py(s, t))} · ${esc(T[s][t - 1][1])}` }));
    if (S.id === 'cap') {
      const words = C.LEX_LIST.filter(e => e.w.length === 2 && e.tones.length === 2 && !e.tones.includes(0) && !(e.tones[0] === 3 && e.tones[1] === 3) && !/[一不]/.test(e.w) && !/[a-z]/i.test(e.w)), seen = {};
      return C.shuffle(words).filter(e => { const k = e.tones.join(''); return !seen[k] && (seen[k] = 1); }).slice(0, N).map(e => { const [a, b] = e.tones, near = C.shuffle([1, 2, 3, 4].flatMap(x => [1, 2, 3, 4].map(y => [x, y])).filter(x => !(x[0] === a && x[1] === b) && !(x[0] === 3 && x[1] === 3) && (x[0] === a || x[1] === b))).slice(0, 3); return { ask: 'Hai thanh nào?', cls: 'am-cap', say: e.w, rate: .75, html: again(e.w), ops: [[a, b]].concat(near).map((x, i) => ({ t: x.join(), ok: !i, h: two(x[0], x[1]) })), why: `<b lang="zh-Hant-TW">${e.w}</b> ${A.py(e.py)} · ${esc(e.vi)}` }; });
    }
    const L = C.shuffle(keys.flatMap(s => S.f.flatMap(f => { const o = f(s); return o && T[o] ? [1, 2, 3, 4].filter(t => T[s][t - 1] && T[o][t - 1]).map(t => [s, o, t]) : []; }))), used = new Set();
    return L.filter(x => { const k = [x[0], x[1]].sort().join(); return !used.has(k) && used.add(k); }).concat(L).slice(0, N).map(([s, o, t]) => { const c = T[s][t - 1], d = T[o][t - 1], op = (x, ok) => ({ t: x, ok, h: `<b class="am-o">${py(x, t)}</b><small lang="zh-Hant-TW">${zy(x, t)}</small>` }); return { ask: 'Bạn nghe thấy âm nào?', cls: 'am-op', say: c[0], rate: .75, html: again(c[0]), ops: [op(s, 1), op(o, 0)].sort((a, b) => a.t < b.t ? -1 : 1), keep: true, why: `<b lang="zh-Hant-TW">${c[0]}</b> ${A.py(py(s, t))} · ${esc(c[1])}<br><span class="small">So với <button type="button" class="linkish" data-say="${d[0]}" data-rate="0.75">${icon('play')} <span lang="zh-Hant-TW">${d[0]}</span> ${py(o, t)}</button> · ${esc(d[1])}</span>` }; });
  }
  // Khung chung cho bài trắc nghiệm ngắn: bảng âm và Hán Việt dùng chung
  A.drill = o => {
    const own = /-/.test(o.route), sp = own && A.spot.take(o.route), qs = sp ? sp.qs : o.qs; if (own) (o.last || A.setLast)(o.route, o.title); A.focus(true); view().onclick = null;
    view().innerHTML = `<div class="lesson-head"><a class="back" href="#${o.back[0]}">${icon('back')} ${o.back[1]}</a><div><b>${esc(o.title)}</b></div></div><section class="step bs" id="bS"></section>`;
    A.quickQuiz($('#bS'), qs, (ok, all) => {
      if (own) A.spot.clear(o.route); A.focus(false); const st = ok >= all * .9 ? 3 : ok >= all * .7 ? 2 : 1, first = A.playSave(o.key, st); A.addXP(ok * 2 + (first ? 10 : 3)); if (A.markDaily) A.markDaily('game'); if (st > 1) A.party();
      view().innerHTML = `<a class="back" href="#${o.back[0]}">${icon('back')} ${o.back[1]}</a><section class="step"><div class="big-stars center-t">${'★'.repeat(st)}<span class="off">${'★'.repeat(3 - st)}</span></div>${A.finish(st > 1, `Đúng ${ok}/${all} câu`, o.say ? o.say(st) : '')}${A.after(o.route, { again: 'dR', againT: 'Lượt nữa', more: o.more || '', next: o.next, out: o.out })}</section>`; window.scrollTo(0, 0); A.enter(view(), 1); $('#dR').onclick = o.redo || (() => A.rerender());
    }, '', own ? { marks: sp ? sp.marks : [], save: marks => A.spot.put(o.route, { qs, marks }) } : null);
  };
  A.routes['am-x'] = id => {
    const S = SET.find(x => x.id === id); if (!S) return A.go('am');
    if (!C.Speech.available()) { view().innerHTML = `<a class="back" href="#am">${icon('back')} Bảng âm</a><h1>${S.t}</h1><div id="voiceNote">${A.speechNote()}</div><div class="notice warn">Bài này cần giọng đọc tiếng Hoa. Máy vừa mở trang thì chờ vài giây rồi bấm lại.</div><button type="button" class="btn primary" id="amA">Thử lại</button>`; $('#amA').onclick = () => A.rerender(); return; }
    A.drill({ route: 'am-' + id, title: 'Tập tai: ' + S.t, back: ['am', 'Bảng âm'], key: 'am:' + id, qs: questions(S), say: st => st < 2 ? 'Âm này tiếng Việt không có nên khó nghe là thường. Mỗi ngày một lượt, vài hôm là tai quen.' : 'Mỗi lượt là một bộ âm khác.' });
  };
})();

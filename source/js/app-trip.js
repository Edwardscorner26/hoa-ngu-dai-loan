/* Phiêu lưu cùng 阿熊: bản đồ 12 chặng, truyện tương tác, ảnh kỷ niệm. Nội dung ở data-trips.js, tranh ở scenes.js */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, T = window.TRIPS;
  const { $, $$ } = A; const view = () => $('#view'), icon = A.icon, pick = l => l[Math.floor(Math.random() * l.length)];

  /* ---------- Kết quả các trò (chuyến đi, nhập môn, đố vui): S.state.play[khóa] = { best, n, t } ---------- */
  A.playOf = k => (S.state.play || {})[k] || null;
  A.playSave = (k, best, x) => { const p = S.state.play = S.state.play || {}, l = p[k], first = !l || !l.best; p[k] = Object.assign({}, l, { best: Math.max((l && l.best) || 0, best), n: ((l && l.n) || 0) + 1, t: Date.now() }, x !== undefined ? { x } : {}); S.save(); return first; };
  const stars = n => `<span class="stars" aria-label="${n} sao">${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span></span>`;
  A.stars3 = stars;
  const best = t => (A.playOf('trip:' + t.id) || {}).best || 0;
  const isOpen = i => i <= 1 || best(T[i]) > 0 || best(T[i - 1]) > 0 || !!(A.stamps().find(x => x.zh === T[i].zh) || {}).on;
  const nextTrip = () => { const i = T.findIndex((t, k) => k > 0 && !best(t) && isOpen(k)); return i < 0 ? null : T[i]; };
  A.tripNext = nextTrip; A.tripCount = () => T.slice(1).filter(best).length;

  /* ---------- Bản đồ đảo: đường bờ biển theo kinh vĩ độ thật (rút gọn) ---------- */
  const COAST = '121.54,25.3 121.63,25.22 121.78,25.15 121.92,25.12 122,25.01 121.9,24.93 121.83,24.8 121.83,24.68 121.86,24.59 121.8,24.45 121.77,24.32 121.66,24.18 121.64,24 121.58,23.85 121.52,23.6 121.5,23.46 121.43,23.25 121.38,23.1 121.25,22.9 121.17,22.75 121.02,22.6 120.98,22.45 120.9,22.3 120.88,22.15 120.88,22.02 120.86,21.9 120.74,21.92 120.72,22.04 120.66,22.2 120.58,22.37 120.45,22.45 120.32,22.55 120.25,22.68 120.19,22.83 120.15,22.98 120.06,23.1 120.08,23.28 120.13,23.4 120.15,23.58 120.17,23.78 120.3,23.93 120.42,24.08 120.5,24.22 120.6,24.38 120.7,24.55 120.82,24.68 120.91,24.83 121.02,24.98 121.15,25.08 121.3,25.13 121.41,25.17 121.45,25.26';
  const AT = { taipei: [121.56, 25.03], tamsui: [121.44, 25.17], jiufen: [121.845, 25.1], pingxi: [121.74, 25.01], hualien: [121.6, 24], taitung: [121.12, 22.91], sunmoon: [120.92, 23.86], alishan: [120.8, 23.51], tainan: [120.21, 22.99], kaohsiung: [120.29, 22.65], kenting: [120.8, 21.96], penghu: [119.58, 23.57] };
  const xy = (lo, la) => [((lo - 119.4) * 91.57).toFixed(1), ((25.42 - la) * 100).toFixed(1)];
  A.island = () => {
    const pts = COAST.split(' ').map(p => xy(...p.split(',').map(Number)).join(',')).join(' '), l = T.slice(1), P = l.map(t => xy(...AT[t.id])), done = l.map(best), cur = nextTrip(), k = l.reduce((m, t, i) => done[i] ? i : m, -1);
    return `<svg class="isl" viewBox="-6 -2 258 366" role="img" aria-label="Bản đồ Đài Loan, đã đi ${done.filter(Boolean).length} trên 12 nơi"><polygon points="${pts}" class="isl-l"/><circle cx="${P[11][0]}" cy="${P[11][1]}" r="9" class="isl-l"/><circle cx="${+P[11][0] + 9}" cy="${+P[11][1] + 9}" r="4" class="isl-l"/><polyline points="${P.map(p => p.join(',')).join(' ')}" class="isl-r"/>${k > 0 ? `<polyline points="${P.slice(0, k + 1).map(p => p.join(',')).join(' ')}" class="isl-d"/>` : ''}${P.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${cur === l[i] ? 8 : 5}" class="${done[i] ? 'on' : ''}${cur === l[i] ? ' cur' : ''}"/>`).join('')}</svg>`;
  };

  /* ---------- Trang Phiêu lưu ---------- */
  A.tripCard = (t, i) => {
    const o = isOpen(i), b = best(t), cur = nextTrip() === t; const inner = `<span class="tr-p">${A.scene(t.scene, 'still')}${i ? `<span class="tr-n">${i}</span>` : ''}${o ? '' : `<span class="tr-k">${icon('lock')}</span>`}${cur ? A.bear('hi', 'tr-b') : ''}</span><span class="tr-t"><span class="tr-z"><b lang="zh-Hant-TW">${t.zh}</b> <span class="d-py">${t.py}</span></span><strong>${esc(t.t)}</strong><small>${o ? esc(t.goal) : `Mở khi đi xong chặng ${i - 1}`}</small>${o ? stars(b) : ''}</span>`;
    return o ? `<a class="trip${b ? ' done' : ''}${cur ? ' cur' : ''}" href="#trip-${t.id}">${inner}</a>` : `<button type="button" class="trip shut" data-shut="${i}">${inner}</button>`;
  };
  A.routes.trip = () => {
    const n = A.tripCount(), nx = nextTrip();
    view().innerHTML = `<h1>Phiêu lưu cùng 阿熊</h1><p class="lead">Mười hai chặng vòng quanh Đài Loan. Mỗi chặng là một câu chuyện 3 phút: nghe, chọn câu nói, xem người ta đáp lại.</p>
      <section class="trip-top"><div><p class="tr-big"><b>${n}</b>/12 nơi đã đi</p>${nx ? `<p>Chặng tiếp theo: <b lang="zh-Hant-TW">${nx.zh}</b> ${esc(nx.place)}, “${esc(nx.t)}”.</p><a class="btn sun" href="#trip-${nx.id}">Lên đường</a>` : '<p>Bạn đã đi hết một vòng đảo. Chơi lại để đủ ba sao, hoặc rủ bạn bè cùng đi.</p>'}</div>${A.island()}</section>
      <div class="trips">${T.map((t, i) => i ? A.tripCard(t, i) : '').join('')}</div>
      <section class="block"><h2>Khởi động</h2><div class="trips">${A.tripCard(T[0], 0)}</div></section>`;
    view().onclick = ev => { const b = ev.target.closest('[data-shut]'); if (b) A.toast(`Đi xong chặng ${b.dataset.shut - 1} (${T[b.dataset.shut - 1].place}) là mở được.`); };
  };

  // Thẻ mời đi tiếp trên trang Tổng quan
  A.tripTease = () => { const t = nextTrip(), n = A.tripCount(); return t ? `<a class="tease" href="#trip-${t.id}"><span class="tease-p">${A.scene(t.scene, 'still')}${A.bear('hi')}</span><span class="tease-t"><small>${n ? `Đã đi ${n}/12 nơi` : 'Phiêu lưu cùng 阿熊'}</small><b><span lang="zh-Hant-TW">${t.zh}</span> ${esc(t.place)}</b><span>${esc(t.t)}</span></span>${icon('next')}</a>` : `<a class="tease" href="#trip"><span class="tease-p">${A.scene('penghu', 'still')}${A.bear('yay')}</span><span class="tease-t"><small>Phiêu lưu cùng 阿熊</small><b>Đã đi hết 12 nơi!</b><span>Chơi lại để đủ ba sao</span></span>${icon('next')}</a>`; };

  /* ---------- Chơi một chặng ---------- */
  A.routes['trip-x'] = id => {
    const k = T.findIndex(x => x.id === id), t = T[k]; if (!t) return A.go('trip'); if (!isOpen(k)) { A.toast('Chặng này chưa mở.'); return A.go('trip'); }
    if (k) A.setLast('trip-' + id, 'Phiêu lưu: ' + t.place);
    A.runTrip(t, { back: k ? 'trip' : 'home', onEnd: (st, xp, first) => finish(t, k, st, xp, first) });
  };
  // Bong bóng lời nói: tên người nói + câu + nghĩa. who: n nhân vật, b 阿熊, y bạn
  A.bubble = (who, npc, zh, vi) => { const N = A.NPC[npc] || {}; return `<div class="bub ${who}"><p class="who"><b lang="zh-Hant-TW">${who === 'n' ? N.n : who === 'b' ? '阿熊' : ''}</b>${who === 'n' ? ' ' + esc(N.vi || '') : who === 'y' ? 'Bạn' : ''}</p><div class="bub-z">${A.zh(zh, { gloss: true })} ${A.sayClip('v:' + A.voiceOf(who, npc), zh)}</div>${A.tr(vi)}</div>`; };
  // Mọi câu có tiếng trong truyện: [nhóm, vai, câu]
  A.tripLines = () => T.flatMap(t => { const v = w => 'v:' + A.voiceOf(w, t.npc), g = 'tr-' + t.id; return t.s.flatMap(x => x[0] === 'n' || x[0] === 'b' ? [[g, v(x[0]), x[1]]] : x[0] === 'q' ? x.slice(2).flatMap(p => [[g, v('y'), p[1]], [g, v(p[5] || 'n'), p[3]]]) : x[0] === 'h' ? [[g, v('n'), x[1]]] : x[0] === 'o' ? [x[2], x[4]].filter(Boolean).map(z => [g, v('b'), z.replace(/ /g, '') + (x[3] || '。')]) : []).concat(t.say.map(z => [g, v('y'), z[0]])); }).filter(z => z[2]);
  // Chạy một truyện. o: { back, onEnd(sao, xp, lần đầu), key }
  A.runTrip = (t, o) => {
    A.clip.load('tr-' + t.id);
    const sp = t.id && A.spot.take('trip-' + t.id); let i = sp ? sp.i - 1 : -1, miss = sp ? sp.miss : 0, xp = sp ? sp.xp : 0, lastLine = null, busy = false; const N = A.NPC[t.npc] || {}, tests = t.s.filter(x => 'qhop'.includes(x[0])).length;
    view().innerHTML = `<div class="lesson-head"><a class="back" href="#${o.back}">${icon('back')} ${o.back === 'trip' ? 'Phiêu lưu' : o.back === 'home' ? 'Tổng quan' : 'Quay lại'}</a><div class="tr-h"><b lang="zh-Hant-TW">${t.zh}</b> ${esc(t.t)}</div></div><span class="meter" id="tM"><i></i></span>
      <section class="stage"><div class="stg-p">${A.scene(t.scene)}<div class="stg-b" id="sB">${A.bear('tea')}</div><div class="stg-n" id="sN">${A.npc(t.npc)}</div></div><div class="stg-s" id="sS" aria-live="polite"></div></section>`;
    const box = $('#sS'), tone = w => w === 'b' ? 2 : N.girl ? 0 : 1, say = (zh, r, w) => A.speakAs(A.voiceOf(w || 'y', t.npc), zh, r, w ? tone(w) : 0), mood = (who, m) => { if (who === 'n') $('#sN').innerHTML = A.npc(t.npc, m || ''); else $('#sB').innerHTML = A.bear(m || 'tea'); $('#sN').classList.toggle('dim', who !== 'n'); $('#sB').classList.toggle('dim', who !== 'b' && who !== 'y'); };
    const hush = () => { $('#sN').classList.add('dim'); $('#sB').classList.add('dim'); };
    const line = (who, zh, vi) => A.bubble(who, t.npc, zh, vi);
    const next = (txt, cls) => `<div class="stg-x"><button class="btn primary${cls ? ' ' + cls : ''}" id="sX">${txt || 'Tiếp'} ${icon('next')}</button></div>`;
    const good = () => { xp += 5; A.addXP(5, box); }, bad = () => { miss++; };
    const show = (html, ctx) => { box.innerHTML = (ctx && lastLine ? `<div class="ctx">${lastLine}</div>` : '') + html; busy = false; const x = $('#sX', box); if (x) { x.onclick = () => { if (!busy) { busy = true; go(); } }; x.focus({ preventScroll: true }); } A.enter(box, 1); };
    const ctx = (who, zh, vi) => { lastLine = `<b lang="zh-Hant-TW">${who === 'n' ? N.n : '阿熊'}：</b><span class="zh" lang="zh-Hant-TW">${C.ruby(zh)}</span> <span class="muted tr">${esc(vi)}</span>`; };
    function go() {
      i++; box.onclick = null; $('#tM i').style.width = i / t.s.length * 100 + '%'; const x = t.s[i]; if (!x) return end(); if (i && t.id) A.spot.put('trip-' + t.id, { i, miss, xp }); ({ t: tell, n: talk, b: talk, q: choose, h: hear, o: order, p: point, f: fact })[x[0]](x);
    }
    function tell(x) { hush(); C.Speech.stop(); show(`<p class="tell">${x[1].replace(/阿熊|小美/g, m => `<span lang="zh-Hant-TW">${m}</span>`)}</p>${next()}`); }
    function talk(x) { const w = x[0]; mood(w, x[3]); ctx(w, x[1], x[2]); show(line(w, x[1], x[2]) + next()); say(x[1], 0, w); }
    function fact(x) { hush(); C.Speech.stop(); show(`<div class="fact">${A.bear('hi', 'sm')}<div><h3>Có thể bạn chưa biết</h3><p>${esc(x[1])}</p></div></div>${next()}`); }
    // Chọn câu nói
    function choose(x) {
      let first = true; const ops = C.shuffle(x.slice(2)), dead = new Set(); C.Speech.stop(); $('#sN').classList.remove('dim'); $('#sB').classList.remove('dim');
      const draw = () => { show(`<p class="ask">${esc(x[1])}</p><div class="picks">${ops.map((p, n) => `<button type="button" class="pk" data-n="${n}" ${dead.has(n) ? 'disabled' : ''}><span class="pk-z" lang="zh-Hant-TW">${C.ruby(p[1])}</span><small class="tr">${esc(p[2])}</small></button>`).join('')}</div>`, true); A.hold(); };
      draw();
      box.onclick = ev => {
        const b = ev.target.closest('.pk'); if (!b || busy) return; const n = +b.dataset.n, p = ops[n]; busy = true; const who = p[5] || 'n'; if (p[0]) { if (first) good(); } else { bad(); dead.add(n); } first = false;
        C.Speech.stop(); mood(who, p[0] ? (who === 'b' ? 'yay' : 'happy') : (who === 'b' ? 'oops' : 'sad')); ctx(who, p[3], p[4]);
        box.innerHTML = `<div class="react">${line('y', p[1], p[2])}${line(who, p[3], p[4])}</div>` + (p[0] ? next() : `<p class="hm">${icon('review')} Người ta hiểu nhầm rồi! Thử câu khác nhé.</p><div class="stg-x"><button class="btn primary" id="sY">Chọn lại</button></div>`); A.enter(box, 1); busy = false;
        const seq = async () => { const ok = await say(p[1]); if (ok && box.isConnected && $('.bub.' + who, box)) say(p[3], 0, who); }; seq();
        const y = $('#sY', box), z = $('#sX', box); if (y) { y.onclick = () => { lastLine = null; draw(); }; y.focus({ preventScroll: true }); } if (z) { z.onclick = go; z.focus({ preventScroll: true }); }
      };
    }
    // Nghe rồi chọn ý
    function hear(x) {
      const nv = A.voiceOf('n', t.npc); mood('n'); const voice = C.Speech.available() || !!A.tape(nv, x[1]), ops = C.shuffle(x.slice(3, 6)); let first = true;
      show(`<p class="ask">${esc(x[2])}</p><div class="hear">${voice ? `<button type="button" class="btn primary big-play" data-say="${esc(x[1])}" data-clip="${A.clip.key('v:' + nv, x[1])}">${icon('play')} Nghe lại</button>${A.sayClip('v:' + nv, x[1], 'Chậm', { slow: 1 })}` : `<div class="bub n"><div class="bub-z">${A.zh(x[1])}</div><p class="small muted">Máy này chưa có giọng đọc, nên câu được viết ra.</p></div>`}</div><div class="picks short">${ops.map((p, n) => `<button type="button" class="pk" data-n="${n}"><span>${esc(p)}</span></button>`).join('')}</div><div class="hx"></div>`); A.hold(); if (voice) setTimeout(() => { if (box.isConnected && $('.hear', box)) say(x[1], 0, 'n'); }, 260);
      box.onclick = ev => { const b = ev.target.closest('.pk'); if (!b || busy || b.disabled) return; const ok = ops[+b.dataset.n] === x[3]; if (!ok) { bad(); first = false; b.disabled = true; b.classList.add('no'); $('.hx', box).innerHTML = '<p class="hm">Chưa đúng. Nghe lại một lần nữa nhé.</p>'; if (voice) say(x[1], .75, 'n'); return; }
        if (first) good(); mood('n', 'happy'); b.classList.add('yes'); $$('.pk', box).forEach(z => { z.disabled = true; }); ctx('n', x[1], x[6] || x[3]); $('.hear', box).innerHTML = line('n', x[1], x[6] || ''); $('.hx', box).innerHTML = next(); const z = $('#sX', box); z.onclick = go; z.focus({ preventScroll: true }); A.reveal($('.hx', box)); };
    }
    // Xếp mảnh thành câu
    function order(x) {
      const right = x[2].split(' '), end = x[3] || '。', alts = [right.join('')].concat(x[4] ? [x[4].replace(/ /g, '')] : []); let bank = C.shuffle(right.map((w, n) => ({ w, n }))), ans = [], first = true; if (bank.map(b => b.w).join('') === right.join('') && bank.length > 1) bank.push(bank.shift());
      hush(); $('#sB').classList.remove('dim'); const tile = b => `<button type="button" class="tile" data-n="${b.n}"><span lang="zh-Hant-TW">${esc(b.w)}</span><small class="tpy">${C.ann2(C.pinyinOf(b.w.replace(/[，。]/g, '')))}</small></button>`;
      const draw = () => { $('.o-a', box).innerHTML = ans.map(tile).join('') || '<span class="placeholder">Chạm các mảnh theo thứ tự</span>'; $('.o-b', box).innerHTML = bank.map(tile).join(''); };
      show(`<p class="ask">Nói sao đây? <b>${esc(x[1])}</b></p><div class="answer-zone o-a"></div><div class="bank o-b"></div><div class="hx"></div>`, true); draw();
      box.onclick = ev => { const b = ev.target.closest('.tile'); if (!b || busy || b.disabled) return; const n = +b.dataset.n, f = ans.find(z => z.n === n); if (f) { ans = ans.filter(z => z !== f); bank.push(f); } else { const g = bank.find(z => z.n === n); bank = bank.filter(z => z !== g); ans.push(g); } $('.hx', box).innerHTML = ''; draw(); if (bank.length) return;
        const zh = ans.map(z => z.w).join(''); if (!alts.includes(zh)) { bad(); first = false; const a = $('.o-a', box); a.classList.add('shake'); $$('.tile', a).forEach((z, q) => z.classList.toggle('wrong', ans[q].w !== right[q])); $('.hx', box).innerHTML = '<p class="hm">Gần được rồi! Mảnh viền đỏ đang sai chỗ, chạm vào để lấy ra.</p>'; setTimeout(() => a.classList.remove('shake'), 450); return; }
        if (first) good(); mood('b', 'yay'); $$('.tile', box).forEach(z => { z.disabled = true; }); ctx('b', zh + end, x[1]); say(zh + end, 0, 'b'); $('.o-b', box).remove(); $('.hx', box).innerHTML = `<div class="ok-l">${A.zh(zh + end)} ${A.sayClip('v:t', zh + end)}</div>` + next(); const z = $('#sX', box); z.onclick = go; z.focus({ preventScroll: true }); A.reveal($('.hx', box)); };
    }
    // Chạm vào hình
    function point(x) {
      const ops = C.shuffle(x.slice(2, 5)), w = x[2]; let first = true; hush();
      show(`<p class="ask">${esc(x[1]).replace(w, `<b lang="zh-Hant-TW">${w}</b>`)} ${A.say(w)}</p><div class="picks pics">${ops.map(p => `<button type="button" class="pk" data-w="${esc(p)}" aria-label="Hình">${A.pic(p, 'lg')}</button>`).join('')}</div><div class="hx"></div>`); A.hold(); say(w);
      box.onclick = ev => { const b = ev.target.closest('.pk'); if (!b || busy || b.disabled) return; const v = b.dataset.w, ok = v === w, e = C.lookup(v) || {}; if (!ok) { bad(); first = false; b.disabled = true; b.classList.add('no'); $('.hx', box).innerHTML = `<p class="hm"><span>Đó là <b lang="zh-Hant-TW">${esc(v)}</b> ${A.py(e.py)}, ${esc(e.vi || '')}.</span></p>`; say(v); return; }
        if (first) good(); mood('b', 'yay'); b.classList.add('yes'); $$('.pk', box).forEach(z => { z.disabled = true; }); say(w); $('.hx', box).innerHTML = `<div class="ok-l"><b lang="zh-Hant-TW" class="v-w">${esc(w)}</b> ${A.py(e.py)} ${esc(e.vi || '')}</div>` + next(); const z = $('#sX', box); z.onclick = go; z.focus({ preventScroll: true }); A.reveal($('.hx', box)); };
    }
    function end() { A.spot.clear('trip-' + t.id); C.Speech.stop(); const st = miss === 0 ? 3 : miss <= Math.max(1, Math.round(tests / 4)) ? 2 : 1; if (o.onEnd) o.onEnd(st, xp); }
    if (sp) { const p = t.s.slice(0, sp.i).filter(x => 'nb'.includes(x[0])).pop(); if (p) ctx(p[0], p[1], p[2]); } // nhắc lại câu vừa nói trước khi trang bị tải lại
    go();
  };
  document.addEventListener('keydown', ev => { // 1–4 chọn câu
    const s = $('.stage'); if (!s || ev.ctrlKey || ev.metaKey || ev.altKey || ev.target.closest('input,textarea,select') || $('.modal-wrap') || !/^[1-4]$/.test(ev.key)) return; const b = $$('.pk:not([disabled])', s)[ev.key - 1]; if (b) { ev.preventDefault(); b.click(); }
  });

  /* ---------- Ảnh kỷ niệm ---------- */
  A.photo = (t, st) => `<figure class="photo"><div class="stg-p">${A.scene(t.scene)}<div class="stg-b">${A.bear('yay')}</div><div class="stg-n">${A.npc(t.npc, 'happy')}</div></div><figcaption><b lang="zh-Hant-TW">${t.zh}</b> <span>${esc(t.place)}, ${new Date().toLocaleDateString('vi-VN')}</span>${stars(st)}</figcaption></figure>`;
  function finish(t, k, st, xp) {
    A.focus(false); const first = A.playSave('trip:' + t.id, st), bonus = first ? 20 : 5; t.words.forEach(w => C.SRS.card(w)); if (A.markDaily) A.markDaily('game'); A.addXP(bonus);
    view().innerHTML = `<a class="back" href="#${k ? 'trip' : 'home'}">${icon('back')} ${k ? 'Phiêu lưu' : 'Tổng quan'}</a><div class="trip-end">${A.photo(t, st)}<div>${A.finish(true, st === 3 ? 'Không nói nhầm câu nào!' : st === 2 ? 'Chuyến đi suôn sẻ!' : 'Đi tới nơi rồi!', `Bạn nhận được <b>${xp + bonus} XP</b>.`)}
      <div class="row gap wrap between say-h"><h2>Câu mang về dùng ngay</h2><a class="btn sm" href="#noi-trip-${t.id}">${icon('mic')} Nói theo</a></div><div class="ex-list">${t.say.map(x => `<div class="ex-row"><div class="ex-main">${A.zh(x[0], { gloss: true })}${A.tr(x[1])}</div><div class="ex-act">${A.sayClip('v:y', x[0])}</div></div>`).join('')}</div></div></div>
      <section class="panel"><h2>Từ gặp trên đường</h2><p class="muted small">Các từ này đã vào thẻ ôn.</p><div class="wchips">${t.words.map(w => { const e = C.lookup(w) || {}; return `<button type="button" class="wchip" data-say="${esc(w)}"><b lang="zh-Hant-TW">${esc(w)}</b>${A.py(e.py)}<small>${esc(e.vi || '')}</small></button>`; }).join('')}</div></section>
      ${k === 0 && first && A.whatNext ? A.whatNext() : ''}${A.after('trip-' + t.id, { again: 'tAg', againT: 'Chơi lại' })}`;
    window.scrollTo(0, 0); A.enter(view(), 1); A.party(); const g = $('#tAg'); if (g) g.onclick = () => A.rerender();
  }
})();

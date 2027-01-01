/* Nhập môn phát âm, kiểm tra trình độ, đố vui mỗi ngày, chuyện Đài Loan. Nội dung ở data-basics.js */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, B = window.BASICS;
  const { $, $$ } = A; const view = () => $('#view'), icon = A.icon;
  const voice = () => C.Speech.available(), say = (t, r, l) => { if (C.Speech.available(l)) C.Speech.speak(t, r, 0, l); };
  const bestOf = id => (A.playOf('basic:' + id) || {}).best || 0;
  // Chặng nhập môn kế tiếp, chỉ cho người chưa vào bài học nào và chưa được xếp cấp cao hơn
  A.nextBasic = () => Object.keys(S.state.lessons || {}).length || A.levelOf() > '0' ? null : B.find(b => !bestOf(b.id)) || null;
  A.basicsDone = () => B.filter(b => bestOf(b.id)).length;

  /* ---------- Đường giọng của bốn thanh ---------- */
  const TONE = [null, ['Thanh 1', 'M12 18H108', 'Cao và giữ ngang, như ngân một nốt nhạc. Giống tiếng Việt không dấu, nhưng cao hơn.'], ['Thanh 2', 'M12 58Q60 48 108 14', 'Đi lên như khi hỏi lại “Hả?”. Giống dấu sắc, nhưng kéo dài hơn.'], ['Thanh 3', 'M12 52Q40 84 62 78T108 40', 'Hạ xuống thật thấp rồi hơi lên. Gần dấu hỏi giọng Bắc. Trong câu thường chỉ hạ thấp, không cần lên.'], ['Thanh 4', 'M12 12L108 80', 'Từ cao rơi thẳng xuống, dứt khoát như ra lệnh. Đừng đọc thành dấu nặng hay dấu huyền.']];
  const curve = n => `<svg class="tn t${n}" viewBox="0 0 120 92" aria-hidden="true"><path class="tn-g" d="M6 12H114M6 46H114M6 80H114"/><path class="tn-c" d="${TONE[n][1]}"/></svg>`;
  A.toneCurve = curve; A.toneName = n => TONE[n][0];

  /* ---------- Khung chạy các màn ---------- */
  // screens: mỗi màn là hàm(box, xong) ; xong(đúng, tổng) thì sang màn sau
  function run(o) {
    const sp = o.route && A.spot.take(o.route); let i = sp ? sp.i - 1 : -1, ok = sp ? sp.ok : 0, all = sp ? sp.all : 0;
    view().innerHTML = `<div class="lesson-head"><a class="back" href="#${o.back[0]}">${icon('back')} ${o.back[1]}</a><div><b>${esc(o.title)}</b></div></div><span class="meter" id="bM"><i></i></span><section class="step bs" id="bS"></section>`;
    const go = (a, b) => { ok += a || 0; all += b || 0; i++; const box = $('#bS'); if (!box) return; $('#bM i').style.width = i / o.screens.length * 100 + '%'; box.onclick = null; C.Speech.stop(); if (i >= o.screens.length) { if (o.route) A.spot.clear(o.route); return o.end(ok, all); } if (i && o.route) A.spot.put(o.route, { i, ok, all }); o.screens[i](box, go); window.scrollTo(0, 0); A.enter(box, 1); };
    go();
  }
  const nextBtn = t => `<div class="step-nav"><span></span><button class="btn primary" id="bN">${t || 'Tiếp'} ${icon('next')}</button></div>`;
  const wireNext = (box, fn) => { const b = $('#bN', box); if (b) { b.onclick = fn; b.focus({ preventScroll: true }); } };
  // Chuỗi câu hỏi nhanh trong một màn. qs: [{ html, ops: [{ t, ok }], say, why }]
  // q.play: tự phát tiếng (khu Ngoài đời dùng tiếng thu sẵn) thay cho q.say
  // o: { marks: kết quả những câu đã làm của chính chuỗi này (làm tiếp sau khi trang bị tải lại), save(marks): gọi sau mỗi câu,
  //      pre: kết quả các câu trước đó, total: tổng số câu của cả lượt } để các chấm tròn chạy liền mạch qua nhiều phần
  const dots = (marks, total) => `<span class="dots" aria-label="Câu ${Math.min(total, marks.length + 1)} trên ${total}">${Array.from({ length: total }, (x, n) => `<i class="${n < marks.length ? (marks[n] ? 'ok' : 'no') : n === marks.length ? 'cur' : ''}"></i>`).join('')}</span>`;
  const snd = q => q.play ? q.play() : say(q.say, q.rate, q.l); // q.l: 'en' thì đọc bằng giọng tiếng Anh
  function quiz(box, qs, done, head, o) {
    const marks = ((o && o.marks) || []).slice(); let k = marks.length, ok = marks.reduce((a, b) => a + b, 0); const pre = (o && o.pre) || [], total = (o && o.total) || qs.length;
    const draw = () => {
      if (k >= qs.length) return done(ok, qs.length, marks); const q = qs[k], ops = q.keep ? q.ops : C.shuffle(q.ops); let first = true;
      box.innerHTML = `<div class="q-top"><p class="ask">${q.ask || head || ''}</p>${dots(pre.concat(marks), total)}</div><div class="q-body">${q.html || ''}</div><div class="picks ${q.cls || 'short'}">${ops.map((p, n) => `<button type="button" class="pk" data-n="${n}">${p.h || `<span>${esc(p.t)}</span>`}</button>`).join('')}</div><div class="hx" aria-live="polite"></div>`;
      A.enter([$('.q-body', box), $('.picks', box)], k ? 1 : 0); A.hold(); if (q.say || q.play) setTimeout(() => { if (box.isConnected && qs[k] === q && first) snd(q); }, 240);
      box.onclick = ev => {
        const b = ev.target.closest('.pk'); if (!b || b.disabled) return; const p = ops[+b.dataset.n];
        if (!first) return; first = false; marks.push(p.ok ? 1 : 0); if (o && o.save) o.save(marks); const dt = $$('.dots i', box)[pre.length + k]; if (dt) dt.className = p.ok ? 'ok' : 'no'; if (p.ok) { ok++; if (q.xp) A.addXP(q.xp, b); } $$('.pk', box).forEach((z, n) => { z.disabled = true; if (ops[n].ok) z.classList.add('yes'); }); if (!p.ok) b.classList.add('no'); if (q.say || q.play) snd(q); else if (q.after) say(q.after, 0, q.l);
        $('.hx', box).innerHTML = `<div class="fb ${p.ok ? 'ok' : 'bad'}">${A.bear(p.ok ? 'yay' : 'oops', 'sm')}<div>${A.cheer(p.ok)}${q.why ? `<p>${q.why}</p>` : ''}</div></div><div class="stg-x"><button class="btn primary" id="bN">${k < qs.length - 1 ? 'Câu tiếp' : 'Tiếp'} ${icon('next')}</button></div>`; wireNext(box, () => { k++; draw(); }); A.reveal($('.hx', box));
      };
    };
    draw();
  }
  A.quickQuiz = quiz;
  const some = (l, n) => C.shuffle(l).slice(0, n);

  /* ---------- Các kiểu màn của phần nhập môn ---------- */
  const SCREEN = {
    say: x => (box, go) => {
      box.innerHTML = `<h2>${esc(x.h)}</h2><p class="lead">${esc(x.p)}</p><div class="says">${x.ex.map(e => `<button type="button" class="says-i" data-say="${esc(e[0])}"><b lang="zh-Hant-TW">${esc(e[0])}</b><span class="d-py">${esc(e[1])}</span><small>${esc(e[2])}</small>${icon('play')}</button>`).join('')}</div>${x.note ? `<div class="notice">${esc(x.note)}</div>` : ''}${x.write ? `<p>Viết thử: ${x.write.map(c => `<a class="chip-btn" href="${A.vietHref(c)}" lang="zh-Hant-TW">${c}</a>`).join(' ')}</p>` : ''}${nextBtn()}`;
      wireNext(box, () => go(0, 0));
    },
    tones: () => (box, go) => {
      box.innerHTML = `<h2>Đường đi của giọng</h2><p class="lead">Chạm từng ô để nghe chữ “ma” đổi thanh, vừa nghe vừa lấy ngón tay vẽ theo đường.</p><div class="tones">${[['媽', 'mā'], ['麻', 'má'], ['馬', 'mǎ'], ['罵', 'mà']].map((c, i) => `<button type="button" class="tone t${i + 1}" data-say="${c[0]}"><span class="tone-h"><b>${TONE[i + 1][0]}</b><span class="d-py">${c[1]}</span><span lang="zh-Hant-TW">${c[0]}</span></span>${curve(i + 1)}<small>${TONE[i + 1][2]}</small></button>`).join('')}</div><div class="notice">Còn <b>thanh nhẹ</b>: đọc ngắn và nhẹ, không viết dấu, như chữ 嗎 (ma) cuối câu hỏi. Người Đài Loan ít dùng thanh nhẹ hơn người Bắc Kinh.</div>${nextBtn('Nghe thử tài')}`;
      wireNext(box, () => go(0, 0));
    },
    ear: x => (box, go) => { if (!voice()) return mute(box, go); quiz(box, some(x.list, x.n).map(c => ({ ask: 'Bạn nghe thấy thanh mấy?', keep: true, cls: 'tn4', say: c[0], rate: .75, html: again(c[0]), ops: [1, 2, 3, 4].map(n => ({ t: TONE[n][0], ok: n === c[2], h: curve(n) + `<span>${TONE[n][0]}</span>` })), why: `<b lang="zh-Hant-TW">${c[0]}</b> <span class="d-py">${C.mark(c[1], c[2])}</span> · ${TONE[c[2]][0]}` })), go); },
    pick: x => (box, go) => { if (!voice()) return mute(box, go); quiz(box, some(x.list, x.n).map(c => ({ ask: esc(x.q), say: c[0], rate: .75, html: again(c[0]), ops: c.slice(1).map((p, i) => ({ t: p, ok: !i })), why: `<b lang="zh-Hant-TW">${c[0]}</b> <span class="d-py">${c[1]}</span> · ${esc((C.lookup(c[0]) || {}).vi || '')}` })), go); },
    read: x => (box, go) => quiz(box, some(x.list, x.n).map(c => ({ ask: esc(x.q), html: `<p class="q-zh" lang="zh-Hant-TW">${c[0]}</p>`, after: c[0], ops: [{ t: c[1], ok: 1 }, { t: c[2] }], why: esc(c[3]) })), go),
    mean: x => (box, go) => quiz(box, some(x.list, x.n).map(c => ({ ask: esc(x.q), say: x.mute || !voice() ? '' : c[0], after: c[0], html: x.mute || !voice() ? `<p class="q-zh" lang="zh-Hant-TW">${c[0]}</p>` : again(c[0]), ops: c.slice(1).map((p, i) => ({ t: p, ok: !i })), why: `<b lang="zh-Hant-TW">${c[0]}</b> <span class="d-py">${esc(C.pinyinOf(c[0]).replace(/[。？！，]/g, ''))}</span> · ${esc(x.mute ? (C.lookup(c[0]) || {}).vi || c[1] : c[1])}` })), go),
    grid: x => (box, go) => { box.innerHTML = `<h2>${esc(x.h)}</h2><p class="lead">${esc(x.p)}</p><div class="snd">${x.list.map(c => `<button type="button" class="snd-i" data-say="${c[3]}"><b>${c[0]}</b><span>${esc(c[1])}</span>${c[2] ? `<small ${/[㐀-鿿]/.test(c[2]) ? 'lang="zh-Hant-TW"' : ''}>${esc(c[2])}</small>` : `<small lang="zh-Hant-TW">${c[3]}</small>`}</button>`).join('')}</div>${nextBtn()}`; wireNext(box, () => go(0, 0)); },
    match: x => (box, go) => {
      const set = some(x.list, x.n), cards = C.shuffle(set.map(p => ({ k: p[0], t: p[0] })).concat(set.map(p => ({ k: p[0], t: p[1], b: 1 })))); let sel = null, left = set.length, miss = 0;
      box.innerHTML = `<p class="ask">${esc(x.h)}</p><div class="pairs">${cards.map((c, i) => `<button type="button" class="mcard${c.b ? '' : ' zh'}" data-i="${i}"><span>${esc(c.t)}</span></button>`).join('')}</div><div class="hx"></div>`;
      box.onclick = ev => { const b = ev.target.closest('.mcard'); if (!b || b.disabled) return; const c = cards[+b.dataset.i]; if (!sel) { sel = [b, c]; b.classList.add('sel'); return; } if (sel[0] === b) { b.classList.remove('sel'); sel = null; return; } const a = sel; sel = null; a[0].classList.remove('sel');
        if (a[1].k === c.k) { [a[0], b].forEach(z => { z.classList.add('matched'); z.disabled = true; }); if (!--left) { $('.hx', box).innerHTML = nextBtn(); wireNext(box, () => go(Math.max(0, set.length - miss), set.length)); A.reveal($('.hx', box)); } } else { miss++; [a[0], b].forEach(z => { z.classList.add('shake'); setTimeout(() => z.classList.remove('shake'), 420); }); } };
    }
  };
  const again = t => `<div class="center-t"><button type="button" class="btn primary big-play" data-say="${esc(t)}" data-rate="0.75">${icon('play')} Nghe lại</button></div>`;
  function mute(box, go) { box.innerHTML = `<div class="notice warn"><b>Máy này chưa có giọng đọc tiếng Hoa</b>, nên phần nghe tạm bỏ qua. Mở trang bằng Chrome hoặc Safari trên điện thoại thường có sẵn giọng.</div>${nextBtn()}`; wireNext(box, () => go(0, 0)); }
  const starOf = (ok, all) => !all || ok >= all * .9 ? 3 : ok >= all * .7 ? 2 : 1;

  A.routes['basic-x'] = id => {
    const k = B.findIndex(x => x.id === id), b = B[k]; if (!b) return A.go('path'); A.setLast('basic-' + id, 'Nhập môn: ' + b.t);
    run({ route: 'basic-' + id, title: `Nhập môn ${k + 1}. ${b.t}`, back: ['path', 'Lộ trình'], screens: b.s.map(x => SCREEN[x.k](x)), end(ok, all) {
      A.focus(false); const st = starOf(ok, all), first = A.playSave('basic:' + id, st), xp = (first ? 15 : 5) + ok; A.addXP(xp); if (A.markDaily) A.markDaily('lesson'); if (st > 1) A.party();
      view().innerHTML = `<a class="back" href="#path">${icon('back')} Lộ trình</a><section class="step"><div class="big-stars center-t">${'★'.repeat(st)}<span class="off">${'★'.repeat(3 - st)}</span></div>${A.finish(st > 1, 'Xong: ' + esc(b.t), `${all ? `Đúng <b>${ok}/${all}</b> câu. ` : ''}Bạn nhận được <b>${xp} XP</b>.`)}${A.after('basic-' + id, { again: 'bA', more: id === 'first' ? `<a class="btn" href="#noi-first">${icon('mic')} Luyện nói 20 câu này</a>` : '' })}</section>`; window.scrollTo(0, 0); A.enter(view(), 1); $('#bA').onclick = () => A.rerender();
    } });
  };
  // Tuyến 0 trên trang Lộ trình
  A.basicsLine = () => { const nx = B.find(b => !bestOf(b.id)), any = Object.keys(S.state.lessons || {}).length || A.levelOf() > '0', n = A.basicsDone(), shut = any || n === B.length, H = `<h2>Khởi động · Nhập môn</h2>`; return `<${shut ? 'details' : 'section'} class="level l-0">${shut ? `<summary>${A.lvl('0', 1)}<span>${H}<small class="muted">${n}/${B.length} ga đã xong. Thanh điệu, phát âm, chú âm, nét chữ, câu sống còn.</small></span>${icon('next')}</summary>` : ''}<div class="level-head"${shut ? ' hidden' : ''}>${A.lvl('0', 1)}<div>${H}<p class="muted small">Dành cho người mới: thanh điệu, phát âm so với tiếng Việt, chú âm, nét chữ, câu sống còn. Mỗi ga 3 đến 5 phút.</p></div></div><div class="lesson-list metro">${B.map((b, i) => { const st = bestOf(b.id), here = b === nx && !any; return `<a class="lesson-card l-0${st ? ' done' : ''}${here ? ' here' : ''}" href="#basic-${b.id}"><span class="stn"><b>0</b><i>${String(i + 1).padStart(2, '0')}</i></span>${st ? '<span class="seal-ok" lang="zh-Hant-TW" aria-hidden="true">完成</span>' : ''}<div class="lc-top">${here ? '<span class="tag here-t">Bắt đầu ở đây</span>' : ''}${st ? A.stars3(st) : ''}</div><h3>${esc(b.t)}</h3><p class="small muted">${esc(b.goal)}</p></a>`; }).join('')}</div><div class="nb-do"><a class="chip-btn" href="#am">${icon('wave')} Bảng âm đầy đủ</a><a class="chip-btn" href="#hv">${icon('bridge')} Cầu Hán Việt</a></div></${shut ? 'details' : 'section'}>`; };

  /* ---------- Kiểm tra trình độ ---------- */
  const LVN = ['A1', 'A2', 'B1', 'B2', 'C1'];
  A.levelOf = () => (A.playOf('check') || {}).x || '';
  A.routes.check = () => {
    view().innerHTML = `<h1>Kiểm tra trình độ</h1><p class="lead">Từ 3 đến 15 câu, khoảng 2 phút. Câu khó dần; gặp câu không biết cứ bấm “Không biết”, đừng đoán. Kết quả chỉ để chọn bài vừa sức, không phải điểm thi.</p><section class="panel day-go">${A.bear('hi')}<div><h2>Mỗi bậc 3 câu</h2><p>Đúng từ 2 câu thì lên bậc trên.</p><ol class="ck-lv">${window.CHECK.map((x, i) => `<li class="l-${LVN[i]}"><b>${i + 1}</b><small>${esc(x.name)}</small></li>`).join('')}</ol><button class="btn primary" id="cG">Bắt đầu ${icon('next')}</button></div></section>`;
    $('#cG').onclick = () => level(0);
    function level(n) {
      const L = window.CHECK[n]; A.focus(true); view().innerHTML = `<div class="lesson-head"><a class="back" href="#home">${icon('back')} Thoát</a><div>${n ? `<span class="lv-up">Lên bậc ${n + 1}!</span> ` : `Bậc ${n + 1}: `}${esc(L.name)}</div></div><span class="meter"><i style="width:${n / 5 * 100}%"></i></span><section class="step bs" id="bS"></section>`; const box = $('#bS');
      quiz(box, some(L.q, 3).map(c => ({ ask: 'Câu này nghĩa là gì?', cls: 'one', after: c[0], html: `<div class="chk">${L.py ? A.zh(c[0]) : `<p class="zh" lang="zh-Hant-TW">${esc(c[0])}</p>`} ${A.say(c[0])}</div>`, ops: C.shuffle(c.slice(1).map((p, i) => ({ t: p, ok: !i }))).concat([{ t: 'Không biết' }]), keep: true, why: esc(c[1]) })), ok => { if (ok >= 2 && n < 4) level(n + 1); else result(ok >= 2 ? 5 : n); });
    }
    function result(n) { // n: số bậc đã qua
      A.focus(false); const lv = n === 0 ? '0' : LVN[Math.min(4, n)]; A.playSave('check', n + 1, lv); A.addXP(10); const nx = lv === '0' ? null : window.LESSONS.find(l => l.level === lv && !l.pro && !(S.state.lessons[l.id] || {}).done) || window.LESSONS.find(l => l.level === lv && !l.pro); if (n > 0) A.party();
      const T = { 0: 'Bắt đầu từ Nhập môn', A1: 'Bạn hợp với cấp A1', A2: 'Bạn hợp với cấp A2', B1: 'Bạn hợp với cấp B1', B2: 'Bạn hợp với cấp B2', C1: 'Bạn hợp với cấp C1' }[lv];
      view().innerHTML = `<a class="back" href="#home">${icon('back')} Tổng quan</a><section class="step">${A.finish(n > 0, T, n === 0 ? 'Học phát âm và 20 câu sống còn trước, rồi vào bài A1. Chỉ mất một buổi tối.' : n >= 5 ? 'Bạn đọc hiểu tốt cả văn viết. Hãy thử đề TOCFL Band C và phần viết.' : `Bạn đã nắm phần ${esc(window.CHECK[n - 1].name)}. Phần ${esc(window.CHECK[Math.min(4, n)].name)} là chỗ nên học tiếp.`)}
        <p class="muted small">Muốn học bài dễ hơn hay khó hơn đều được, trang không khóa bài nào.</p>${A.after('check', { next: nx ? { r: 'lesson-' + nx.id, t: nx.title, k: 'Học bài' } : { r: 'basic-tone', t: 'Bốn thanh điệu', k: 'Vào Nhập môn' }, more: '<a class="btn" href="#path">Lộ trình</a><a class="btn" href="#exam">Đề TOCFL</a>' })}</section>`; window.scrollTo(0, 0); A.enter(view(), 1);
    }
  };

  /* ---------- Đố vui mỗi ngày: mọi người cùng một đề ---------- */
  const rnd = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const mix = (l, r) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dayNo = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  const turn = (l, seed, n) => mix(l, rnd(seed + Math.floor(n / l.length) * 97))[n % l.length]; // đi hết danh sách rồi mới lặp lại
  function puzzle(n) {
    const r = rnd(n * 7919), words = window.TOPICS.filter(t => !t.pro && t.level !== 'B1').flatMap(t => t.words), of = new Map(window.TOPICS.flatMap(t => t.words.map(w => [w, t.id]))), clear = words.filter(w => A.picKey(w[0]) && of.get(w) !== 'feelings'), w1 = turn(clear, 11, n), w2 = turn(words, 23, n), f = turn(window.FACTS, 5, n), orders = window.TRIPS.flatMap(t => t.s.filter(x => x[0] === 'o')).concat(window.LESSONS.filter(l => /^A/.test(l.level) && !l.pro).flatMap(l => l.order.filter(x => !x.alts && !x.extra).map(x => ['o', x.vi, x.p.replace(/\/[A-Za-z]+/g, ''), /嗎|呢|嘛/.test(x.p) ? '？' : '。']))).filter(x => { const k = x[2].split(' ').length; return k >= 3 && k <= 5; }), o = turn(orders, 41, n), rd = turn(B.find(b => b.id === 'sandhi').s.find(x => x.k === 'read').list.concat(B.find(b => b.id === 'stroke').s.find(x => x.k === 'mean').list.map(x => [x[0], x[1], x[2], '', 1])), 61, n);
    const near = (w, l, k) => mix(l.filter(x => x[0] !== w[0] && !A.clash(x[0], w[0])), r).slice(0, k); // đáp án nhiễu: khác hình, khác nghĩa
    return { w1, w2, f, o, rd, n1: near(w1, clear.filter(x => of.get(x) !== of.get(w1)), 3), n2: near(w2, words, 3) };
  }
  A.puzzleOf = puzzle;
  const dayKey = () => 'day:' + C.day();
  A.dayDone = () => A.playOf(dayKey());
  const dayRow = () => { let n = 0; for (let i = A.dayDone() ? 0 : 1; i < 400; i++) { if (A.playOf('day:' + C.day(i))) n++; else break; } return n; };
  const dm = () => { const d = new Date(); return d.getDate() + '/' + (d.getMonth() + 1); };
  A.dayCard = () => { const d = A.dayDone(), n = dayRow(); return `<a class="day-card${d ? ' done' : ''}" href="#day"><span class="day-i">${A.picHTML('🎁') || A.picHTML('🧩')}</span><span><b>Đố vui ngày ${dm()}</b><small>${d ? `Bạn được ${d.best - 1}/5 · ${d.x || ''}` : 'Năm câu, hai phút. Hôm nay ai cũng cùng một đề.'}</small>${n > 1 ? `<small>${n} ngày liền chơi đố</small>` : ''}</span>${icon(d ? 'check' : 'next')}</a>`; };
  // Bảy ngày gần đây: ngày nào chơi, đúng mấy câu
  const week = () => { const L = []; for (let i = 6; i >= 0; i--) { const d = A.playOf('day:' + C.day(i)), dd = +C.day(i).slice(-2); L.push(`<li class="${d ? 'on' : ''}${i ? '' : ' now'}"><i>${d ? d.best - 1 : ''}</i><span>${i ? dd : 'nay'}</span></li>`); } const n = dayRow(); return `<div class="week day-w"><p>${n ? `<b>${n}</b> ngày liền chơi đố` : 'Chơi mỗi ngày để giữ chuỗi nhé'}</p><ol class="wk-days" aria-label="Điểm bảy ngày gần đây">${L.join('')}</ol></div>`; };
  A.routes.day = () => { const d = A.dayDone(); if (d) return dayEnd(d.best - 1, d.x || '', false);
    view().innerHTML = `<h1>Đố vui mỗi ngày</h1><p class="lead">Năm câu cho hôm nay: nhìn hình, nghe, đọc, xếp câu và một chuyện lạ ở Đài Loan. Ai mở trang hôm nay cũng gặp đúng đề này.</p><section class="panel day-go">${A.bear('tea')}<div><h2>Đề ngày ${dm()}</h2><ol class="day-5">${[['image', 'Nhìn hình'], ['ear', 'Nghe'], ['book', 'Đọc'], ['skills', 'Xếp câu'], ['star', 'Chuyện lạ']].map(x => `<li>${icon(x[0])}<span>${x[1]}</span></li>`).join('')}</ol><button class="btn primary" id="dG">Chơi ngay ${icon('next')}</button></div></section>${week()}`; $('#dG').onclick = play; };
  function play() {
    const p = puzzle(dayNo()), v = voice(), row = [];
    A.focus(true); view().innerHTML = `<div class="lesson-head"><a class="back" href="#home">${icon('back')} Tổng quan</a><div>Đố vui ngày <b>${dm()}</b></div></div><section class="step bs" id="bS"></section>`; const box = $('#bS');
    const qs = [
      { ask: '1. Hình này là chữ nào?', html: `<div class="center-t">${A.pic(p.w1[0], 'xl')}</div>`, after: p.w1[0], xp: 3, ops: [p.w1].concat(p.n1).map((w, i) => ({ ok: !i, h: `<span class="pk-z" lang="zh-Hant-TW">${esc(w[0])}</span>` })), why: `<b lang="zh-Hant-TW">${esc(p.w1[0])}</b> <span class="d-py">${esc(p.w1[1])}</span> · ${esc(p.w1[2])}` },
      { ask: v ? '2. Nghe và chọn nghĩa' : '2. Chữ này nghĩa là gì?', html: v ? again(p.w2[0]) : `<p class="q-zh" lang="zh-Hant-TW">${esc(p.w2[0])}</p>`, say: v ? p.w2[0] : '', xp: 3, ops: [p.w2].concat(p.n2).map((w, i) => ({ t: w[2], ok: !i })), why: `<b lang="zh-Hant-TW">${esc(p.w2[0])}</b> <span class="d-py">${esc(p.w2[1])}</span> · ${esc(p.w2[2])}` },
      p.rd[4] ? { ask: '3. Nhìn bộ thủ, đoán xem chữ này liên quan tới gì?', html: `<p class="q-zh" lang="zh-Hant-TW">${p.rd[0]}</p>`, after: p.rd[0], xp: 3, ops: [{ t: p.rd[1], ok: 1 }, { t: p.rd[2] }, { t: B.find(b => b.id === 'stroke').s.find(x => x.k === 'mean').list.find(x => x[0] === p.rd[0])[3] }], why: `<b lang="zh-Hant-TW">${p.rd[0]}</b> <span class="d-py">${esc(C.pinyinOf(p.rd[0]))}</span> · ${esc((C.lookup(p.rd[0]) || {}).vi || p.rd[1])}` } : { ask: '3. Đọc thế nào mới đúng?', html: `<p class="q-zh" lang="zh-Hant-TW">${p.rd[0]}</p>`, after: p.rd[0], xp: 3, ops: [{ t: p.rd[1], ok: 1 }, { t: p.rd[2] }], why: esc(p.rd[3]) }
    ];
    quiz(box, qs, (ok, all, marks) => { row.push(...marks); order(p.o, row, m => { row.push(m); quiz(box, [{ ask: '5. Chuyện Đài Loan: đúng hay sai?', html: `<div class="fq">${factPic(p.f, 'lg')}<p>${esc(p.f.q)}</p></div>`, keep: true, xp: 3, ops: [{ t: 'Đúng', ok: !!p.f.a }, { t: 'Sai', ok: !p.f.a }], why: `${esc(p.f.x)}<br><b lang="zh-Hant-TW">${esc(p.f.w[0])}</b> ${A.py(p.f.w[1])} · ${esc(p.f.w[2])}` }], (k, a, mk) => { row.push(...mk); const s = row.reduce((x, y) => x + y, 0), em = row.map(x => x ? '🟩' : '🟥').join(''); prune(); A.playSave(dayKey(), s + 1, em); A.addXP(10); if (A.markDaily) A.markDaily('game'); if (s >= 4) A.party(); dayEnd(s, em, true); }, '', { pre: row.slice(), total: 5 }); }); }, '', { total: 5 });
    // Câu 4: xếp mảnh
    function order(x, pre, done) {
      const right = x[2].split(' '), end = x[3] || '。', alts = [right.join('')].concat(x[4] ? [x[4].replace(/ /g, '')] : []); let bank = mix(right.map((w, n) => ({ w, n })), rnd(dayNo())), ans = [], first = true; if (bank.map(b => b.w).join('') === right.join('')) bank.push(bank.shift());
      const tile = b => `<button type="button" class="tile" data-n="${b.n}"><span lang="zh-Hant-TW">${esc(b.w)}</span></button>`, draw = () => { $('.o-a', box).innerHTML = ans.map(tile).join('') || '<span class="placeholder">Chạm các mảnh theo thứ tự</span>'; $('.o-b', box).innerHTML = bank.map(tile).join(''); };
      box.innerHTML = `<div class="q-top"><p class="ask">4. Xếp thành câu: <b>${esc(x[1])}</b></p>${dots(pre, 5)}</div><div class="answer-zone o-a"></div><div class="bank o-b"></div><div class="hx"></div>`; draw(); A.enter(box, 1);
      box.onclick = ev => { const b = ev.target.closest('.tile'); if (!b || b.disabled) return; const n = +b.dataset.n, f = ans.find(z => z.n === n); if (f) { ans = ans.filter(z => z !== f); bank.push(f); } else { const g = bank.find(z => z.n === n); bank = bank.filter(z => z !== g); ans.push(g); } $('.hx', box).innerHTML = ''; draw(); if (bank.length) return; const zh = ans.map(z => z.w).join(''), ok = alts.includes(zh);
        if (first) { const dt = $$('.dots i', box)[pre.length]; if (dt) dt.className = ok ? 'ok' : 'no'; } if (!ok && first) { first = false; $$('.o-a .tile', box).forEach((z, q) => z.classList.toggle('wrong', ans[q].w !== right[q])); $('.hx', box).innerHTML = '<p class="hm">Chưa đúng. Mảnh viền đỏ đang sai chỗ, chạm để lấy ra rồi xếp lại.</p>'; return; } if (!ok) { $$('.o-a .tile', box).forEach((z, q) => z.classList.toggle('wrong', ans[q].w !== right[q])); return; }
        $$('.tile', box).forEach(z => { z.disabled = true; }); if (first) A.addXP(3, box); say(zh + end); $('.hx', box).innerHTML = `<div class="fb ok">${A.bear('yay', 'sm')}<div>${A.zh(zh + end)} ${A.say(zh + end)}${A.tr(x[1])}</div></div><div class="stg-x"><button class="btn primary" id="bN">Câu cuối ${icon('next')}</button></div>`; wireNext(box, () => done(first ? 1 : 0)); A.reveal($('.hx', box)); };
    }
  }
  const prune = () => { const p = S.state.play || {}, ks = Object.keys(p).filter(k => k.startsWith('day:')).sort(); while (ks.length > 120) delete p[ks.shift()]; };
  function dayEnd(s, em, fresh) {
    const p = puzzle(dayNo()), n = dayRow(); A.focus(false);
    view().innerHTML = `<a class="back" href="#home">${icon('back')} Tổng quan</a><section class="step day-end">${A.finish(s >= 3, `Đúng ${s}/5`, `${n > 1 ? `${n} ngày liền chơi đố. ` : ''}Mai có đề mới.`)}<p class="emo" aria-label="Kết quả từng câu">${em}</p>${A.after('day', { next: A.toLesson(), more: `<button class="btn" id="dS">${icon('share')} Khoe kết quả</button><a class="btn" href="#facts">Chuyện Đài Loan</a>` })}</section>
      <section class="panel fq-p"><h2>Chuyện hôm nay</h2>${factCard(p.f)}</section>${week()}${fresh ? '' : '<p class="muted small center-t">Bạn đã chơi đề hôm nay rồi.</p>'}`; window.scrollTo(0, 0); if (fresh) A.enter(view(), 1);
    $('#dS').onclick = () => { const t = `Đố vui tiếng Hoa ngày ${dm()}: ${s}/5\n${em}`, url = location.origin + location.pathname + '#day'; if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ text: t, url }).catch(() => { }); else if (navigator.clipboard) navigator.clipboard.writeText(t + '\n' + url).then(() => A.toast('Đã chép. Dán vào Zalo, LINE, Messenger…'), () => A.toast(t)); };
  }
  const factPic = (f, cls) => f.pic === 'bear' ? A.bear('hi', 'fb-b') : A.picHTML(f.pic, cls);
  const factCard = f => `<article class="fact-c">${factPic(f, 'lg')}<div><h3><span lang="zh-Hant-TW">${esc(f.w[0])}</span> ${A.py(f.w[1])}</h3><p class="muted small">${esc(f.w[2])}</p><p>${f.a ? `<b>${esc(f.q)}</b> ` : `<s class="muted">${esc(f.q)}</s> `}${esc(f.x)}</p></div>${/[㐀-鿿]/.test(f.w[0]) ? A.say(f.w[0]) : ''}</article>`;
  A.routes.facts = () => { view().innerHTML = `<h1>Chuyện Đài Loan</h1><p class="lead">${window.FACTS.length} chuyện nhỏ giúp bạn đỡ bỡ ngỡ, mỗi chuyện kèm một từ đáng nhớ. Câu gạch ngang là điều nhiều người tưởng nhầm.</p><div class="facts">${window.FACTS.map(factCard).join('')}</div>`; };

  /* ---------- Người mới: chọn lối đi ---------- */
  A.whatNext = () => `<section class="block ways-b"><h2>Bạn muốn đi tiếp thế nào?</h2><div class="ways">
    <a class="way w1" href="#basic-tone">${A.picHTML('🐢')}<b>Tôi mới bắt đầu</b><span>Học phát âm, thanh điệu và 20 câu sống còn</span></a>
    <a class="way w2" href="#check">${A.picHTML('🎯')}<b>Tôi đã học một ít</b><span>Kiểm tra 2 phút để biết nên học từ đâu</span></a>
    <a class="way w3" href="#doi-tuan">${A.picHTML('✈️')}<b>Tôi sắp sang Đài Loan</b><span>Học đúng những câu gặp trong tuần đầu, từ cửa nhập cảnh</span></a>
    <a class="way w4" href="#plan">${A.picHTML('🏆')}<b>Tôi muốn thi TOCFL</b><span>Đặt ngày thi, nhận việc phải làm mỗi ngày</span></a></div></section>`;
})();

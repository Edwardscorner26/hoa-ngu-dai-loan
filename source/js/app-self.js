/* Vòng tự đánh giá của người học:
   1. Mỗi tuần một phút: tự chấm 8 việc của cấp mình, trang so với lần trước và với bài đã làm, rồi gợi ý 3 việc nên luyện.
   2. Sau mỗi bài học: khó, vừa hay dễ. Câu trả lời đổi mức gợi ý và lịch ôn của bài đó.
   Dữ liệu: S.state.self = [{ t, lv, a: [0..2] × 8, todo: [số thứ tự việc] }], lessons[id].r (1 khó, 2 vừa, 3 dễ) và .rt */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App;
  const { $, $$ } = A; const view = () => $('#view'), icon = A.icon, DAY = 864e5;
  const SK = [['Nghe', 'ear', 'listen'], ['Nói', 'mic', 'noi'], ['Đọc', 'read', 'read'], ['Viết', 'pen', 'write']];
  // [kỹ năng, việc làm được, luyện ở đâu]. Viết theo mô tả chung của các cấp TOCFL, không phải bảng chính thức
  const CAN = {
    A1: [[0, 'Nghe hiểu giá tiền khi mua đồ ăn sáng, trà sữa', 'listen-l-a1-b'], [0, 'Nghe hiểu khi người ta hỏi tên, tuổi, gia đình mình', 'listen-l-a1-c'], [1, 'Tự giới thiệu: tên, đến từ đâu, làm nghề gì', 'noi-lesson-a1-1'], [1, 'Đứng ở quầy trà sữa, đáp được cỡ ly, đường, đá', 'doi-boba2'], [2, 'Đọc được biển lối ra, nhà vệ sinh, giờ mở cửa', 'read-r-a1-c'], [2, 'Đọc được bảng giá quán trà sữa', 'read-r-a1-b'], [3, 'Viết tay đúng nét những chữ hay gặp như 我, 你, 好', 'viet'], [3, 'Viết 3 câu giới thiệu bản thân', 'write-w-1']],
    A2: [[0, 'Nghe hiểu loa thông báo trên tàu, xe buýt', 'doi-loa'], [0, 'Nghe nhân viên cửa hàng tiện lợi hỏi dồn mà vẫn kịp đáp', 'doi-cvs'], [1, 'Kể hôm qua hoặc cuối tuần rồi mình đã làm gì', 'noi-lesson-a2-1'], [1, 'Đi khám: nói được đau ở đâu, bao lâu rồi', 'doi-clinic'], [2, 'Đọc tin nhắn báo tới lấy hàng', 'read-r-a2-b'], [2, 'Đọc dự báo thời tiết và biết nên mang gì', 'read-r-a2-c'], [3, 'Nhắn tin báo mình sắp tới muộn', 'lesson-a2-5'], [3, 'Viết 5 câu về cuối tuần của mình', 'write-w-2']],
    B1: [[0, 'Nghe điện thoại giao hàng, hẹn giờ mà không cần nhìn chữ', 'doi-phone'], [0, 'Nghe hiểu sếp hoặc thầy cô giao việc', 'listen-l-b1'], [1, 'Giải thích vì sao mình làm vậy, có nguyên nhân và kết quả', 'noi-lesson-b1-2'], [1, 'Báo tiến độ với thầy hoặc sếp và trả lời câu hỏi lại', 'doi-prof'], [2, 'Đọc đánh giá quán ăn trên mạng và hiểu người ta khen hay chê', 'read-r-b1-b'], [2, 'Đọc bài ngắn về đời sống mà chỉ tra vài từ', 'read-r-b1'], [3, 'Viết email ngắn, lịch sự cho đồng nghiệp hoặc thầy cô', 'write-w-3'], [3, 'Viết một đoạn có “tuy… nhưng…”, “vì… nên…”', 'lesson-b1-2']],
    B2: [[0, 'Nghe podcast chuyện đời thường và nắm được ý chính', 'listen-l-b2-b'], [0, 'Nghe bản tin và ghi lại được con số, địa điểm', 'listen-l-b2'], [1, 'Kể một sự cố: chuyện gì xảy ra, ai bị ảnh hưởng', 'noi-lesson-b2-1'], [1, 'Nói về một xu hướng và nêu lý do', 'noi-lesson-b2-2'], [2, 'Đọc bài báo đời sống và giải thích lại cho người khác', 'read-r-b2-b'], [2, 'Đọc tin kinh tế, khoa học có số liệu', 'read-r-b2'], [3, 'Viết đoạn văn về một thay đổi trong xã hội', 'lesson-b2-2'], [3, 'Viết thư góp ý hoặc khiếu nại đúng mực', 'write']],
    C1: [[0, 'Theo được một buổi tọa đàm nói tốc độ bình thường', 'listen-l-c1'], [0, 'Làm đúng hơn nửa đề nghe Band C', 'exam-c1-l'], [1, 'Báo cáo tình hình bằng lời nói trang trọng', 'noi-lesson-c1-1'], [1, 'Cân nhắc hai phương án và nói rõ vì sao chọn', 'noi-lesson-c2-1'], [2, 'Đọc bài bình luận và nhận ra thái độ người viết', 'read-r-c1'], [2, 'Đọc bài dài về khoa học, công nghệ', 'read-r-c2'], [3, 'Viết bài nêu quan điểm có mở, thân, kết', 'write-w-5'], [3, 'Đổi một đoạn văn nói thành văn viết', 'lesson-c1-1']]
  };
  A.CAN = CAN;
  const LV = Object.keys(CAN), FACE = [['😢', 'Chưa'], ['😌', 'Hơi hơi'], ['😄', 'Làm được']];
  let part = null; // lượt đang chấm dở (vừa thoát ra làm thử)
  const hist = () => S.state.self || [], last = () => hist().slice(-1)[0] || null;
  const prevOf = r => hist().filter(x => x.lv === r.lv && x.t < r.t).slice(-1)[0] || null;
  const level = () => { const l = A.levelOf(); if (l > '0') return l; const st = S.state.lessons, d = window.LESSONS.filter(x => (st[x.id] || {}).done && LV.includes(x.level)).map(x => x.level).sort(); return d.pop() || 'A1'; };
  const sum = (r, k) => CAN[r.lv].reduce((s, c, i) => s + (c[0] === k ? r.a[i] || 0 : 0), 0); // 0 đến 4 cho mỗi kỹ năng
  const total = r => r.a.reduce((s, x) => s + x, 0);

  /* ---------- Bài đã làm nói gì: để đối chiếu với điểm tự chấm ---------- */
  function proof(k, lv) {
    const st = S.state, of = (L, R) => { const l = L.filter(x => x.level === lv), d = l.filter(x => (R || {})[x.id]), s = d.reduce((n, x) => n + R[x.id].score / R[x.id].total, 0); return { n: d.length, all: l.length, pct: d.length ? Math.round(s / d.length * 100) : null }; };
    if (k === 0) return of(window.LISTENING, st.listening); if (k === 2) return of(window.READING, st.reading);
    if (k === 1) { const l = window.LESSONS.filter(x => x.level === lv && !x.pro); const s = window.DOI.scenes; return { n: l.filter(x => A.playOf('noi:lesson-' + x.id)).length + s.filter(x => A.playOf('doi:' + x.id)).length, all: l.length + s.length, pct: null }; }
    const w = window.WRITING.filter(x => x.level === lv); return { n: w.filter(x => ((st.writing[x.id] || {}).versions || []).length).length, all: w.length, pct: null };
  }
  // Việc đã luyện sau lần tự đánh giá chưa
  function doneSince(href, t) {
    const st = S.state, k = href.split('-')[0], id = href.slice(k.length + 1), at = x => (x || {}).t || 0;
    if (k === 'lesson') { const p = st.lessons[id]; return !!p && Math.max(p.doneAt || 0, p.rt || 0) > t; }
    if (k === 'listen') return at((st.listening || {})[id]) > t; if (k === 'read') return at((st.reading || {})[id]) > t;
    if (k === 'write') return Object.entries(st.writing || {}).some(([w, r]) => (!id || w === id) && (r.versions || []).some(v => v.t > t));
    if (k === 'noi' || k === 'doi') return at(A.playOf(k + ':' + id)) > t;
    if (k === 'viet') return Object.values(st.hanzi || {}).some(x => at(x) > t);
    if (k === 'exam') return (((st.exams || {})[id] || {}).attempts || []).some(x => x.t > t);
    return false;
  }
  const todos = r => (r.todo || []).map(i => ({ i, k: CAN[r.lv][i][0], text: CAN[r.lv][i][1], href: CAN[r.lv][i][2], done: doneSince(CAN[r.lv][i][2], r.t) }));

  /* ---------- Trang Tự đánh giá ---------- */
  const lvPick = cur => `<div class="segc lv-pick" role="group" aria-label="Cấp tự đánh giá">${LV.map(l => `<button type="button" data-lv="${l}" class="${l === cur ? 'on' : ''}" aria-pressed="${l === cur}">${l}</button>`).join('')}</div>`;
  A.routes.self = () => {
    const r = last(); let lv = level();
    view().innerHTML = `<h1>Tự đánh giá</h1><p class="lead">Một phút mỗi tuần: bạn làm được gì bằng tiếng Hoa rồi? Trang so với lần trước và gợi ý đúng việc nên luyện.</p>${r ? result(r) : ''}
      <section class="panel self-go">${A.bear('hi')}<div><h2>${r ? 'Chấm lại' : 'Bắt đầu'}</h2><p>Tám việc ngoài đời, mỗi việc chạm một mặt cười. Cứ thật lòng, không ai xem ngoài bạn.</p>${part ? `<p><button class="btn primary" id="sfC">Chấm tiếp cấp ${part.lv}, còn ${8 - part.a.length} việc</button></p>` : ''}${lvPick(lv)}<button class="btn${part ? '' : ' primary'}" id="sfG">Tự chấm cấp <span id="sfL">${lv}</span></button></div></section>`;
    view().onclick = ev => { const b = ev.target.closest('[data-lv]'); if (b) { lv = b.dataset.lv; $$('[data-lv]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); $('#sfL').textContent = lv; } if (ev.target.closest('#sfG')) ask(lv); if (ev.target.closest('#sfC')) ask(part.lv, part.a); const n = ev.target.closest('[data-up]'); if (n) ask(n.dataset.up); };
  };
  function ask(lv, had) {
    const L = CAN[lv], a = had || []; let i = had ? had.length : 0; part = null; A.focus(true);
    view().innerHTML = `<div class="lesson-head"><a class="back" href="#self" id="sfB">${icon('back')} Thoát</a><div>Tự chấm cấp <b>${lv}</b></div></div><span class="meter" id="sfM"><i></i></span><section class="step bs" id="sfS"></section>`;
    const box = $('#sfS'), draw = dir => {
      $('#sfM i').style.width = i / L.length * 100 + '%'; const c = L[i], s = SK[c[0]];
      box.innerHTML = `<p class="can-k h-${s[2]}">${icon(s[1])}<span>${s[0]}</span></p><p class="can">${esc(c[1])}</p><div class="picks f3">${FACE.map((f, n) => `<button type="button" class="pk${a[i] === n ? ' yes' : ''}" data-v="${n}">${A.picHTML(f[0])}<b>${f[1]}</b></button>`).join('')}</div><div class="row gap between can-n"><button type="button" class="btn ghost" id="sfP" ${i ? '' : 'disabled'}>${icon('back')} Câu trước</button><a class="linkish small" href="#${c[2]}">Không chắc? Thử ngay</a></div>`; A.enter([$('.can', box), $('.picks', box)], dir); A.hold();
    };
    $('#sfB').onclick = ev => { ev.preventDefault(); A.rerender(); };
    box.onclick = ev => {
      const b = ev.target.closest('.pk'); if (ev.target.closest('#sfP') && i) { i--; draw(-1); return; } if (!b || box.dataset.w) return; a[i] = +b.dataset.v; part = a.length < L.length ? { lv, a } : null; $$('.pk', box).forEach(x => x.classList.toggle('yes', x === b)); box.dataset.w = '1';
      setTimeout(() => { delete box.dataset.w; if (!box.isConnected) return; if (++i < L.length) draw(1); else finish(lv, a); }, 200);
    };
    draw(0);
  }
  function finish(lv, a) {
    // ba việc nên luyện: chưa làm được trước, hơi hơi sau, ưu tiên mỗi kỹ năng một việc
    const L = CAN[lv], cand = a.map((v, i) => ({ v, i, k: L[i][0] })).filter(x => x.v < 2).sort((x, y) => x.v - y.v), todo = []; [1, 9].forEach(cap => cand.forEach(x => { if (todo.length < 3 && !todo.includes(x.i) && todo.filter(i => L[i][0] === x.k).length < cap) todo.push(x.i); }));
    const r = { t: Date.now(), lv, a: a.slice(), todo }, first = !hist().length; S.state.self = hist().concat(r).slice(-40); S.save(); A.addXP(first ? 15 : 10); if (A.markDaily) A.markDaily('review');
    A.focus(false); A.rerender(); const go = todos(r).find(x => !x.done); $('.self-res').insertAdjacentHTML('beforeend', A.after('self', { out: 'home', next: go ? { r: go.href, t: go.text, k: 'Luyện ngay' } : A.toLesson() })); const p = prevOf(r); if (total(r) >= 14 || (p && total(r) > total(p))) A.party();
  }
  function result(r) {
    const p = prevOf(r), n = total(r), up = p ? n - total(p) : 0, ago = Math.floor((Date.now() - r.t) / DAY), nx = LV[LV.indexOf(r.lv) + 1], T = todos(r);
    const line = p ? (up > 0 ? `Hơn lần trước <b>${up} điểm</b>.` : up < 0 ? 'Thấp hơn lần trước một chút, chuyện bình thường khi gặp việc khó hơn.' : 'Bằng lần trước.') : 'Lần đầu tự chấm. Tuần sau quay lại để thấy mình tiến bộ chỗ nào.';
    const rows = SK.map((s, k) => {
      const v = sum(r, k), d = p ? v - sum(p, k) : 0, e = proof(k, r.lv), seen = !e.all ? '' : k === 1 ? `đã tập ${e.n}/${e.all} tình huống, bộ câu` : `đã làm ${e.n}/${e.all} bài${e.pct !== null ? `, đúng ${e.pct}%` : ''}`;
      const tip = e.all && v >= 3 && !e.n ? 'Bạn chấm cao mà chưa thử bài nào, làm một bài cho chắc nhé.' : e.pct !== null && e.pct < 60 && v >= 3 ? 'Điểm bài tập thấp hơn bạn tự chấm, nên luyện thêm.' : e.pct !== null && e.pct >= 80 && v <= 1 ? 'Bạn làm bài tốt hơn mình nghĩ đấy!' : '';
      return `<div class="self-r h-${s[2]}"><span class="sk-i">${icon(s[1])}</span><div><div class="self-h"><b>${s[0]}</b><span>${v}/4${d ? ` <em class="${d > 0 ? 'ok-t' : 'bad-t'}">${d > 0 ? '+' : '−'}${Math.abs(d)}</em>` : ''}</span></div><span class="meter"><i style="width:${v * 25}%"></i></span><small class="muted">${seen}</small>${tip ? `<small class="self-tip">${tip}</small>` : ''}</div></div>`;
    }).join('');
    return `<section class="panel self-res"><h2>Cấp ${r.lv}: ${n}/16 <small class="muted">${ago ? `${ago} ngày trước` : 'hôm nay'}</small></h2><p>${line}</p><div class="self-g">${rows}</div>
      ${T.length ? `<h3>Việc nên luyện tuần này</h3><ul class="tasks">${T.map(taskLi).join('')}</ul>` : ''}
      ${n >= 13 && nx ? `<div class="notice"><b>Bạn làm được gần hết việc của cấp ${r.lv}.</b> Thử tự chấm cấp ${nx}, hoặc làm bài kiểm tra trình độ để chắc hơn.<div class="row gap wrap"><button class="btn sm" data-up="${nx}">Tự chấm cấp ${nx}</button><a class="btn sm" href="#check">Kiểm tra trình độ</a></div></div>` : ''}
      ${hist().length > 1 ? `<h3>Các lần trước</h3><div class="self-his" role="img" aria-label="Điểm các lần tự đánh giá">${hist().slice(-10).map(x => { const d = new Date(x.t); return `<span title="${d.getDate()}/${d.getMonth() + 1}: ${total(x)}/16"><i style="height:${Math.max(6, total(x) / 16 * 100)}%"></i><small>${x.lv}</small><small>${d.getDate()}/${d.getMonth() + 1}</small></span>`; }).join('')}</div>` : ''}</section>`;
  }
  const taskLi = x => `<li class="h-${SK[x.k][2]}${x.done ? ' done' : ''}"><a href="#${x.href}">${icon(x.done ? 'check' : SK[x.k][1])}<span>${esc(x.text)}</span>${icon('next')}</a></li>`;

  /* ---------- Thẻ trên trang Tổng quan ---------- */
  A.selfCard = () => {
    const r = last(), learned = Object.values(S.state.lessons || {}).filter(l => l.done).length, act = Object.keys(S.state.days || {}).length;
    const card = (t, s, b) => `<section class="panel self-c">${A.picHTML('🎯')}<div><h2>${t}</h2><p>${s}</p></div><a class="btn" href="#self">${b}</a></section>`;
    if (!r) return learned || act >= 3 ? card('Bạn làm được gì bằng tiếng Hoa rồi?', 'Tự chấm trong một phút, trang gợi ý đúng việc nên luyện.', 'Tự đánh giá') : '';
    if (Date.now() - r.t > 7 * DAY) return card('Đã một tuần rồi', 'Tự chấm lại xem tuần qua bạn tiến bộ chỗ nào.', 'Chấm lại');
    const T = todos(r), left = T.filter(x => !x.done); if (!T.length) return '';
    return left.length ? `<section class="panel"><div class="row gap wrap between"><h2>Bạn muốn làm được <small class="muted">${T.length - left.length}/${T.length}</small></h2><a class="small" href="#self">Tự đánh giá</a></div><ul class="tasks">${T.map(taskLi).join('')}</ul></section>` : card('Xong cả ' + T.length + ' việc đã chọn!', 'Chấm lại xem điểm tự tin của bạn lên bao nhiêu.', 'Chấm lại');
  };

  /* ---------- Sau mỗi bài học: khó, vừa hay dễ ---------- */
  A.askHow = (l, p) => `<section class="how" id="how"><h3>Bài này thế nào với bạn?</h3><div class="picks f3">${[['😰', 'Khó'], ['😌', 'Vừa sức'], ['😄', 'Dễ']].map((f, i) => `<button type="button" class="pk${p.r === i + 1 ? ' yes' : ''}" data-how="${i + 1}">${A.picHTML(f[0])}<b>${f[1]}</b></button>`).join('')}</div><p class="how-r" aria-live="polite">${p.r ? 'Bạn đã trả lời. Học lại thấy khác thì chạm lại.' : ''}</p></section>`;
  A.onHow = (l, p, v) => { // đổi mức gợi ý và lịch ôn theo cảm nhận
    const st = S.state.structures, now = Date.now(), same = p.r === v; p.r = v; p.rt = now; let msg;
    if (v === 1) { if (!same) { l.structures.forEach(s => { if (st[s]) st[s].mastery = Math.min(st[s].mastery, 45); }); l.vocab.forEach(x => { const c = S.state.vocab[x[0]]; if (c && !c.mastered) { c.due = Math.min(c.due, now + DAY); c.mod = now; } }); } msg = 'Không sao, bài nào cũng có người thấy khó. Trang sẽ gợi ý nhiều hơn ở cấu trúc này, và mai đưa từ của bài ra ôn lại.'; }
    else if (v === 2) msg = 'Vừa sức là lúc học vào nhất. Cứ giữ nhịp này.';
    else { if (!same) { l.structures.forEach(s => { if (st[s]) st[s].mastery = Math.min(100, st[s].mastery + 10); }); l.vocab.forEach(x => { const c = S.state.vocab[x[0]]; if (c && !c.mastered && !c.reps) C.SRS.grade(x[0], 3); }); } const r = Object.values(S.state.lessons).filter(x => x.rt).sort((x, y) => y.rt - x.rt).slice(0, 3), all = r.length === 3 && r.every(x => x.r === 3); msg = all ? 'Ba bài liền đều dễ! Thử <a href="#check">kiểm tra trình độ</a> để nhảy lên bài vừa sức hơn.' : 'Vậy đi nhanh hơn nhé: bớt gợi ý, và từ của bài sẽ ôn thưa ra.'; }
    S.save(); return msg;
  };
})();

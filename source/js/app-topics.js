/* Từ vựng theo chủ đề có hình: học thẻ, trò chơi (nhìn hình, nghe, chọn nghĩa), ghép cặp, điểm kinh nghiệm và chuỗi ngày */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App;
  const { $, $$ } = A; const view = () => $('#view'); const icon = A.icon;
  const PICMAP = {}; const INFO = {};

  /* ---------- Hình ---------- */
  A.initTopics = () => {
    window.TOPICS.forEach(t => t.words.forEach(x => {
      PICMAP[x[0]] = PICMAP[x[0]] || x[3];
      INFO[x[0]] = INFO[x[0]] || { py: x[1], vi: x[2], ex: x[4], exVi: x[5], note: x[6], topic: t.id };
      if (!C.LEX.has(x[0])) C.addEntry(x[0], x[1], x[2]);
    }));
    Object.keys(window.EXTRA_PICS).forEach(w => { if (!PICMAP[w]) PICMAP[w] = window.EXTRA_PICS[w]; });
  };
  A.picKey = w => PICMAP[w] || '';
  const svgOf = key => !key ? '' : key.startsWith('c:') ? (window.PICS_C[key.slice(2)] || '') : ((window.PICS || {})[key] || '');
  A.picHTML = (keyOrWord, cls) => { const k = PICMAP[keyOrWord] || keyOrWord; const svg = svgOf(k); if (!svg && k && window.SAU && !k.startsWith('c:')) return `<span class="pic${cls ? ' ' + cls : ''}" aria-hidden="true" data-pk="${esc(k)}"></span>`; /* bộ hình còn đang tải: chừa chỗ, App.late điền vào sau */ return svg ? `<span class="pic${cls ? ' ' + cls : ''}" aria-hidden="true">${svg}</span>` : ''; };
  A.fillPics = root => $$('.pic[data-pk]', root).forEach(e => { const s = svgOf(e.dataset.pk); if (s) { e.innerHTML = s; e.removeAttribute('data-pk'); } else e.remove(); });
  A.pic = (w, cls) => (PICMAP[w] ? A.picHTML(PICMAP[w], cls) : '');
  A.topicInfo = w => INFO[w];
  // Hai từ dễ lẫn khi đặt cạnh nhau (cùng hình, hoặc chung một nghĩa): không dùng làm đáp án nhiễu của nhau
  const bits = v => String(v || '').toLowerCase().replace(/\([^)]*\)/g, '').split(/[,;/]/).map(x => x.trim()).filter(Boolean), viOf = w => (INFO[w] || C.lookup(w) || {}).vi;
  A.clash = (a, b) => a !== b && !!((PICMAP[a] && PICMAP[a] === PICMAP[b]) || (A.mean(a) && A.mean(a).toLowerCase() === A.mean(b).toLowerCase()) || bits(viOf(a)).some(x => bits(viOf(b)).includes(x)));
  A.decoys = (w, l, n) => { const out = []; for (const x of C.shuffle(l)) { if (out.length === n) break; if (x !== w && !out.includes(x) && ![w].concat(out).some(y => A.clash(x, y))) out.push(x); } return out; }; // mấy đáp án nhiễu cũng không được trùng nghĩa nhau

  /* ---------- Điểm kinh nghiệm, chuỗi ngày ---------- */
  const today = () => C.day();
  A.addXP = (n, el) => {
    const x = S.state.xp = S.state.xp || { total: 0, days: {} };
    x.total += n; x.days[today()] = (x.days[today()] || 0) + n; S.save();
    if (el) { const f = document.createElement('span'); f.className = 'xp-float'; f.textContent = '+' + n + ' XP'; el.appendChild(f); setTimeout(() => f.remove(), 1100); }
    const b = $('#xpBadge'); if (b) b.innerHTML = xpBadge();
  };
  A.streak = () => {
    const days = Object.assign({}, S.state.days || {}), p = S.state.plan; let n = 0;
    const rest = d => !!(p && p.days && p.days.length && !p.days.includes((new Date(d + 'T12:00:00').getDay() + 6) % 7 + 1)); // ngày nghỉ theo kế hoạch không làm đứt chuỗi
    for (let i = 0; i < 400; i++) { const d = C.day(i); if (days[d]) n++; else if (i > 0 && !rest(d)) break; }
    return n;
  };
  A.xpToday = () => ((S.state.xp || {}).days || {})[today()] || 0;
  const GOAL = 50;
  function xpBadge() { const t = A.xpToday(); return `<span class="xp-chip" title="Điểm kinh nghiệm hôm nay"><b>${t}</b>/${GOAL} XP hôm nay</span><span class="xp-chip streak" title="Số ngày học liên tiếp"><b>${A.streak()}</b> ngày liên tiếp</span><span class="meter xp-meter"><i style="width:${Math.min(100, t / GOAL * 100)}%"></i></span>`; }
  A.xpBadge = xpBadge;

  /* ---------- Danh sách chủ đề ---------- */
  function topicProgress(t) {
    const ws = t.words.map(x => x[0]);
    const seen = ws.filter(w => S.state.vocab[w]).length, mastered = ws.filter(w => C.SRS.isMastered(w) || C.SRS.status(w) === 'known').length;
    const best = ((S.state.topicBest || {})[t.id] || {});
    const stars = best.quiz >= 10 ? 3 : best.quiz >= 8 ? 2 : best.quiz >= 6 ? 1 : 0;
    return { total: ws.length, seen, mastered, stars, best };
  }
  A.topicSeen = t => topicProgress(t).seen / t.words.length >= 1 ? 1 : 0; // chủ đề đã xem hết thì xếp sau
  A.topicCard = t => {
    const p = topicProgress(t);
    return `<a class="topic-card" style="--c:${A.topicHue(t.id)}" href="#topic-${t.id}">${A.picHTML(t.pic, 'lg')}<div class="tc-body"><div class="lc-top">${window.App.lvl(t.level)}${t.pro ? '<span class="tag pro">Chuyên ngành</span>' : ''}<span class="stars" aria-label="${p.stars} sao">${'★'.repeat(p.stars)}<span class="off">${'★'.repeat(3 - p.stars)}</span></span></div><b>${esc(t.title)}</b><small class="muted">${p.total} từ · đã xem ${p.seen} · đã nhớ ${p.mastered}</small><span class="meter"><i style="width:${p.total ? p.seen / p.total * 100 : 0}%"></i></span></div></a>`;
  };
  A.routes.topics = () => {
    const total = window.TOPICS.reduce((n, t) => n + t.words.length, 0);
    view().innerHTML = `<h1>Từ vựng theo chủ đề</h1>
      <p class="lead">${total} từ có hình minh họa, chia theo ${window.TOPICS.length} chủ đề. Học bằng thẻ có hình rồi chơi trò chơi để kiểm tra; từ làm sai sẽ tự vào thẻ ôn tập.</p>
      <div class="xp-row" id="xpBadge">${xpBadge()}</div>
      <div class="topic-grid2">${window.TOPICS.map(A.topicCard).join('')}</div>
      <p class="muted small">Hình minh họa: OpenMoji (CC BY-SA 4.0); hình linh kiện điện tử do website tự vẽ.</p>`;
  };

  /* ---------- Trang một chủ đề ---------- */
  A.routes['topic-x'] = id => {
    const t = window.TOPICS.find(x => x.id === id); if (!t) return A.go('topics');
    A.setLast('topic-' + id, 'Chủ đề: ' + t.title);
    const p = topicProgress(t); view().style.setProperty('--c', A.topicHue(t.id));
    view().innerHTML = `<a class="back" href="#topics">${icon('back')} Chủ đề từ vựng</a>
      <header class="topic-head">${A.picHTML(t.pic, 'xl')}<div><h1>${esc(t.title)} ${window.App.lvl(t.level)}</h1><p class="muted">${esc(t.desc)}</p>
        <div class="xp-row" id="xpBadge">${xpBadge()}</div></div></header>
      <div class="mode-grid">
        <button class="mode" data-mode="learn">${A.picHTML('📖')}<b>Học thẻ có hình</b><span>Xem hình, nghe, đọc câu ví dụ</span></button>
        <button class="mode" data-mode="quiz">${A.picHTML('🎯')}<b>Trò chơi 10 câu</b><span>Nhìn hình, nghe, chọn nghĩa${p.best.quiz !== undefined ? ` · kỷ lục ${p.best.quiz}/10` : ''}</span></button>
        <button class="mode" data-mode="match">${A.picHTML('🧩')}<b>Ghép cặp</b><span>Nối hình với chữ, tính giờ${p.best.match ? ` · nhanh nhất ${p.best.match} giây` : ''}</span></button>
        <button class="mode" data-mode="duel">${A.face(0)}<b>Đấu từ</b><span>Đua 20 từ với gấu <span lang="zh-Hant-TW">阿熊</span></span></button>
      </div>
      <h2>Các từ trong chủ đề</h2>
      <div class="row gap wrap vocab-tools"><span class="small"><b>${t.words.filter(x => C.SRS.isMastered(x[0])).length}/${t.words.length}</b> từ đã thuộc</span><button class="btn sm" id="allM">Tôi đã thuộc cả chủ đề</button><a class="btn sm" href="#in-tp-${t.id}">${icon('print')} In giấy tập viết</a></div>
      <div class="vocab-grid">${t.words.map(x => A.vocabCard(x[0], x[4], x[5], x[6])).join('')}</div>`;
    view().onclick = ev => {
      const m = ev.target.closest('[data-mode]'); if (m) return m.dataset.mode === 'duel' ? A.duel('tp:' + t.id) : ({ learn, quiz, match })[m.dataset.mode](t);
      if (ev.target.id === 'allM') { A.setMastered(t.words.map(x => x[0]), true); A.rerender(); }
    };
  };
  const wordsOf = t => { const all = t.words.map(x => x[0]); const left = all.filter(w => !C.SRS.isMastered(w)); return left.length >= 4 ? left : all; };
  function shell(t, title, inner) {
    view().innerHTML = `<div class="lesson-head"><a class="back" href="#topic-${t.id}">${icon('back')} ${esc(t.title)}</a><div class="xp-row" id="xpBadge">${xpBadge()}</div></div><h2>${esc(title)}</h2><section class="step game" id="gb">${inner || ''}</section>`;
    view().onclick = null; return $('#gb');
  }

  /* ---------- Học thẻ ---------- */
  function learn(t) {
    const ws = t.words; let i = 0;
    const box = shell(t, 'Học thẻ có hình');
    function draw() {
      const x = ws[i]; const w = x[0]; C.SRS.card(w); S.save();
      box.innerHTML = `<div class="learn-card">${A.pic(w, 'xxl')}
        <div class="lc-word" lang="zh-Hant-TW">${esc(w)}</div>
        <div class="v-py big">${esc(x[1])} <span class="zy">${esc(C.toZhuyin(x[1]))}</span></div>
        ${A.hvTag(w)}<div class="lc-vi">${esc(x[2])}</div>
        <div class="row gap wrap center">${A.say(w, 'Nghe từ')}${A.saySlow(w)}${A.masterBtn(w)}</div>
        <div class="lc-ex">${A.zh(x[4])} ${A.say(x[4])}${A.tr(x[5])}</div>
        ${x[6] ? `<p class="v-note">${esc(x[6])}</p>` : ''}</div>
        <div class="step-nav"><button class="btn ghost" data-l="-1" ${i ? '' : 'disabled'}>${icon('back')} Trước</button><span class="muted small">${i + 1}/${ws.length}</span>${i < ws.length - 1 ? `<button class="btn primary" data-l="1">Tiếp ${icon('next')}</button>` : '<button class="btn primary" data-l="quiz">Chơi trò chơi kiểm tra</button>'}</div>`;
    }
    box.onclick = ev => { const b = ev.target.closest('[data-l]'); if (!b) return; if (b.dataset.l === 'quiz') return quiz(t); i += +b.dataset.l; draw(); A.enter($('.learn-card', box), +b.dataset.l); if (C.Speech.available()) C.Speech.speak(ws[i][0]); };
    box.onkeydown = null; draw();
  }

  /* ---------- Trò chơi 10 câu ---------- */
  function quiz(t) {
    const pool = wordsOf(t); const all = t.words.map(x => x[0]);
    const qs = C.shuffle(pool).slice(0, 10); while (qs.length < 10) qs.push(C.shuffle(pool)[0]);
    const types = C.Speech.available() ? ['pic', 'listen', 'mean', 'pic', 'vi2zh'] : ['pic', 'mean', 'vi2zh'];
    let k = 0, score = 0, combo = 0, xp = 0; const missed = [];
    const box = shell(t, 'Trò chơi 10 câu');
    const info = w => { const x = INFO[w] || { py: (C.lookup(w) || {}).py, vi: (C.lookup(w) || {}).vi }; return Object.assign({}, x, { vi: A.mean(w, x.vi) }); };
    function next() {
      if (k >= qs.length) return end();
      const w = qs[k]; const type = types[k % types.length];
      const opts = C.shuffle([w].concat(A.decoys(w, all, 3)));
      let prompt, optHTML;
      if (type === 'pic') { prompt = `<p class="q-t">Hình này là từ nào?</p>${A.pic(w, 'xxl')}${t.id === 'feelings' ? `<p class="q-vi">${esc(info(w).vi)}</p>` : ''}`; optHTML = opts.map(o => `<button class="opt-btn" data-o="${esc(o)}"><span class="ob-zh" lang="zh-Hant-TW">${esc(o)}</span><small class="opy">${C.ann2(info(o).py)}</small></button>`).join(''); }
      else if (type === 'listen') { prompt = `<p class="q-t">Nghe và chọn hình đúng</p><button class="btn primary big-play" data-say="${esc(w)}">${icon('play')} Nghe lại</button>`; optHTML = opts.map(o => `<button class="opt-btn pic-opt" data-o="${esc(o)}" aria-label="Lựa chọn">${A.pic(o, 'lg')}${t.id === 'feelings' ? `<small>${esc(info(o).vi)}</small>` : ''}</button>`).join(''); setTimeout(() => { if (box.isConnected && qs[k] === w) C.Speech.speak(w); }, 250); }
      else if (type === 'mean') { prompt = `<p class="q-t">Từ này nghĩa là gì?</p><div class="q-zh" lang="zh-Hant-TW">${esc(w)}</div>${A.say(w)}`; optHTML = opts.map(o => `<button class="opt-btn" data-o="${esc(o)}">${esc(info(o).vi)}</button>`).join(''); }
      else { prompt = `<p class="q-t">Chọn chữ Hán cho nghĩa:</p><p class="q-vi">${esc(info(w).vi)}</p>`; optHTML = opts.map(o => `<button class="opt-btn" data-o="${esc(o)}"><span class="ob-zh" lang="zh-Hant-TW">${esc(o)}</span></button>`).join(''); }
      box.innerHTML = `<div class="g-top"><span class="meter"><i class="grow" style="width:${k / qs.length * 100}%;--from:${Math.max(0, k - 1) / qs.length * 100}%"></i></span><span class="small">${k + 1}/${qs.length} · đúng ${score}${combo > 1 ? ` · <b class="combo">chuỗi ${combo}</b>` : ''}</span></div>
        <div class="q-box">${prompt}</div><div class="opts ${type === 'listen' ? 'pics' : ''}">${optHTML}</div><div class="g-fb" aria-live="polite"></div>`; A.enter([$('.q-box', box), $('.opts', box)], k ? 1 : 0);
      box.onclick = ev => {
        const b = ev.target.closest('[data-o]'); if (!b || box.dataset.lock) return;
        box.dataset.lock = '1';
        const ok = b.dataset.o === w;
        $$('[data-o]', box).forEach(x => { x.disabled = true; if (x.dataset.o === w) x.classList.add('right'); });
        if (A.markDaily) A.markDaily('game'); if (ok) { score++; combo++; const gain = 10 + (combo >= 3 ? 5 : 0); xp += gain; A.addXP(gain, b); b.classList.add('pop'); if (S.state.vocab[w] && !C.SRS.isMastered(w) && S.state.vocab[w].due <= Date.now()) C.SRS.grade(w, 2); }
        else { combo = 0; b.classList.add('wrongopt'); missed.push(w); C.SRS.card(w); C.SRS.grade(w, 0); }
        S.save();
        const x = info(w);
        $('.g-fb', box).innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}">${A.bear(ok ? 'yay' : 'oops', 'sm')}<div>${A.cheer(ok)}${A.pic(w, 'sm')} <b lang="zh-Hant-TW">${esc(w)}</b> ${A.py(x.py)} ${A.hvTag(w)} · ${esc(x.vi)}${A.en(w, true)} ${A.say(w)}${ok ? '' : '<p class="small">Từ này đã được thêm vào thẻ ôn tập.</p>'}</div></div><div class="row center"><button class="btn primary" id="gNext">${k < qs.length - 1 ? 'Câu tiếp' : 'Xem kết quả'} ${icon('next')}</button></div>`;
        $('#gNext').onclick = () => { k++; delete box.dataset.lock; next(); }; $('#gNext').focus();
      };
    }
    function end() {
      const best = S.state.topicBest = S.state.topicBest || {}; const b = best[t.id] = best[t.id] || {};
      const record = b.quiz === undefined || score > b.quiz; if (record) b.quiz = score; S.save();
      const stars = score >= 10 ? 3 : score >= 8 ? 2 : score >= 6 ? 1 : 0;
      box.innerHTML = `<div class="g-end"><div class="big-stars">${'★'.repeat(stars)}<span class="off">${'★'.repeat(3 - stars)}</span></div>${A.finish(score >= 6, `Đúng ${score}/10${record ? ' · kỷ lục mới!' : ''}`, `Bạn nhận được <b>${xp} XP</b>.`)}
        ${missed.length ? `<h4>Từ cần ôn thêm</h4><div class="miss">${Array.from(new Set(missed)).map(w => `<span class="miss-i">${A.pic(w, 'sm')}<b lang="zh-Hant-TW">${esc(w)}</b><small>${esc((INFO[w] || {}).vi || '')}</small></span>`).join('')}</div>` : '<p>Không sai câu nào. Tuyệt vời!</p>'}
        ${A.after('topic-' + t.id, { again: 'again', againT: 'Chơi lại', more: '<button class="btn" id="toMatch">Chơi ghép cặp</button>' })}</div>`;
      if (score >= 8) A.party();
      $('#again').onclick = () => quiz(t); $('#toMatch').onclick = () => match(t);
    }
    next();
  }

  /* ---------- Ghép cặp ---------- */
  function match(t) {
    const ws = []; for (const w of C.shuffle(wordsOf(t))) if (ws.length < 6 && !ws.some(x => A.clash(x, w))) ws.push(w);
    const cards = C.shuffle(ws.map(w => ({ w, kind: 'pic' })).concat(ws.map(w => ({ w, kind: 'zh' }))));
    const box = shell(t, 'Ghép cặp hình và chữ');
    let sel = null, done = 0, miss = 0; const t0 = Date.now(); let timer;
    box.innerHTML = `<p class="muted">Chạm một hình rồi chạm chữ Hán tương ứng. Ghép đúng cả ${ws.length} cặp càng nhanh càng tốt.</p><div class="g-top"><span class="small" id="mTime">0 giây</span><span class="small" id="mMiss">Sai: 0</span></div>
      <div class="match-grid">${cards.map((c, i) => `<button class="mcard ${c.kind}" data-i="${i}">${c.kind === 'pic' ? A.pic(c.w, 'lg') : `<span lang="zh-Hant-TW">${esc(c.w)}</span>`}</button>`).join('')}</div><div class="g-fb"></div>`;
    timer = setInterval(() => { const el = $('#mTime'); if (!el) return clearInterval(timer); el.textContent = Math.round((Date.now() - t0) / 1000) + ' giây'; }, 500);
    box.onclick = ev => {
      const b = ev.target.closest('.mcard'); if (!b || b.disabled) return;
      const c = cards[+b.dataset.i];
      if (!sel) { sel = { b, c }; b.classList.add('sel'); if (c.kind === 'zh' && C.Speech.available()) C.Speech.speak(c.w); return; }
      if (sel.b === b) { b.classList.remove('sel'); sel = null; return; }
      if (sel.c.w === c.w && sel.c.kind !== c.kind) {
        [sel.b, b].forEach(x => { x.classList.remove('sel'); x.classList.add('matched'); x.disabled = true; });
        done++; if (A.markDaily) A.markDaily('game'); A.addXP(5, b); if (C.Speech.available()) C.Speech.speak(c.w);
        if (done === ws.length) {
          clearInterval(timer); const sec = Math.round((Date.now() - t0) / 1000);
          const best = S.state.topicBest = S.state.topicBest || {}; const r = best[t.id] = best[t.id] || {}; const rec = !r.match || sec < r.match; if (rec) r.match = sec;
          A.addXP(miss ? 10 : 20); S.save();
          $('.g-fb', box).innerHTML = `<div class="fb ok">${A.bear('yay', 'sm')}<div>${A.cheer(true)}<b>Hoàn thành trong ${sec} giây${rec ? ' · kỷ lục mới!' : ''}</b> Sai ${miss} lần. Thưởng thêm ${miss ? 10 : 20} XP.</div></div>${A.after('topic-' + t.id, { again: 'mAgain', againT: 'Chơi lại', more: '<button class="btn" id="mQuiz">Trò chơi 10 câu</button>' })}`;
          A.reveal($('.g-fb', box)); A.party(); $('#mAgain').onclick = () => match(t); $('#mQuiz').onclick = () => quiz(t);
        }
      } else {
        miss++; $('#mMiss').textContent = 'Sai: ' + miss;
        const a = sel.b; [a, b].forEach(x => x.classList.add('shake')); setTimeout(() => [a, b].forEach(x => x.classList.remove('shake', 'sel')), 450);
      }
      sel = null;
    };
  }
})();


/* Luyện thi TOCFL: thông tin kỳ thi, đề luyện mô phỏng nghe – đọc, chế độ thi thử tính giờ và luyện tập */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App;
  const { $, $$ } = A; const view = () => $('#view'); const icon = A.icon;
  const LET = 'ABCD';
  const BANDS = { A: ['Cấp 1 · 入門級', 'Cấp 2 · 基礎級'], B: ['Cấp 3 · 進階級', 'Cấp 4 · 高階級'], C: ['Cấp 5 · 流利級', 'Cấp 6 · 精通級'] };

  function flatten(ex) {
    const qs = [];
    ex.parts.forEach((p, pi) => p.items.forEach((it, ii) => {
      if (it.qs) it.qs.forEach((q, k) => qs.push({ pi, ii, it, q: q.q, opts: q.opts, a: q.a, why: q.why, sub: k }));
      else if (it.blanks) it.blanks.forEach((b, k) => qs.push({ pi, ii, it, q: null, opts: b.opts, a: b.a, why: b.why, blank: k + 1 }));
      else qs.push({ pi, ii, it, q: it.q || null, opts: it.opts, a: it.a, why: it.why });
    }));
    return qs;
  }
  const rec = id => { const e = S.state.exams = S.state.exams || {}; return e[id] = e[id] || { best: null, attempts: [] }; };
  // Bài thi đang làm dở: lưu ngay trên máy này, lỡ tải lại trang hay điện thoại tự đóng trang vẫn làm tiếp được
  const DR = 'hn-thi'; const drafts = () => { try { return JSON.parse(localStorage.getItem(DR) || '{}') || {}; } catch (e) { return {}; } };
  const putDraft = (id, d) => { const a = drafts(); if (d) a[id] = d; else delete a[id]; Object.keys(a).sort((x, y) => a[y].t - a[x].t).slice(5).forEach(k => delete a[k]); try { localStorage.setItem(DR, JSON.stringify(a)); } catch (e) { /* bỏ qua */ } };
  const draftOf = (id, n) => { const d = drafts()[id]; return d && Array.isArray(d.ans) && d.ans.length === n && Date.now() - d.t < 7 * C.DAY && d.ans.some(x => x !== null) ? d : null; };
  A.examDaysLeft = () => { const d = (S.state.plan || {}).examDate; if (!d) return null; const ms = new Date(d + 'T00:00:00') - new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()); return Math.round(ms / C.DAY); };

  /* ---------- Trang tổng quan ---------- */
  A.routes.exam = () => {
    const left = A.examDaysLeft(); const plan = S.state.plan || {};
    const bands = ['A', 'B', 'C'];
    view().innerHTML = `<h1>Luyện thi TOCFL</h1>
      <p class="lead">Luyện nghe và đọc theo cấu trúc kỳ thi Năng lực Hoa ngữ (華語文能力測驗, TOCFL) của Đài Loan.</p>
      ${left !== null ? `<div class="countdown"><b>${left >= 0 ? left : 0}</b><span>${left > 0 ? 'ngày nữa đến kỳ thi' : left === 0 ? 'Hôm nay là ngày thi. Chúc bạn thi tốt!' : 'Kỳ thi đã qua. Cập nhật ngày thi mới ở trang Kế hoạch.'} (${esc(plan.examDate)}${plan.target ? ', mục tiêu Band ' + esc(plan.target) : ''})</span><a class="btn sm" href="#plan">Sửa kế hoạch</a></div>` : `<div class="notice">Chưa có ngày thi. <a href="#plan">Đặt mục tiêu và ngày thi</a> để có lộ trình ôn và đếm ngược.</div>`}
      <section class="panel"><h2>Đề luyện mô phỏng</h2>
        <p class="muted small">Đề do website soạn theo cấu trúc đề chính thức để luyện, không phải đề thi thật. Mỗi đề là một phần rút gọn (8–12 câu, 15 phút); đề thật mỗi phần có 50 câu trong khoảng 60 phút.</p>
        ${bands.map(b => { const list = window.EXAMS.filter(e => e.band === b); return `<h3>Band ${b} <span class="muted small">${BANDS[b].join(' · ')}</span></h3><div class="exam-grid">${list.map(e => { const r = rec(e.id); const n = flatten(e).length; return `<a class="exam-card b-${b}" href="#exam-${e.id}">${A.picHTML(e.skill === 'listen' ? '🎧' : '📖')}<span class="tag">${e.skill === 'listen' ? 'Nghe 聽力' : 'Đọc 閱讀'}</span><b>${esc(e.title)}</b><small class="muted">${n} câu · ${e.minutes} phút · ${e.parts.length} phần</small>${r.best !== null ? `<span class="small">Cao nhất: <b>${r.best}/${n}</b> · ${r.attempts.length} lần</span>` : '<span class="small muted">Chưa làm</span>'}</a>`; }).join('')}</div>`; }).join('')}
      </section>
      <section class="panel"><h2>Kỳ thi TOCFL gồm những gì</h2>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Band</th><th>Cấp đạt được</th><th>Nghe</th><th>Đọc</th></tr></thead><tbody>
          <tr><td><b>A</b></td><td>${BANDS.A.join('<br>')}</td><td>4 phần, 50 câu, khoảng 60 phút</td><td>5 phần, 50 câu, 60 phút (40 câu 3 lựa chọn, 5 câu 4 lựa chọn, 5 câu ghép)</td></tr>
          <tr><td><b>B</b></td><td>${BANDS.B.join('<br>')}</td><td>2 phần: hội thoại, đoạn văn; 50 câu, khoảng 60 phút</td><td>2 phần: điền từ, đọc hiểu; 50 câu, 60 phút</td></tr>
          <tr><td><b>C</b></td><td>${BANDS.C.join('<br>')}</td><td>2 phần: hội thoại, đoạn văn; 50 câu, khoảng 60 phút</td><td>2 phần: điền từ, đọc hiểu; 50 câu, 60 phút</td></tr>
        </tbody></table></div>
        <ul class="small"><li>Mỗi lần thi chỉ chọn một band; điểm số quyết định bạn đạt cấp thấp hay cấp cao trong band đó.</li><li>Ngoài thi trên giấy còn có hình thức thi trên máy tính; nói và viết là bài thi riêng.</li><li><b>Lịch thi:</b> năm 2026 ở Đài Loan có nhiều đợt thi định kỳ, đợt đầu ngày 10–11/1 và đợt cuối ngày 12–13/12/2026. Lịch năm 2027 chưa được công bố khi trang này cập nhật (12/2026).</li></ul>
        <p class="small">Thông tin trên tóm tắt từ tài liệu giới thiệu chính thức; hãy kiểm tra lại cấu trúc đề, lịch thi, hạn đăng ký và đề mẫu chính thức (模擬試題) tại <a href="https://tocfl.edu.tw" target="_blank" rel="noopener">tocfl.edu.tw</a> trước khi đăng ký.</p>
      </section>
      <section class="panel"><h2>Dự đoán chủ đề và bẫy hay gặp</h2>
        <p class="muted small">Không ai biết trước đề thật. Phần này dựa trên đề cương công khai và các dạng câu lặp lại nhiều, giúp bạn ôn đúng trọng tâm.</p>
        <div class="tabs-inline" role="tablist">${bands.map((b, i) => `<button role="tab" data-band="${b}" class="${i === 0 ? 'on' : ''}">Band ${b}</button>`).join('')}</div><div id="focus"></div>
      </section>`;
    const focus = b => { const f = window.EXAM_FOCUS[b]; $('#focus').innerHTML = `<div class="grid2"><div><h4>Chủ đề hay ra</h4><ul>${f.topics.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div><div><h4>Bẫy thường gặp</h4><ul>${f.traps.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div></div><div class="chips">${f.links.map(([h, t]) => `<a class="chip-btn" href="${h}">${esc(t)}</a>`).join('')}</div>`; };
    focus('A');
    view().onclick = ev => { const b = ev.target.closest('[data-band]'); if (b) { $$('[data-band]').forEach(x => x.classList.toggle('on', x === b)); focus(b.dataset.band); } };
  };

  /* ---------- Làm đề ---------- */
  A.routes['exam-x'] = id => {
    const ex = window.EXAMS.find(e => e.id === id); if (!ex) return A.go('exam');
    A.setLast('exam-' + id, 'Luyện thi: ' + ex.title);
    const qs = flatten(ex), dr = draftOf(id, qs.length);
    const noVoice = ex.skill === 'listen' && !C.Speech.available();
    view().innerHTML = `<a class="back" href="#exam">${icon('back')} Luyện thi TOCFL</a>
      <h1>${esc(ex.title)}</h1><p class="muted">${qs.length} câu · ${ex.parts.length} phần · ${ex.minutes} phút</p>
      ${noVoice ? '<div class="notice warn">Trình duyệt này chưa có giọng đọc tiếng Hoa: phần nghe sẽ hiện lời thoại bằng pinyin để bạn vẫn luyện được. Xem cách cài giọng Đài Loan ở trang Cài đặt.</div>' : ''}
      <div class="mode-grid">${dr ? `
        <button class="mode" data-start="resume"><b>Làm tiếp bài đang dở</b><span>${dr.mode === 'exam' ? 'Thi thử' : 'Luyện tập'}: đã trả lời ${dr.ans.filter(x => x !== null).length}/${qs.length} câu${dr.mode === 'exam' ? (dr.end > Date.now() ? `, còn ${Math.ceil((dr.end - Date.now()) / 60000)} phút` : ', đã hết giờ: bấm để nộp và xem kết quả') : ''}.</span></button>` : ''}
        <button class="mode" data-start="exam"><b>Thi thử</b><span>Tính giờ ${ex.minutes} phút${ex.skill === 'listen' ? ', mỗi bài nghe tối đa 2 lần' : ''}, không phiên âm, nộp bài mới xem đáp án.</span></button>
        <button class="mode" data-start="practice"><b>Luyện tập</b><span>Không tính giờ, nghe lại thoải mái, có phiên âm và giải thích ngay sau mỗi câu.</span></button>
      </div>
      <ol class="small muted">${ex.parts.map(p => `<li>${esc(p.name)}</li>`).join('')}</ol>`;
    view().onclick = ev => { const b = ev.target.closest('[data-start]'); if (b) { if (b.dataset.start === 'resume') run(ex, qs, dr.mode, dr); else run(ex, qs, b.dataset.start); } };
  };

  function run(ex, qs, mode, dr) {
    const st = { i: 0, ans: qs.map(() => null), plays: {}, mode, end: mode === 'exam' ? Date.now() + ex.minutes * 60000 : 0, done: false, playing: false };
    if (dr) Object.assign(st, { i: Math.min(dr.i || 0, qs.length - 1), ans: dr.ans.slice(), plays: dr.plays || {}, end: dr.end || 0 }); else putDraft(ex.id, null);
    const keep = () => { if (!st.done) putDraft(ex.id, { mode, i: st.i, ans: st.ans, plays: st.plays, end: st.end, t: Date.now() }); };
    const ann = mode === 'exam' ? 'none' : (S.state.settings.ann || 'pinyin');
    let timer = null; const token = A._examRun = (A._examRun || 0) + 1; const live = () => A._examRun === token && location.hash === '#exam-' + ex.id;
    const key = q => q.pi + ':' + q.ii;
    const box = view();
    function audioLines(it, q) { const lines = Array.isArray(it.audio) ? it.audio.slice() : it.audio ? [['', it.audio]] : []; if (q && q.q && it.type === 'dlg') lines.push(['問', q.q]); return lines; }
    function draw() {
      if (st.ans.some(x => x !== null)) keep(); const q = qs[st.i]; const it = q.it; const part = ex.parts[q.pi];
      const answered = st.ans[st.i] !== null; const reveal = mode === 'practice' && answered;
      const isListen = ['pic', 'dlg', 'psg'].includes(it.type);
      let stim = '';
      if (isListen) {
        const k = key(q); const used = st.plays[k] || 0; const max = mode === 'exam' ? 2 : 99;
        stim = C.Speech.available() ? `<button class="btn primary" id="play" ${used >= max || st.playing ? 'disabled' : ''}>${icon('play')} ${st.playing ? 'Đang phát…' : used ? 'Nghe lại' : 'Nghe'}</button>${mode === 'exam' ? `<span class="muted small"> Còn ${Math.max(0, max - used)} lượt nghe</span>` : ''}`
          : `<div class="py-fallback">${audioLines(it, q).map(([sp, t]) => `<p>${sp ? `<b>${esc(sp)}：</b>` : ''}${esc(C.pinyinOf(t))}</p>`).join('')}</div>`;
        if (it.type === 'psg' && q.q) stim += `<p class="ex-q" lang="zh-Hant-TW">${C.ruby(q.q, { ann })}</p>`;
        if (reveal) stim += `<div class="transcript"><h4>Lời thoại</h4>${audioLines(it, q).map(([sp, t]) => `<p>${sp ? `<b lang="zh-Hant-TW">${esc(sp)}：</b>` : ''}<span class="zh" lang="zh-Hant-TW">${C.ruby(t, { ann: S.state.settings.ann || 'pinyin' })}</span></p>`).join('')}<p class="small muted">${esc(it.vi || '')}</p></div>`;
      } else {
        let text = it.text || '';
        let html = C.ruby(text, { ann });
        if (it.type === 'cloze') html = html.replace(/（(\d)）/g, (m, n) => `<b class="blank${+n === q.blank ? ' cur' : ''}">（${n}）</b>`);
        if (it.type === 'gap') html = html.replace(/＿＿/g, '<b class="blank cur">＿＿</b>');
        stim = `<div class="ex-text zh" lang="zh-Hant-TW">${html.replace(/\n/g, '<br>')}</div>`;
        if (it.type === 'read' && q.q) stim += `<p class="ex-q" lang="zh-Hant-TW">${C.ruby(q.q, { ann })}</p>`;
        if (it.type === 'cloze') stim += `<p class="ex-q">Chọn từ cho chỗ trống <b>（${q.blank}）</b></p>`;
        if (reveal && it.vi) stim += `<p class="small muted">${esc(it.vi)}</p>`;
      }
      const picOpts = it.type === 'pic' || it.type === 'rpic';
      const opts = q.opts.map((o, k) => {
        const cls = reveal ? (k === q.a ? 'right' : st.ans[st.i] === k ? 'wrongopt' : '') : (st.ans[st.i] === k ? 'sel' : '');
        return `<button class="xopt ${picOpts ? 'picopt' : ''} ${cls}" data-o="${k}" ${reveal ? 'disabled' : ''}><span class="xl">${LET[k]}</span>${picOpts ? A.picHTML(o, 'lg') : `<span class="zh" lang="zh-Hant-TW">${C.ruby(o, { ann })}</span>`}</button>`;
      }).join('');
      box.innerHTML = `<div class="exam-top"><b>${esc(ex.title)}</b><span id="timer" class="timer">${mode === 'exam' ? '' : 'Luyện tập'}</span><button class="btn sm" id="submit">Nộp bài</button></div>
        <div class="qnav">${qs.map((x, k) => `<button class="${k === st.i ? 'cur' : ''} ${st.ans[k] !== null ? 'done' : ''}" data-go="${k}" aria-label="Câu ${k + 1}">${k + 1}</button>`).join('')}</div>
        <section class="step exam-q"><p class="eyebrow">${esc(part.name)} · Câu ${st.i + 1}/${qs.length}</p>${stim}<div class="xopts ${picOpts ? 'pics' : ''}">${opts}</div>
          ${reveal ? `<div class="fb ${st.ans[st.i] === q.a ? 'ok' : 'bad'}">${icon(st.ans[st.i] === q.a ? 'check' : 'x')}<div><b>${st.ans[st.i] === q.a ? 'Đúng.' : 'Chưa đúng. Đáp án: ' + LET[q.a]}</b> ${esc(q.why || '')}</div></div>` : ''}</section>
        <div class="step-nav"><button class="btn ghost" data-step="-1" ${st.i ? '' : 'disabled'}>${icon('back')} Câu trước</button><button class="btn primary" data-step="1">${st.i < qs.length - 1 ? 'Câu tiếp' : 'Xem lại và nộp bài'} ${icon('next')}</button></div>
        <div id="confirm"></div>`;
      tick();
    }
    function tick() {
      if (mode !== 'exam' || st.done) return;
      const el = $('#timer'); if (!el || !live()) { clearInterval(timer); return; }
      const ms = st.end - Date.now();
      if (ms <= 0) { clearInterval(timer); A.toast('Hết giờ: bài được nộp tự động.'); return finish(); }
      const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60; el.textContent = `Còn ${m}:${String(s).padStart(2, '0')}`; el.classList.toggle('low', ms < 120000);
    }
    if (mode === 'exam') timer = setInterval(tick, 1000);
    async function play() {
      const q = qs[st.i]; const k = key(q); st.plays[k] = (st.plays[k] || 0) + 1; const me = st.playing = {}; draw();
      for (const [sp, t] of audioLines(q.it, q)) { const ok = await C.Speech.speak(t, mode === 'exam' ? 0.9 : S.state.settings.rate); if (!ok || !live() || st.playing !== me) break; await new Promise(r => setTimeout(r, sp ? 450 : 250)); if (!live() || st.playing !== me) break; }
      if (st.playing !== me) return; st.playing = false; if (!st.done && live() && $('#play')) draw();
    }
    function finish() {
      st.done = true; putDraft(ex.id, null); clearInterval(timer); C.Speech.stop(); st.playing = false;
      const score = qs.filter((q, k) => st.ans[k] === q.a).length;
      const r = rec(ex.id); r.attempts.push({ t: Date.now(), score, total: qs.length, mode }); if (r.attempts.length > 10) r.attempts.shift();
      if (r.best === null || score > r.best) r.best = score;
      S.save(); if (A.addXP) A.addXP(score * 2); if (A.markDaily) A.markDaily('exam');
      const pct = Math.round(score / qs.length * 100);
      const est = pct >= 85 ? `Vững ở Band ${ex.band}: có khả năng đạt cấp cao hơn của band (${BANDS[ex.band][1]}).` : pct >= 60 ? `Có thể đạt cấp thấp hơn của Band ${ex.band} (${BANDS[ex.band][0]}). Ôn thêm phần sai để lên cấp cao hơn.` : `Chưa chắc đạt Band ${ex.band}. Nên ôn lại các bài và chủ đề ở mức này rồi làm lại đề.`;
      const byPart = ex.parts.map((p, pi) => { const list = qs.map((q, k) => [q, k]).filter(([q]) => q.pi === pi); return [p.name, list.filter(([q, k]) => st.ans[k] === q.a).length, list.length]; });
      box.innerHTML = `<a class="back" href="#exam">${icon('back')} Luyện thi TOCFL</a><h1>Kết quả: ${esc(ex.title)}</h1>${A.finish(pct >= 60)}
        <div class="stats"><div class="stat"><b>${score}<small>/${qs.length}</small></b><span>Câu đúng (${pct}%)</span></div>${byPart.map(([n, s, t]) => `<div class="stat"><b>${s}<small>/${t}</small></b><span>${esc(n)}</span></div>`).join('')}</div>
        <div class="notice ${pct >= 60 ? '' : 'warn'}"><b>Ước lượng:</b> ${esc(est)} <span class="muted small">Chỉ là ước lượng theo tỉ lệ đúng trên đề mô phỏng ngắn, không phải thang điểm chính thức của TOCFL.</span></div>
        <div class="row gap wrap"><a class="btn primary" href="#exam-${ex.id}">Làm lại đề này</a><a class="btn" href="#exam">Chọn đề khác</a></div>
        <h2>Xem lại từng câu</h2>
        ${qs.map((q, k) => { const it = q.it; const ok = st.ans[k] === q.a; const lines = ['pic', 'dlg', 'psg'].includes(it.type) ? audioLines(it, q) : null; return `<div class="review ${ok ? 'ok' : 'bad'}"><p><b>Câu ${k + 1}</b> · ${ok ? '<span class="ok-t">Đúng</span>' : `<span class="bad-t">Sai</span> (bạn chọn ${st.ans[k] === null ? 'không trả lời' : LET[st.ans[k]]}, đáp án ${LET[q.a]})`}</p>
          ${lines ? `<div class="transcript">${lines.map(([sp, t]) => `<p>${sp ? `<b lang="zh-Hant-TW">${esc(sp)}：</b>` : ''}<span class="zh" lang="zh-Hant-TW">${C.ruby(t)}</span></p>`).join('')}${A.say(lines.map(l => l[1]).join('。'))}</div>` : ''}
          ${q.q && it.type !== 'dlg' ? `<p class="zh" lang="zh-Hant-TW">${C.ruby(q.q)}</p>` : ''}${it.type === 'cloze' ? `<p class="small">Chỗ trống（${q.blank}）</p>` : ''}${it.type === 'gap' || it.type === 'rpic' ? `<p class="zh" lang="zh-Hant-TW">${C.ruby(it.text)}</p>` : ''}
          <p class="small">${['pic', 'rpic'].includes(it.type) ? `Đáp án đúng: ${A.picHTML(q.opts[q.a], 'sm')}` : `Đáp án đúng: <b lang="zh-Hant-TW">${esc(q.opts[q.a])}</b>`}</p>
          <p class="small">${esc(q.why || '')}</p>${it.vi && (k === 0 || qs[k - 1].it !== it) ? `<p class="small muted">${esc(it.vi)}</p>` : ''}</div>`; }).join('')}`;
      box.onclick = null; window.scrollTo(0, 0); if (pct >= 60) A.party();
    }
    box.onclick = ev => {
      if (st.done) return;
      if (ev.target.closest('#play')) return play();
      const o = ev.target.closest('[data-o]'); if (o && !o.disabled) { st.ans[st.i] = +o.dataset.o; draw(); if (mode === 'practice') A.reveal($('.exam-q > .fb', box)); return; }
      const g = ev.target.closest('[data-go]'); if (g) { st.playing = false; C.Speech.stop(); const d = Math.sign(+g.dataset.go - st.i); st.i = +g.dataset.go; draw(); if (d) A.enter($('.exam-q', box), d); return; }
      const sp = ev.target.closest('[data-step]');
      if (sp) { const d = +sp.dataset.step; if (st.i + d >= qs.length) return askSubmit(); st.playing = false; C.Speech.stop(); st.i = Math.max(0, st.i + d); draw(); window.scrollTo(0, 0); A.enter($('.exam-q', box), d); return; }
      if (ev.target.closest('#submit')) return askSubmit();
      if (ev.target.closest('#subYes')) return finish();
      if (ev.target.closest('#subNo')) { $('#confirm').innerHTML = ''; }
    };
    function askSubmit() { const left = st.ans.filter(a => a === null).length; $('#confirm').innerHTML = `<div class="fb info"><div><b>${left ? `Còn ${left} câu chưa trả lời.` : 'Bạn đã trả lời hết các câu.'}</b> Nộp bài bây giờ?<div class="row gap"><button class="btn primary sm" id="subYes">Nộp bài</button><button class="btn sm ghost" id="subNo">Làm tiếp</button></div></div></div>`; A.reveal($('#confirm')); }
    draw(); if (!st.done) window.scrollTo(0, 0);
  }
})();

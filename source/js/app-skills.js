/* Nghe, đọc, viết, chuyên ngành, cài đặt */
(function () {
  'use strict';
  const C = window.Core, Gr = window.Grader, S = C.Store, esc = C.esc, A = window.App;
  const { $, $$ } = A; const view = () => $('#view'); const icon = A.icon;
  const QT = { main: 'Ý chính', detail: 'Chi tiết', infer: 'Suy luận', content: 'Nội dung', intent: 'Ý định', nuance: 'Sắc thái', argument: 'Lập luận' };
  const lvSort = (a, b) => 'A1A2B1B2C1C2'.indexOf(a.level) - 'A1A2B1B2C1C2'.indexOf(b.level);

  /* ---------- Câu hỏi trắc nghiệm ---------- */
  function quiz(el, qs, onDone) {
    const ans = {};
    el.innerHTML = qs.map((q, i) => `<fieldset class="q" data-q="${i}"><legend><span class="tag">${QT[q.t] || ''}</span> ${esc(q.q)}</legend>${q.o.map((o, j) => `<label class="opt"><input type="radio" name="q${i}-${el.id}" value="${j}"> <span>${esc(o)}</span></label>`).join('')}<div class="q-fb"></div></fieldset>`).join('');
    el.onchange = ev => {
      const fs = ev.target.closest('[data-q]'); if (!fs) return;
      const i = +fs.dataset.q, j = +ev.target.value; if (i in ans) return;
      ans[i] = j; const ok = j === qs[i].a;
      $$('input', fs).forEach(x => x.disabled = true);
      $$('.opt', fs).forEach((o, k) => { if (k === qs[i].a) o.classList.add('right'); else if (k === j) o.classList.add('wrongopt'); });
      $('.q-fb', fs).innerHTML = `<p class="small ${ok ? 'ok-t' : 'bad-t'}"><b>${ok ? 'Đúng.' : 'Chưa đúng.'}</b> ${esc(qs[i].why || '')}</p>`; A.reveal(fs);
      if (Object.keys(ans).length === qs.length) onDone(qs.filter((q, k) => ans[k] === q.a).length, qs.length);
    };
  }
  // Bọc chỉ số mỗi bài để thứ tự đáp án đúng không luôn ở vị trí đầu
  function shuffleQs(qs) { return qs.map(q => { const idx = C.shuffle(q.o.map((_, i) => i)); return Object.assign({}, q, { o: idx.map(i => q.o[i]), a: idx.indexOf(q.a) }); }); }

  /* ---------- Nghe ---------- */
  A.routes.listen = () => {
    const items = window.LISTENING.slice().sort(lvSort);
    view().innerHTML = `<h1>Luyện nghe</h1><p class="lead">Nghe trước khi xem chữ, rồi mới mở chữ Hán, pinyin, bản dịch để kiểm tra. Nghe quen rồi thì tăng tốc độ và bật tiếng nền: quán ngoài đời không bao giờ im.</p>
      <a class="doi-card" href="#doi"><small>Nghe ở quầy khác nghe trong sách</small><span class="dc"><b>Ngoài đời</b></span><small>Câu hỏi thật, nói nhanh, nuốt chữ, có tiếng ồn</small>${icon('next')}</a>
      <div id="voiceNote">${A.clip.groups().some(g => g.startsWith('ng-')) ? '' : A.speechNote()}</div>
      <div class="item-list">${items.map(it => { const r = S.state.listening[it.id]; return `<a class="item" href="#listen-${it.id}">${A.picHTML(it.pic)}${window.App.lvl(it.level)}<div><b>${esc(it.title)}</b><small class="muted">${esc(it.kind)} · ${it.lines.length} câu · ${it.questions.length} câu hỏi</small></div>${it.pro ? '<span class="tag pro">Chuyên ngành</span>' : ''}${r ? `<span class="tag ok">${r.score}/${r.total}</span>` : ''}</a>`; }).join('')}</div>`;
  };
  let bed = ''; // tiếng nền vừa chọn
  // Mỗi nhân vật một giọng thu sẵn (tên giọng như ở khu Ngoài đời). Thiếu tiếng thu thì đọc bằng giọng của máy.
  const CAST = { 'l-a1': { '林': 'senior', '明': 'y' }, 'l-a2': { '美玲': 'mei', '明': 'y' }, 'l-b1': { '王經理': 'prof', '明': 'y' }, 'l-b2': { '主播': 'l' }, 'l-c1': { '主持人': 'r', '陳教授': 'prof' }, 'l-c2': { '林博士': 'prof' }, 'l-b2-c': { '主播': 'l' }, 'l-c1-b': { '小雯': 'mei' }, 'l-c2-b': { '王老師': 'prof', '李博士': 'senior' }, 'l-pe1': { '明': 'y', '張工程師': 'senior' }, 'l-pe2': { '採購': 'officer', '供應商': 'courier', '工程師': 'doctor' }, 'l-a1-b': { '老闆娘': 'seller', '客人': 'y' }, 'l-a1-c': { '小陳': 'waiter', '阿玲': 'mei' }, 'l-a1-d': { '司機': 'driver', '客人': 'y' }, 'l-a2-b': { '醫生': 'doctor', '病人': 't' }, 'l-a2-c': { '廣播': 'l' }, 'l-a2-d': { '房東': 'landlord', '阿明': 'y' }, 'l-b1-b': { '店員': 'clerk', '阮小姐': 'r' }, 'l-b2-b': { '主持人': 't', '來賓': 'm' } };
  A.listenRole = (id, who) => 'v:' + ((CAST[id] || {})[who] || 'r');
  A.listenLines = () => window.LISTENING.flatMap(l => l.lines.map(x => ['ng-' + l.id, 'v:' + ((CAST[l.id] || {})[x[0]] || 'r'), x[1]]));
  let lastRate = 0; // tốc độ vừa chọn ở bài nghe, giữ cho các bài sau trong lần mở trang này
  A.routes['listen-x'] = id => {
    const it = window.LISTENING.find(x => x.id === id); if (!it) return A.go('listen');
    A.setLast('listen-' + id, 'Nghe: ' + it.title);
    const st = { zh: false, py: false, tr: false, rate: lastRate || S.state.settings.rate || 0.9, tab: 'q', run: null }; const here = location.hash;
    const role = x => 'v:' + ((CAST[id] || {})[x[0]] || 'r'), keyOf = x => A.clip.key(role(x), x[1]), taped = it.lines.every(x => A.clip.has(keyOf(x))); if (taped) A.clip.load('ng-' + id);
    const noVoice = () => !taped && !C.Speech.available(), loa = it.speakers['廣播'] ? { phone: true } : {};
    function lineText(x) {
      if (noVoice() && !st.zh) return `<span class="py-only">${esc(C.pinyinOf(x[1]))}</span>`;
      if (!st.zh) return '<span class="hidden-line">••• ••• •••</span>';
      return `<span class="zh" lang="zh-Hant-TW">${C.ruby(x[1], { ann: st.py ? '' : 'none' })}</span>`;
    }
    function draw() {
      view().innerHTML = `<a class="back" href="#listen">${icon('back')} Luyện nghe</a>
        <h1>${esc(it.title)} ${window.App.lvl(it.level)}</h1>
        <div id="voiceNote">${taped ? '' : A.speechNote()}</div>
        ${noVoice() ? '<div class="notice">Chế độ dự phòng: không có âm thanh nên mỗi câu hiện bằng pinyin. Hãy đọc pinyin, đoán chữ Hán và ý nghĩa, rồi mở chữ để kiểm tra.</div>' : ''}
        <div class="player">
          <div class="row gap wrap"><button class="btn primary" id="playAll" ${noVoice() ? 'disabled' : ''}>Nghe cả bài</button>
          <label class="inline">Tốc độ <select id="rate">${A.rateOpts(st.rate)}</select></label><label class="inline">Tiếng nền <select id="bed">${[['', 'Im lặng'], ['cafe', 'Quán đông'], ['street', 'Ngoài đường'], ['bus', 'Trên xe buýt'], ['market', 'Chợ đêm']].map(o => `<option value="${o[0]}" ${o[0] === bed ? 'selected' : ''}>${o[1]}</option>`).join('')}</select></label></div>
          <div class="row gap wrap toggles"><label class="check"><input type="checkbox" id="tZh" ${st.zh ? 'checked' : ''}> Hiện chữ Hán</label><label class="check"><input type="checkbox" id="tPy" ${st.py ? 'checked' : ''}> Hiện phiên âm</label><label class="check"><input type="checkbox" id="tTr" ${st.tr ? 'checked' : ''}> Hiện bản dịch</label></div>
        </div>
        <ol class="lines show-rt"></ol>
        <p class="muted small">Nhân vật: ${Object.entries(it.speakers).map(([k, v]) => `<span lang="zh-Hant-TW">${esc(k)}</span> = ${esc(v)}`).join('; ')}</p>
        <div class="tabs-inline" role="tablist"><button role="tab" data-tab="q">Câu hỏi</button><button role="tab" data-tab="d">Chép chính tả</button></div>
        <div id="tab-q"></div><div id="tab-d" hidden></div>${A.pager('listen-' + id)}`;
      const qb = document.createElement('div'); qb.id = 'quiz-' + id; $('#tab-q').appendChild(qb); quiz(qb, shuffleQs(it.questions), (s, t) => { S.state.listening[id] = { score: s, total: t, t: Date.now() }; S.save(); A.doneBox($('#tab-q'), 'listen-' + id, s, t, { more: '<button type="button" class="btn" data-tab="d">Chép chính tả</button>' }); });
      dictation($('#tab-d')); drawLines(); tabs();
    }
    // Đổi chữ/phiên âm/bản dịch hay thẻ chỉ vẽ lại đúng phần đó, không làm mất đáp án và bài chép đang làm
    const tabs = () => { $$('[data-tab]').forEach(b => { const on = b.dataset.tab === st.tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); $('#tab-' + b.dataset.tab).hidden = !on; }); };
    function drawLines() {
      $('.lines').innerHTML = it.lines.map((x, i) => `<li class="line" data-i="${i}"><span class="spk">${esc(x[0])}</span><div class="l-body">${lineText(x)}${st.tr ? `<p class="small muted">${A.trIn(x[2])}</p>` : ''}</div><div class="l-act"><button class="icon-btn" data-play="${i}" aria-label="Nghe câu ${i + 1}" ${noVoice() ? 'disabled' : ''}>${icon('play')}</button><button class="icon-btn" data-rep="${i}" aria-label="Lặp câu ${i + 1} ba lần" title="Lặp 3 lần" ${noVoice() ? 'disabled' : ''}>${icon('review')}</button></div></li>`).join(''); mark();
    }
    const mark = () => { const r = st.run; $$('.line').forEach(l => l.classList.toggle('cur', !!r && +l.dataset.i === r.i)); const b = $('#playAll'); if (b) b.textContent = r && r.all ? 'Dừng' : 'Nghe cả bài'; if (!r) A.noise.stop(); };
    // Mỗi lượt nghe có thẻ riêng: bấm câu khác, bấm dừng hay rời trang thì lượt cũ dừng hẳn
    const cast = Object.keys(it.speakers);
    async function run(list, all) {
      C.Speech.stop(); if (bed) A.noise.start(bed, .8); const me = st.run = { i: -1, all }; const mine = () => st.run === me && location.hash === here;
      for (let k = 0; k < list.length; k++) {
        me.i = list[k]; mark(); let ok;
        do { me.again = false; ok = taped ? await A.clip.play(keyOf(it.lines[me.i]), it.lines[me.i][1], Object.assign({ rate: st.rate }, loa)) : await C.Speech.speak(it.lines[me.i][1], st.rate, Math.max(0, cast.indexOf(it.lines[me.i][0]))); } while (me.again && mine());
        if (!mine()) return; if (!ok) break; if (k < list.length - 1) { await new Promise(r => setTimeout(r, 350)); if (!mine()) return; }
      }
      st.run = null; mark();
    }
    function dictation(el) {
      el.innerHTML = `<p class="muted">Nghe từng câu rồi viết lại bằng chữ phồn thể. Có thể dùng bộ gõ pinyin (hiện khi bấm vào ô) hoặc bộ gõ của máy. Dấu câu không tính điểm.</p>
        ${it.lines.map((x, i) => `<div class="dict" data-i="${i}"><div class="row gap"><button class="icon-btn" data-play="${i}" aria-label="Nghe câu ${i + 1}" ${noVoice() ? 'disabled' : ''}>${icon('play')}</button><span class="muted small">Câu ${i + 1}${noVoice() ? ': ' + esc(C.pinyinOf(x[1])) : ''}</span></div><label class="sr" for="dict-${i}">Câu ${i + 1}</label><input id="dict-${i}" class="zh-input" type="text" lang="zh-Hant-TW" autocomplete="off"><div class="d-fb"></div></div>`).join('')}
        <button class="btn primary" id="dictCheck">Chấm chính tả</button><div id="dictSum"></div>`;
      $$('.dict input', el).forEach(inp => inp.addEventListener('focus', () => { if (!inp.dataset.ime) { inp.dataset.ime = '1'; A.mountIME(inp, {}); } }, { once: false }));
      $('#dictCheck', el).onclick = () => {
        let tot = 0, ok = 0; const wrongChars = [];
        it.lines.forEach((x, i) => {
          const ans = Array.from(Gr.norm(x[1])), u = Array.from(Gr.norm($('#dict-' + i, el).value));
          const pairs = C.lcs(u, ans); const mA = new Set(pairs.map(p => p[1])), mU = new Set(pairs.map(p => p[0]));
          tot += ans.length; ok += pairs.length;
          ans.forEach((ch, k) => { if (!mA.has(k)) wrongChars.push(ch); });
          $('.dict[data-i="' + i + '"] .d-fb', el).innerHTML = `<p class="zh-line small" lang="zh-Hant-TW">${u.map((ch, k) => `<span class="${mU.has(k) ? '' : 'del'}">${esc(ch)}</span>`).join('') || '<span class="muted">(trống)</span>'}</p><p class="zh-line small" lang="zh-Hant-TW">${ans.map((ch, k) => `<span class="${mA.has(k) ? '' : 'ins'}">${esc(ch)}</span>`).join('')} <span class="muted">${esc(C.pinyinOf(x[1]))}</span></p>`;
        });
        const pct = tot ? Math.round(ok / tot * 100) : 0;
        $('#dictSum', el).innerHTML = `<div class="fb ${pct >= 80 ? 'ok' : 'info'}"><div><b>Đúng ${pct}% số chữ.</b>${wrongChars.length ? ` Chữ cần ôn: <span lang="zh-Hant-TW">${esc(Array.from(new Set(wrongChars)).slice(0, 20).join(' '))}</span>` : ''}</div></div>${A.after('listen-' + id)}`; A.reveal($('#dictSum', el));
        if (pct < 100 && wrongChars.length) A.logError({ kind: 'dict', ref: 'dict:' + id, sid: '', lesson: '', user: it.lines.map((x, i) => $('#dict-' + i, el).value).join(' / '), correct: it.lines.map(x => x[1]).join(' / '), cats: ['hanzi'], msgs: ['Chép chính tả: sai hoặc thiếu các chữ ' + Array.from(new Set(wrongChars)).join('、')] });
      };
    }
    draw(); A.onReturn = () => { st.run = null; mark(); };
    view().onclick = async ev => {
      if (ev.target.closest('#playAll')) { if (st.run && st.run.all) { st.run = null; C.Speech.stop(); mark(); return; } return run(it.lines.map((_, i) => i), true); }
      const p = ev.target.closest('[data-play]'); if (p) return run([+p.dataset.play]);
      const r = ev.target.closest('[data-rep]'); if (r) return run([0, 1, 2].map(() => +r.dataset.rep));
      const t = ev.target.closest('[data-tab]'); if (t) { st.tab = t.dataset.tab; tabs(); }
    };
    view().onchange = ev => {
      if (ev.target.id === 'rate') { st.rate = lastRate = +ev.target.value; if (st.run) { st.run.again = true; C.Speech.stop(); } } // đang nghe: đọc lại câu này theo tốc độ mới
      if (ev.target.id === 'bed') { bed = ev.target.value; if (st.run) { if (bed) A.noise.start(bed, .8); else A.noise.stop(); } }
      if (ev.target.id === 'tZh') { st.zh = ev.target.checked; if (!st.zh) st.py = $('#tPy').checked = false; drawLines(); }
      if (ev.target.id === 'tPy') { st.py = ev.target.checked; if (st.py) st.zh = $('#tZh').checked = true; drawLines(); }
      if (ev.target.id === 'tTr') { st.tr = ev.target.checked; drawLines(); }
    };
  };

  /* ---------- Đọc ---------- */
  function textStats(paras) {
    const toks = paras.flatMap(p => C.segment(p)).filter(t => t.han);
    const chars = toks.reduce((n, t) => n + t.w.length, 0);
    const uniq = new Set(toks.map(t => t.w));
    const fresh = toks.filter(t => C.SRS.status(t.w) === 'new' && t.w.length > 1).length;
    return { chars, uniq: uniq.size, fresh: toks.length ? Math.round(fresh / toks.length * 100) : 0 };
  }
  A.routes.read = () => {
    const items = window.READING.slice().sort(lvSort);
    view().innerHTML = `<h1>Luyện đọc</h1><p class="lead">Văn bản tăng dần độ dài và độ khó. Nhấn vào một từ để xem pinyin, nghĩa và ví dụ. “Từ mới” là tỉ lệ từ ghép chưa có trong thẻ ôn của bạn.</p>
      <section class="block"><h2>Chữ ngoài đời</h2>${A.doiRead()}</section><h2>Bài đọc theo cấp</h2>
      <div class="item-list">${items.map(it => { const s = textStats(it.paras); const r = S.state.reading[it.id]; return `<a class="item" href="#read-${it.id}">${A.picHTML(it.pic)}${window.App.lvl(it.level)}<div><b>${esc(it.title)}</b><small class="muted">${esc(it.genre)} · ${s.chars} chữ · từ mới ${s.fresh}%</small></div>${it.pro ? '<span class="tag pro">Chuyên ngành</span>' : ''}${r ? `<span class="tag ok">${r.score}/${r.total}</span>` : ''}</a>`; }).join('')}</div>`;
  };
  A.routes['read-x'] = id => {
    const it = window.READING.find(x => x.id === id); if (!it) return A.go('read');
    A.setLast('read-' + id, 'Đọc: ' + it.title);
    const s = textStats(it.paras);
    view().innerHTML = `<a class="back" href="#read">${icon('back')} Luyện đọc</a>
      <h1>${esc(it.title)} ${window.App.lvl(it.level)}</h1><p class="muted small">${esc(it.genre)} · ${s.chars} chữ · ${s.uniq} từ khác nhau · từ mới ${s.fresh}%</p>
      <article class="reader">${it.paras.map((p, i) => `<div class="para"><div class="para-zh">${A.zh(p, { gloss: true })}</div><div class="para-act"><button class="btn sm ghost" data-tr="${i}">Dịch đoạn</button>${A.say(p)}</div><p class="para-vi" data-vi="${i}" hidden>${A.trIn(it.vi[i] || '')}</p></div>`).join('')}</article>
      <h2>Câu hỏi đọc hiểu</h2><div id="rdQ"><div id="quiz-${id}"></div></div>${A.pager('read-' + id)}`;
    quiz($('#quiz-' + id), shuffleQs(it.questions), (sc, t) => { S.state.reading[id] = { score: sc, total: t, t: Date.now() }; S.save(); A.doneBox($('#rdQ'), 'read-' + id, sc, t); });
    view().onclick = ev => {
      const t = ev.target.closest('[data-tr]'); if (t) { const p = $(`[data-vi="${t.dataset.tr}"]`); p.hidden = !p.hidden; t.textContent = p.hidden ? 'Dịch đoạn' : 'Ẩn bản dịch'; }
    };
  };

  /* ---------- Viết ---------- */
  A.routes.write = () => {
    view().innerHTML = `<h1>Luyện viết</h1><p class="lead">Bắt đầu từ câu theo cấu trúc đã học, rồi đến đoạn văn, email, giải thích quy trình, báo cáo kỹ thuật và bài nghị luận. Mỗi bài có chấm theo quy tắc${A.AIhint ? '' : ''}; nếu bật AI, Claude sẽ chữa chi tiết hơn.</p>
      <div class="item-list">${window.WRITING.map(w => { const r = S.state.writing[w.id]; return `<a class="item" href="#write-${w.id}">${window.App.lvl(w.level)}<div><b>${esc(w.title)}</b><small class="muted">${esc(w.kind)} · ${w.structures.map(s => A.G(s).zh).join(' · ')}</small></div>${w.pro ? '<span class="tag pro">Chuyên ngành</span>' : ''}${r && r.versions.length ? `<span class="tag">${r.versions.length} bản</span>` : ''}</a>`; }).join('')}</div>`;
  };
  A.routes['write-x'] = id => {
    const w = window.WRITING.find(x => x.id === id); if (!w) return A.go('write');
    A.setLast('write-' + id, 'Viết: ' + w.title);
    const rec = S.state.writing[id] = S.state.writing[id] || { versions: [], draft: '' };
    view().innerHTML = `<a class="back" href="#write">${icon('back')} Luyện viết</a>
      <h1>${esc(w.title)} ${window.App.lvl(w.level)}</h1><p class="muted small">${esc(w.kind)}</p>
      <div class="panel flat"><p class="lead">${esc(w.prompt)}</p>
        <div class="row gap wrap">${w.structures.map(s => `<button class="chip-btn" data-show-s="${s}"><span lang="zh-Hant-TW">${esc(A.G(s).zh)}</span></button>`).join('')}</div>
        <h4>Từ gợi ý <span class="muted small">(bấm để chèn)</span></h4><div class="chips">${w.words.map(x => `<button class="wb" data-ins="${esc(x)}" lang="zh-Hant-TW">${esc(x)}<small>${esc(C.pinyinOf(x))}</small></button>`).join('')}</div></div>
      <ul class="reqs" id="reqs"></ul>
      <label class="sr" for="wIn">Bài viết</label>
      <textarea id="wIn" class="zh-input area" lang="zh-Hant-TW" rows="8" placeholder="Viết bài bằng chữ phồn thể…">${esc(rec.draft || (rec.versions.length ? rec.versions[rec.versions.length - 1].text : ''))}</textarea>
      <div class="row gap wrap"><button class="btn ghost sm" id="imeBtn">Bật bộ gõ pinyin</button><span class="muted small" id="cnt"></span></div>
      <div class="row gap wrap"><button class="btn primary" id="wCheck">Kiểm tra theo quy tắc</button><button class="btn ai-only" id="wAI" ${Gr.AI.mode() ? '' : 'hidden'}>Nhờ Claude chữa</button><button class="btn ghost" id="wModel" ${rec.versions.length ? '' : 'disabled'}>Xem bài mẫu</button></div>
      ${Gr.AI.mode() ? '' : '<p class="muted small">Chấm theo quy tắc phát hiện chữ giản thể, từ của đại lục, lỗi trật tự, trợ từ và cấu trúc thường gặp. Để được chữa về độ tự nhiên và mức phù hợp ngữ cảnh, hãy bật AI trong <a href="#prefs">Cài đặt</a>.</p>'}
      <div id="wFb" aria-live="polite"></div>
      <div id="wModelBox" hidden><h3>Bài mẫu</h3>${A.zh(w.model)}${A.say(w.model)}</div>
      <section class="panel" id="hist"></section>${A.pager('write-' + id)}`;
    const ta = $('#wIn');
    const hanCount = t => Array.from(t).filter(ch => C.isHan(ch)).length;
    function reqs() {
      const t = ta.value;
      $('#reqs').innerHTML = w.req.map(r => { const ok = r.min ? hanCount(t) >= r.min : new RegExp(r.re).test(t); return `<li class="${ok ? 'ok' : ''}">${icon(ok ? 'check' : 'x')} ${esc(r.label)}</li>`; }).join('');
      $('#cnt').textContent = hanCount(t) + ' chữ Hán';
      rec.draft = t;
    }
    let saveT; ta.addEventListener('input', () => { reqs(); clearTimeout(saveT); saveT = setTimeout(() => { rec.draft = ta.value; S.save(); }, 800); });
    reqs();
    function hist() {
      const v = rec.versions;
      $('#hist').innerHTML = `<h2>Các bản đã viết</h2>${v.length ? v.slice().reverse().map((x, k) => { const i = v.length - 1 - k; const prev = v[i - 1]; return `<details ${k === 0 ? 'open' : ''}><summary>Bản ${i + 1} · ${new Date(x.t).toLocaleString('vi-VN')} · ${x.issues} điểm cần sửa${x.ai ? ' · có chữa của Claude' : ''}</summary>${prev ? `<p class="muted small">So với bản ${i}: chữ thêm vào có nền xanh, chữ bỏ đi bị gạch.</p><p class="zh-line" lang="zh-Hant-TW">${diffHTML(prev.text, x.text)}</p>` : `<p class="zh-line" lang="zh-Hant-TW">${esc(x.text)}</p>`}</details>`; }).join('') : '<p class="muted">Chưa có bản nào. Mỗi lần kiểm tra sẽ lưu một bản để bạn so sánh khi viết lại.</p>'}`;
    }
    hist();
    function ruleCheck() {
      const t = ta.value.trim(); if (!t) { $('#wFb').innerHTML = '<div class="fb info">Hãy viết bài trước.</div>'; A.reveal($('#wFb')); return null; }
      const issues = Gr.check(t).sort((a, b) => a.start - b.start);
      const reqRes = w.req.map(r => ({ r, ok: r.min ? hanCount(t) >= r.min : new RegExp(r.re).test(t) }));
      // đánh dấu trên bài gốc
      let html = '', pos = 0; const arr = Array.from(t);
      const marks = issues.filter(i => i.start !== undefined && i.cat !== 'note');
      let k = 0; const used = [];
      for (let i = 0; i < t.length;) {
        const m = marks.find(x => x.start === i && !used.includes(x));
        if (m) { used.push(m); k = marks.indexOf(m) + 1; html += `<mark class="m-${m.cat}" title="${esc(m.msg)}">${esc(t.slice(m.start, m.end))}<sup>${k}</sup></mark>`; i = m.end; }
        else { html += esc(t[i]); i++; }
      }
      void pos; void arr;
      $('#wFb').innerHTML = `<div class="fb ${marks.length ? 'bad' : 'ok'}">${icon(marks.length ? 'x' : 'check')}<div><b>${marks.length ? `Có ${marks.length} điểm cần sửa` : 'Không phát hiện lỗi theo quy tắc'}</b>
        <div class="orig"><span class="muted small">Bài gốc (giữ nguyên, phần cần sửa được đánh dấu)</span><p class="zh-line" lang="zh-Hant-TW">${html.replace(/\n/g, '<br>')}</p></div>
        ${issues.length ? `<ol class="issues num">${issues.map(i => `<li><span class="cat cat-${i.cat}">${esc(Gr.CAT[i.cat])}</span> ${i.start !== undefined ? `<span lang="zh-Hant-TW">「${esc(t.slice(i.start, i.end))}」</span> ` : ''}${esc(i.msg)}${i.fix ? ` <span class="muted">Gợi ý: <span lang="zh-Hant-TW">${esc(i.fix)}</span></span>` : ''}</li>`).join('')}</ol>` : ''}
        <h4>Yêu cầu của đề</h4><ul class="reqs">${reqRes.map(x => `<li class="${x.ok ? 'ok' : ''}">${icon(x.ok ? 'check' : 'x')} ${esc(x.r.label)}</li>`).join('')}</ul>
        <p class="muted small">Sửa ngay trong ô viết rồi bấm Kiểm tra lại: mỗi lần kiểm tra lưu một bản mới để so sánh.</p></div></div>${marks.length || reqRes.some(x => !x.ok) ? '' : A.after('write-' + id)}`;
      rec.versions.push({ text: t, t: Date.now(), issues: marks.length + reqRes.filter(x => !x.ok).length });
      if (rec.versions.length > 20) rec.versions.shift();
      if (marks.length) A.logError({ kind: 'write', ref: 'write:' + id, sid: w.structures[0], lesson: '', user: t.slice(0, 120), correct: '', cats: Array.from(new Set(marks.map(m => m.cat))), msgs: marks.map(m => m.msg) });
      S.save(); hist(); $('#wModel').disabled = false; A.reveal($('#wFb'));
      return t;
    }
    $('#wCheck').onclick = ruleCheck;
    $('#wAI').onclick = () => { const t = ruleCheck(); if (!t) return; A.aiReview($('#wFb'), { text: t, task: w.prompt, level: w.level, kind: w.kind, structures: w.structures.map(s => A.G(s).zh).join(', ') }, () => { rec.versions[rec.versions.length - 1].ai = true; S.save(); hist(); }); };
    $('#wModel').onclick = () => { $('#wModelBox').hidden = !$('#wModelBox').hidden; if (!$('#wModelBox').hidden) A.reveal($('#wModelBox')); };
    $('#imeBtn').onclick = ev => { A.mountIME(ta, {}); ev.target.remove(); };
    view().onclick = ev => {
      const ins = ev.target.closest('[data-ins]'); if (ins) { ta.focus(); const s = ta.selectionStart ?? ta.value.length; ta.setRangeText(ins.dataset.ins, s, ta.selectionEnd ?? s, 'end'); reqs(); return; }
      const sh = ev.target.closest('[data-show-s]'); if (sh) A.showStructure(sh.dataset.showS);
    };
  };
  function diffHTML(a, b) {
    const A1 = Array.from(a), B1 = Array.from(b); const pairs = C.lcs(A1, B1);
    let out = '', i = 0, j = 0;
    pairs.concat([[A1.length, B1.length]]).forEach(([pi, pj]) => {
      while (i < pi) out += `<s class="del">${esc(A1[i++])}</s>`;
      while (j < pj) out += `<span class="ins">${esc(B1[j++])}</span>`;
      if (pi < A1.length) { out += esc(A1[pi]); i = pi + 1; j = pj + 1; }
    });
    return out.replace(/\n/g, '<br>');
  }

  /* ---------- Chuyên ngành ---------- */
  A.routes.pro = () => {
    view().innerHTML = `<h1>Chủ đề chuyên ngành: điện tử công suất</h1>
      <p class="lead">Học ngoài lộ trình TOCFL, theo công việc của bạn. Mỗi chủ đề có thuật ngữ bằng tiếng Hoa phồn thể Đài Loan (kèm pinyin, giải thích tiếng Việt, đối chiếu đại lục), bài học có cấu trúc riêng, bài đọc và bài nghe ở nhiều cấp độ.</p>
      <a class="doi-card" href="#doi-mach"><small>Bên bàn đo người ta nói khác trong sách</small><span class="dc"><b lang="zh-Hant-TW">又炸掉了</b></span><small>${window.LABTALK.length} tiếng lóng của dân lab: gửi làm mạch, kéo tải, nổ, bốc khói</small>${icon('next')}</a>
      <div class="topic-grid">${window.PRO_TOPICS.map(t => `<a class="topic" href="#pro-${t.id}"><b>${esc(t.title)}</b><small class="muted">${esc(t.en)}</small><span class="small">${t.terms.length} thuật ngữ · ${t.lessons.length} bài · ${t.reading.length + t.listening.length} bài đọc/nghe</span></a>`).join('')}</div>`;
  };
  A.routes['pro-x'] = id => {
    const t = window.PRO_TOPICS.find(x => x.id === id); if (!t) return A.go('pro');
    const lessons = t.lessons.map(A.L).filter(Boolean);
    const reads = t.reading.map(r => window.READING.find(x => x.id === r)).filter(Boolean);
    const lis = t.listening.map(r => window.LISTENING.find(x => x.id === r)).filter(Boolean);
    const writes = window.WRITING.filter(w => w.pro === id);
    view().innerHTML = `<a class="back" href="#pro">${icon('back')} Chuyên ngành</a><h1>${esc(t.title)}</h1><p class="muted">${esc(t.en)}</p>
      <section class="panel"><h2>Thuật ngữ</h2><div class="terms">${t.terms.map(([w, vi]) => { const e = C.lookup(w) || { py: '' }; const ex = A.findExample(w); return `<div class="term"><div class="v-top"><span class="v-w" lang="zh-Hant-TW">${esc(w)}</span>${A.say(w)}</div><div class="v-py"><span class="p2">${C.ann2(e.py)}</span></div><p>${esc(vi)}</p>${A.en(w)}${ex ? `<div class="v-ex">${A.zh(ex.zh)}${A.tr(ex.vi)}</div>` : ''}</div>`; }).join('')}</div>
        <button class="btn" id="addAll">Thêm tất cả vào thẻ ôn tập</button></section>
      <section class="panel"><h2>Học theo cấp độ ngôn ngữ</h2>
        ${lessons.length ? `<h4>Bài học (cấu trúc trước, luyện sau)</h4><div class="lesson-list">${lessons.map(l => A.lessonCard(l, S.state)).join('')}</div>` : ''}
        ${reads.length ? `<h4>Bài đọc</h4><div class="item-list">${reads.map(r => `<a class="item" href="#read-${r.id}">${window.App.lvl(r.level)}<div><b>${esc(r.title)}</b><small class="muted">${esc(r.genre)}</small></div></a>`).join('')}</div>` : ''}
        ${lis.length ? `<h4>Bài nghe</h4><div class="item-list">${lis.map(r => `<a class="item" href="#listen-${r.id}">${window.App.lvl(r.level)}<div><b>${esc(r.title)}</b><small class="muted">${esc(r.kind)}</small></div></a>`).join('')}</div>` : ''}
        ${writes.length ? `<h4>Bài viết</h4><div class="item-list">${writes.map(r => `<a class="item" href="#write-${r.id}">${window.App.lvl(r.level)}<div><b>${esc(r.title)}</b><small class="muted">${esc(r.kind)}</small></div></a>`).join('')}</div>` : ''}
      </section>
      <section class="panel"><h2>Câu hỏi ứng dụng</h2><p class="muted">Dùng thuật ngữ trên để trả lời bằng tiếng Hoa (viết ở mục Viết hoặc nói to):</p><ol>${appliedQs(id).map(q => `<li>${esc(q)}</li>`).join('')}</ol></section>${A.pager('pro-' + id)}`;
    $('#addAll').onclick = ev => { t.terms.forEach(([w]) => C.SRS.card(w)); S.save(); ev.target.textContent = 'Đã thêm vào thẻ ôn tập'; ev.target.disabled = true; };
  };
  function appliedQs(id) {
    return {
      conv: ['Giải thích chức năng của bộ hạ áp và bộ nghịch lưu trong sản phẩm của bạn (dùng 把…轉換成…).', 'So sánh nguồn cách ly và không cách ly: khi nào chọn loại nào?', 'Vì sao bộ nguồn AC-DC công suất lớn thường cần PFC?'],
      semi: ['So sánh MOSFET silic, SiC và GaN về tổn hao và chi phí (dùng 雖然…但是… hoặc 固然…但…).', 'Điện trở dẫn ảnh hưởng thế nào đến hiệu suất ở đầy tải?', 'Khi đọc datasheet, bạn kiểm tra những thông số nào đầu tiên?'],
      design: ['Mô tả các bước bạn mô phỏng một vòng điều khiển trước khi làm mẫu.', 'Vì sao kết quả mô phỏng phải được kiểm chứng bằng đo thực tế?', 'Bạn gỡ lỗi firmware của vi điều khiển như thế nào?'],
      measure: ['Tần số chuyển mạch ảnh hưởng thế nào đến tổn hao và kích thước linh kiện (dùng 越…越…)?', 'Mô tả cách đo hiệu suất ở nhiều mức tải.', 'Bạn làm gì khi phát hiện nhiệt độ linh kiện cao bất thường?'],
      safety: ['Viết ba quy tắc an toàn khi đo mạch điện áp cao (dùng 一旦…就…).', 'Nguyên nhân thường gặp của nhiễu dẫn và cách giảm.', 'Kể lại một lần xử lý sự cố: hiện tượng, nguyên nhân gốc, biện pháp.'],
      biz: ['Viết email hỏi nhà cung cấp về lead time và linh kiện thay thế.', 'Trình bày kết quả thử nghiệm trong họp (dùng 根據…).', 'Đề xuất biện pháp cải thiện tỉ lệ đạt (dùng 為了…建議…).']
    }[id] || [];
  }

  /* ---------- Cài đặt ---------- */
  A.routes.prefs = () => {
    const s = S.state.settings;
    const voices = C.Speech.voices; const W_CLAUDE = !!(window.claude && window.claude.use);
    view().innerHTML = `<h1>Cài đặt</h1>
      <section class="panel"><h2>Hiển thị</h2>
        <label class="field">Phiên âm<select id="pAnn"><option value="pinyin">Pinyin (Hanyu Pinyin, cách đọc Đài Loan)</option><option value="zhuyin">Chú âm ㄅㄆㄇㄈ</option><option value="both">Pinyin + chú âm</option><option value="none">Ẩn (bấm vào câu để xem)</option></select></label>
        <label class="check"><input type="checkbox" id="pHv" ${s.hv !== false ? 'checked' : ''}> Hiện âm Hán Việt trên thẻ từ (電影 → điện ảnh), giúp đoán nghĩa và nhớ chữ</label>
        <label class="check"><input type="checkbox" id="pTr" ${s.showTrans ? 'checked' : ''}> Hiện bản dịch (tắt để tự kiểm tra; bấm vào bản dịch bị che để xem)</label>
        ${[['zh', 'Câu tiếng Hoa dịch ra'], ['en', 'Câu tiếng Anh dịch ra']].map(l => `<label class="field">${l[1]}<select id="pT-${l[0]}">${A.trOpts(l[0]).slice(0, 3).map(o => `<option value="${o[0]}">${o[1]}${o[0] === 'x' ? (l[0] === 'zh' ? ' (học tiếng Hoa qua tiếng Anh)' : ' (học tiếng Anh qua tiếng Trung)') : ''}</option>`).join('')}</select></label>`).join('')}
        <label class="check"><input type="checkbox" id="pPro" ${A.showPro() ? 'checked' : ''}> Hiện phần chuyên ngành điện tử công suất</label>
        <label class="field">Gợi ý trong bài tập<select id="pHint"><option value="auto">Tự động giảm dần theo tiến bộ</option><option value="always">Luôn hiện đầy đủ</option><option value="off">Không gợi ý (tự kiểm tra)</option></select></label></section>
      <section class="panel"><h2>Giọng đọc</h2>
        <p class="muted small">Giọng đọc dùng bộ tổng hợp giọng nói có sẵn trong trình duyệt và hệ điều hành; chất lượng phụ thuộc thiết bị của bạn. Khi mở trang trên claude.ai mà máy không có giọng tiếng Hoa, bạn có thể bật giọng đọc của Claude ở ô bên dưới. Không có giọng nào thì phần nghe chuyển sang chế độ đọc pinyin.</p>
        <div id="voiceNote">${A.speechNote()}</div>
        ${voices.length ? `<label class="field">Chọn giọng<select id="pVoice">${voices.map(v => `<option value="${esc(v.voiceURI)}">${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label>` : ''}
        <label class="field">Tốc độ đọc mặc định<select id="pRate">${A.rateOpts(s.rate)}</select></label><p class="muted small">Áp dụng cho nút nghe ở mọi trang. Mới học nên để 0.75× đến 1×; luyện nghe nhanh thì chọn 1.25× trở lên. Nút “Chậm” luôn đọc 0.6×.${C.Speech.mode === 'claude' ? ' Giọng đọc của Claude nhanh nhất là 1.5×.' : ''}</p>
        ${W_CLAUDE ? `<label class="check"><input type="checkbox" id="pCV" ${s.claudeVoice ? 'checked' : ''}> Khi máy không có giọng tiếng Hoa, dùng giọng đọc của Claude (có thể tính vào lượt dùng Claude)</label>` : ''}
        <button class="btn" data-say="你好，歡迎來到台灣！今天天氣很好。">${icon('play')} Nghe thử</button>
        ${C.Speech.enVoices.length ? `<label class="field">Giọng tiếng Anh<select id="pVoiceEn">${C.Speech.enVoices.map(v => `<option value="${esc(v.voiceURI)}">${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label><button class="btn" data-l="en" data-say="Hi! Nice to meet you. How's it going?">${icon('play')} Nghe thử</button>` : A.speechNoteEn()}</section>
      <section class="panel"><h2>Chữa bài bằng AI (tùy chọn)</h2>
        <p class="muted small">Chấm câu tự do và bài viết về độ tự nhiên, lựa chọn từ và ngữ cảnh cần một mô hình ngôn ngữ. Trên claude.ai trang dùng Claude qua tài khoản của bạn (sẽ hỏi quyền lần đầu). Khi mở bản tự lưu trữ, bạn có thể nhập khóa Claude API; khóa chỉ lưu trong trình duyệt này và gửi thẳng tới api.anthropic.com. Khi tắt AI, mọi phần khác vẫn hoạt động với bộ chấm theo quy tắc.</p>
        <div class="notice"><b>Học có tốn lượt dùng Claude không?</b> Không. Bài học, bài tập, chấm theo quy tắc, từ điển, trò chơi, đề luyện TOCFL, ôn tập và lưu tiến độ đều chạy trên trình duyệt của bạn. Chỉ khi bạn tự bấm các nút <b>Claude chữa bài</b>, <b>Dịch cả câu</b>, <b>Đặt câu ví dụ bằng Claude</b> (và giọng đọc Claude nếu bạn bật bên dưới) thì mới tính vào lượt dùng Claude. Tắt ô dưới đây để ẩn hẳn các nút đó.</div>
        <label class="check"><input type="checkbox" id="pAI" ${s.ai ? 'checked' : ''}> Hiện các nút dùng AI của Claude (tốn lượt dùng khi bấm)</label>
        <p>Trạng thái: <b id="aiSt">${Gr.AI.mode() ? esc(Gr.AI.label()) : 'Chưa sẵn sàng'}</b></p>
        ${Gr.AI.sample ? '' : `<label class="field">Khóa Claude API (chỉ cho bản tự lưu trữ)<input id="pKey" type="password" autocomplete="off" placeholder="sk-ant-…" value="${Gr.AI.key() ? '••••••••' : ''}"></label><div class="row gap"><button class="btn sm" id="saveKey">Lưu khóa</button><button class="btn sm ghost" id="delKey">Xóa khóa</button></div>`}</section>
      <section class="panel"><h2>Tiến độ học</h2>
        <p class="muted small">${S.status === 'cloud' ? 'Tiến độ đang được lưu vào tài khoản claude.ai của bạn (chỉ bạn xem được) và trong trình duyệt này.' : 'Tiến độ được lưu trong trình duyệt này. Hãy sao lưu định kỳ, vì xóa dữ liệu trình duyệt sẽ mất tiến độ.'} Học trên nhiều máy hoặc nhiều tài khoản: xem trang <a href="#sync">Đồng bộ và sao lưu</a>.</p>
        <div class="row gap wrap"><a class="btn primary" href="#sync">Đồng bộ giữa các thiết bị</a><button class="btn" id="exp">Sao lưu (xuất JSON)</button><button class="btn" id="imp">Khôi phục từ bản sao lưu</button><button class="btn danger" id="rst">Xóa toàn bộ tiến độ</button></div>
        <div id="bk"></div></section>
      <section class="panel"><h2>Dịch vụ bên ngoài và phương án dự phòng</h2><ul class="small">
        <li><b>Tổng hợp giọng nói:</b> dùng giọng có sẵn của trình duyệt (ưu tiên giọng zh-TW; bên tiếng Anh ưu tiên giọng en-US). Dự phòng 1: giọng đọc của Claude trên claude.ai (chỉ khi bạn bật trong mục Giọng đọc). Dự phòng 2: chế độ đọc pinyin, chép chính tả từ pinyin.</li>
        ${A.clip.groups().length ? '<li><b>Tiếng thu sẵn ở khu Ngoài đời và bài Luyện nghe:</b> giọng tổng hợp kiểu Đài Loan, tạo bằng mô hình BreezyVoice của MediaTek Research (Apache 2.0), không phải giọng của một người thật. Mất mạng mà chưa tải về thì dùng giọng của máy.</li>' : ''}
        <li><b>Nhận dạng giọng nói:</b> tắt sẵn. Khi luyện nói, giọng bạn chỉ ghi tạm trong trang để nghe lại rồi tự chấm. Muốn máy chấm giúp thì bật trong phần Luyện nói; lúc đó trình duyệt có thể gửi tiếng nói tới máy chủ của hãng làm trình duyệt.</li>
        <li><b>Chữa bài bằng AI:</b> tùy chọn. Dự phòng: bộ chấm theo quy tắc (chữ giản thể, từ đại lục, trật tự từ, trợ từ, cấu trúc) và so sánh với câu mẫu.</li>
        <li><b>Bộ gõ:</b> bộ gõ pinyin tích hợp chạy hoàn toàn trên máy, gồm ${C.LEX_LIST.length} mục từ của khóa học. Khi viết tự do, bạn có thể dùng bộ gõ tiếng Hoa phồn thể của hệ điều hành.</li></ul></section>`;
    $('#pAnn').value = s.ann; $('#pHint').value = s.hints; ['zh', 'en'].forEach(l => { const t = s.showTrans; s.showTrans = true; $('#pT-' + l).value = A.trMode('', l); s.showTrans = t; }); if ($('#pVoiceEn') && C.Speech.enVoice) $('#pVoiceEn').value = C.Speech.enVoice.voiceURI;
    if ($('#pVoice') && C.Speech.voice) $('#pVoice').value = C.Speech.voice.voiceURI;
    view().onchange = ev => {
      const id = ev.target.id;
      if (id === 'pAnn') { s.ann = ev.target.value; }
      if (id === 'pTr') s.showTrans = ev.target.checked;
      if (id === 'pHv') s.hv = ev.target.checked;
      if (id === 'pT-zh' || id === 'pT-en') { const t = s.showTrans; A.trMode(ev.target.value, id.slice(3)); s.showTrans = t; }
      if (id === 'pVoiceEn') { s.voiceEn = ev.target.value; C.Speech.enVoice = C.Speech.enVoices.find(v => v.voiceURI === s.voiceEn) || C.Speech.enVoice; }
      if (id === 'pPro') s.pro = ev.target.checked;
      if (id === 'pHint') s.hints = ev.target.value;
      if (id === 'pRate') s.rate = +ev.target.value;
      if (id === 'pVoice') { s.voiceURI = ev.target.value; C.Speech.voice = C.Speech.voices.find(v => v.voiceURI === s.voiceURI) || C.Speech.voice; C.Speech.mode = 'web'; }
      if (id === 'pCV') { s.claudeVoice = ev.target.checked; const Sp = C.Speech; if (s.claudeVoice && Sp.mode === 'none' && Sp.claudeTTS) { Sp.mode = 'claude'; Sp.note = 'Đang dùng giọng đọc của Claude (không phải giọng bản xứ Đài Loan).'; } else if (!s.claudeVoice && Sp.mode === 'claude') { Sp.mode = 'none'; Sp.note = ''; } A.onSpeechChange && A.onSpeechChange(); }
      if (id === 'pAI') { s.ai = ev.target.checked; $('#aiSt').textContent = Gr.AI.mode() ? Gr.AI.label() : 'Chưa sẵn sàng'; A.onAIChange(); }
      S.save(); A.paintToggles();
    };
    view().onclick = ev => {
      const id = ev.target.id;
      if (id === 'saveKey') { const k = $('#pKey').value.trim(); if (k && !k.startsWith('••')) { Gr.AI.setKey(k); A.toast('Đã lưu khóa trong trình duyệt này.'); $('#aiSt').textContent = Gr.AI.mode() ? Gr.AI.label() : 'Chưa sẵn sàng'; } }
      if (id === 'delKey') { Gr.AI.setKey(''); $('#pKey').value = ''; $('#aiSt').textContent = Gr.AI.mode() ? Gr.AI.label() : 'Chưa sẵn sàng'; A.toast('Đã xóa khóa.'); }
      if (id === 'exp') { $('#bk').innerHTML = `<label class="field">Sao chép đoạn này và lưu ở nơi an toàn<textarea id="bkTxt" rows="6" readonly>${esc(S.exportJSON())}</textarea></label><button class="btn sm" id="cpy">Sao chép</button>`; }
      if (id === 'cpy') { const t = $('#bkTxt'); navigator.clipboard && navigator.clipboard.writeText(t.value).then(() => A.toast('Đã sao chép.'), () => { t.select(); A.toast('Hãy nhấn Ctrl+C để sao chép.'); }); if (!navigator.clipboard) { t.select(); } }
      if (id === 'imp') { $('#bk').innerHTML = `<label class="field">Dán nội dung sao lưu<textarea id="impTxt" rows="6"></textarea></label><button class="btn sm primary" id="doImp">Khôi phục</button>`; }
      if (id === 'doImp') { try { S.importJSON($('#impTxt').value); A.toast('Đã khôi phục tiến độ.'); A.go('home'); } catch (e) { $('#bk').insertAdjacentHTML('beforeend', `<p class="bad-t small">Không đọc được bản sao lưu: ${esc(e.message)}</p>`); } }
      if (id === 'rst') { $('#bk').innerHTML = `<div class="fb bad"><div><b>Xóa toàn bộ tiến độ?</b> Bài đã học, thẻ từ, sổ lỗi và bài viết sẽ mất. Không thể hoàn tác.${window.Sync && window.Sync.has() ? ' Máy này cũng sẽ ngắt mã đồng bộ, để tiến độ cũ từ máy khác không chép trở lại; các máy khác giữ nguyên tiến độ của chúng.' : ''}<div class="row gap"><button class="btn danger sm" id="rstYes">Xóa hết</button><button class="btn sm ghost" id="rstNo">Giữ lại</button></div></div></div>`; }
      if (id === 'rstYes') { if (window.Sync && window.Sync.has()) window.Sync.unlink(); try { C.local.del('hn-thi'); } catch (e) { /* bỏ qua */ } S.reset(); A.toast('Đã xóa tiến độ.'); A.go('home'); }
      if (id === 'rstNo') $('#bk').innerHTML = ''; if (['exp', 'imp', 'rst'].includes(id)) A.reveal($('#bk'));
    };
  };
})();


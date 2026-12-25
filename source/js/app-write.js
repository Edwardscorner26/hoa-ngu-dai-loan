/* Luyện viết chữ: chọn bộ từ, viết lần lượt từng chữ của mỗi từ, xem lại chữ còn sai */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, D = window.Dict, { $ } = A, view = () => $('#view'), icon = A.icon;
  const han = w => Array.from(w).filter(c => /[㐀-鿿豈-﫿]/.test(c)), PER = 10;
  const enc = w => Array.from(w).map(c => c.codePointAt(0).toString(16)).join('-');
  const info = w => { const i = A.wordInfo(w); return { py: i.py || '', vi: (i.vi || '').split(';').slice(0, 2).join(';') }; };
  const fit = w => { const h = han(w); return h.length && h.length <= 6; };
  const uniq = a => Array.from(new Set(a)).filter(fit);

  // kết quả từng chữ: n lần viết, miss: số nét sai lần gần nhất
  A.logWrite = r => { const h = S.state.hanzi = S.state.hanzi || {}, o = h[r.ch] || { n: 0 }; h[r.ch] = { n: o.n + 1, miss: r.total, mem: !r.guide && !r.seen && !r.total ? (o.mem || 0) + 1 : o.mem || 0, t: Date.now() }; S.save(); };
  const weak = () => { const h = S.state.hanzi || {}; return Object.keys(h).filter(c => h[c].miss >= 2).sort((a, b) => h[b].miss - h[a].miss); };
  function sets() {
    const v = S.state.vocab || {}, l = [], add = (id, t, ws) => { ws = uniq(ws); if (ws.length) l.push({ id, t, ws }); };
    add('hoc', 'Từ đang học', Object.keys(v).filter(w => !v[w].mastered).sort((a, b) => v[a].due - v[b].due));
    add('sai', 'Chữ hay sai', weak());
    (S.state.notebooks || []).forEach(n => add('so-' + n.id, 'Sổ: ' + n.name, n.words.map(x => x.w)));
    window.LESSONS.slice(0, 60).forEach(x => add('bai-' + x.id, x.level + ' · ' + x.title, x.vocab.map(y => y[0])));
    return l;
  }
  let picked = '';
  A.routes.viet = () => {
    const all = sets(), quick = all.filter(s => !s.id.startsWith('bai-')), les = all.filter(s => s.id.startsWith('bai-'));
    if (!all.some(s => s.id === picked)) picked = all[0].id;
    const draw = () => {
      const s = all.find(x => x.id === picked), h = S.state.hanzi || {}, n = Object.keys(h).length, mem = Object.keys(h).filter(c => h[c].mem).length;
      view().innerHTML = `<h1>Luyện viết chữ</h1><p class="lead">Viết từng nét bằng ngón tay, bút cảm ứng hoặc chuột. Mỗi lượt ${PER} từ.</p>
        ${quick.length ? `<div class="chips">${quick.map(x => `<button class="chip-btn ${x.id === picked ? 'on' : ''}" data-set="${esc(x.id)}">${esc(x.t)} · ${x.ws.length}</button>`).join('')}</div>` : ''}
        <label class="field" for="vBai">Hoặc theo bài học<select id="vBai"><option value="">Chọn bài…</option>${les.map(x => `<option value="${esc(x.id)}" ${x.id === picked ? 'selected' : ''}>${esc(x.t)} (${x.ws.length} từ)</option>`).join('')}</select></label>
        <section class="panel"><p class="v-prev" lang="zh-Hant-TW">${s.ws.slice(0, PER).map(esc).join('　')}${s.ws.length > PER ? ' …' : ''}</p><button class="btn primary" id="vGo">${icon('pen')} Bắt đầu viết</button></section>
        <form class="dsearch" id="vForm"><label class="sr" for="vIn">Từ muốn viết</label><input id="vIn" type="text" lang="zh-Hant-TW" autocomplete="off" placeholder="Hoặc dán chữ muốn luyện, vd: 變壓器"><button class="btn">Viết</button></form>
        ${n ? `<p class="muted small">Bạn đã luyện ${n} chữ, trong đó ${mem} chữ viết đúng từ trí nhớ.</p>` : ''}`;
      $('#vBai').onchange = ev => { if (ev.target.value) { picked = ev.target.value; draw(); } };
      $('#vGo').onclick = () => { let ws = s.ws; if (s.id.startsWith('so-')) ws = C.shuffle(ws.slice()); if (s.id.startsWith('bai-')) { const seen = w => han(w).reduce((m, c) => Math.min(m, (h[c] || { n: 0 }).n), 99); ws = ws.slice().sort((a, b) => seen(a) - seen(b)); } session(ws.slice(0, PER)); };
      $('#vForm').onsubmit = ev => { ev.preventDefault(); const t = $('#vIn').value.trim(); const ws = uniq(t.split(/[^㐀-鿿豈-﫿]+/).flatMap(x => han(x).length > 6 ? han(x) : [x])); if (!ws.length) return A.toast('Hãy nhập chữ Hán, ví dụ 變壓器.'); view().innerHTML = '<div id="vw"></div>'; A.withDict($('#vw'), () => session(ws.slice(0, 30))); };
    };
    view().onclick = ev => { const b = ev.target.closest('[data-set]'); if (b) { picked = b.dataset.set; draw(); } };
    draw();
  };
  A.routes['viet-x'] = hex => { const w = A.decW(hex); if (!w || !han(w).length) return A.go('viet'); view().innerHTML = '<div id="vw"></div>'; A.withDict($('#vw'), () => session([w], A.wordHref(w))); };

  function session(ws, backTo) {
    const res = new Map(); let i = 0, at = 0, tmr = 0; const box = view(), total = ws.length; box.onclick = null;
    const leave = () => { clearTimeout(tmr); if (backTo) location.hash = backTo; else A.rerender(); };
    function finish() {
      const all = Array.from(res.values()), bad = all.filter(r => r.total), chars = bad.map(r => r.ch); if (all.length && A.markDaily) A.markDaily('review'); if (all.length && A.addXP) A.addXP(all.length * 2);
      if (all.length && bad.length <= all.length / 3) A.party();
      box.innerHTML = `<h1>Xong lượt viết</h1>${all.length ? A.finish(bad.length <= all.length / 3) : ''}<div class="stats"><div class="stat"><b>${all.length}</b><span>chữ đã viết</span></div><div class="stat"><b>${all.length - bad.length}</b><span>đúng ngay mọi nét</span></div></div>
        ${bad.length ? `<p>Nên viết lại:</p><div class="chips">${bad.map(r => `<a class="chip-btn" href="${A.charHref(r.ch)}" lang="zh-Hant-TW">${esc(r.ch)}</a>`).join('')}</div>` : all.length ? '<p>Không có chữ nào phải viết lại.</p>' : ''}
        <div class="row gap wrap">${bad.length ? '<button class="btn primary" id="vBad">Viết lại các chữ này</button>' : ''}<button class="btn ${bad.length ? '' : 'primary'}" id="vEnd">${backTo ? 'Về trang từ' : 'Chọn bộ khác'}</button></div>`;
      if (bad.length) $('#vBad').onclick = () => session(chars, backTo); $('#vEnd').onclick = leave; window.scrollTo(0, 0);
    }
    function word() {
      if (i >= total) return finish();
      const w = ws[i], cs = han(w), x = info(w); at = 0;
      box.innerHTML = `<div class="lesson-head"><button class="back linkish" data-quit>${icon('back')} Thoát</button><div>Từ ${i + 1}/${total}</div></div><span class="meter"><i class="grow" style="width:${i / total * 100}%;--from:${Math.max(0, i - 1) / total * 100}%"></i></span>
        <div class="vw"><div class="vw-q"><div class="vw-w" lang="zh-Hant-TW" id="vSlots"></div><p><span class="d-py">${esc(x.py)}</span> ${A.say(w)}</p><p class="vw-vi">${esc(x.vi)}</p>${A.en(w)}</div><div class="writer-box" id="vPad"></div></div>`;
      $('[data-quit]').onclick = leave;
      const slots = guide => { $('#vSlots').innerHTML = cs.map((c, k) => `<span class="${k === at ? 'on' : ''}">${k < at || guide ? esc(c) : '□'}</span>`).join(''); };
      const one = () => {
        const mine = $('#vPad'); clearTimeout(tmr);
        A.writePad(mine, { ch: cs[at], extra: '<button class="btn sm ghost" data-skip>Bỏ qua</button>', onMode: slots, onStart: () => clearTimeout(tmr), onDone: r => { A.logWrite(r); const o = res.get(r.ch); if (!o || r.total > o.total) res.set(r.ch, r); tmr = setTimeout(go, r.total ? 1100 : 700); } });
        $('[data-skip]', mine).onclick = go;
      };
      const go = () => { clearTimeout(tmr); if (!$('#vPad')) return; at++; if (at < cs.length) one(); else { if (cs.length > 1 && C.Speech.available()) C.Speech.speak(w); i++; word(); } };
      one(); show(); A.enter($('.vw-q'), i ? 1 : 0);
    }
    const show = () => { window.scrollTo(0, 0); A.showPad($('.wp-box')); };
    word();
  }
})();

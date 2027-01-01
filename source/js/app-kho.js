/* Lên cấp C: hai công cụ tự học không giới hạn nội dung.
   #kho      Kho 10.000 từ xếp theo độ thông dụng (thứ hạng trong data/dict.txt), chia dải; đo vốn từ; mỗi lượt 20 từ: sàng từ đã biết, học từ chưa biết, kiểm tra.
   #docbai   Phòng đọc: dán bài bất kỳ, chạm từ nào ra nghĩa từ đó, pinyin chỉ hiện ở từ chưa biết, lọc từ đáng học.
   Từ coi là đã biết: có thẻ ôn, hoặc thứ hạng nằm trong vốn từ đã đo. Bài đã dán chỉ lưu trên máy này (C.local 'hn-bai'). */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, D = window.Dict, { $, $$ } = A, view = () => $('#view'), icon = A.icon, R = C.SRS, TOP = 10000, LOT = 20;
  const BAND = [[0, 500, 'A1'], [500, 1000, 'A2'], [1000, 2500, 'B1'], [2500, 5000, 'B2'], [5000, 8000, 'C1'], [8000, 10000, 'C2']]; // số từ mỗi cấp: theo các bảng đối chiếu TOCFL, chỉ là mốc ước chừng
  const fmt = n => n.toLocaleString('vi-VN'), size = () => ((A.playOf('kho:do') || {}).x || {}).n || 0, hanOnly = w => /^[㐀-鿿]+$/.test(w);
  const BO = /^(\(?(biến thể|dạng cũ|xem |họ \[|tên cũ|\(cổ\)|\(cũ\)|\(văn học\)|\(tiếng địa phương\)))|tục|khốn|chửi|dương vật|âm hộ|giao cấu/i;
  const vi = w => { const e = A.wordInfo(w) || {}; return String(e.vi || '').split(/[;/]/).map(x => x.trim()).filter(Boolean).slice(0, 2).join('; '); }, py = w => (A.wordInfo(w) || {}).py || '';

  /* ---------- Danh sách từ ---------- */
  let KHO = null, POS = null;
  const list = () => { // dựng một lần; từ điển chưa tải đủ thì lần sau dựng lại
    if (KHO && (KHO.length >= TOP || KHO.full)) return KHO; const o = [], seen = new Set();
    for (let i = 0; i < D.T.length && o.length < TOP; i++) { const w = D.T[i]; if (!D.R[i] || seen.has(w) || !hanOnly(w) || Array.from(w).length > 4 || /^[A-Z]/.test(D.P[i])) continue; if (w.length === 1 && !C.LEX.has(w) && D.R[i] > 1200) continue; /* chữ lẻ hiếm: hạng là của chữ giản thể dùng chung, không đáng tin */ const m = C.LEX.has(w) ? C.LEX.get(w)[0].vi : D.short(i); if (!m || BO.test(m)) continue; seen.add(w); o.push(w); }
    o.full = D.full; KHO = o; POS = new Map(o.map((w, i) => [w, i])); return o;
  };
  const rank = w => { list(); return POS.has(w) ? POS.get(w) : TOP * 2; }, known = w => R.status(w) !== 'new' || rank(w) < size();
  const ready = (box, fn) => A.withDict(box, () => { if (box.isConnected) fn(); });

  /* ---------- Trang kho ---------- */
  A.routes.kho = () => {
    view().innerHTML = '<h1>Kho 10.000 từ</h1><p class="lead">Từ cấp B2 trở lên, vốn từ quyết định bạn đọc và nghe được đến đâu. Từ ở đây xếp theo độ thông dụng: học từ trên xuống là lợi nhất.</p><div id="kB"></div>';
    const box = $('#kB'); ready(box, () => {
      const L = list(), n = size(), at = BAND.find(b => n < b[1]) || BAND[BAND.length - 1];
      box.innerHTML = `<section class="panel day-go">${A.bear(n ? 'yay' : 'hi')}<div><h2>${n ? `Vốn từ khoảng ${fmt(n)} từ` : 'Đo vốn từ trước đã'}</h2><p>${n ? `Đang ở cỡ <b>${at[2]}</b>. ${n < 8000 ? `Mốc C1 là khoảng 5.000–8.000 từ, C2 là trên 8.000.` : 'Đã chạm mốc C2 về số từ.'}` : 'Tối đa 36 câu, khoảng ba phút. Biết vốn từ thì trang chỉ đưa từ bạn chưa biết, và Phòng đọc chỉ hiện pinyin ở chỗ cần.'}</p><div class="row gap wrap"><a class="btn ${n ? '' : 'primary'}" href="#kho-do">${n ? 'Đo lại' : 'Đo vốn từ'}</a><a class="btn ${n ? 'primary' : ''}" href="#kho-${at[2]}">Học 20 từ cấp ${at[2]} ${icon('next')}</a></div></div></section>
        <section class="block"><h2>Sáu dải</h2><div class="dlist">${BAND.map(b => { const ws = L.slice(b[0], b[1]), k = ws.filter(known).length, p = ws.length ? Math.round(k / ws.length * 100) : 0; return `<a class="drow" href="#kho-${b[2]}"><span class="d-mid"><b>${b[2]}</b><span class="small muted">từ ${fmt(b[0] + 1)} đến ${fmt(b[1])}</span></span><span class="d-vi"><span class="meter"><i style="width:${p}%"></i></span><span class="small muted">đã biết ${fmt(k)}/${fmt(ws.length)}</span></span></a>`; }).join('')}</div></section>
        <section class="panel"><h2>Học tới C2 cần gì?</h2><ul class="en-n"><li><b>Từ:</b> trên 8.000. Mỗi ngày 20 từ thì từ 3.000 lên 8.000 mất khoảng 8 tháng.</li><li><b>Đọc nhiều:</b> bài thật, mỗi ngày một bài. Dán vào <a href="#docbai">Phòng đọc</a>.</li><li><b>Nghe nhiều:</b> tin tức, podcast Đài Loan. Dùng <a href="#nhai">Nhại theo</a> với video YouTube, hoặc <a href="#rec">Học từ ghi âm</a>.</li><li><b>Viết và nói với người thật:</b> phần này trang không thay được. Cần người bản xứ sửa bài và trò chuyện.</li></ul></section>
        <p class="small muted">Thứ hạng lấy từ phụ đề phim nên nghiêng về lời nói; nghĩa lấy từ CVDICT. Mốc cấp chỉ là ước chừng, không phải danh sách từ chính thức của TOCFL.</p>`;
    });
  };
  const pick = (a, n) => C.shuffle(a).slice(0, n);
  const ask = (w, pool, top) => { const m = vi(w), no = []; for (const x of C.shuffle(pool)) { const y = vi(x); if (no.length < 3 && y && x !== w && !no.some(z => vi(z) === y) && !y.split('; ').some(p => m.split('; ').includes(p))) no.push(x); } return { ask: top, keep: true, cls: 'one', html: `<p class="q-zh center-t big" lang="zh-Hant-TW">${esc(w)}</p>`, after: w, ops: C.shuffle([w].concat(no).map((x, i) => ({ ok: !i, h: `<span>${esc(vi(x))}</span>` }))).concat([{ h: '<span class="muted">Không biết</span>', idk: 1 }]), why: `<b lang="zh-Hant-TW">${esc(w)}</b> ${esc(py(w))} · ${esc(m)}` }; };

  function measure() {
    view().innerHTML = '<a class="back" href="#kho">' + icon('back') + ' Kho 10.000 từ</a><section class="step" id="kQ"></section>'; const box = $('#kQ');
    ready(box, () => {
      const L = list(), sc = []; let b = 0; A.focus(true);
      const level = () => { const P = L.slice(BAND[b][0], BAND[b][1]).filter(w => vi(w)), ws = pick(P.filter(w => w.length > 1), 6); A.quickQuiz(box, ws.map(w => ask(w, P, `Dải ${b + 1}/6`)), ok => { sc.push(ok / 6); if (ok <= 2 || b === BAND.length - 1) return end(); b++; level(); }); };
      const end = () => {
        const n = Math.round(BAND.reduce((s, x, i) => s + (x[1] - x[0]) * (sc[i] === undefined ? 0 : Math.max(0, (sc[i] - .08) / .92)), 0) / 100) * 100, at = BAND.find(x => n < x[1]) || BAND[5]; A.playSave('kho:do', 1, { n }); A.addXP(10); A.focus(false);
        view().innerHTML = `<section class="step">${A.finish(true, `Khoảng ${fmt(n)} từ`, `Cỡ <b>${at[2]}</b>. Từ giờ trang coi những từ thông dụng hơn mức này là bạn đã biết.`)}<div class="bars">${BAND.map((x, i) => `<div class="bar-row"><span>${x[2]}</span><span class="bar"><i style="width:${Math.round((sc[i] || 0) * 100)}%"></i></span><b>${sc[i] === undefined ? '–' : Math.round(sc[i] * 6) + '/6'}</b></div>`).join('')}</div><p class="muted small">Ước tính từ ${sc.length * 6} câu, lệch vài trăm từ là thường.</p>${A.after('kho', { next: { r: 'kho-' + at[2], t: 'Học 20 từ cấp ' + at[2], k: 'Đi tiếp' } })}</section>`;
      }; level();
    });
  }
  // Một lượt: sàng cho tới khi gom đủ 20 từ chưa biết (hoặc hết dải), rồi học và kiểm tra
  function lot(lv) {
    const b = BAND.find(x => x[2] === lv); if (!b) return A.go('kho');
    view().innerHTML = `<a class="back" href="#kho">${icon('back')} Kho 10.000 từ</a><div id="kQ"></div>`; const box = $('#kQ');
    ready(box, () => {
      const P = list().slice(b[0], b[1]), left = P.filter(w => !known(w) && vi(w)); let i = 0; const got = [];
      if (!left.length) { box.innerHTML = `<section class="step">${A.finish(true, `Xong dải ${lv}`, 'Mọi từ trong dải này đều đã biết hoặc đang ôn.')}${A.after('kho', { next: nextBand(lv) })}</section>`; return; }
      A.focus(true);
      const sift = () => {
        if (got.length >= LOT || i >= left.length) return learn(); const w = left[i];
        box.innerHTML = `<section class="step center-t"><div class="q-top"><p class="ask">Bạn biết từ này chưa?</p><span class="small muted">${got.length}/${LOT} từ mới</span></div><p class="q-zh big" lang="zh-Hant-TW">${esc(w)}</p><div class="kh-a" hidden><p class="d-py">${esc(py(w))} ${A.hvTag ? A.hvTag(w) : ''}</p><p>${esc(vi(w))}</p></div><div class="row gap wrap center kh-b"><button type="button" class="btn" data-k="1">Biết rồi</button><button type="button" class="btn primary" data-k="0">Chưa biết</button></div><p><button type="button" class="linkish" id="kE">Đủ rồi, học ${got.length ? got.length + ' từ này' : 'sau'}</button></p></section>`;
      };
      box.onclick = ev => {
        const k = ev.target.closest('[data-k]'); if (k) { const w = left[i++]; if (k.dataset.k === '1') R.master(w, true); else { got.push(w); A.saveInfo(w); } S.save(); return sift(); }
        if (ev.target.closest('#kE')) return got.length ? learn() : A.go('kho');
        if (ev.target.closest('#kT')) test();
      };
      const learn = () => {
        if (!got.length) return A.go('kho'); got.forEach(w => R.card(w)); S.save(); window.scrollTo(0, 0);
        box.innerHTML = `<section class="step bs"><h2>${got.length} từ mới</h2><p class="muted">Đã đưa vào thẻ ôn. Nghe, đọc theo, rồi kiểm tra.</p><div class="dlist">${got.map(w => `<div class="drow"><span class="d-w" lang="zh-Hant-TW">${esc(w)}</span><span class="d-mid"><span class="d-py">${esc(py(w))}</span><span class="d-hv">${esc(((A.hv && A.hv(w)) || '').toUpperCase())}</span></span><span class="d-vi">${esc(vi(w))}</span>${A.say(w)}</div>`).join('')}</div><div class="stg-x"><button type="button" class="btn primary" id="kT">Kiểm tra ${icon('next')}</button></div></section>`;
      };
      const test = () => { box.onclick = null; box.innerHTML = '<section class="step" id="kQ2"></section>'; const qs = C.shuffle(got).map(w => ask(w, P, 'Từ này nghĩa là gì?')); A.quickQuiz($('#kQ2'), qs, ok => { A.addXP(5 + ok); if (A.markDaily) A.markDaily('vocab'); A.focus(false); view().innerHTML = `<section class="step">${A.finish(ok >= got.length * .7, `Đúng ${ok}/${got.length}`, 'Các từ này sẽ quay lại trong Ôn tập, từ khó quay lại sớm hơn.')}${A.after('kho', { next: { r: 'kho-' + lv, t: '20 từ nữa', k: 'Học tiếp' } })}</section>`; }); };
      sift();
    });
  }
  const nextBand = lv => { const i = BAND.findIndex(x => x[2] === lv) + 1; return BAND[i] ? { r: 'kho-' + BAND[i][2], t: 'Dải ' + BAND[i][2], k: 'Đi tiếp' } : { r: 'docbai', t: 'Phòng đọc', k: 'Đi tiếp' }; };
  A.routes['kho-x'] = id => id === 'do' ? measure() : lot(id);

  /* ---------- Phòng đọc ---------- */
  const KEY = 'hn-bai', MAXT = 6000, all = () => { try { return JSON.parse(C.local.get(KEY)) || []; } catch (e) { return []; } }, put = l => { try { C.local.set(KEY, JSON.stringify(l.slice(0, 20))); return true; } catch (e) { A.toast('Máy hết chỗ lưu, hãy xóa bớt bài cũ.'); return false; } };
  const SRC = [['國語日報', 'https://www.mdnkids.com/', 'Báo thiếu nhi, câu ngắn', 'A2–B1'], ['公視新聞網', 'https://news.pts.org.tw/', 'Tin tức đài công cộng', 'B2'], ['中央社', 'https://www.cna.com.tw/', 'Tin thông tấn, văn gọn', 'B2–C1'], ['泛科學', 'https://pansci.asia/', 'Khoa học thường thức', 'C1'], ['科技新報', 'https://technews.tw/', 'Bán dẫn, điện tử, công nghệ', 'C1'], ['報導者', 'https://www.twreporter.org/', 'Phóng sự dài, bình luận', 'C2']];
  const readN = () => ((A.playOf('docbai') || {}).x || {}).c || 0;
  A.routes.docbai = () => {
    const l = all(), c = readN();
    view().innerHTML = `<h1>Phòng đọc</h1><p class="lead">Dán một bài bất kỳ vào đây để đọc: chạm từ nào ra nghĩa từ đó, pinyin chỉ hiện ở từ bạn chưa biết.</p>${size() ? '' : '<div class="notice">Trang chưa biết vốn từ của bạn nên sẽ hiện pinyin nhiều hơn cần thiết. <a href="#kho-do">Đo vốn từ, ba phút</a></div>'}
      <section class="panel"><label for="pdT"><b>Bài muốn đọc</b></label><textarea id="pdT" rows="6" lang="zh-Hant-TW" maxlength="${MAXT}" placeholder="Dán chữ Hán vào đây, tối đa ${fmt(MAXT)} chữ"></textarea><div class="row gap wrap"><button type="button" class="btn primary" id="pdG">Đọc bài này ${icon('next')}</button></div><p class="small muted">Bài chỉ lưu trên máy này, không gửi đi đâu.</p></section>
      ${l.length ? `<section class="block"><h2>Bài của bạn</h2>${c ? `<p class="small muted">Đã đọc xong tổng cộng ${fmt(c)} chữ.</p>` : ''}<div class="dlist">${l.map(x => `<div class="drow"><a class="d-vi" href="#docbai-${x.id}"><b lang="zh-Hant-TW">${esc(x.t)}</b><span class="small muted">${fmt(x.n)} chữ${x.done ? ' · đã đọc xong' : ''}</span></a><button type="button" class="icon-btn" data-del="${x.id}" aria-label="Xóa bài này">×</button></div>`).join('')}</div></section>` : ''}
      <section class="panel"><h2>Lấy bài ở đâu?</h2><p>Mở một trang, chọn bài hợp cấp, bôi đen phần chữ rồi chép vào ô trên.</p><div class="dlist">${SRC.map(s => `<a class="drow" href="${s[1]}" target="_blank" rel="noopener"><span class="d-mid"><b lang="zh-Hant-TW">${s[0]}</b></span><span class="d-vi">${s[2]}</span><span class="tag">${s[3]}</span></a>`).join('')}</div><p class="small muted">Bài có sẵn trong trang, kèm câu hỏi: <a href="#read">Đọc</a>.</p></section>`;
    $('#pdG').onclick = () => { const t = $('#pdT').value.replace(/\r/g, '').replace(/\n{2,}/g, '\n').trim(), n = (t.match(/[㐀-鿿]/g) || []).length; if (n < 10) return A.toast('Cần ít nhất 10 chữ Hán.'); const x = { id: C.uid(), t: t.split('\n')[0].slice(0, 24), x: t.slice(0, MAXT), n }; if (put([x].concat(all()))) A.go('docbai-' + x.id); };
    view().onclick = ev => { const b = ev.target.closest('[data-del]'); if (!b) return; put(all().filter(x => x.id !== b.dataset.del)); A.routes.docbai(); };
  };
  A.routes['docbai-x'] = id => {
    const x = all().find(y => y.id === id); if (!x) { A.toast('Bài này không còn trên máy.'); return A.go('docbai'); }
    view().innerHTML = `<a class="back" href="#docbai">${icon('back')} Phòng đọc</a><h1 lang="zh-Hant-TW">${esc(x.t)}</h1><div id="pdB"></div>`; const box = $('#pdB'), t0 = Date.now(); let mode = C.local.get('hn-pd') || 'new';
    ready(box, () => {
      const ps = x.x.split('\n').map(s => s.trim()).filter(Boolean).map(s => ({ s, w: D.segment(s).map(t => t.w) })), toks = ps.flatMap(p => p.w).filter(hanOnly), cnt = new Map(); toks.forEach(w => cnt.set(w, (cnt.get(w) || 0) + 1));
      const draw = () => {
        const uniq = Array.from(cnt.keys()), un = uniq.filter(w => !known(w) && vi(w)), cover = Math.round(toks.filter(known).length / toks.length * 100), rk = toks.map(rank).sort((a, b) => a - b)[Math.floor(toks.length * .95)], lv = (BAND.find(b => rk < b[1]) || [0, 0, 'C2'])[2];
        const best = un.sort((a, b) => cnt.get(b) - cnt.get(a) || rank(a) - rank(b)).slice(0, 12);
        box.innerHTML = `<div class="stats"><div class="stat"><b>${fmt(x.n)}</b><span>chữ</span></div><div class="stat ${cover < 90 ? 'attn' : ''}"><b>${cover}%</b><span>từ đã biết</span></div><div class="stat"><b>${lv}</b><span>cỡ bài này</span></div></div><p class="small muted">${cover >= 95 ? 'Vừa sức để đọc lướt lấy ý.' : cover >= 85 ? 'Đọc được, sẽ học thêm nhiều từ.' : 'Khá khó so với vốn từ hiện giờ. Chọn bài dễ hơn thì nhớ từ nhanh hơn.'}</p>
          <div class="chips" role="group" aria-label="Hiện phiên âm">${[['new', 'Pinyin từ chưa biết'], ['all', 'Pinyin tất cả'], ['none', 'Không pinyin']].map(m => `<button type="button" class="chip-btn${m[0] === mode ? ' on' : ''}" data-m="${m[0]}">${m[1]}</button>`).join('')}</div>
          <article class="panel pd" lang="zh-Hant-TW">${ps.map(p => `<p>${p.w.map(w => { if (!hanOnly(w)) return esc(w); const k = known(w), show = mode === 'all' || (mode === 'new' && !k); return `<span class="pd-w${k ? '' : ' nw'}" data-pw="${esc(w)}" role="button" tabindex="0">${show && py(w) ? `<ruby>${esc(w)}<rt>${esc(py(w))}</rt></ruby>` : esc(w)}</span>`; }).join('')} ${A.say(p.s)}</p>`).join('')}</article>
          ${best.length ? `<section class="panel"><h2>Từ đáng học trong bài</h2><div class="dlist">${best.map(w => `<div class="drow"><span class="d-w" lang="zh-Hant-TW">${esc(w)}</span><span class="d-mid"><span class="d-py">${esc(py(w))}</span></span><span class="d-vi">${esc(vi(w))}${cnt.get(w) > 1 ? ` <span class="small muted">×${cnt.get(w)}</span>` : ''}</span>${A.say(w)}</div>`).join('')}</div><div class="row gap wrap"><button type="button" class="btn primary" id="pdA">Đưa ${best.length} từ này vào thẻ ôn</button></div></section>` : ''}
          <div class="row gap wrap"><button type="button" class="btn ${best.length ? '' : 'primary'}" id="pdD">${x.done ? 'Đọc xong lần nữa' : 'Đọc xong'}</button></div>`;
      };
      const pop = w => { const on = R.status(w) !== 'new', m = A.modal(`<p class="d-py">${esc(py(w))} ${A.hvTag ? A.hvTag(w) : ''}</p><p>${esc(vi(w) || 'Từ điển chưa có từ này.')}</p><div class="row gap wrap">${A.say(w)}<button type="button" class="btn primary" data-a="1" ${on ? 'disabled' : ''}>${on ? 'Đã có thẻ ôn' : 'Lưu để ôn'}</button><button type="button" class="btn" data-a="2">Đã thuộc</button></div><p class="small"><a href="${A.wordHref(w)}">Mở trang của từ này</a></p>`, { title: w }); m.el.addEventListener('click', ev => { const b = ev.target.closest('[data-a]'); if (!b) return; A.saveInfo(w); if (b.dataset.a === '1') R.card(w); else R.master(w, true); S.save(); m.close(); const y = scrollY; draw(); scrollTo(0, y); }); };
      box.onclick = ev => {
        const w = ev.target.closest('[data-pw]'), m = ev.target.closest('[data-m]'); if (w) return pop(w.dataset.pw); if (m) { mode = m.dataset.m; C.local.set('hn-pd', mode); const y = scrollY; draw(); scrollTo(0, y); return; }
        if (ev.target.closest('#pdA')) { $$('.dlist .d-w', box).forEach(e => { const z = e.textContent; A.saveInfo(z); R.card(z); }); S.save(); A.toast('Đã đưa vào thẻ ôn.'); const y = scrollY; draw(); scrollTo(0, y); return; }
        if (ev.target.closest('#pdD')) { const min = Math.max(.2, (Date.now() - t0) / 60000), sp = Math.round(x.n / min); put(all().map(y => y.id === x.id ? Object.assign(y, { done: Date.now() }) : y)); A.playSave('docbai', 1, { c: readN() + x.n }); A.addXP(Math.min(30, 5 + Math.round(x.n / 40))); if (A.markDaily) A.markDaily('read'); view().innerHTML = `<section class="step">${A.finish(true, `Xong bài, ${fmt(x.n)} chữ`, `${sp < 900 ? `Tốc độ khoảng ${fmt(sp)} chữ mỗi phút. ` : ''}Tổng cộng đã đọc ${fmt(readN())} chữ.`)}${A.after('docbai', { next: { r: 'docbai', t: 'Đọc bài khác', k: 'Đi tiếp' } })}</section>`; window.scrollTo(0, 0); }
      };
      box.onkeydown = ev => { const w = ev.target.closest('[data-pw]'); if (w && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); pop(w.dataset.pw); } };
      draw();
    });
  };
  A.addKind({ kho: { k: 'Đi tiếp', out: 'kho', l: () => [], then: () => ({ r: 'docbai', t: 'Phòng đọc', k: 'Đi tiếp' }) }, docbai: { k: 'Đi tiếp', out: 'docbai', l: () => [], then: () => ({ r: 'kho', t: 'Kho 10.000 từ', k: 'Đi tiếp' }) } });
  A.Kho = { list, rank, known, size, BAND };
})();

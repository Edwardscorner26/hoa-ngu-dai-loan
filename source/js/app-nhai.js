/* Nhại theo (shadowing): nghe một câu, nói lại ngay trong khoảng trống, rồi tự sang câu sau.
   Nguồn: hội thoại của khu Ngoài đời, bài Luyện nghe (tiếng thu sẵn), hoặc bài tự tạo: video YouTube kèm lời có mốc giờ, hay đoạn chữ bất kỳ (giọng máy đọc).
   Bài tự tạo chỉ nằm trên máy này: C.local 'hn-nhai'. Trang không tải video hay phụ đề về; người học tự dán lời vào. */
(function () {
  'use strict';
  const C = window.Core, esc = C.esc, A = window.App, K = A.clip, { $, $$ } = A, view = () => $('#view'), icon = A.icon;
  const KEY = 'hn-nhai', OPT = 'hn-nhai-tuy', onClaude = !!(window.claude && window.claude.use), wait = ms => new Promise(r => setTimeout(r, ms));
  const J = (k, d) => { try { return JSON.parse(C.local.get(k)) || d; } catch (e) { return d; } }, mine = () => J(KEY, []), keep = l => C.local.set(KEY, JSON.stringify(l)), bestOf = id => (A.playOf('nhai:' + id) || {}).best || 0;

  /* ---------- Đọc lời dán vào ---------- */
  const HAN = /[㐀-鿿]/, sec = s => s.replace(',', '.').split(':').reduce((a, x) => a * 60 + parseFloat(x), 0), TS = '(?:\\d{1,2}:)?\\d{1,3}:\\d{2}(?:[.,]\\d{1,3})?';
  // Nhận: lời chép từ YouTube (mốc giờ một dòng, chữ một dòng, hoặc chung một dòng), tệp SRT, VTT, hoặc chữ trơn. Dòng không có chữ Hán đứng sau một câu là nghĩa của câu đó
  // “5 giây大家好”: YouTube có lúc chép kèm mốc giờ đọc bằng lời. Chỉ bỏ khi đúng bằng mốc giờ của câu, kẻo mất câu “3分鐘後見”
  const spoken = (l, t) => { const m = /^((?:\d+\s*(?:giờ|phút|giây|hours?|minutes?|seconds?|小時|分鐘?|秒鐘?)[,、\s]*)+)/i.exec(l); if (!m) return l; let s = 0; m[1].replace(/(\d+)\s*(\D+)/g, (z, n, u) => { s += n * (/^(giờ|hour|小)/i.test(u) ? 3600 : /^(phút|minute|分)/i.test(u) ? 60 : 1); }); return s === Math.floor(t) ? l.slice(m[1].length).trim() : l; };
  const VIET = /[ăđơưảãạằắẳẵặầấẩẫậẻẽẹềếểễệỉĩịỏõọồốổỗộờớởỡợủũụừứửữựỳỷỹỵ]/i; // không kể é, à, ê…: “café” vẫn là chữ tiếng Anh
  // en: lời tiếng Anh. Dòng có chữ Hán hoặc có dấu tiếng Việt đứng sau một câu là nghĩa của câu đó
  function parseText(raw, en) {
    const out = []; let t = null, e = null; const rng = new RegExp(`^(${TS})\\s*-->\\s*(${TS})`), one = new RegExp(`^[\\[(]?(${TS})[\\])]?\\s*(.*)$`);
    for (let l of String(raw || '').slice(0, 2e5).replace(/<[^>]*>/g, '').split(/\r?\n/)) {
      l = l.trim(); if (!l || /^WEBVTT/.test(l) || /^\d+$/.test(l)) continue; let m = rng.exec(l); if (m) { t = sec(m[1]); e = sec(m[2]); continue; }
      m = one.exec(l); if (m) { t = sec(m[1]); e = null; l = m[2].trim(); if (!l) continue; }
      if (t !== null && e === null) l = spoken(l, t); if (!l) continue;
      if (en) { const cut = l.split(/\s*[|\t]\s*/), a = cut[0].replace(/^(>>|[-–])\s*/, '').replace(/^\[[^\]]*\]\s*|\s*\[[^\]]*\]$/g, ''), mean = x => HAN.test(x) || VIET.test(x), last = out[out.length - 1]; if (mean(a)) { if (last) { const k = HAN.test(a) ? 'zh2' : 'vi'; if (!last[k]) last[k] = a.slice(0, 300); } continue; } if (!/[a-z]/i.test(a)) continue; const o = { zh: a.slice(0, 300), vi: cut.slice(1).filter(x => VIET.test(x) || (!HAN.test(x) && /[a-z]/i.test(x))).pop() || '', zh2: cut.slice(1).filter(x => HAN.test(x)).pop() || '' }; if (t !== null) { out.push(Object.assign({ t, e }, o)); t = e = null; } else if (last && last.t !== undefined && !o.vi && !o.zh2 && !last.vi) last.zh = (last.zh + ' ' + o.zh).slice(0, 400); else (a.match(/[^.!?]+(?:[.!?](?!\s|$)[^.!?]*)*[.!?"”]*/g) || [a]).map(z => z.trim()).filter(z => /[a-z]/i.test(z)).forEach((z, i, all) => out.push({ zh: z.slice(0, 300), vi: i === all.length - 1 ? o.vi : '', zh2: i === all.length - 1 ? o.zh2 : '' })); continue; }
      if (!HAN.test(l)) { const p = out[out.length - 1]; if (p && /[a-zà-ỹ]/i.test(l) && !p.vi) p.vi = l.slice(0, 300); continue; }
      const cut = l.split(/\s*[|\t]\s*/), zh = cut[0], vi = cut.slice(1).filter(x => !HAN.test(x)).pop() || ''; // “câu | nghĩa”
      if (t !== null) { out.push({ t, e, zh: zh.slice(0, 200), vi }); t = e = null; } else if (out.length && out[out.length - 1].t !== undefined && !vi) out[out.length - 1].zh += zh.slice(0, 200); // phụ đề hai dòng
      else C.cut(zh).forEach((z, i, a) => out.push({ zh: z.slice(0, 200), vi: i === a.length - 1 ? vi : '' }));
    }
    const timed = out.length > 1 && out.filter(x => x.t !== undefined).length >= out.length * .8; if (!timed) out.forEach(x => { delete x.t; delete x.e; }); return { lines: out.slice(0, 1500), timed };
  }
  const vidOf = u => { const m = /(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})(?![\w-])/.exec(u) || /^([\w-]{11})$/.exec(u.trim()); return m ? m[1] : ''; };
  A.nhaiParse = parseText; A.nhaiVid = vidOf;

  /* ---------- Các bài ---------- */
  // Bài tiếng Anh: mã bắt đầu bằng “en-”. Cùng khung, chữ tiếng Anh nằm ở x.zh, nghĩa Trung ở x.zh2
  const mineOf = en => mine().filter(v => (v.l === 'en') === !!en);
  function source(id) {
    if (id.startsWith('en-')) { const E = window.En, r = id.slice(3); if (r.startsWith('y-')) { const v = mine().find(x => x.id === r.slice(2)); return v && { en: 1, t: v.t, own: v, lines: v.lines.map(x => Object.assign({ say: q => E.say(x.zh, q) }, x)) }; } return E.shadow(r); }
    if (id.startsWith('doi-')) { const s = window.DOI.scenes.find(x => x.id === id.slice(4)); return s && { t: s.t, zh: s.zh, load: () => K.load(s.id), lines: s.l.flatMap(x => [{ who: 'Họ', zh: K.plain(x.s), h: A.realZh ? A.realZh(x.s) : '', vi: x.v, say: r => K.play(K.key('n:' + (x.who || s.npc), x.s), x.s, { rate: r, phone: s.bg === 'phone' }) }, { who: 'Bạn', me: 1, zh: x.y[0][0], vi: x.y[0][1], say: r => K.play(K.key('y', x.y[0][0]), x.y[0][0], { rate: r }) }]) }; }
    if (id.startsWith('y-')) { const v = mine().find(x => x.id === id.slice(2)); return v && { t: v.t, own: v, lines: v.lines.map(x => Object.assign({ say: r => C.Speech.speak(x.zh, r) }, x)) }; }
    const l = window.LISTENING.find(x => x.id === id); return l && { t: l.title, load: () => K.load('ng-' + id), lines: l.lines.map(x => ({ who: x[0], zh: x[1], vi: x[2], say: r => { const k = K.key(A.listenRole(id, x[0]), x[1]); return K.play(k, x[1], { rate: r }); } })) };
  }
  A.nhaiList = () => window.LISTENING.filter(l => A.showPro() || !l.pro).map(l => [l.id, l.title]).concat(window.DOI.scenes.map(s => ['doi-' + s.id, s.t]));

  A.routes.nhai = () => {
    const own = mineOf(0), item = (id, t, sub, pic) => `<a class="item" href="#nhai-${id}">${pic || ''}<div><b>${t}</b><small class="muted">${sub}</small></div>${bestOf(id) ? '<span class="tag ok">Đã nhại</span>' : ''}</a>`;
    view().innerHTML = `<h1>Nhại theo</h1><p class="lead">Nghe một câu, nói lại y như thế ngay lập tức, cả nhịp lẫn chỗ lên xuống giọng. Trang tự chừa khoảng trống cho bạn nói rồi chạy tiếp, không phải bấm gì.</p><div id="voiceNote">${A.speechNote()}</div>
      <section class="panel"><div class="row gap wrap between"><h2>Bài của bạn</h2><button type="button" class="btn primary sm" id="nNew">${icon('plus')} Thêm video hoặc đoạn chữ</button></div>${own.length ? `<div class="item-list">${own.map(v => `<div class="item nh-o"><a href="#nhai-y-${esc(v.id)}"><b>${esc(v.t)}</b><small class="muted">${v.vid ? 'YouTube · ' : ''}${v.lines.length} câu</small></a><button type="button" class="icon-btn" data-del="${esc(v.id)}" aria-label="Xóa ${esc(v.t)}">${icon('x')}</button></div>`).join('')}</div>` : '<p class="muted">Thích phim, vlog hay bài hát nào thì lấy chính nó mà tập: dán link YouTube và lời thoại vào là có bài, từng câu có phiên âm, chạm vào chữ là ra nghĩa.</p>'}</section>
      <section class="block"><h2>Hội thoại ngoài đời</h2><div class="item-list">${window.DOI.scenes.map(s => item('doi-' + s.id, esc(s.t), `<span lang="zh-Hant-TW">${s.zh}</span> · ${s.l.length * 2} câu`, `<span class="noi-p">${A.scene(s.scene, 'still')}</span>`)).join('')}</div></section>
      <section class="block"><h2>Bài luyện nghe</h2><div class="item-list">${window.LISTENING.filter(l => A.showPro() || !l.pro).map(l => item(l.id, esc(l.title), `${l.lines.length} câu`, A.lvl(l.level))).join('')}</div></section>`;
    $('#nNew').onclick = () => form(); let armed = '';
    view().onclick = ev => { const b = ev.target.closest('[data-del]'); if (!b) return; if (armed !== b.dataset.del) { armed = b.dataset.del; b.classList.add('danger'); A.toast('Bấm lần nữa để xóa bài này khỏi máy.'); return; } keep(mine().filter(v => v.id !== armed)); A.rerender(); };
  };
  A.nhaiForm = en => form(en); A.nhaiMine = mineOf;
  function form(en) {
    const m = A.modal(`<form id="nF" class="nh-f"><label class="field">Link YouTube (để trống nếu chỉ có chữ)<input id="nU" type="url" inputmode="url" autocomplete="off" placeholder="https://www.youtube.com/watch?v=…"></label>
      <label class="field">Lời thoại tiếng ${en ? 'Anh' : 'Hoa'}<textarea id="nX" rows="7" lang="${en ? 'en' : 'zh-Hant-TW'}" placeholder="0:05&#10;${en ? 'Hi everyone, I\'m…' : '大家好，我是…'}"></textarea></label><p class="small" id="nI" aria-live="polite"></p>
      <label class="field">Tên bài<input id="nT" type="text" maxlength="80" autocomplete="off" placeholder="Để trống cũng được"></label><button class="btn primary">Tạo bài</button>
      <details class="small"><summary><b>Lấy lời thoại từ YouTube thế nào?</b> (trên máy tính)</summary><ol><li>Mở video có phụ đề tiếng ${en ? 'Anh' : 'Trung'}, bấm <b>…thêm</b> ở phần mô tả.</li><li>Kéo xuống, bấm <b>Hiện bản chép lời</b> (Show transcript). Khung lời hiện bên phải, đủ mốc giờ.</li><li>Bôi đen hết phần lời, <b>Ctrl+C</b>, rồi dán vào ô trên. Mốc giờ giúp trang biết câu nào ở đâu, nên đừng tắt nó.</li></ol><p>Cũng nhận tệp phụ đề SRT, VTT (mở ra rồi chép nội dung). Muốn có sẵn nghĩa thì viết nghĩa ngay dưới mỗi câu, hoặc “câu | nghĩa”.</p></details></form>`, { title: 'Thêm bài nhại', wide: true });
    const X = $('#nX', m.el), U = $('#nU', m.el), I = $('#nI', m.el), look = () => { const p = parseText(X.value, en), v = vidOf(U.value.trim()); I.className = 'small'; if (!X.value.trim()) return void (I.textContent = ''); if (!p.lines.length) { I.className = 'small bad-t'; I.textContent = `Chưa thấy câu tiếng ${en ? 'Anh' : 'Hoa'} nào trong phần đã dán.`; } else if (v && !p.timed) { I.className = 'small bad-t'; I.textContent = `${p.lines.length} câu, nhưng không có mốc giờ nên không khớp được với video. Bài sẽ dùng giọng đọc của máy.`; } else I.textContent = `${p.lines.length} câu${p.timed ? ', có mốc giờ' : ', giọng của máy sẽ đọc'}.`; }; X.oninput = U.oninput = look;
    $('#nF', m.el).onsubmit = ev => {
      ev.preventDefault(); const p = parseText(X.value, en), u = U.value.trim(), v = vidOf(u); if (u && !v) { I.className = 'small bad-t'; I.textContent = 'Link này không phải link một video YouTube.'; return U.focus(); } if (!p.lines.length) { I.className = 'small bad-t'; I.textContent = `Hãy dán lời thoại tiếng ${en ? 'Anh' : 'Hoa'} vào ô trên.`; return X.focus(); }
      const o = { id: C.uid(), t: $('#nT', m.el).value.trim().slice(0, 80) || C.cut(p.lines[0].zh)[0].slice(0, en ? 36 : 16) + '…', l: en ? 'en' : '', vid: p.timed ? v : '', lines: p.lines, at: Date.now() }; if (!keep([o].concat(mine()).slice(0, 20))) return A.toast('Bộ nhớ trình duyệt đã đầy, chưa lưu được. Hãy xóa bớt bài cũ.'); m.close(); setTimeout(() => A.go((en ? 'en-' : '') + 'nhai-y-' + o.id), 30);
    };
  }

  /* ---------- Trình phát YouTube (chỉ tải khi mở bài có video) ---------- */
  let api = null; const yt = () => api || (api = new Promise((res, rej) => { if (window.YT && window.YT.Player) return res(window.YT); const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { api = null; s.remove(); rej(new Error('net')); }; window.onYouTubeIframeAPIReady = () => res(window.YT); document.head.append(s); setTimeout(() => { if (!(window.YT && window.YT.Player)) { api = null; rej(new Error('slow')); } }, 15000); }));

  A.routes['nhai-x'] = id => {
    const en = id.startsWith('en-'), R0 = en ? 'en-nhai' : 'nhai', HREF = en ? 'en-nhai-' + id.slice(3) : 'nhai-' + id, src = source(id); if (!src) return A.go(R0); (en ? window.En.setLast : A.setLast)(HREF, 'Nhại theo: ' + src.t);
    const opt = Object.assign({ mode: 'nhai', rep: 1, rate: 1, hide: false, gap: 1 }, J(OPT, {})), L = src.lines, own = src.own, vid = own && own.vid, here = location.hash; let i = 0, run = 0, on = false, ph = '', pl = null, stream = null, url = '', far = 0;
    const sp = A.spot.take('nhai-' + id); if (sp && sp.i < L.length) i = sp.i;
    if (src.load) src.load(); A.focus(true);
    view().innerHTML = `<div class="lesson-head"><a class="back" href="#${R0}">${icon('back')} Nhại theo</a><div><b>${esc(src.t)}</b></div></div><section class="nh">${vid ? '<div class="nh-v"><div id="ytB"></div></div><div id="ytN"></div>' : ''}
      <div class="step nh-c" id="nC"></div>
      <div class="nh-b"><button type="button" class="btn" data-n="-1" aria-label="Câu trước">${icon('back')}</button><button type="button" class="btn primary" id="nP"></button><button type="button" class="btn" data-n="1" aria-label="Câu sau">${icon('next')}</button></div>
      <div class="nh-o2"><div class="segc" role="group" aria-label="Kiểu tập">${[['nhai', 'Nghe rồi nhại'], ['duoi', 'Nói đuổi']].map(x => `<button type="button" data-k="mode" data-v="${x[0]}">${x[1]}</button>`).join('')}</div><div class="segc" role="group" aria-label="Lặp mỗi câu">${[1, 2, 3].map(x => `<button type="button" data-k="rep" data-v="${x}">${x} lần</button>`).join('')}</div><label class="inline">Tốc độ <select id="nR">${[.6, .75, .9, 1, 1.25, 1.5].map(x => `<option value="${x}">${x}×</option>`).join('')}</select></label>
        <label class="check"><input type="checkbox" id="nH"> Che chữ, chỉ nghe</label>${A.mic.canRec() && !onClaude ? '<label class="check" id="nML"><input type="checkbox" id="nM"> Thu giọng tôi, phát lại ngay</label>' : ''}</div>
      <p class="small muted" id="nW"></p>${own && !L.some(x => x.vi) ? '<div id="nTr"></div>' : ''}
      <details class="panel nh-d"><summary><b>Cả bài</b> · ${L.length} câu</summary><ol class="nh-l" id="nL">${L.map((x, k) => `<li><button type="button" data-i="${k}"><span lang="${en ? 'en' : 'zh-Hant-TW'}">${esc(x.zh)}</span>${x.vi ? `<small>${esc(x.vi)}</small>` : ''}</button></li>`).join('')}</ol></details></section>`;
    const card = $('#nC'), alive = me => me === run && card.isConnected, zhHTML = x => en ? window.En.en(x.zh, 'big') : x.h ? x.h : own ? `<span class="zh big" lang="zh-Hant-TW">${A.tokens && window.Dict.ready ? A.tokens(x.zh).map(t => { if (!t.han) return esc(t.w); const c = Array.from(t.w), s = C.sylls(t.py); return `<span class="w" data-w="${esc(t.w)}" tabindex="0">${!t.py ? esc(t.w) : s.length === c.length ? c.map((z, n) => `<ruby>${esc(z)}${C.rt(s[n])}</ruby>`).join('') : `<ruby>${esc(t.w)}${C.rt(t.py)}</ruby>`}</span>`; }).join('') : C.ruby(x.zh, { gloss: true })}</span>` : A.zh(x.zh, { gloss: true, big: true });
    const WHAT = { nhai: 'Nghe hết câu, rồi nói lại khi thanh vàng chạy.', duoi: 'Tiếng chạy liền. Nói đè lên, chậm hơn họ nửa nhịp như cái bóng.' };
    const paint = () => { $$('.nh-o2 [data-k]').forEach(b => { const s = String(opt[b.dataset.k]) === b.dataset.v; b.classList.toggle('on', s); b.setAttribute('aria-pressed', s); }); $('#nR').value = opt.rate; $('#nH').checked = opt.hide; card.classList.toggle('hid', opt.hide); $('#nW').textContent = WHAT[opt.mode]; const P = $('#nP'), t = on ? 'Dừng' : i ? 'Chạy tiếp' : 'Bắt đầu'; if (P.dataset.t !== t) { P.dataset.t = t; P.innerHTML = (on ? '' : icon('play') + ' ') + t; } C.local.set(OPT, JSON.stringify(opt)); };
    const draw = dx => { const x = L[i]; if (i) A.spot.put('nhai-' + id, { i }); card.innerHTML = `<div class="nh-t"><span class="nh-w${x.me ? ' me' : ''}">${esc(x.who || '')}</span><span class="small muted">${i + 1}/${L.length}</span></div><div class="nh-z">${zhHTML(x)}${en ? (x.vi || x.zh2 ? window.En.tr({ vi: x.vi || '', zh: x.zh2 }) : '') : x.vi ? A.tr(x.vi) : ''}</div><p class="nh-s" id="nS"></p><div class="nh-g"><i id="nG"></i></div>`; if (dx !== undefined) A.enter($('.nh-z', card), dx); $$('#nL .on').forEach(b => b.classList.remove('on')); const b = $(`#nL [data-i="${i}"]`); if (b) b.classList.add('on'); state(ph); };
    const state = p => { ph = p; card.dataset.p = p; const s = $('#nS'); if (s) s.textContent = { nghe: opt.mode === 'duoi' ? 'Nói đè lên nào' : 'Nghe…', noi: 'Đến lượt bạn', lai: 'Giọng của bạn', '': on ? '' : far ? 'Đang dừng' : 'Bấm Bắt đầu, hoặc chạm vào chữ để xem nghĩa' }[p] || ''; };
    const gapBar = ms => { const g = $('#nG'); if (g && g.animate) g.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: ms, easing: 'linear' }); };
    const stop = () => { run++; on = false; C.Speech.stop(); A.mic.quit(); if (pl && pl.pauseVideo) try { pl.pauseVideo(); } catch (e) { /* chưa sẵn sàng */ } state(''); paint(); };
    // Phát câu k của video: nhảy tới mốc giờ, chờ tới mốc của câu sau
    const ytLine = (k, me, flow) => new Promise(res => { const a = L[k].t, b = Math.max(a + .4, L[k].e || (L[k + 1] ? L[k + 1].t : a + 6)); let t0 = Date.now(), seen = false; try { if (!(flow && Math.abs(pl.getCurrentTime() - a) < .7)) pl.seekTo(a, true); pl.setPlaybackRate(opt.rate); pl.playVideo(); } catch (e) { return res(null); } const h = setInterval(() => { if (!alive(me)) { clearInterval(h); return res(false); } const c = pl.getCurrentTime(); if (c >= a - .5 && c < b && pl.getPlayerState() === 1) { seen = true; t0 = Date.now(); } if (seen && c >= b - .04) { clearInterval(h); if (!(flow && k + 1 < L.length)) pl.pauseVideo(); res(true); } else if (Date.now() - t0 > 45000) { clearInterval(h); res(false); } }, 60); });
    async function go() {
      const me = ++run; on = true; far = 1; paint();
      for (; i < L.length; i++) {
        draw(1); for (let r = 0; r < opt.rep; r++) {
          state('nghe'); const t0 = performance.now(), flow = opt.mode === 'duoi' && opt.rep === 1; let ok = vid && pl ? await ytLine(i, me, flow) : await L[i].say(opt.rate); if (!alive(me)) return; if (ok === false) return stop(); if (ok === null) { await wait(1200 + L[i].zh.length * (en ? 75 : 260)); if (!alive(me)) return; }
          if (opt.mode === 'duoi') { if (!vid) await wait(260); if (!alive(me)) return; continue; }
          const ms = Math.round(Math.max(1400, (performance.now() - t0) * 1.3 * opt.gap + 500)); state('noi'); gapBar(ms);
          if (stream) { let c = null; try { c = await A.mic.record(() => alive(me) ? undefined : false, { stream, max: ms, wait: ms }); } catch (e) { stream = null; $('#nM').checked = false; A.toast(A.mic.why(e)); } if (!alive(me)) { if (c) URL.revokeObjectURL(c.url); return; } if (c && !c.quiet) { state('lai'); url = c.url; await K.url(url); URL.revokeObjectURL(url); url = ''; if (!alive(me)) return; } else if (c) URL.revokeObjectURL(c.url); }
          else await wait(ms); if (!alive(me)) return;
        }
      }
      finish();
    }
    function free() { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; }
    function finish() {
      A.spot.clear('nhai-' + id);
      run++; on = false; free(); if (pl && pl.destroy) try { pl.destroy(); } catch (e) { /* đã gỡ */ } pl = null; A.focus(false); A.onReturn = null; A.playSave(en ? 'en:nhai:' + id.slice(3) : 'nhai:' + id, 2); const xp = Math.min(40, 5 + L.length); A.addXP(xp); if (A.markDaily) A.markDaily('lesson'); A.party();
      view().innerHTML = `<a class="back" href="#${R0}">${icon('back')} Nhại theo</a><section class="step">${A.finish(true, `Nhại xong ${L.length} câu`, `Bạn nhận được <b>${xp} XP</b>. ${opt.hide ? 'Nghe không nhìn chữ mà theo kịp là giỏi lắm rồi.' : 'Lượt sau thử bật “Che chữ, chỉ nghe”.'}`)}${A.after(HREF, { again: 'nA', againT: 'Nhại lại', more: '<button type="button" class="btn" id="nA2">Nhại lại, che chữ</button>' })}</section>`; window.scrollTo(0, 0); A.enter(view(), 1);
      $('#nA').onclick = () => A.rerender(); $('#nA2').onclick = () => { C.local.set(OPT, JSON.stringify(Object.assign({}, opt, { hide: true }))); A.rerender(); };
    }
    view().onclick = ev => {
      if (ev.target.closest('#nP')) return on ? stop() : go(); const n = ev.target.closest('[data-n]'), t = ev.target.closest('[data-i]'), k = ev.target.closest('[data-k]');
      if (n || t) { const was = on, to = t ? +t.dataset.i : Math.max(0, Math.min(L.length - 1, i + +n.dataset.n)), d = to >= i ? 1 : -1; stop(); i = to; if (was || t) go(); else draw(d); if (t) window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      if (k) { opt[k.dataset.k] = k.dataset.k === 'rep' ? +k.dataset.v : k.dataset.v; paint(); return; }
      if (card.classList.contains('hid') && ev.target.closest('.nh-z')) card.classList.toggle('peek');
    };
    $('#nR').onchange = ev => { opt.rate = +ev.target.value; paint(); }; $('#nH').onchange = ev => { opt.hide = ev.target.checked; card.classList.remove('peek'); paint(); };
    const M = $('#nM'); if (M) M.onchange = async () => { if (!M.checked) return free(); stop(); try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); if (!card.isConnected) free(); } catch (e) { M.checked = false; A.toast(A.mic.why(e)); } };
    const off = () => { if (location.hash !== here) { free(); removeEventListener('hashchange', off); } }; addEventListener('hashchange', off);
    const key = ev => { if (location.hash !== here || !card.isConnected) return document.removeEventListener('keydown', key); if (ev.key === ' ' && !ev.target.closest('button,a,input,select,textarea,summary,[tabindex="0"]') && !$('.modal-wrap')) { ev.preventDefault(); $('#nP').click(); } }; document.addEventListener('keydown', key);
    const video = () => { const N = $('#ytN'); if (!vid || !N) return; const no = t => { pl = null; N.innerHTML = `<div class="notice warn">${t} <a href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener">Mở video trên YouTube</a>. Trong lúc đó bài này dùng giọng đọc của máy.</div>`; $('.nh-v').hidden = true; }; if (onClaude) return no('Bản trên claude.ai không mở được video YouTube. Hãy dùng trang web riêng.');
      yt().then(Y => { if (!card.isConnected) return; const P = new Y.Player('ytB', { videoId: vid, playerVars: { playsinline: 1, rel: 0, cc_load_policy: 0 }, events: { onReady: () => { pl = P; }, onError: e => no([101, 150].includes(e.data) ? 'Chủ video này không cho phát ở trang khác.' : 'Video này không mở được.') } }); }).catch(() => no('Không tải được trình phát YouTube, có thể do mất mạng hoặc bị chặn.')); };
    A.onReturn = () => { on = false; state(''); paint(); if (M && !stream) M.checked = false; // rời trang là micro đã tắt
      if (vid) { const h = $('.nh-v'); h.hidden = false; h.innerHTML = '<div id="ytB"></div>'; $('#ytN').innerHTML = ''; pl = null; video(); } addEventListener('hashchange', off); document.addEventListener('keydown', key); };
    draw(); paint(); video();
    if (own && !en) { A.withDict && ['load', 'whole'].forEach(k => window.Dict[k]().then(() => { if (card.isConnected && !on) draw(); }, () => { })); trans(); } else if (own) trans();
    // Dịch miễn phí bằng bộ dịch có sẵn trong Chrome trên máy tính; chữ không rời khỏi máy
    async function trans() {
      const box = $('#nTr'), T = window.Translator; if (!box) return; const pair = { sourceLanguage: en ? 'en' : 'zh-Hant', targetLanguage: 'vi' }; let st = ''; try { st = T ? await T.availability(pair) : ''; } catch (e) { /* không có */ } if (!box.isConnected || !st || st === 'unavailable') return;
      box.innerHTML = `<div class="notice">Bài này chưa có nghĩa. Chrome trên máy tính có thể dịch ngay trên máy, miễn phí. <button type="button" class="btn sm" id="nTB">Dịch cả bài</button> <span id="nTM" aria-live="polite"></span></div>`;
      $('#nTB').onclick = async ev => { ev.target.disabled = true; const say = t => { const m = $('#nTM'); if (m) m.textContent = t; }; try { say('Đang chuẩn bị bộ dịch…'); let seen = Date.now(); const tr = await Promise.race([T.create(Object.assign({ monitor: m => m.addEventListener('downloadprogress', e => { seen = Date.now(); say(`Đang tải bộ dịch ${Math.round(e.loaded * 100)}%`); }) }, pair)), new Promise((r, no) => { const h = setInterval(() => { if (Date.now() - seen > 60000) { clearInterval(h); no(new Error('slow')); } }, 2000); })]); for (let k = 0; k < L.length; k++) { L[k].vi = own.lines[k].vi = String(await tr.translate(L[k].zh)).slice(0, 400); if (!(k % 5)) say(`Đã dịch ${k + 1}/${L.length} câu`); } const all = mine(), me = all.find(v => v.id === own.id); if (me) { me.lines = own.lines; keep(all); } if (box.isConnected) { box.innerHTML = '<p class="small muted">Nghĩa do Chrome dịch máy, có chỗ chưa hay. Chạm vào từng chữ để xem nghĩa đúng trong từ điển.</p>'; if (!on) draw(); $$('#nL button').forEach((b, k) => { const s = document.createElement('small'); s.textContent = L[k].vi; b.append(s); }); } } catch (e) { say('Chưa tải được bộ dịch của Chrome. Cần Chrome bản mới trên máy tính, có mạng và còn trống vài GB ổ đĩa; lần đầu có thể lâu.'); ev.target.disabled = false; } };
    }
  };
})();

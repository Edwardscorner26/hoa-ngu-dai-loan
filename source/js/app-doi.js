/* Ngoài đời: đứng vào tình huống thật, nghe câu nói nhanh và nuốt chữ, đáp lại ngay. Nội dung ở data-doi.js, tiếng ở clip.js.
   Kết quả: S.state.play['doi:<tình huống>'] (1–3 sao; sao thứ ba chỉ có khi Chạy thật) và 'doi:gia', 'doi:nuot', 'doi:giong', 'doi:loa', 'doi:y', 'doi:cap' */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, D = window.DOI, K = A.clip, M = A.mic;
  const { $, $$ } = A; const view = () => $('#view'), icon = A.icon, SCN = D.scenes, wait = ms => new Promise(r => setTimeout(r, ms));
  const bestOf = id => (A.playOf('doi:' + id) || {}).best || 0, heard = () => K.groups().length > 0 || C.Speech.available();
  const CAT = [['', 'Tất cả'], ['an', 'Ăn uống'], ['viec', 'Việc cần làm'], ['truong', 'Trường, lab'], ['di', 'Đi lại, bạn bè']];
  const catOf = { arrive: 'viec', sim: 'viec', cvs: 'an', boba2: 'an', breakfast: 'an', noodle: 'an', hotpot: 'an', market: 'an', clinic: 'viec', phone: 'viec', rent: 'viec', office: 'viec', hair: 'viec', lab: 'truong', prof: 'truong', parts: 'truong', claim: 'truong', bank: 'viec', taxi2: 'di', bus: 'di', lift: 'di', invite: 'di' };
  // Tùy chọn: tiếng ồn 0 im, 1 vừa, 2 ồn; nói 0 chậm, 1 như thật
  const opt = (() => { let o = {}; try { o = JSON.parse(C.local.get('hn-doi')) || {}; } catch (e) { /* mặc định */ } return { n: o.n === undefined ? 1 : o.n, r: o.r === undefined ? 1 : o.r }; })();
  const keepOpt = () => C.local.set('hn-doi', JSON.stringify(opt)), LEVEL = [0, .5, 1.1];

  /* ---------- Chữ nói thật: chỗ dính chữ tô riêng ---------- */
  const real = (s, big) => `<span class="zh${big ? ' big' : ''}" lang="zh-Hant-TW">${s.split(/(\{[^}]+\})/).map(p => { const m = p.match(/^\{([^|]+)\|([^}]+)\}$/); return m ? `<span class="slur" title="nói dính"><ruby>${esc(m[1])}${C.rt(m[2])}</ruby></span>` : p ? C.ruby(p, { gloss: true }) : ''; }).join('')}</span>`;
  const you = zh => `https://youglish.com/pronounce/${encodeURIComponent(K.plain(zh).replace(/[。！？…，]/g, ''))}/chinese/tw`;
  const youLink = zh => `<a class="yg" href="${you(zh)}" target="_blank" rel="noopener">${icon('ear')} Nghe người thật nói</a>`;
  A.realZh = s => real(s, true);
  const NP = (s, x) => x.who || s.npc, roleOf = (s, x) => 'n:' + NP(s, x), PH = s => s.bg === 'phone';
  const sayN = (s, x, label, o) => A.sayClip(roleOf(s, x), x.s, label, Object.assign({ real: opt.r ? 1 : 0 }, PH(s) ? { phone: 1 } : {}, o));
  const sayY = (zh, label) => A.sayClip('y', zh, label), sayB = zh => A.sayClip('b', zh);
  const playN = (s, x) => K.play(K.key(roleOf(s, x), x.s), x.s, { real: !!opt.r, rate: opt.r ? 1 : .8, phone: PH(s) });

  // Nơi nghe người thật, đã mở thử từng địa chỉ (12/2026)
  const REAL = [['YouGlish, giọng Đài Loan', 'https://youglish.com/pronounce/%E4%B8%8D%E5%A5%BD%E6%84%8F%E6%80%9D/chinese/tw', 'gõ một câu, xem ngay đoạn video có người nói đúng câu đó. Trong khu này, bấm “Nghe người thật nói” ở từng câu.'], ['Learn Taiwanese Mandarin With Ben', 'https://podcasts.apple.com/podcast/id1867086235', 'podcast nói chậm, rõ, hợp với TOCFL Band B.'], ['Learn Taiwanese Mandarin', 'https://podcasts.apple.com/us/podcast/learn-taiwanese-mandarin/id1502494666', 'podcast toàn tiếng Hoa, từ khó được giải thích bằng từ dễ hơn.'], ['Talk Taiwanese Mandarin with Abby', 'https://podcasts.apple.com/us/podcast/talk-taiwanese-mandarin-with-abby/id1528159735', 'chuyện đời thường ở Đài Loan, tốc độ gần như thật, cho người từ trung cấp.']];

  /* ---------- Trang chính ---------- */
  const dayNo = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  const pairToday = () => D.pairs[(dayNo() * 7) % D.pairs.length];
  const pairHTML = (p, cls) => `<article class="pair${cls ? ' ' + cls : ''}"><div class="pr-b"><small>Sách dạy</small>${C.ruby ? `<span class="zh" lang="zh-Hant-TW">${C.ruby(p[1], { gloss: true })}</span>` : ''}${sayB(p[1])}</div><div class="pr-r"><small>Ngoài đời</small>${real(p[2], true)}${A.sayClip('r', p[2], '', { real: 1 })}</div><p class="pr-v"><b>${esc(p[3])}</b> ${esc(p[4]).replace(/([㐀-鿿][㐀-鿿，、… ]*)/g, '<span lang="zh-Hant-TW">$1</span>')}</p>${youLink(p[2])}</article>`;
  A.doiCard = () => { const n = dayNo(), SG = window.SIGNS, si = SG ? n * 7 % SG.length : 0; if (n % 2 && SG) return `<a class="doi-card" href="#doi-bien-${si}"><small>Gặp ngoài phố hôm nay</small><span class="dc">${A.sign(SG[si])}</span><small>Tấm này nghĩa là gì? Chạm để xem.</small>${icon('next')}</a>`; const p = pairToday(); return `<a class="doi-card" href="#doi"><small>Ngoài đời hôm nay</small><span class="dc"><s lang="zh-Hant-TW">${esc(p[1])}</s><b lang="zh-Hant-TW">${esc(K.plain(p[2]))}</b></span><small>${esc(p[3])}</small>${icon('next')}</a>`; };
  const card = s => { const b = bestOf(s.id); return `<a class="trip${b ? ' done' : ''}" href="#doi-${s.id}" data-cat="${catOf[s.id]}"><span class="tr-p">${A.scene(s.scene, 'still')}<span class="tr-c">${A.npc(s.npc)}</span></span><span class="tr-t"><span class="tr-z"><b lang="zh-Hant-TW">${s.zh}</b></span><strong>${esc(s.t)}</strong><small>${esc(s.goal)}</small>${b ? A.stars3(b) : ''}</span></a>`; };
  A.doiScene = card;
  const TILE = [['cuu', 'Khi nghe không kịp', 'Chín câu cứu nguy, ai mới sang cũng cần', '🙋'], ['loa', 'Loa thông báo', 'Tàu điện, bệnh viện, sân bay, tin nghỉ bão', '🚇'], ['so', 'Ghi lại con số', 'Số điện thoại, giờ hẹn, địa chỉ, số đo', '📝'], ['gia', 'Nghe giá nói tắt', '兩百一 là 201 hay 210?', '💵'], ['nuot', 'Nuốt chữ, dính chữ', 'jiàng, biào, niàng là gì?', '🗣️'], ['giong', 'Giọng Đài Loan', 'zh, ch, sh nghe như z, c, s', '👂'], ['y', 'Cùng chữ, khác ý', '好啊, 好喔, 好啦, 好吧', '🎯']];
  const MORE = [['mach', 'Dân lab nói gì', '洗板, 抽載, 炸掉: tiếng bên bàn đo', '🔌'], ['dai', 'Tiếng Đài, tiếng Nhật chen vào', '歹勢, 龜毛, 秀逗: từ điển tra không ra', '🏮']];
  const tile = x => `<a class="hub-card hc-r" href="#doi-${x[0]}">${A.picHTML(x[3])}<b>${x[1]}</b><span>${x[2].replace(/([㐀-鿿]+)/g, '<span lang="zh-Hant-TW">$1</span>')}</span>${bestOf(x[0]) ? A.stars3(bestOf(x[0])) : ''}</a>`;
  /* ---------- Tuần đầu ở Đài Loan: nối các phần của khu này thành một tuần có thứ tự ---------- */
  const weekAll = () => D.week.flatMap(w => w[3]), weekItem = id => {
    const s = SCN.find(x => x.id === id), c = window.CHATS && window.CHATS.chats.find(x => 'nhan-' + x.id === id), t = TILE.concat(MORE).find(x => x[0] === id);
    return s ? { t: s.t, zh: s.zh, k: 'Nghe và đáp', p: `<span class="tease-p">${A.scene(s.scene, 'still')}${A.npc(s.npc)}</span>` } : c ? { t: c.t, zh: c.zh, k: 'Tin nhắn', p: `<span class="wk-a">${c.who[0] === 'sms' ? icon('chat') : A.npc(c.who[0])}</span>` } : t ? { t: t[1], zh: '', k: MORE.includes(t) ? 'Từ và câu' : 'Tập tai', p: A.picHTML(t[3]) } : { t: 'Biển, nhãn, giấy dán', zh: '', k: 'Đọc chữ', p: A.picHTML('🏪') };
  };
  const weekNow = () => weekAll().find(id => !bestOf(id));
  A.doiItem = weekItem; A.doiEars = () => TILE.map(x => x[0]);
  // Đang theo tuần đầu (đã mở trang đó) thì phần kế tiếp là phần chưa xong kế tiếp trong tuần
  A.weekStep = id => { const l = weekAll(), i = l.indexOf(id); if (i < 0 || C.local.get('hn-tuan') !== '1') return null; const n = l.slice(i + 1).concat(l.slice(0, i)).find(x => !bestOf(x)); return n ? { r: 'doi-' + n, t: weekItem(n).t, k: 'Tuần đầu, phần kế' } : { r: 'doi-tuan', t: 'Xem lại cả tuần đầu', k: 'Bạn đã đi hết tuần đầu' }; };
  const weekCard = () => { const l = weekAll(), n = l.filter(bestOf).length, now = weekNow(); return `<a class="tease ra wk-c" href="#doi-tuan"><span class="tease-p">${A.scene('airport', 'still')}${A.npc('immig')}</span><span class="tease-t"><small>Sắp sang, hoặc mới sang</small><b>Tuần đầu ở Đài Loan</b><span>${n ? (now ? `Tới đâu rồi: ${n}/${l.length}. Tiếp theo: ${esc(weekItem(now).t)}` : 'Bạn đã đi hết tuần đầu. Giỏi lắm!') : `Từ cửa nhập cảnh tới nồi lẩu đầu tiên, ${l.length} phần ngắn theo đúng thứ tự bạn sẽ gặp`}</span></span>${icon('next')}</a>`; };
  function week() {
    C.local.set('hn-tuan', '1'); A.setLast('doi-tuan', 'Tuần đầu ở Đài Loan'); const l = weekAll(), n = l.filter(bestOf).length, now = weekNow();
    view().innerHTML = `<a class="back" href="#doi">${icon('back')} Ngoài đời</a><h1>Tuần đầu ở Đài Loan</h1><p class="lead">Mỗi ngày vài phần ngắn, đúng thứ tự bạn sẽ gặp khi vừa đặt chân tới. Học trước một lượt, sang tới nơi sẽ thấy quen tai.</p>
      <div class="wk-top"><span class="meter"><i style="width:${n / l.length * 100}%"></i></span><b>${n}/${l.length}</b>${now ? `<a class="btn primary" href="#doi-${now}">${n ? 'Học tiếp' : 'Bắt đầu'}: ${esc(weekItem(now).t)}</a>` : ''}</div>
      <ol class="wk">${D.week.map(w => { const d = w[3].filter(bestOf).length; return `<li class="${d === w[3].length ? 'done' : w[3].includes(now) ? 'cur' : ''}"><div class="wk-h"><small>${w[0]}</small><h2>${w[1]}</h2><p>${w[2]}</p></div><div class="wk-l">${w[3].map(id => { const x = weekItem(id), b = bestOf(id); return `<a class="wk-i${b ? ' ok' : ''}" href="#doi-${id}">${x.p}<span><small>${x.k}</small><b>${esc(x.t)}</b></span>${b ? A.stars3(b) : icon('next')}</a>`; }).join('')}</div></li>`; }).join('')}</ol>`;
  }
  A.routes.doi = () => {
    const n = SCN.filter(s => bestOf(s.id)).length; let cat = '';
    view().innerHTML = `<h1>Ngoài đời</h1><p class="lead">Trong sách, câu nào cũng đủ chữ và nói chậm. Ra quầy thì chỉ còn ba chữ, nhanh gấp rưỡi. Khu này tập cho tai và miệng quen với tiếng Hoa thật ở Đài Loan.</p>
      <div class="jump">${[['jT', 'Tình huống'], ['jD', 'Đọc chữ ngoài đời'], ['jN', 'Tập tai'], ['jC', 'Từ và câu']].map(x => `<button type="button" class="chip-btn" data-j="${x[0]}">${x[1]}</button>`).join('')}</div>
      <section class="block"><h2>Câu hôm nay</h2>${pairHTML(pairToday())}</section>
      ${weekCard()}
      <section class="block" id="jT"><div class="row gap wrap between"><h2>Đứng vào tình huống <small class="muted">${n}/${SCN.length}</small></h2><div class="segc doi-cat" role="group" aria-label="Lọc tình huống">${CAT.map((c, i) => `<button type="button" data-c="${c[0]}" class="${i ? '' : 'on'}" aria-pressed="${!i}">${c[1]}</button>`).join('')}</div></div><div class="trips" id="dList">${SCN.map(card).join('')}</div></section>
      <section class="block" id="jD"><h2>Đọc chữ ngoài đời</h2>${A.doiRead()}</section>
      <section class="block" id="jN"><h2>Tập tai</h2><div class="hub">${TILE.map(tile).join('')}</div></section>
      <section class="block" id="jC"><h2>Từ và câu ngoài sách</h2><div class="hub"><a class="hub-card hc-r" href="#doi-cap">${A.picHTML('📚')}<b>Sách dạy, ngoài đời</b><span>${D.pairs.length} cặp câu, kèm đố nhanh</span></a><a class="hub-card hc-r" href="#doi-chu">${A.picHTML('🧩')}<b>Chữ nhỏ mà đắt</b><span>${D.bits.length} tiếng đệm người ta nói cả ngày</span></a>${MORE.map(tile).join('')}</div></section>
      <p class="muted small">Vì sao có khu này: trong kho hội thoại của Viện Academia Sinica, người Đài Loan cứ khoảng tám từ lại chen một tiếng đệm như <span lang="zh-Hant-TW">啊, 對, 然後</span> (<a href="https://aclanthology.org/O13-2001.pdf" target="_blank" rel="noopener">Tseng, 2013</a>). ${K.groups().length ? 'Tiếng nói trong khu này là giọng tổng hợp kiểu Đài Loan (mô hình BreezyVoice của MediaTek Research), không phải người thật. ' : ''}Câu chữ viết riêng cho trang.</p>
      <section class="panel"><h2>Nghe người Đài Loan nói thật</h2><p>Tập ở đây rồi thì ra nghe người thật. Mấy nơi này miễn phí, nói giọng Đài Loan:</p><ul>${REAL.map(x => `<li><a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>: ${x[2]}</li>`).join('')}<li><a href="#rec">Bản ghi âm của chính bạn</a>: buổi họp lab, giờ học. Trang chép lời, dịch từng câu, rồi bạn nghe lại đúng giọng người mình gặp mỗi ngày.</li></ul></section>`;
    view().onclick = ev => { const j = ev.target.closest('[data-j]'); if (j) { $('#' + j.dataset.j).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); return; } const b = ev.target.closest('[data-c]'); if (!b) return; cat = b.dataset.c; $$('[data-c]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); $$('#dList .trip').forEach(x => { x.hidden = !!cat && x.dataset.cat !== cat; }); };
  };
  A.routes['doi-x'] = id => { const f = { tuan: week, loa, cuu: rescue, gia: price, nuot: slur, giong: accent, y: mood, cap: pairs, chu: bits }[id]; if (f) return f(); if (A.doiMore && A.doiMore(id)) return; const s = SCN.find(x => x.id === id); if (!s) return A.go('doi'); A.setLast('doi-' + id, 'Ngoài đời: ' + s.t); start(s); };

  /* ---------- Trước khi vào tình huống ---------- */
  const seg = (k, l, cur) => `<div class="segc" role="group">${l.map((t, i) => `<button type="button" data-o="${k}" data-v="${i}" class="${i === cur ? 'on' : ''}" aria-pressed="${i === cur}">${t}</button>`).join('')}</div>`;
  // Đi tiếp từ cuối tình huống trước thì vào thẳng đúng kiểu tập vừa làm, khỏi chọn lại
  let auto = null; const MODE = { drill: s => drill(s), live: s => live(s), all: s => overhear(s) }, wireMode = s => { view().onclick = ev => { const m = ev.target.closest('[data-m]'); if (m && MODE[m.dataset.m]) MODE[m.dataset.m](s); }; };
  const wireOpt = root => root.addEventListener('click', ev => { const b = ev.target.closest('[data-o][data-v]'); if (!b || !b.closest('.segc')) return; opt[b.dataset.o] = +b.dataset.v; keepOpt(); $$(`[data-o="${b.dataset.o}"][data-v]`, root).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); });
  const stage = (s, who) => `<div class="stg-p">${A.scene(s.scene)}<div class="stg-b" id="sB">${A.bear('tea')}</div><div class="stg-n" id="sN">${A.npc(who || s.npc)}</div></div>`;
  const goSame = m => { const b = $('.aft-n'), id = b && (b.getAttribute('href') || '').slice(5); if (b && SCN.some(x => x.id === id)) b.onclick = () => { auto = { id, m }; }; };
  function start(s) {
    K.load(s.id); const b = bestOf(s.id); if (auto && auto.id === s.id) { const m = auto.m; auto = null; return MODE[m](s); } auto = null;
    view().innerHTML = `<div class="lesson-head"><a class="back" href="#doi">${icon('back')} Ngoài đời</a><div class="tr-h"><b lang="zh-Hant-TW">${s.zh}</b></div></div>
      <section class="stage doi-go">${stage(s)}<div class="stg-s"><h2>${esc(s.t)}</h2><p>${esc(s.goal)}.</p>${b ? `<p>${A.stars3(b)}</p>` : ''}
        <div class="stack"><button type="button" class="btn primary" data-m="drill">Tập từng câu</button><button type="button" class="btn" data-m="all">Đứng cạnh nghe cả đoạn</button><button type="button" class="btn" data-m="live">Chạy thật, không chữ, đáp ngay</button></div>
        <div class="doi-opt"><span>Tiếng ồn</span>${seg('n', ['Im', 'Vừa', 'Ồn'], opt.n)}<span>Họ nói</span>${seg('r', ['Chậm', 'Như thật'], opt.r)}</div>
        <p class="muted small">Sao thứ ba chỉ có khi Chạy thật. ${M.canRec() ? 'Giọng bạn chỉ ghi tạm trong trang, không gửi đi đâu.' : ''}</p></div></section>
      <details class="panel"><summary>Xem trước ${s.l.length} câu sẽ nghe</summary><div class="ex-list">${s.l.map(x => `<div class="ex-row"><div class="ex-main">${real(x.s)}${A.tr(x.v)}</div><div class="ex-act">${sayN(s, x)}</div></div>`).join('')}</div></details>`;
    wireMode(s); wireOpt(view());
  }
  const head = (s, id) => `<div class="lesson-head"><a class="back" href="#doi-${s.id}" id="dX">${icon('back')} Thoát</a><div class="tr-h"><b lang="zh-Hant-TW">${s.zh}</b> ${esc(s.t)}</div></div><span class="meter" id="tM"><i></i></span>`;
  const noise = s => A.noise.start(s.bg, LEVEL[opt.n]);
  const quit = () => { A.noise.stop(); M.quit(); K.halt(); };
  addEventListener('hashchange', quit);

  /* ---------- Nút nói, dùng chung ---------- */
  const micBtn = t => `<div class="spk-c"><button type="button" class="rec-b" id="spR" aria-pressed="false">${icon('mic')}<span>${t || 'Bấm rồi nói'}</span></button><div class="spk-m" hidden><i></i></div></div>`;
  const micOn = (box, on) => { const b = $('#spR', box); if (b) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'Đang nghe… bấm để dừng' : 'Bấm rồi nói'; } const m = $('.spk-m', box); if (m) m.hidden = !on; A.noise.duck(on); };
  const level = box => v => { if (!box.isConnected) return false; const m = $('.spk-m i', box); if (m) m.style.transform = `scaleX(${Math.max(.04, v)})`; };

  /* ---------- Đứng cạnh nghe cả đoạn: nghe trước, chữ hiện sau từng câu ---------- */
  const talkRow = (s, x, y) => y ? `<div class="bub y"><div class="bub-z"><span class="zh" lang="zh-Hant-TW">${C.ruby(x.y[0][0], { gloss: true })}</span> ${sayY(x.y[0][0])}</div>${A.tr(x.y[0][1])}</div>` : `<div class="bub n"><div class="bub-z">${real(x.s)} ${sayN(s, x)}</div>${A.tr(x.v)}</div>`;
  function overhear(s) {
    const its = s.l.flatMap(x => [[x, 0], [x, 1]]); let i = 0, run = 0, on = false; A.focus(true); K.load(s.id);
    view().innerHTML = `${head(s)}<section class="stage doi ov">${stage(s, NP(s, s.l[0]))}<div class="stg-s"><p class="ask">Cứ nghe đã. Chữ hiện ra sau từng câu.</p><div class="wave" id="wv" aria-hidden="true">${'<i></i>'.repeat(9)}</div><ol class="over" id="oL" aria-live="polite"></ol><div class="stg-x" id="oB"></div></div></section>`; window.scrollTo(0, 0);
    const list = $('#oL'), here = me => me === run && list.isConnected;
    const bar = () => { $('#oB').innerHTML = `<button type="button" class="btn" data-h="back" ${i ? '' : 'disabled'}>Câu trước</button><button type="button" class="btn primary" data-h="go">${on ? 'Dừng' : 'Nghe tiếp'}</button>`; $('#wv').classList.toggle('on', on); };
    const stop = () => { run++; on = false; A.noise.stop(); K.halt(); bar(); };
    const show = ([x, y]) => { const li = document.createElement('li'); li.innerHTML = talkRow(s, x, y); list.append(li); A.enter(li, 1); li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    async function go() {
      const me = ++run; on = true; noise(s); bar();
      while (i < its.length) {
        const [x, y] = its[i]; $('#tM i').style.width = i / its.length * 100 + '%'; $('#sN').innerHTML = A.npc(NP(s, x), y ? '' : 'happy'); $('#sN').classList.toggle('dim', !!y); $('#sB').classList.toggle('dim', !y);
        if (heard()) { const ok = y ? await K.play(K.key('y', x.y[0][0]), x.y[0][0], { real: !!opt.r, rate: opt.r ? 1 : .8 }) : await playN(s, x); if (!here(me)) return; if (ok === false) return stop(); show(its[i]); if (ok === null) { await wait(1800); if (!here(me)) return; } } else { show(its[i]); await wait(2200); if (!here(me)) return; }
        i++; bar(); await wait(y ? 700 : 380); if (!here(me)) return;
      }
      quit(); A.focus(false); A.addXP(5); const nx = SCN[(SCN.indexOf(s) + 1) % SCN.length];
      view().innerHTML = `<a class="back" href="#doi-${s.id}" id="oX">${icon('back')} ${esc(s.t)}</a><section class="step">${A.finish(true, 'Nghe xong cả cuộc nói chuyện', 'Giờ thử đứng vào chỗ người khách.')}${A.after('doi-' + s.id, { next: { r: 'doi-' + nx.id, t: nx.t, k: 'Nghe tiếp' }, more: '<button type="button" class="btn" data-m="drill">Tập từng câu</button><button type="button" class="btn" data-m="all">Nghe lại</button>' })}</section><ol class="over">${its.map(t => `<li>${talkRow(s, t[0], t[1])}</li>`).join('')}</ol>`; window.scrollTo(0, 0); A.enter(view(), 1); wireMode(s); $('.aft-n').onclick = () => { auto = { id: nx.id, m: 'all' }; }; $('#oX').onclick = ev => { ev.preventDefault(); A.rerender(); };
    }
    $('#dX').onclick = ev => { ev.preventDefault(); run++; quit(); A.rerender(); };
    $('#oB').onclick = ev => { const b = ev.target.closest('[data-h]'); if (!b) return; if (b.dataset.h === 'go') return on ? stop() : go(); run++; K.halt(); i--; if (list.lastElementChild) list.lastElementChild.remove(); go(); };
    A.onReturn = () => { run++; on = false; bar(); }; // vừa tra từ rồi quay lại: đứng yên ở câu đang nghe, bấm “Nghe tiếp” là chạy
    bar(); go();
  }

  /* ---------- Tập từng câu ---------- */
  function drill(s) {
    let i = 0, ok = 0, flow = 0, url = ''; const L = s.l; A.focus(true); K.load(s.id);
    view().innerHTML = `${head(s)}<section class="stage doi">${stage(s, NP(s, L[0]))}<div class="stg-s" id="sS" aria-live="polite"></div></section>`; noise(s);
    A.onReturn = () => noise(s); const box = $('#sS'), drop = () => { if (url) { K.halt(); URL.revokeObjectURL(url); } url = ''; };
    $('#dX').onclick = ev => { ev.preventDefault(); quit(); drop(); A.rerender(); };
    const mood = (x, m) => { $('#sN').innerHTML = A.npc(NP(s, x), m || ''); }, turn = you => { $('#sN').classList.toggle('dim', you); $('#sB').classList.toggle('dim', !you); };
    const mine = () => url ? K.url(url) : Promise.resolve();
    // Bước 1: nghe, chọn ý
    function hear() {
      const x = L[i], ops = C.shuffle([x.v].concat(x.w)); let first = true; $('#tM i').style.width = i / L.length * 100 + '%'; mood(x); turn(false); drop();
      box.innerHTML = `<p class="ask">Họ vừa nói gì?</p>${heard() ? '' : `<p class="center-t">${real(x.s, true)}</p><p class="small muted center-t">Máy này chưa phát được tiếng nên câu được viết ra.</p>`}<div class="wave" id="wv" aria-hidden="true">${'<i></i>'.repeat(9)}</div><div class="row gap wrap center">${sayN(s, x, 'Nghe lại')}${sayN(s, x, 'Chậm', { slow: 1, real: 0 })}</div><div class="picks one">${ops.map((o, n) => `<button type="button" class="pk" data-n="${n}"><span>${esc(o)}</span></button>`).join('')}</div><div class="hx"></div>`;
      A.enter(box, 1); A.hold(); setTimeout(() => { const w = $('#wv'); if (!w || !box.isConnected || L[i] !== x) return; w.classList.add('on'); playN(s, x).then(() => w.classList.remove('on')); }, i ? 380 : 900);
      box.onclick = ev => { const b = ev.target.closest('.pk'); if (!b || b.disabled) return; const good = ops[+b.dataset.n] === x.v; if (!good) { first = false; b.disabled = true; b.classList.add('no'); $('.hx', box).innerHTML = `<p class="hm"><span>Chưa đúng. Nghe lại, chỉ cần bắt chữ ${x.k.map(k => `<b lang="zh-Hant-TW">${k}</b>`).join(', ')}.</span></p>`; mood(x, 'sad'); playN(s, x); return; } if (first) { ok++; A.addXP(4, box); } mood(x, 'happy'); reveal(x); };
    }
    // Nghe ra rồi: xem câu thật, câu sách, chữ cần bắt
    function reveal(x) {
      const N = A.NPC[NP(s, x)] || {}; C.Speech.stop();
      box.innerHTML = `<div class="bub n"><p class="who"><b lang="zh-Hant-TW">${N.n || ''}</b> ${esc(N.vi || '')}</p><div class="bub-z">${real(x.s)} ${sayN(s, x)}</div>${A.tr(x.v)}</div>
        <div class="book"><small>Sách dạy</small><span class="zh" lang="zh-Hant-TW">${C.ruby(x.b, { gloss: true })}</span>${sayB(x.b)}</div>
        <p class="keys"><span>Chỉ cần bắt:</span>${x.k.map(k => `<b lang="zh-Hant-TW">${k}</b> ${A.py(C.pinyinOf(k))}`).join(' ')}</p>${x.n ? `<p class="d-note">${esc(x.n).replace(/([㐀-鿿][㐀-鿿，、… ]*)/g, '<span lang="zh-Hant-TW">$1</span>')}</p>` : ''}
        <div class="stg-x"><button type="button" class="btn primary" id="sX">Đáp lại ${icon('next')}</button></div>`; A.enter(box, 1); const b = $('#sX'); b.onclick = () => reply(x); b.focus({ preventScroll: true }); box.onclick = null;
    }
    // Bước 2: đáp
    function reply(x) {
      let busy = false; turn(true); C.Speech.stop(); const at = i, can = M.canRec() || M.ai();
      box.innerHTML = `<div class="ctx">${real(x.s)} <span class="muted tr">${esc(x.v)}</span></div><p class="ask">Bạn đáp sao? Nói ngay, đừng dịch trong đầu.</p>${can ? micBtn() : ''}<div class="hx"></div><div class="stg-x"><button type="button" class="btn ghost" id="sA">Xem người ta đáp thế nào</button></div>`; A.enter(box, 1);
      const answers = (top, best) => { const h = $('.hx', box); const c = $('.spk-c', box); if (c) c.hidden = true; const g = $('#sA'); if (g) g.parentElement.remove(); h.innerHTML = `${top || ''}<div class="ans">${x.y.map((y, n) => `<div class="ans-i${best === n ? ' hit' : ''}"><div>${C.ruby ? `<span class="zh" lang="zh-Hant-TW">${C.ruby(y[0], { gloss: true })}</span>` : ''}${A.tr(y[1])}</div>${sayY(y[0])}</div>`).join('')}</div>${url ? `<div class="row gap wrap center"><button type="button" class="btn sm" id="spP">${icon('play')} Nghe lại tôi</button><button type="button" class="btn sm" id="spA">Nói lại</button></div>` : can ? `<div class="row gap wrap center"><button type="button" class="btn sm" id="spA">${icon('mic')} Nói thử</button></div>` : ''}<p class="ask center-t">Câu này bạn đáp ra sao?</p><div class="picks f3">${[['😢', 'Chưa ra'], ['😌', 'Ấp úng'], ['😄', 'Trôi chảy']].map((f, n) => `<button type="button" class="pk" data-r="${n}">${A.picHTML(f[0])}<b>${f[1]}</b></button>`).join('')}</div>`; A.hold(); A.reveal(h); };
      async function talk() {
        if (busy) { M.stop(); return; } busy = true; drop(); const c = $('.spk-c', box); if (c) c.hidden = false; $('.hx', box).innerHTML = ''; micOn(box, true);
        try {
          if (M.ai()) { const got = await M.listen(level(box)); if (!box.isConnected || at !== i) return; micOn(box, false); busy = false; if (!got) return; let best = { pct: -1 }; x.y.forEach((y, n) => got.forEach(t => { const r = A.hearScore(y[0], t); if (r.pct > best.pct) best = { pct: r.pct, n, t }; })); answers(`<p class="small center-t">Máy nghe được: <b lang="zh-Hant-TW">${esc(best.t || got[0])}</b>${best.pct >= 60 ? '. Hợp lắm!' : '. Đáp khác mẫu cũng không sao, miễn đúng ý.'}</p>`, best.pct >= 60 ? best.n : -1); return; }
          const r = await M.record(level(box)); if (!box.isConnected || at !== i) { if (r) URL.revokeObjectURL(r.url); return; } micOn(box, false); busy = false; if (!r) return; url = r.url; answers(r.quiet ? '<p class="small center-t">Hầu như không nghe thấy tiếng bạn. Nói to hơn nhé.</p>' : ''); mine();
        } catch (e) { busy = false; if (!box.isConnected) return; micOn(box, false); answers(`<div class="notice warn">${esc(M.why(e))}</div>`); }
      }
      box.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; if (b.id === 'spR' || b.id === 'spA') talk(); else if (b.id === 'sA') answers(); else if (b.id === 'spP') mine(); else if (b.dataset.r) { flow += +b.dataset.r; if (+b.dataset.r) A.addXP(+b.dataset.r * 2, box); M.quit(); drop(); if (++i < L.length) hear(); else end(); } };
    }
    function end() {
      quit(); drop(); A.focus(false); const p = (ok / L.length + flow / (2 * L.length)) / 2, st = p >= .6 ? 2 : 1, first = A.playSave('doi:' + s.id, st), xp = first ? 20 : 5; A.addXP(xp); if (A.markDaily) A.markDaily('lesson'); if (p >= .6) A.party();
      view().innerHTML = `<a class="back" href="#doi">${icon('back')} Ngoài đời</a><section class="step">${A.finish(p >= .6, `Nghe ra ${ok}/${L.length} câu ngay lần đầu`, p >= .6 ? 'Giờ thử Chạy thật: không chữ, có tiếng ồn, họ không đợi bạn.' : 'Nghe thêm một lượt nữa, tai sẽ quen rất nhanh.')}${A.after('doi-' + s.id, { more: '<button type="button" class="btn" data-m="live">Chạy thật</button><button type="button" class="btn" data-m="drill">Tập lại</button>' })}</section>`; window.scrollTo(0, 0); A.enter(view(), 1);
      wireMode(s); goSame('drill');
    }
    hear();
  }

  /* ---------- Chạy thật ---------- */
  async function live(s) {
    const L = s.l, rec = [], redo = [], ASK = D.cuu[0][0]; let stream = null, gone = false; A.focus(true); K.load(s.id); K.load('cuu');
    view().innerHTML = `${head(s)}<section class="stage doi">${stage(s, NP(s, L[0]))}<div class="stg-s live" id="sS" aria-live="assertive"></div></section>`; const box = $('#sS'), on = () => !gone && box.isConnected;
    const over = () => { gone = true; quit(); if (stream) stream.getTracks().forEach(t => t.stop()); }; $('#dX').onclick = ev => { ev.preventDefault(); over(); A.rerender(); };
    if (M.canRec()) { box.innerHTML = '<p class="lv-big">Chuẩn bị…</p><p class="muted center-t">Trình duyệt hỏi thì bấm cho phép dùng micro.</p><div class="row gap center"><button type="button" class="btn" id="lvM">Tập không cần micro</button></div>';
      // hộp hỏi quyền có thể bị che hoặc không hiện (trình duyệt trong Zalo, LINE): bấm nút là đi tiếp, micro mở muộn thì tắt ngay
      let skip = false; const ask = navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(m => { if (skip) { m.getTracks().forEach(t => t.stop()); return null; } return m; }, () => null);
      stream = await Promise.race([ask, new Promise(r => { $('#lvM').onclick = () => { skip = true; r(null); }; })]); if (!on()) { if (stream) stream.getTracks().forEach(t => t.stop()); return; } }
    noise(s); for (const n of [3, 2, 1]) { box.innerHTML = `<p class="lv-big n">${n}</p>`; await wait(600); if (!on()) return over(); }
    for (let i = 0; i < L.length; i++) {
      const x = L[i]; let more = false; $('#tM i').style.width = i / L.length * 100 + '%'; $('#sN').innerHTML = A.npc(NP(s, x), 'happy'); $('#sN').classList.remove('dim'); $('#sB').classList.add('dim');
      box.innerHTML = `<p class="lv-big">${redo[i] ? 'Họ nói lại…' : 'Nghe…'}</p>${heard() ? '' : `<p>${real(x.s, true)}</p>`}<div class="wave on" aria-hidden="true">${'<i></i>'.repeat(9)}</div>`; if (heard()) await (redo[i] ? K.play(K.key(roleOf(s, x), x.s), x.s, { rate: .8, phone: PH(s) }) : playN(s, x)); else await wait(1800); if (!on()) return over(); $('#sN').innerHTML = A.npc(NP(s, x)); $('#sN').classList.add('dim'); $('#sB').classList.remove('dim');
      box.innerHTML = `<p class="lv-big go">Tới lượt bạn!</p>${stream ? '<div class="spk-c"><div class="spk-m"><i></i></div></div>' : '<div class="count"><i></i></div>'}<div class="row gap center"><button type="button" class="btn primary" id="lvN">${stream ? 'Nói xong' : 'Tôi nói rồi'}</button>${redo[i] ? '' : '<button type="button" class="btn" id="lvQ">Chưa nghe kịp</button>'}</div>`; const askAgain = fn => { const q = $('#lvQ'); if (q) q.onclick = () => { more = true; fn(); }; };
      if (stream) { A.noise.duck(true); $('#lvN').onclick = () => M.stop(); askAgain(() => M.stop()); let r = null; try { r = await M.record(level(box), { stream, wait: 4500, max: 8000 }); } catch (e) { r = null; } A.noise.duck(false); if (!on()) { if (r) URL.revokeObjectURL(r.url); return over(); } if (more) { if (r) URL.revokeObjectURL(r.url); } else rec[i] = r; }
      else { await new Promise(res => { const t = setTimeout(res, 6000); $('#lvN').onclick = () => { clearTimeout(t); res(); }; askAgain(() => { clearTimeout(t); res(); }); }); if (!on()) return over(); }
      if (more) { // xin nói lại: nói câu cứu nguy, rồi nghe lại chậm hơn
        redo[i] = 1; box.innerHTML = `<p class="lv-big">Hỏi lại nào</p><p class="center-t"><span class="zh big" lang="zh-Hant-TW">${C.ruby(ASK)}</span></p><p class="muted center-t">Nói to theo câu này.</p>`; if (heard()) await K.play(K.key('y', ASK), ASK, {}); else await wait(1500); await wait(900); if (!on()) return over(); i--; continue;
      }
      await wait(250); if (!on()) return over();
    }
    if (stream) stream.getTracks().forEach(t => t.stop()); quit(); report(s, rec, !!stream, redo);
  }
  function report(s, rec, had, redo) {
    A.focus(false); const L = s.l, got = L.map((x, i) => had ? !!(rec[i] && !rec[i].quiet) : true); let run = 0; const urls = rec.filter(Boolean).map(r => r.url), my = i => rec[i] && !rec[i].quiet ? rec[i].url : '';
    view().innerHTML = `<div class="lesson-head"><a class="back" href="#doi-${s.id}" id="rB">${icon('back')} ${esc(s.t)}</a></div><section class="step"><h2>Nghe lại cả cuộc nói chuyện</h2><p>Chạm “Kịp” hoặc “Chưa kịp” cho từng câu. Cứ thật lòng, chỉ mình bạn thấy.</p>${had ? `<button type="button" class="btn primary" id="rA">${icon('play')} Phát từ đầu đến cuối</button>` : ''}
      <ol class="talk">${L.map((x, i) => `<li><div class="bub n"><div class="bub-z">${real(x.s)} ${sayN(s, x)}</div>${A.tr(x.v)}</div><div class="bub y"><p class="who">${my(i) ? `<button type="button" class="btn sm" data-my="${i}">${icon('play')} Bạn đã nói</button>` : had ? 'Bạn im lặng ở câu này' : 'Lượt của bạn'}${redo[i] ? ' <small class="muted">Có xin nói lại: ngoài đời ai cũng làm vậy.</small>' : ''}</p><div class="bub-z"><small class="muted">Người ta hay đáp:</small> <span class="zh" lang="zh-Hant-TW">${C.ruby(x.y[0][0], { gloss: true })}</span> ${sayY(x.y[0][0])}</div></div><div class="segc" role="group"><button type="button" data-g="${i}" data-v="1" class="${got[i] ? 'on' : ''}">Kịp</button><button type="button" data-g="${i}" data-v="0" class="${got[i] ? '' : 'on'}">Chưa kịp</button></div></li>`).join('')}</ol>
      <div class="stg-x"><button type="button" class="btn primary" id="rE">Xong ${icon('next')}</button></div></section>`; window.scrollTo(0, 0); A.enter(view(), 1); $('#rB').onclick = ev => { ev.preventDefault(); clean(); A.rerender(); };
    const clean = () => { run++; K.halt(); urls.forEach(u => URL.revokeObjectURL(u)); removeEventListener('hashchange', clean); }; addEventListener('hashchange', clean);
    view().onclick = async ev => {
      const g = ev.target.closest('[data-g]'), m = ev.target.closest('[data-my]'); if (g && g.dataset.v !== undefined) { got[+g.dataset.g] = g.dataset.v === '1'; $$(`[data-g="${g.dataset.g}"]`).forEach(b => b.classList.toggle('on', b === g)); } if (m) { run++; K.url(my(+m.dataset.my)); }
      if (ev.target.closest('#rA')) { const me = ++run, li = $$('.talk li'); for (let i = 0; i < L.length; i++) { li.forEach((z, n) => z.classList.toggle('now', n === i)); li[i].scrollIntoView({ block: 'center', behavior: 'smooth' }); await playN(s, L[i]); if (me !== run) break; if (my(i)) await K.url(my(i)); else await wait(700); if (me !== run) break; } li.forEach(z => z.classList.remove('now')); }
      if (ev.target.closest('#rE')) { clean(); const p = got.filter(Boolean).length / L.length, st = p >= .8 ? 3 : p >= .5 ? 2 : 1; A.playSave('doi:' + s.id, st); A.addXP(25); if (A.markDaily) A.markDaily('lesson'); if (p >= .8) A.party(); view().innerHTML = `<a class="back" href="#doi">${icon('back')} Ngoài đời</a><section class="step"><div class="big-stars center-t">${'★'.repeat(st)}<span class="off">${'★'.repeat(3 - st)}</span></div>${A.finish(p >= .5, `Kịp ${got.filter(Boolean).length}/${L.length} lượt`, p >= .8 ? 'Ra quầy thật được rồi đấy!' : 'Câu nào chưa kịp, tập lại câu đó vài lần rồi chạy tiếp.')}${A.after('doi-' + s.id, { again: 'rT' })}</section>`; window.scrollTo(0, 0); A.enter(view(), 1); $('#rT').onclick = () => A.rerender(); view().onclick = null; }
    };
  }

  /* ---------- Tập tai ---------- */
  const some = (l, n) => C.shuffle(l).slice(0, n), btns = (role, s, o) => `<div class="row gap wrap center">${A.sayClip(role, s, 'Nghe lại', Object.assign({ real: 1 }, o))}${A.sayClip(role, s, 'Chậm', { slow: 1 })}</div>`;
  function ear(id, title, intro, make) { // intro: phần giảng trước khi đố
    K.load({ loa: 'loa', cuu: 'cuu' }[id] || 'tai'); if (!heard()) { view().innerHTML = `<a class="back" href="#doi">${icon('back')} Ngoài đời</a><div class="notice warn">Máy này chưa có giọng đọc và chưa tải được tiếng thu sẵn. Kiểm tra mạng rồi thử lại.</div>`; return; } A.setLast('doi-' + id, 'Tập tai: ' + title);
    view().innerHTML = `<a class="back" href="#doi">${icon('back')} Ngoài đời</a><section class="step"><h2>${title}</h2>${intro}<div class="stg-x"><button type="button" class="btn primary" id="eG">Đố tai ${icon('next')}</button></div></section>`;
    $('#eG').onclick = () => {
      A.focus(true); const qs = make(); view().innerHTML = `<div class="lesson-head"><a class="back" href="#doi-${id}" id="eX">${icon('back')} Thoát</a><div><b>${title}</b></div></div><section class="step bs" id="bS"></section>`; window.scrollTo(0, 0); $('#eX').onclick = ev => { ev.preventDefault(); A.rerender(); };
      A.quickQuiz($('#bS'), qs, (ok, all) => { A.focus(false); const st = ok >= all * .9 ? 3 : ok >= all * .7 ? 2 : 1; A.playSave('doi:' + id, st); A.addXP(ok * 3 + 5); if (A.markDaily) A.markDaily('game'); if (st > 1) A.party(); view().innerHTML = `<a class="back" href="#doi">${icon('back')} Ngoài đời</a><section class="step"><div class="big-stars center-t">${'★'.repeat(st)}<span class="off">${'★'.repeat(3 - st)}</span></div>${A.finish(st > 1, `Nghe đúng ${ok}/${all}`, st === 3 ? 'Tai này ra chợ được rồi.' : 'Mỗi ngày một lượt, tai quen nhanh lắm.')}${A.after('doi-' + id, { again: 'eA' })}</section>`; window.scrollTo(0, 0); A.enter(view(), 1); $('#eA').onclick = () => A.rerender(); });
    };
  }
  const vnd = n => n.toLocaleString('vi-VN') + ' đồng';
  // Giá dễ nghe nhầm: đổi chỗ số, thừa hoặc thiếu một số không, 4 với 14 với 40
  const mixUp = v => { const s = String(v), out = new Set(), add = x => { if (x > 0 && x !== v && Number.isInteger(x)) out.add(x); }, a = +s[0]; if (v < 100) { add(+s.split('').reverse().join('')); add(a * 10); add(10 + (v % 10)); add(40 + (v % 10)); add(v + 10); } else if (v < 1000) { const t = Math.floor(v / 10) % 10, u = v % 10; if (u) { add(a * 100 + u * 10); add(a * 100 + 10 + u); add(a * 1000 + u * 100); } else { add(a * 100 + t); add(a * 1000 + t * 100); add(a * 100 + 10 + t); } add(a * 100 + (t * 10 + u) + 10); } else { const r = v % (10 ** (s.length - 1)), b = 10 ** (s.length - 1); add(a * b + r / 10); add(a * b / 10 + r / 10); add(a * b * 10 + r * 10); add(a * b + r * 10); } add(v + 100); add(v * 10); return C.shuffle(Array.from(out)).slice(0, 3); };
  A.mixUp = mixUp;
  const price = () => ear('gia', 'Nghe giá nói tắt', `<p class="lead">Ở quầy, số cuối đứng một mình thì hiểu là hàng ngay dưới. Quên quy tắc này là đưa thiếu tiền.</p><div class="ex-list">${[['兩百一。', '210', '兩百一十'], ['兩百零一。', '201', 'phải có 零 mới là 201'], ['一千二。', '1.200', '一千兩百'], ['一萬五。', '15.000', '一萬五千']].map(x => `<div class="ex-row"><div class="ex-main">${real(x[0])}<p class="tr">= <b>${x[1]}</b> (${x[2].replace(/([㐀-鿿]+)/g, '<span lang="zh-Hant-TW">$1</span>')})</p></div><div class="ex-act">${A.sayClip('g', x[0], '', { real: 1 })}</div></div>`).join('')}</div><p>Cẩn thận nữa với <b lang="zh-Hant-TW">十四</b> (14), <b lang="zh-Hant-TW">四十</b> (40), <b lang="zh-Hant-TW">四十四</b> (44): giọng Đài Loan đọc 十 và 四 gần như nhau, chỉ khác thanh.</p>`,
    () => some(D.price, 10).map(p => ({ ask: 'Hết bao nhiêu tiền?', cls: 'short', play: () => K.play(K.key('g', p[0]), p[0], { real: true }), html: btns('g', p[0]), ops: [{ t: vnd(p[1]), ok: 1 }].concat(mixUp(p[1]).map(v => ({ t: vnd(v) }))), why: `${real(p[0])} = <b>${vnd(p[1])}</b>` })));
  let nz = 0; // lượt phát loa gần nhất, để câu cũ không tắt nhầm tiếng ồn của câu mới
  const loa = () => ear('loa', 'Loa thông báo', `<p class="lead">Loa nói trang trọng, nhanh và rè, lại dùng chữ ít gặp trong sách. Đừng cố nghe hết: chỉ bắt tên chỗ, con số và một động từ.</p><h3>Loa nói một đằng, người ta nói một nẻo</h3><div class="slurs">${D.loaWords.map(x => `<div class="slur-i"><b lang="zh-Hant-TW">${x[0]}</b>${A.py(C.pinyinOf(x[0]))}${icon('next')}<b lang="zh-Hant-TW">${x[1]}</b><small>${esc(x[2])}</small></div>`).join('')}</div><p class="muted small">Các câu dưới đây viết theo kiểu thông báo thường gặp, không phải lời thật của đơn vị nào.</p>`,
    () => some(D.loa, 10).map(x => ({ ask: 'Loa báo gì?', cls: 'one', play: () => { const me = ++nz; A.noise.start(x[5], LEVEL[opt.n]); return K.play(K.key('l', x[0]), x[0], { phone: true }).then(r => { if (me === nz) A.noise.stop(); return r; }); }, html: btns('l', x[0], { real: 0, phone: 1 }), ops: [{ t: x[1], ok: 1 }].concat(x[2].map(t => ({ t }))), why: `<span class="zh" lang="zh-Hant-TW">${C.ruby(x[0], { gloss: true })}</span><br>Chỉ cần bắt: ${x[3].map(k => `<b lang="zh-Hant-TW">${k}</b>`).join(', ')}. ${esc(x[4]).replace(/([㐀-鿿][㐀-鿿，、… ]*)/g, '<span lang="zh-Hant-TW">$1</span>')}` })));
  const pz = y => `<span class="pk-z" lang="zh-Hant-TW">${C.ruby(y[0])}</span><small>${esc(y[1]).replace(/([㐀-鿿]+)/g, '<span lang="zh-Hant-TW">$1</span>')}</small>`;
  const rescue = () => ear('cuu', 'Khi nghe không kịp', `<p class="lead">Mới sang, chuyện nghe hụt xảy ra mỗi ngày, và chẳng ai phiền cả. Người hỏi lại đúng chỗ còn được giúp nhiều hơn người gật bừa.</p><div class="ex-list">${D.cuu.map(x => `<div class="ex-row"><div class="ex-main"><span class="zh" lang="zh-Hant-TW">${C.ruby(x[0], { gloss: true })}</span>${A.tr(x[1])}<p class="small muted">${esc(x[2]).replace(/([㐀-鿿][㐀-鿿，、… ]*？?)/g, '<span lang="zh-Hant-TW">$1</span>')}</p></div><div class="ex-act">${sayY(x[0])}</div></div>`).join('')}</div><p class="muted small">Trong Chạy thật cũng có nút “Chưa nghe kịp”: bấm vào rồi nói câu đầu tiên, họ sẽ nói lại chậm hơn.</p>`,
    () => C.shuffle(D.cuuQ).map(x => { const o = x[0] === 'courier' ? { phone: 1 } : {}, r = 'n:' + x[0]; return { ask: esc(x[3]).replace(/([㐀-鿿]+)/g, '<span lang="zh-Hant-TW">$1</span>') + ' Bạn nói gì?', cls: 'one rep', play: () => K.play(K.key(r, x[1]), x[1], { real: true, phone: !!o.phone }), html: btns(r, x[1], o), ops: x[4].map((y, n) => ({ h: pz(y), ok: !n })), why: `Họ nói: ${real(x[1])} ${esc(x[2])}<br>${esc(x[5]).replace(/([㐀-鿿][㐀-鿿，、… ]*？?)/g, '<span lang="zh-Hant-TW">$1</span>')}` }; }));
  const slur = () => ear('nuot', 'Nuốt chữ, dính chữ', `<p class="lead">Nói nhanh thì hai chữ dính làm một. Biết mặt mấy cặp này là nghe được cả câu.</p><div class="slurs">${[['這樣', 'zhè yàng', 'jiàng', 'thế này, vậy'], ['那樣', 'nà yàng', 'niàng', 'thế kia'], ['不要', 'bú yào', 'biào', 'đừng, không'], ['知道', 'zhī dào', 'zào', 'biết']].map(x => `<div class="slur-i"><b lang="zh-Hant-TW">${x[0]}</b><span class="d-py">${x[1]}</span>${icon('next')}<b class="sl">${x[2]}</b><small>${x[3]}</small></div>`).join('')}</div><p class="muted small">Khi nhắn tin có người viết luôn theo âm: <span lang="zh-Hant-TW">醬子</span> là <span lang="zh-Hant-TW">這樣子</span>, <span lang="zh-Hant-TW">釀子</span> là <span lang="zh-Hant-TW">那樣子</span>. Hai kiểu kia hiếm hơn, thỉnh thoảng gặp trong tiếng lóng: <span lang="zh-Hant-TW">表</span> là <span lang="zh-Hant-TW">不要</span>, <span lang="zh-Hant-TW">造</span> là <span lang="zh-Hant-TW">知道</span>.</p>`,
    () => C.shuffle(D.slur).map(x => ({ ask: 'Câu này nghĩa là gì?', cls: 'one', play: () => K.play(K.key('s', x[0]), x[0], { real: true }), html: btns('s', x[0]), ops: [{ t: x[1], ok: 1 }].concat(some(Array.from(new Set(D.slur.map(y => y[1]))).filter(t => t !== x[1]), 2).map(t => ({ t }))), why: `${real(x[0])} · “${esc(x[2])}” là <b lang="zh-Hant-TW">${esc(x[3].split(' ')[0])}</b> ${esc(x[3].split(' ').slice(1).join(' '))}. ${A.sayClip('s', K.plain(x[0]), 'Đọc đủ chữ')}` })));
  const accent = () => ear('giong', 'Giọng Đài Loan', `<p class="lead">Nhiều người Đài Loan nói zh, ch, sh nhẹ đi, nghe gần như z, c, s. Bạn không cần bắt chước, nhưng tai phải nhận ra.</p><div class="ex-list">${D.accent.slice(0, 4).map(x => `<div class="ex-row"><div class="ex-main"><span class="zh" lang="zh-Hant-TW">${C.ruby(K.plain(x[0]))}</span>${A.tr(x[1])}<p class="small muted">nghe như: ${esc(x[2])}</p></div><div class="ex-act">${A.sayClip('a', K.plain(x[0]), 'Chuẩn')} ${A.sayClip('a', x[0], 'Ngoài đời', { real: 1 })}</div></div>`).join('')}</div><p class="muted small">Người miền Nam và người lớn tuổi hay nói kiểu này hơn. Âm cuối ng, n cũng dễ lẫn: <span lang="zh-Hant-TW">英文</span> nghe như “yīn wén”.</p>`,
    () => C.shuffle(D.accent).slice(0, 8).map(x => ({ ask: 'Họ đang nói gì?', cls: 'one', play: () => K.play(K.key('a', x[0]), x[0], { real: true }), html: btns('a', x[0]), ops: [{ t: x[1], ok: 1 }].concat(x[3].map(t => ({ t }))), why: `<span class="zh" lang="zh-Hant-TW">${C.ruby(K.plain(x[0]))}</span> · nghe như “${esc(x[2])}” ${A.sayClip('a', K.plain(x[0]), 'Giọng chuẩn')}` })));
  const mood = () => ear('y', 'Cùng chữ, khác ý', `<p class="lead">Chữ gốc giống nhau, tiếng cuối đổi là thái độ đổi. Bấm nghe từng câu.</p>${D.moods.slice(0, 2).map(m => `<div class="ex-list">${m[1].map(x => `<div class="ex-row"><div class="ex-main"><span class="zh" lang="zh-Hant-TW">${C.ruby(x[0])}</span><p class="tr">${esc(x[1])}</p></div><div class="ex-act">${A.sayClip('m', x[0])}</div></div>`).join('')}</div>`).join('')}`,
    () => C.shuffle(D.moods.flatMap(m => m[1].map(x => [x, m[1]]))).slice(0, 10).map(([x, all]) => ({ ask: 'Người nói có ý gì?', cls: 'one', play: () => K.play(K.key('m', x[0]), x[0], {}), html: btns('m', x[0], { real: 0 }), ops: all.map(y => ({ t: y[1], ok: y === x })), why: `<b lang="zh-Hant-TW">${esc(x[0])}</b> <span class="d-py">${esc(C.pinyinOf(x[0]))}</span> · ${esc(x[1])}` })));

  /* ---------- Sách dạy, ngoài đời; chữ nhỏ mà đắt ---------- */
  function pairs() {
    K.load('cap'); const G = Array.from(new Set(D.pairs.map(p => p[0]))); A.setLast('doi-cap', 'Sách dạy, ngoài đời');
    view().innerHTML = `<h1>Sách dạy, ngoài đời</h1><p class="lead">Câu bên trái không sai, chỉ là ít ai nói thế khi đứng trước mặt bạn.</p><div class="row gap wrap"><button type="button" class="btn primary" id="pQ">Đố nhanh 10 câu</button></div>${G.map(g => `<section class="block"><h2>${esc(g)}</h2><div class="pairs-l">${D.pairs.filter(p => p[0] === g).map(p => pairHTML(p)).join('')}</div></section>`).join('')}`;
    $('#pQ').onclick = () => {
      A.focus(true); view().innerHTML = `<div class="lesson-head"><a class="back" href="#doi-cap" id="eX">${icon('back')} Thoát</a><div><b>Sách dạy, ngoài đời</b></div></div><section class="step bs" id="bS"></section>`; window.scrollTo(0, 0); $('#eX').onclick = ev => { ev.preventDefault(); A.rerender(); };
      const qs = some(D.pairs, 10).map((p, i) => i % 2 && heard() ? { ask: 'Nghe câu ngoài đời, chọn nghĩa', cls: 'one', play: () => K.play(K.key('r', p[2]), p[2], { real: true }), html: btns('r', p[2]), ops: [{ t: p[3], ok: 1 }].concat(some(D.pairs.filter(q => q[3] !== p[3]), 2).map(q => ({ t: q[3] }))), why: `${real(p[2])} · Sách dạy: <span lang="zh-Hant-TW">${esc(p[1])}</span>` }
        : { ask: 'Ngoài đời người ta nói câu này thế nào?', cls: 'one', html: `<p class="q-vi center-t"><span lang="zh-Hant-TW">${esc(p[1])}</span></p>`, ops: [{ h: `<span class="pk-z" lang="zh-Hant-TW">${esc(K.plain(p[2]))}</span>`, ok: 1 }].concat(some(D.pairs.filter(q => q[2] !== p[2] && q[0] !== p[0]), 2).map(q => ({ h: `<span class="pk-z" lang="zh-Hant-TW">${esc(K.plain(q[2]))}</span>` }))), why: `<b>${esc(p[3])}</b> ${esc(p[4])} ${A.sayClip('r', p[2], 'Nghe', { real: 1 })}` });
      A.quickQuiz($('#bS'), qs, (ok, all) => { A.focus(false); const st = ok >= 9 ? 3 : ok >= 7 ? 2 : 1; A.playSave('doi:cap', st); A.addXP(ok * 3); if (st > 1) A.party(); view().innerHTML = `<a class="back" href="#doi">${icon('back')} Ngoài đời</a><section class="step">${A.finish(st > 1, `Đúng ${ok}/${all}`, 'Chọn một câu, hôm nay dùng thử với ai đó.')}${A.after('doi-cap', { again: 'eA', againT: 'Đố lượt nữa' })}</section>`; window.scrollTo(0, 0); A.enter(view(), 1); $('#eA').onclick = () => A.rerender(); });
    };
  }
  function bits() {
    K.load('chu'); A.setLast('doi-chu', 'Chữ nhỏ mà đắt');
    view().innerHTML = `<h1>Chữ nhỏ mà đắt</h1><p class="lead">Bỏ mấy tiếng này đi câu vẫn đúng, nhưng nghe như đọc sách. Người Đài Loan dùng chúng để nói cho mềm, cho thân, hoặc để kéo dài thời gian nghĩ.</p>
      <div class="bits">${D.bits.map(b => `<article class="bit"><h3><span lang="zh-Hant-TW">${b[0]}</span> <span class="d-py">${esc(b[1])}</span></h3><p><b>${esc(b[2])}</b></p>${b[3].map(e => `<div class="bit-e"><div><span class="zh" lang="zh-Hant-TW">${C.ruby(e[0], { gloss: true })}</span>${A.tr(e[1])}</div>${A.sayClip('t', e[0])}</div>`).join('')}<p class="small muted">${esc(b[4]).replace(/([㐀-鿿][㐀-鿿，、… ]*)/g, '<span lang="zh-Hant-TW">$1</span>')}</p></article>`).join('')}</div><p><a class="btn primary" href="#doi-y">Đố: cùng chữ, khác ý</a></p>`;
  }

  // Học xong một bài thì mời ra đúng chỗ người ta dùng cấu trúc đó
  const AFTER = { 'a1-1': 'lift', 'a1-2': 'clinic', 'a1-3': 'lab', 'a1-4': 'market', 'a1-5': 'cvs', 'a1-6': 'boba2', 'a1-7': 'bus', 'a1-8': 'phone', 'a1-9': 'invite', 'a1-10': 'noodle', 'a2-1': 'hotpot', 'a2-2': 'lift', 'a2-3': 'market', 'a2-4': 'taxi2', 'a2-5': 'invite', 'a2-6': 'office', 'a2-7': 'phone', 'a2-8': 'breakfast', 'b1-1': 'lab', 'b1-2': 'rent', 'b2-1': 'lab', 'b2-2': 'prof', 'c1-1': 'office', 'c2-1': 'prof', 'pe-1': 'parts', 'pe-2': 'lab', 'pe-3': 'lab', 'pe-4': 'prof' };
  A.doiAfter = id => { const s = SCN.find(x => x.id === AFTER[id]); return s ? `<a class="tease ra" href="#doi-${s.id}"><span class="tease-p">${A.scene(s.scene, 'still')}${A.npc(s.npc)}</span><span class="tease-t"><small>Bài này ngoài đời nghe ra sao?</small><b><span lang="zh-Hant-TW">${s.zh}</span> ${esc(s.t)}</b><span>${esc(s.goal)}</span></span>${icon('next')}</a>` : ''; };

  // Trang từ điển: câu ngoài đời có dùng từ này
  A.doiExamples = w => {
    const out = [], add = (role, s, vi, from, id, o) => { if (out.length < 4 && K.plain(s).includes(w) && !out.some(x => x.s === s)) out.push({ s, h: `<div class="ex-row"><div class="ex-main">${real(s)}${A.tr(vi)}<p class="small"><a href="#doi-${id}">${esc(from)}</a></p></div><div class="ex-act">${A.sayClip(role, s, '', o)}</div></div>` }); };
    SCN.forEach(s => s.l.forEach(x => { add(roleOf(s, x), x.s, x.v, s.t, s.id, Object.assign({ real: 1 }, PH(s) ? { phone: 1 } : {})); x.y.forEach(y => add('y', y[0], y[1], s.t, s.id)); }));
    D.pairs.forEach(p => add('r', p[2], p[3], 'Sách dạy: ' + p[1], 'cap', { real: 1 })); D.bits.forEach(b => b[3].forEach(e => add('t', e[0], e[1], 'Chữ nhỏ mà đắt: ' + b[0], 'chu')));
    let sign = 0; if (A.readExamples) A.readExamples(w).forEach(x => { if (x[4] ? sign++ > 0 : out.length >= 4 || out.some(z => z.s === x[0])) return; out.push({ s: x[0], h: `<div class="ex-row">${x[4] ? `<a class="ex-sg" href="#doi-bien" tabindex="-1" aria-hidden="true">${A.sign(x[4])}</a>` : ''}<div class="ex-main"><span class="zh" lang="zh-Hant-TW">${C.ruby(x[0], { gloss: true })}</span>${A.tr(x[1])}${x[4] ? `<p class="small">Nói miệng thì: <span class="zh" lang="zh-Hant-TW">${C.ruby(x[4].s[0], { gloss: true })}</span></p>` : ''}<p class="small"><a href="#doi-${x[3]}">${esc(x[2])}</a></p></div><div class="ex-act">${x[4] ? A.sayClip('r', x[4].s[0], '', { real: 1 }) : x[5] ? A.sayClip(x[5], x[0], '', { real: 1 }) : A.say(x[0])}</div></div>` }); });
    return out.map(x => x.h).join('');
  };

  // Ô “Ngoài đời” trong bài ngữ pháp
  A.gramReal = id => { const x = D.gram[id]; return x ? `<div class="callout doi-real"><h5>Ngoài đời người ta nói</h5><p>${real(x[0])} ${A.sayClip('r', x[0], '', { real: 1 })}</p>${A.tr(x[1])}<p class="small">${esc(x[2]).replace(/([㐀-鿿][㐀-鿿，、… ]*)/g, '<span lang="zh-Hant-TW">$1</span>')}</p></div>` : ''; };

  // Danh sách mọi câu cần thu tiếng: [nhóm, vai, câu]. Dùng cho công cụ thu và cho kiểm thử
  A.doiLines = () => { const o = [], add = (g, r, s) => o.push([g, r, s]); SCN.forEach(s => s.l.forEach(x => { add(s.id, roleOf(s, x), x.s); add(s.id, 'b', x.b); x.y.forEach(y => add(s.id, 'y', y[0])); })); D.pairs.forEach(p => { add('cap', 'b', p[1]); add('cap', 'r', p[2]); }); D.bits.forEach(b => b[3].forEach(e => add('chu', 't', e[0]))); Object.values(D.gram).forEach(x => add('cau', 'r', x[0])); D.moods.forEach(m => m[1].forEach(x => add('tai', 'm', x[0]))); D.loa.forEach(x => add('loa', 'l', x[0])); D.cuu.forEach(x => add('cuu', 'y', x[0])); D.cuuQ.forEach(x => add('cuu', 'n:' + x[0], x[1])); if (window.SIGNS) window.SIGNS.forEach(x => add('bien', 'r', x.s[0])); if (A.slangLines) o.push(...A.slangLines()); D.price.concat([['兩百一。'], ['兩百零一。'], ['一千二。'], ['一萬五。']]).forEach(p => add('tai', 'g', p[0])); D.slur.forEach(x => { add('tai', 's', x[0]); add('tai', 's', K.plain(x[0])); }); D.accent.forEach(x => { add('tai', 'a', x[0]); add('tai', 'a', K.plain(x[0])); }); o.push(...A.listenLines(), ...A.tripLines(), ...A.speakSet('first').map(x => ['first', 'v:y', x[0]])); const seen = new Set(); return o.filter(x => { const k = x[1] + '|' + x[2]; return !seen.has(k) && seen.add(k); }); };
})();

/* Luyện nói: nghe mẫu, nói theo, nghe lại giọng mình, tự chấm.
   - Ghi âm: chỉ giữ trong bộ nhớ của trang, không lưu, không gửi đi; sang câu khác là mất.
   - Chấm bằng máy (người học tự bật): trình duyệt đổi lời nói thành chữ. Chrome gửi âm thanh tới Google, Safari tới Apple. Trang chỉ so chữ nhận về với câu mẫu.
   Kết quả: S.state.play['noi:<bộ câu>'] = { best: số sao, n, t } */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App;
  const { $, $$ } = A; const view = () => $('#view'), icon = A.icon;
  const canRec = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder), SR = () => window.SpeechRecognition || window.webkitSpeechRecognition;
  const bestOf = id => (A.playOf('noi:' + id) || {}).best || 0;

  /* ---------- Các bộ câu ---------- */
  const once = l => { const s = new Set(); return l.filter(x => x && x[0] && !s.has(x[0]) && s.add(x[0])); };
  function sentences(id) {
    const k = id.split('-')[0], r = id.slice(k.length + 1);
    if (id === 'first') return once(window.BASICS.find(b => b.id === 'first').s.filter(x => x.ex).flatMap(x => x.ex.map(e => [e[0], e[2]])));
    if (k === 'trip') { const t = window.TRIPS.find(x => x.id === r); return t ? once(t.say.concat(t.s.filter(x => x[0] === 'q').map(x => { const p = x.slice(2).find(y => y[0]); return p && [p[1], p[2]]; }))) : []; }
    if (k === 'doi') { const s = window.DOI.scenes.find(x => x.id === r); return s ? once(s.l.flatMap(x => x.y)) : []; }
    if (k === 'lesson') { const l = window.LESSONS.find(x => x.id === r); return l ? once(l.structures.flatMap(s => A.G(s).examples.filter(e => e.lv < 3).map(e => [e.zh, e.vi]))) : []; }
    return [];
  }
  const nameZh = id => { const k = id.split('-')[0], r = id.slice(k.length + 1); return id === 'first' ? '20 câu sống còn' : k === 'doi' ? (window.DOI.scenes.find(x => x.id === r) || {}).t : k === 'trip' ? (window.TRIPS.find(x => x.id === r) || {}).place : (window.LESSONS.find(x => x.id === r) || {}).title; };
  A.speakSet = sentences;

  /* ---------- Danh sách ---------- */
  A.routes.noi = () => {
    const st = S.state, done = window.LESSONS.filter(l => (st.lessons[l.id] || {}).done && !l.pro).slice(-6).reverse(), lv = A.levelOf() > '0' ? A.levelOf() : 'A1', more = window.LESSONS.filter(l => l.level === lv && !l.pro && !done.includes(l)).slice(0, Math.max(0, 6 - done.length));
    const row = (id, pic, sub) => `<a class="item" href="#noi-${id}">${pic}<div><b>${esc(nameZh(id))}</b><small class="muted">${sub || ''}${sentences(id).length} câu</small></div>${bestOf(id) ? A.stars3(bestOf(id)) : ''}</a>`;
    const hot = window.DOI.scenes.slice().sort((a, b) => ((A.playOf('doi:' + a.id) || {}).best || 0) - ((A.playOf('doi:' + b.id) || {}).best || 0)).slice(0, 6);
    view().innerHTML = `<h1>Luyện nói</h1><p class="lead">Nói với người thật khác đọc theo sách: họ hỏi nhanh, hỏi tắt, và không đợi. Bản ghi giọng bạn chỉ nằm trong trang này, không gửi đi đâu.</p>
      <div id="voiceNote">${A.speechNote()}</div>${canRec() ? '' : '<div class="notice warn">Trình duyệt này không cho trang dùng micro. Bạn vẫn nghe mẫu và nói theo được; muốn nghe lại giọng mình thì mở trang bằng Chrome hoặc Safari.</div>'}
      <section class="block"><div class="row gap wrap between"><h2>Đáp lại ngay, như ở quầy thật</h2><a class="btn sm" href="#doi">Cả ${window.DOI.scenes.length} tình huống</a></div><div class="trips">${hot.map(s => A.doiScene(s)).join('')}</div></section>
      <section class="block"><h2>Nói đuổi câu ngoài đời</h2><p class="muted">Câu đáp ngắn người ta dùng hằng ngày. Nghe rồi nói đè lên, giống cả tốc độ lẫn chỗ lên xuống giọng.</p><div class="item-list">${window.DOI.scenes.map(s => row('doi-' + s.id, `<span class="noi-p">${A.scene(s.scene, 'still')}</span>`, `<span lang="zh-Hant-TW">${s.zh}</span> · `)).join('')}</div></section>
      <details class="panel" ${Object.keys(st.play || {}).some(k => k.startsWith('noi:') && !k.startsWith('noi:doi')) ? 'open' : ''}><summary><b>Câu mẫu cơ bản</b>, cho ai mới tập phát âm</summary>
      <h2>Dùng được ngay</h2><div class="item-list">${row('first', A.picHTML('🙋'), 'Ngày đầu ở Đài Loan · ')}</div>
      <h2>Theo bài học</h2><div class="item-list">${done.concat(more).map(l => row('lesson-' + l.id, A.lvl(l.level))).join('')}</div>
      <h2>Theo truyện phiêu lưu</h2><div class="item-list">${window.TRIPS.map(t => row('trip-' + t.id, `<span class="noi-p">${A.scene(t.scene, 'still')}</span>`, `<span lang="zh-Hant-TW">${t.zh}</span> · `)).join('')}</div></details>`;
  };

  /* ---------- Chấm bằng máy: so âm (bỏ qua thanh điệu và chữ đồng âm) ---------- */
  const DIG = '零一二三四五六七八九';
  function num(n) { // 60 → 六十, 105 → 一百零五: máy hay viết số bằng chữ số
    if (n > 9999) return String(n).split('').map(d => DIG[d]).join(''); if (n < 10) return DIG[n]; let s = '', z = false;
    [[1000, '千'], [100, '百'], [10, '十'], [1, '']].forEach(([u, c]) => { const d = Math.floor(n / u) % 10; if (d) { s += (z && s ? '零' : '') + (u === 10 && n < 20 ? '' : DIG[d]) + c; z = false; } else z = true; }); return s;
  }
  const plain = t => String(t || '').replace(/\d+/g, d => num(+d)).replace(/塊錢/g, '塊');
  const sounds = t => { const o = []; C.segment(plain(t)).forEach(x => { if (!x.han) return; const c = Array.from(x.w), s = C.sylls(x.py || ''); c.forEach((ch, i) => o.push([ch, ch === '兩' ? 'er' : s.length === c.length ? C.toneless(s[i]) : ch])); }); return o; };
  A.hearScore = (want, got) => { const a = sounds(want), b = sounds(got), hit = new Set(C.lcs(a.map(x => x[1]), b.map(x => x[1])).map(p => p[0])); return { pct: a.length ? Math.round(hit.size / a.length * 100) : 0, chars: a.map((x, i) => [x[0], hit.has(i)]) }; };

  /* ---------- Micro ---------- */
  const WHY = { NotAllowedError: 'Trang chưa được dùng micro. Bấm biểu tượng bên trái địa chỉ trang, chọn Micro, bật Cho phép, rồi thử lại.', NotFoundError: 'Máy này không có micro.', NotReadableError: 'Micro đang bị chương trình khác giữ. Đóng chương trình đó rồi thử lại.', 'not-allowed': 'Trang chưa được dùng micro, hoặc trình duyệt này không cho nhận dạng giọng nói.', 'service-not-allowed': 'Trình duyệt này không có nhận dạng giọng nói. Hãy tắt ô chấm bằng máy.', network: 'Không nối được máy chủ nhận dạng. Kiểm tra mạng, hoặc tắt ô chấm bằng máy.', 'no-speech': 'Máy chưa nghe thấy gì. Nói to hơn một chút nhé.', 'audio-capture': 'Không lấy được tiếng từ micro.', 'language-not-supported': 'Trình duyệt này chưa nhận dạng được tiếng Hoa Đài Loan.' };
  if (window.claude && window.claude.use) WHY.NotAllowedError = WHY['not-allowed'] = 'Bản trên claude.ai không được dùng micro. Muốn nghe lại giọng mình, hãy mở trang web riêng bằng Chrome hoặc Safari.';
  let live = null; // bản ghi đang chạy
  const quit = () => { if (live) { const l = live; live = null; l(); } };
  // Ghi một câu: tự dừng khi im lặng 1,4 giây sau khi đã nói, hoặc sau 12 giây. on(mức 0–1) để vẽ vạch âm lượng
  // o: { stream: dùng micro đã mở sẵn, wait: chưa nói gì sau bấy nhiêu ms thì thôi, max: dài nhất }
  async function record(on, o) {
    o = o || {}; quit(); C.Speech.stop(); const stream = o.stream || await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }), free = () => { if (!o.stream) stream.getTracks().forEach(t => t.stop()); };
    return new Promise((res, rej) => {
      let mr; try { mr = new MediaRecorder(stream); } catch (e) { free(); return rej(e); }
      const parts = [], AC = window.AudioContext || window.webkitAudioContext, ac = AC ? new AC() : null, an = ac && ac.createAnalyser(), t0 = Date.now(); let spoke = 0, timer = 0, keep = true;
      const end = () => { clearInterval(timer); if (mr.state !== 'inactive') mr.stop(); };
      if (an) { an.fftSize = 512; ac.createMediaStreamSource(stream).connect(an); } const buf = an && new Uint8Array(an.fftSize);
      timer = setInterval(() => { // đọc âm lượng 12 lần mỗi giây
        let v = 0; if (an) { an.getByteTimeDomainData(buf); let s = 0; for (const x of buf) s += (x - 128) * (x - 128); v = Math.min(1, Math.sqrt(s / buf.length) / 32); } if (v > .12) spoke = Date.now(); if (on(v) === false) { keep = false; return end(); }
        if ((spoke && Date.now() - spoke > 1400) || Date.now() - t0 > (o.max || 12000) || (!spoke && o.wait && an && Date.now() - t0 > o.wait)) end();
      }, 80);
      mr.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); };
      mr.onstop = () => { clearInterval(timer); free(); if (ac) ac.close().catch(() => { }); live = null; res(keep && parts.length ? { url: URL.createObjectURL(new Blob(parts, { type: mr.mimeType || 'audio/webm' })), quiet: !!an && !spoke } : null); };
      mr.start(); live = end;
    });
  }
  // Nhận dạng bằng trình duyệt: trả về các cách nghe được
  function listen(on, lang) {
    quit(); C.Speech.stop(); return new Promise((res, rej) => {
      const r = new (SR())(); let out = null, err = ''; r.lang = lang || 'zh-TW'; r.interimResults = false; r.maxAlternatives = 5; const beat = setInterval(() => { if (on(.35) === false) { out = null; r.abort(); } }, 200);
      r.onresult = e => { out = Array.from(e.results[0]).map(x => x.transcript); }; r.onerror = e => { err = e.error; };
      r.onend = () => { clearInterval(beat); live = null; if (out) res(out); else if (err === 'aborted') res(null); else rej({ name: err || 'no-speech' }); }; r.start(); live = () => r.stop();
    });
  }

  A.mic = { canRec, record, listen, quit, stop: () => { if (live) live(); }, ai: () => !!SR() && C.local.get('hn-noi-may') === '1', why: e => WHY[e.name] || 'Chưa ghi được: ' + (e.message || e.name || 'lỗi lạ') };

  /* ---------- Luyện một bộ câu ---------- */
  const N = 8;
  A.routes['noi-x'] = id => {
    // id bắt đầu bằng “en-”: bộ câu tiếng Anh của khu Tiếng Anh, mỗi câu [tiếng Anh, tiếng Việt, tiếng Trung]
    const E = id.startsWith('en-') ? window.En : null, back = E ? 'en-canh-' + id.slice(3) : 'noi', home = E ? 'en-noi-' + id.slice(3) : 'noi-' + id, nameOf = E ? E.speakName : nameZh, backT = E ? 'Hội thoại' : 'Luyện nói';
    const all = E ? E.speakSet(id.slice(3)) : sentences(id); if (!all.length) return A.go(E ? 'en-canh' : 'noi'); (E ? E.setLast : A.setLast)(home, 'Luyện nói: ' + nameOf(id));
    const isDoi = id.startsWith('doi-'), role = isDoi ? 'y' : 'v:y', taped = !E && (isDoi || all.every(x => A.tape('y', x[0]))), hearOK = C.Speech.available(E ? 'en' : ''), score = E ? (w, g) => { const r = E.hear(w, g); return { pct: r.pct, chars: r.words.map(x => [x[0] + ' ', x[1]]) }; } : A.hearScore, model = zh => E ? E.say(zh) : taped ? A.clip.play(A.clip.key(role, zh), zh, { real: isDoi }) : C.Speech.speak(zh); if (!E) A.clip.load(isDoi ? id.slice(4) : id.startsWith('trip-') ? 'tr-' + id.slice(5) : id);
    const sp0 = A.spot.take('noi-' + id), sp = sp0 && sp0.marks.length < sp0.ix.length ? sp0 : null, pick = new Set(sp ? sp.ix : C.shuffle(all.map((x, i) => i)).slice(0, N)), L = all.filter((x, i) => pick.has(i)), marks = sp ? sp.marks : []; let i = marks.length, url = '', busy = false, ai = false; try { ai = !!SR() && C.local.get('hn-noi-may') === '1'; } catch (e) { /* bỏ qua */ }
    view().innerHTML = `<div class="lesson-head"><a class="back" href="#${back}">${icon('back')} ${backT}</a><div><b>${esc(nameOf(id))}</b></div></div><section class="step bs noi-s" id="spk"></section>${SR() ? `<details class="small muted spk-ai"><summary>Chấm bằng máy: <b id="spS">${ai ? 'đang bật' : 'đang tắt'}</b></summary><label class="check"><input type="checkbox" id="spM" ${ai ? 'checked' : ''}> Để trình duyệt nghe và chỉ ra chữ nào chưa rõ</label><p>Miễn phí, cần mạng. Khi bật, trình duyệt gửi tiếng bạn nói tới máy chủ của hãng làm ra nó (Chrome: Google, Safari: Apple) để đổi thành chữ. Khi tắt, giọng của bạn không rời khỏi máy.</p></details>` : ''}`;
    const box = $('#spk'), hx = h => { const e = $('.hx', box); if (e) { e.innerHTML = h; A.reveal(e); } }, drop = () => { if (url) { A.clip.halt(); URL.revokeObjectURL(url); } url = ''; };
    const mic = $('#spM'); if (mic) mic.onchange = () => { ai = mic.checked; C.local.set('hn-noi-may', ai ? '1' : ''); $('#spS').textContent = ai ? 'đang bật' : 'đang tắt'; draw(); };
    const play = () => url ? A.clip.url(url) : Promise.resolve();
    const rate = () => `<p class="ask center-t">Nghe giống chưa?</p><div class="picks f3">${[['😢', 'Chưa giống'], ['😌', 'Gần giống'], ['😄', 'Giống rồi']].map((f, n) => `<button type="button" class="pk" data-r="${n}">${A.picHTML(f[0])}<b>${f[1]}</b></button>`).join('')}</div>`;
    const meter = v => { if (!box.isConnected) return false; const m = $('.spk-m i', box); if (m) m.style.transform = `scaleX(${Math.max(.04, v)})`; };
    const state = on => { busy = on; const b = $('#spR', box); if (b) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'Đang nghe… bấm để dừng' : 'Bấm rồi nói'; } const m = $('.spk-m', box); if (m) m.hidden = !on; };
    function draw() {
      quit(); drop(); const [zh, vi, zh2] = L[i]; busy = false;
      box.innerHTML = `<div class="q-top"><p class="ask">Câu ${i + 1}/${L.length}</p><span class="dots">${L.map((x, n) => `<i class="${n < marks.length ? ['no', 'mid', 'ok'][marks[n]] : n === i ? 'cur' : ''}"></i>`).join('')}</span></div>
        <div class="spk-z">${E ? E.en(zh, 'big') + E.tr({ vi, zh: zh2 }) : A.zh(zh, { gloss: true, big: true }) + A.tr(vi)}</div><div class="row gap wrap center">${E ? A.sayEn(zh, 'Nghe mẫu') + ' ' + A.sayEn(zh, 'Chậm', 1) : taped ? A.sayClip(role, zh, 'Nghe mẫu', isDoi ? { real: 1 } : {}) + ' ' + A.sayClip(role, zh, 'Chậm', { slow: 1 }) : A.say(zh, 'Nghe mẫu') + ' ' + A.saySlow(zh)}</div>
        <div class="spk-c">${canRec() || ai ? `<button type="button" class="rec-b" id="spR" aria-pressed="false">${icon('mic')}<span>Bấm rồi nói</span></button><div class="spk-m" hidden><i></i></div>` : ''}</div><div class="hx" aria-live="polite">${canRec() || ai ? '' : rate()}</div><div class="stg-x"><button type="button" class="btn ghost" id="spN">Bỏ qua câu này</button></div>`;
      A.enter([$('.spk-z', box)], i ? 1 : 0); if (taped || hearOK) setTimeout(() => { if (box.isConnected && L[i] && L[i][0] === zh && !busy) model(zh); }, 300);
    }
    async function talk() {
      if (busy) { if (live) live(); return; } hx(''); state(true); const at = i, [zh] = L[i];
      try {
        if (ai) {
          const got = await listen(meter, E ? 'en-US' : ''); if (!box.isConnected || at !== i) return; state(false); if (!got) return; const r = got.map(g => Object.assign(score(zh, g), { g })).sort((a, b) => b.pct - a.pct)[0], v = r.pct >= 85 ? 2 : r.pct >= 55 ? 1 : 0;
          hx(`<div class="fb ${v ? 'ok' : 'bad'}">${A.bear(v === 2 ? 'yay' : v ? 'hi' : 'oops', 'sm')}<div>${A.cheer(v > 0, true)}<p class="spk-r" lang="${E ? 'en' : 'zh-Hant-TW'}">${r.chars.map(c => `<span class="${c[1] ? 'ok-t' : 'bad-t'}">${esc(c[0])}</span>`).join('')}</p><p class="small">Máy nghe được: <b lang="${E ? 'en' : 'zh-Hant-TW'}">${esc(r.g)}</b> · rõ ${r.pct}%. ${E ? r.pct < 100 ? 'Từ đỏ là chỗ máy nghe ra từ khác: thường do thiếu âm cuối hoặc sai nguyên âm.' : 'Máy nghe ra hết cả câu.' : r.pct < 100 ? 'Chữ đỏ là chỗ máy chưa nghe ra. Máy không chấm thanh điệu, nên hãy so với giọng mẫu.' : 'Máy nghe ra hết. Thanh điệu thì hãy so với giọng mẫu.'}</p></div></div><div class="row gap wrap between"><button type="button" class="btn" id="spA">Nói lại</button><button type="button" class="btn primary" data-r="${v}">Câu tiếp ${icon('next')}</button></div>`); return;
        }
        const r = await record(meter); if (!box.isConnected || at !== i) { if (r) URL.revokeObjectURL(r.url); return; } state(false); if (!r) return; drop(); url = r.url;
        hx(`${r.quiet ? '<div class="notice warn">Hầu như không nghe thấy tiếng. Lại gần micro hơn, hoặc nói to hơn nhé.</div>' : ''}<div class="row gap wrap center"><button type="button" class="btn" id="spP">${icon('play')} Nghe lại tôi</button><button type="button" class="btn" id="spB">Mẫu rồi tới tôi</button></div>${rate()}`); A.hold(); play();
      } catch (e) { if (!box.isConnected) return; state(false); hx(`<div class="notice warn">${esc(WHY[e.name] || 'Chưa ghi được: ' + (e.message || e.name || 'lỗi lạ'))}</div>${rate()}`); }
    }
    function next(v) { marks[i] = v; A.spot.put('noi-' + id, { ix: Array.from(pick), marks }); if (v) A.addXP(v === 2 ? 4 : 2, box); quit(); drop(); if (++i < L.length) return draw(); end(); }
    function end() {
      A.spot.clear('noi-' + id); A.focus(false); const got = marks.reduce((s, x) => s + (x || 0), 0) / (2 * L.length), st = got >= .8 ? 3 : got >= .45 ? 2 : 1, first = A.playSave((E ? 'en:noi:' + id.slice(3) : 'noi:' + id), st), xp = first ? 15 : 5; A.addXP(xp); if (A.markDaily) A.markDaily('lesson'); if (st > 1) A.party();
      view().innerHTML = `<a class="back" href="#${back}">${icon('back')} ${backT}</a><section class="step"><div class="big-stars center-t">${'★'.repeat(st)}<span class="off">${'★'.repeat(3 - st)}</span></div>${A.finish(st > 1, `Nói xong ${L.length} câu`, st === 1 ? 'Nói nhiều lần miệng sẽ quen dần. Mai thử lại bộ này nhé.' : 'Giờ thử nói mà không nhìn chữ xem sao.')}${A.after(home, { again: 'spG', againT: all.length > N ? 'Luyện lại, câu khác' : 'Luyện lại' })}</section>`; window.scrollTo(0, 0); A.enter(view(), 1); $('#spG').onclick = () => A.rerender();
    }
    box.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; if (b.id === 'spR' || b.id === 'spA') talk(); else if (b.id === 'spP') play(); else if (b.id === 'spB') model(L[i][0]).then(ok => { if (ok && box.isConnected) play(); }); else if (b.id === 'spN') next(0); else if (b.dataset.r) next(+b.dataset.r); };
    draw();
  };
  addEventListener('hashchange', quit); addEventListener('pagehide', quit);
})();

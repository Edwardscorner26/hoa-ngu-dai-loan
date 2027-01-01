/* Lõi: pinyin, chú âm, tách từ, hiển thị ruby, lưu trữ, SRS, giọng đọc */
(function () {
  'use strict';
  const W = window;

  /* ---------- Pinyin ---------- */
  const TONE_MARKS = {
    'ā': ['a', 1], 'á': ['a', 2], 'ǎ': ['a', 3], 'à': ['a', 4],
    'ē': ['e', 1], 'é': ['e', 2], 'ě': ['e', 3], 'è': ['e', 4],
    'ī': ['i', 1], 'í': ['i', 2], 'ǐ': ['i', 3], 'ì': ['i', 4],
    'ō': ['o', 1], 'ó': ['o', 2], 'ǒ': ['o', 3], 'ò': ['o', 4],
    'ū': ['u', 1], 'ú': ['u', 2], 'ǔ': ['u', 3], 'ù': ['u', 4],
    'ǖ': ['v', 1], 'ǘ': ['v', 2], 'ǚ': ['v', 3], 'ǜ': ['v', 4], 'ü': ['v', 0]
  };
  const MARK_OF = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', v: 'ǖǘǚǜ' };

  // "lǜ" -> {base:'lv', tone:4}
  function parseSyl(s) {
    let base = '', tone = 0;
    for (const ch of s.toLowerCase()) {
      if (TONE_MARKS[ch]) { base += TONE_MARKS[ch][0]; if (TONE_MARKS[ch][1]) tone = TONE_MARKS[ch][1]; }
      else if (/[a-z]/.test(ch)) base += ch;
      else if (/[1-5]/.test(ch)) tone = +ch === 5 ? 0 : +ch;
    }
    return { base, tone };
  }
  function sylls(py) { return (py || '').trim().split(/\s+/).filter(Boolean); }
  // tone-marked from base+tone
  function mark(base, tone) {
    if (!tone) return base.replace(/v/g, 'ü');
    let idx = -1;
    if (base.includes('a')) idx = base.indexOf('a');
    else if (base.includes('e')) idx = base.indexOf('e');
    else if (base.includes('ou')) idx = base.indexOf('o');
    else { for (let i = base.length - 1; i >= 0; i--) if ('iouv'.includes(base[i])) { idx = i; break; } }
    if (idx < 0) return base;
    const v = base[idx];
    return (base.slice(0, idx) + MARK_OF[v][tone - 1] + base.slice(idx + 1)).replace(/v/g, 'ü');
  }
  // "ni3 hao3" or "ni3hao3" -> "nǐ hǎo"
  function numToMarked(str) {
    return str.replace(/([a-züv]+)([0-5])/gi, (m, b, t) => mark(b.toLowerCase().replace(/ü/g, 'v'), +t % 5));
  }
  const toneless = py => sylls(py).map(s => parseSyl(s).base).join('');
  const tonesOf = py => sylls(py).map(s => parseSyl(s).tone);

  /* ---------- Chú âm (Zhuyin) ---------- */
  const ZY_INIT = { b: 'ㄅ', p: 'ㄆ', m: 'ㄇ', f: 'ㄈ', d: 'ㄉ', t: 'ㄊ', n: 'ㄋ', l: 'ㄌ', g: 'ㄍ', k: 'ㄎ', h: 'ㄏ', j: 'ㄐ', q: 'ㄑ', x: 'ㄒ', zh: 'ㄓ', ch: 'ㄔ', sh: 'ㄕ', r: 'ㄖ', z: 'ㄗ', c: 'ㄘ', s: 'ㄙ' };
  const ZY_FIN = {
    a: 'ㄚ', o: 'ㄛ', e: 'ㄜ', ai: 'ㄞ', ei: 'ㄟ', ao: 'ㄠ', ou: 'ㄡ', an: 'ㄢ', en: 'ㄣ', ang: 'ㄤ', eng: 'ㄥ', er: 'ㄦ',
    i: 'ㄧ', ia: 'ㄧㄚ', ie: 'ㄧㄝ', iao: 'ㄧㄠ', iou: 'ㄧㄡ', ian: 'ㄧㄢ', in: 'ㄧㄣ', iang: 'ㄧㄤ', ing: 'ㄧㄥ', io: 'ㄧㄛ',
    u: 'ㄨ', ua: 'ㄨㄚ', uo: 'ㄨㄛ', uai: 'ㄨㄞ', uei: 'ㄨㄟ', uan: 'ㄨㄢ', uen: 'ㄨㄣ', uang: 'ㄨㄤ', ueng: 'ㄨㄥ', ong: 'ㄨㄥ',
    v: 'ㄩ', ve: 'ㄩㄝ', van: 'ㄩㄢ', vn: 'ㄩㄣ', iong: 'ㄩㄥ'
  };
  const Y_W = { yi: 'i', ya: 'ia', ye: 'ie', yao: 'iao', you: 'iou', yan: 'ian', yin: 'in', yang: 'iang', ying: 'ing', yong: 'iong', yo: 'io', yu: 'v', yue: 've', yuan: 'van', yun: 'vn', wu: 'u', wa: 'ua', wo: 'uo', wai: 'uai', wei: 'uei', wan: 'uan', wen: 'uen', wang: 'uang', weng: 'ueng' };
  const ZY_TONE = ['˙', '', 'ˊ', 'ˇ', 'ˋ'];
  function sylToZhuyin(s) {
    const { base, tone } = parseSyl(s);
    if (!base) return s;
    let init = '', fin = base;
    if (Y_W[base]) { fin = Y_W[base]; }
    else {
      const m = base.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])?(.*)$/);
      init = m[1] || ''; fin = m[2];
      if (/^[jqx]$/.test(init) && fin[0] === 'u') fin = 'v' + fin.slice(1);
      if (fin === 'iu') fin = 'iou'; else if (fin === 'ui') fin = 'uei'; else if (fin === 'un') fin = 'uen';
    }
    let out;
    if (/^(zh|ch|sh|r|z|c|s)$/.test(init) && fin === 'i') out = ZY_INIT[init];
    else out = (ZY_INIT[init] || '') + (ZY_FIN[fin] || fin);
    return tone === 0 ? '˙' + out : out + ZY_TONE[tone];
  }
  const toZhuyin = py => sylls(py).map(sylToZhuyin).join(' ');

  /* ---------- Từ điển (lexicon) ---------- */
  const LEX = new Map();   // word -> [entries]
  const LEX_LIST = [];
  let MAXLEN = 1;
  function addEntry(w, py, vi, extra) {
    if (!w) return;
    const e = Object.assign({ w, py: py.trim(), vi: (vi || '').trim(), rank: LEX_LIST.length }, extra || {});
    e.key = toneless(e.py); e.tones = tonesOf(e.py);
    if (!LEX.has(w)) LEX.set(w, []);
    LEX.get(w).push(e); LEX_LIST.push(e);
    if (w.length > MAXLEN) MAXLEN = Math.min(w.length, 10);
  }
  function loadLexicon(text) {
    text.split('\n').forEach(line => {
      line = line.trim(); if (!line || line.startsWith('#')) return;
      const [w, py, vi, pos] = line.split('|');
      if (w && py) addEntry(w.trim(), py, vi, pos ? { pos: pos.trim() } : null);
    });
  }
  // Tra từ: từ điển khóa học, rồi tới thông tin đã lưu khi người học thêm từ từ trang Tra từ
  const lookup = w => (function () { // nghĩa người học tự sửa khi lưu từ bản ghi âm được ưu tiên
    const l = (LEX.get(w) || [])[0], s = l && W.Core && W.Core.Store && W.Core.Store.state.wordInfo, x = s && s[w]; return l && x && x.ex && x.vi ? Object.assign({}, l, { vi: x.vi }) : l; })() || (function () { const s = W.Core && W.Core.Store && W.Core.Store.state.wordInfo; const x = s && s[w]; return x ? { w, py: x.py, vi: x.vi, key: toneless(x.py), tones: tonesOf(x.py) } : null; })();

  const isHan = ch => /[㐀-鿿豈-﫿]/.test(ch);
  // Tách từ tối đa từ trái sang (forward maximum matching)
  function segment(text) {
    const out = []; const chars = Array.from(text || '');
    let i = 0;
    while (i < chars.length) {
      const ch = chars[i];
      if (isHan(ch)) {
        let found = null;
        for (let L = Math.min(MAXLEN, chars.length - i); L >= 1; L--) {
          const w = chars.slice(i, i + L).join('');
          if (LEX.has(w)) { found = w; break; }
        }
        if (!found) found = ch;
        const e = lookup(found);
        out.push({ w: found, py: e ? e.py : '', han: true, known: !!e });
        i += Array.from(found).length;
      } else if (/[A-Za-z0-9.%+\-/°ΩµμΩ]/.test(ch)) {
        let j = i; while (j < chars.length && /[A-Za-z0-9.%+\-/°ΩµμΩ]/.test(chars[j])) j++;
        out.push({ w: chars.slice(i, j).join(''), han: false }); i = j;
      } else { out.push({ w: ch, han: false, punct: true }); i++; }
    }
    return out;
  }
  // Biến điệu của 不 và 一 khi đọc (不貴 bú guì, 一杯 yì bēi, 一個 yí ge); chỉ dùng để hiển thị.
  // Số thứ tự và 一 đứng cuối một từ thì giữ nguyên: 一月 yī yuè, 一號 yī hào, 星期一, 萬一, 唯一
  const NUMERAL = '零一二三四五六七八九十兩';
  function sandhi(tokens) {
    const flat = [];
    tokens.forEach((t, ti) => { if (!t.han || !t.py) return; const ss = sylls(t.py); const cs = Array.from(t.w); if (ss.length !== cs.length) return; cs.forEach((c, k) => flat.push({ c, s: ss[k], ti, k })); });
    for (let i = 0; i < flat.length; i++) {
      const x = flat[i], nx = flat[i + 1], pv = flat[i - 1];
      if (!nx || nx.ti - x.ti > 1) continue;
      // không đổi khi có dấu câu chen giữa
      if (nx.ti !== x.ti && tokens.slice(x.ti + 1, nx.ti).some(t => !t.han)) continue;
      const nt = parseSyl(nx.s).tone;
      if (x.c === '不' && x.s === 'bù' && nt === 4) x.s = 'bú';
      else if (x.c === '一' && x.s === 'yī' && !NUMERAL.includes(nx.c) && !(pv && '第十週期拜統唯萬'.includes(pv.c)) && !'月號'.includes(nx.c) && !(pv && (pv.c === '月' && nx.c === '日' || pv.c === '買' && nx.c === '送')) && !(x.k && nx.ti !== x.ti) && !'喔啦啊吧嗎呢欸囉'.includes(nx.c)) x.s = (nt === 4 || nt === 0) ? 'yí' : 'yì';
      else continue;
      const t = tokens[x.ti]; const ss = sylls(t.py); ss[x.k] = x.s; t.py = ss.join(' ');
    }
    return tokens;
  }
  const segmentShow = text => sandhi(segment(text).map(t => Object.assign({}, t)));
  const pinyinOf = text => segmentShow(text).map(t => t.han ? (t.py || '?') : t.w).join(' ').replace(/ ([，。！？、；：」』）,.!?])/g, '$1').replace(/([「『（]) /g, '$1');

  /* ---------- Escape & ruby ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Phiên âm luôn vẽ sẵn cả pinyin (.rp) lẫn chú âm (.rz). Kiểu nào hiện ra do lớp ann-… của thân trang quyết định (xem app.css),
  // nên người học đổi kiểu, hay ẩn đi, là đổi ngay tại chỗ: không phải vẽ lại trang, không mất bài đang làm.
  const ZY = new Map(), zyOf = s => { let z = ZY.get(s); if (z === undefined) ZY.set(s, z = sylToZhuyin(s)); return z; };
  const ann2 = py => `<span class="rp">${esc(py)}</span><span class="rz">${esc(sylls(py || '').map(zyOf).join(' '))}</span>`, rt = py => `<rt><span class="rx">${ann2(py)}</span></rt>`;
  // opts: { ann: 'none' để không ghi phiên âm (thi thử, nghe chưa mở chữ), gloss: chạm vào từ để tra }
  function ruby(text, opts) {
    opts = opts || {};
    return segmentShow(text).map(t => {
      if (!t.han) return t.punct ? esc(t.w) : `<span class="lat">${esc(t.w)}</span>`;
      const chars = Array.from(t.w); const ss = sylls(t.py);
      let inner;
      if (opts.ann === 'none' || !t.py) inner = esc(t.w);
      else if (ss.length === chars.length) inner = chars.map((c, k) => `<ruby>${esc(c)}${rt(ss[k])}</ruby>`).join('');
      else inner = `<ruby>${esc(t.w)}${rt(t.py)}</ruby>`;
      return opts.gloss && t.known ? `<span class="w" data-w="${esc(t.w)}" tabindex="0">${inner}</span>` : `<span class="t">${inner}</span>`;
    }).join('');
  }

  /* ---------- IME: bộ gõ pinyin -> chữ phồn thể ---------- */
  // buffer: chữ cái + số thanh tùy chọn, vd "wo3men" hoặc "women"
  function imeCandidates(buffer, limit) {
    limit = limit || 10;
    const letters = buffer.replace(/[^a-zü]/gi, '').toLowerCase().replace(/ü/g, 'v');
    if (!letters) return [];
    // vị trí số thanh: toneAfter[n] = thanh gõ sau n chữ cái
    const toneAfter = {}; let n = 0;
    for (const ch of buffer.toLowerCase()) { if (/[a-zü]/.test(ch)) n++; else if (/[1-5]/.test(ch)) toneAfter[n] = (+ch) % 5; }
    const full = [], comp = [], seen = new Set();
    for (const e of LEX_LIST) {
      if (!e.key) continue;
      const id = e.w + '|' + e.py;
      if (seen.has(id)) continue;
      if (letters.startsWith(e.key)) {
        const rest = letters.slice(e.key.length);
        if (/^[iuv]/.test(rest) || /^n(?![aeiouv])/.test(rest) || /^g(?![aeiou])/.test(rest) || /^r$/.test(rest)) continue;
        let pos = 0, mismatch = false;
        sylls(e.py).forEach((s, k) => { pos += parseSyl(s).base.length; if (pos in toneAfter && toneAfter[pos] !== e.tones[k]) mismatch = true; });
        seen.add(id); full.push({ e, len: e.key.length, mismatch });
      } else if (letters.length >= 2 && e.key.startsWith(letters) && e.w.length > 1) {
        seen.add(id); comp.push({ e, len: letters.length, completion: true });
      }
    }
    full.sort((a, b) => (a.mismatch - b.mismatch) || (b.len - a.len) || (a.e.rank - b.e.rank));
    comp.sort((a, b) => (a.e.key.length - b.e.key.length) || (a.e.rank - b.e.rank));
    const good = full.filter(x => !x.mismatch), bad = full.filter(x => x.mismatch);
    return good.concat(comp.slice(0, 4), bad).slice(0, limit);
  }
  // bỏ phần buffer tương ứng với ứng viên đã chọn; trả về {rest, typed}
  function imeConsume(buffer, cand) {
    if (cand.completion) return { rest: '', typed: buffer };
    let need = cand.e.key.length, i = 0;
    while (i < buffer.length && need > 0) { if (/[a-zü]/i.test(buffer[i])) need--; i++; }
    if (i < buffer.length && /[1-5]/.test(buffer[i])) i++;
    while (i < buffer.length && /['\s]/.test(buffer[i])) i++;
    return { rest: buffer.slice(i), typed: buffer.slice(0, i) };
  }
  // thanh người học gõ cho từng âm tiết (null nếu không gõ số)
  function typedTones(typed, py) {
    const res = []; const ss = sylls(py).map(s => parseSyl(s).base);
    let buf = typed.toLowerCase().replace(/['\s]/g, ''), p = 0;
    ss.forEach(b => {
      p += b.length; let t = null;
      // tìm số ngay sau âm tiết
      const letters = buf.replace(/[1-5]/g, '');
      let cnt = 0, idx = -1;
      for (let k = 0; k < buf.length; k++) { if (/[a-zü]/.test(buf[k])) { cnt++; if (cnt === p) { idx = k; break; } } }
      if (idx >= 0 && /[1-5]/.test(buf[idx + 1] || '')) t = (+buf[idx + 1]) % 5;
      void letters; res.push(t);
    });
    return res;
  }

  /* ---------- Lưu trữ ---------- */
  const raw = {
    get(k) { try { return W.localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { W.localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del(k) { try { W.localStorage.removeItem(k); } catch (e) { /* bỏ qua */ } }
  };
  /* ---------- Người học trên máy này ----------
     Mỗi người một ngăn riêng trong trình duyệt. Người đầu tiên (me) dùng đúng các khóa cũ nên tiến độ có từ trước vẫn nguyên; người khác có tiền tố “hn.<id>/”.
     Tab đang mở giữ nguyên người của nó đến khi tải lại, nên đổi người ở tab khác không làm hai người lẫn vào nhau. */
  const PK = 'hn-nguoi-hoc', DEV = new Set([PK, 'hn-tk-cfg']);
  const People = {
    cur: 'me',
    read() { let x = null; try { x = JSON.parse(raw.get(PK)); } catch (e) { /* hỏng thì dùng danh sách mới */ } if (!x || !Array.isArray(x.all) || !x.all.length) x = { cur: 'me', all: [{ id: 'me', name: '', av: 0 }] }; return x; },
    // Đọc lại rồi mới sửa: tab khác có thể vừa thêm người
    edit(fn) { const x = this.read(); fn(x); if (!x.all.some(p => p.id === 'me')) x.all.unshift({ id: 'me', name: '', av: 0 }); if (!x.all.some(p => p.id === x.cur)) x.cur = 'me'; raw.set(PK, JSON.stringify(x)); return x; },
    list() { return this.read().all; },
    me() { return this.list().find(p => p.id === this.cur) || { id: this.cur, name: '', av: 0 }; },
    set(o) { this.edit(x => { const p = x.all.find(y => y.id === this.cur); if (p) Object.assign(p, o); }); },
    add(o) { const id = 'n' + Math.random().toString(36).slice(2, 9); this.edit(x => { x.all.push(Object.assign({ name: '', av: 0 }, o, { id })); }); return id; },
    // Đổi người: ghi lựa chọn rồi tải lại trang, để mọi phần đều đọc đúng ngăn mới
    go(id, hash) { this.edit(x => { x.cur = id; }); try { W.sessionStorage.removeItem('hn-vi-tri'); W.sessionStorage.setItem('hn-da-chon', '1'); } catch (e) { /* bỏ qua */ } W.location.hash = hash || '#home'; W.location.reload(); },
    pre: id => id === 'me' ? '' : 'hn.' + id + '/',
    keysOf(id) { const o = []; try { for (let i = 0; i < W.localStorage.length; i++) { const k = W.localStorage.key(i); if (id === 'me' ? /^(tocfl-tw-|hn-)/.test(k) && !DEV.has(k) : k.startsWith(this.pre(id))) o.push(k); } } catch (e) { /* bỏ qua */ } return o; },
    dbName(id) { id = id || this.cur; return 'hoa-ngu-ghi-am' + (id === 'me' ? '' : '.' + id); },
    // Xóa hẳn dữ liệu của một người khỏi máy này
    wipe(id) { this.keysOf(id).forEach(raw.del); try { W.indexedDB.deleteDatabase(this.dbName(id)); } catch (e) { /* bỏ qua */ } this.edit(x => { x.all = x.all.filter(p => p.id !== id); }); }
  };
  { const x = People.read(); if (x.all.some(p => p.id === x.cur)) People.cur = x.cur; }
  // Ngăn của người đang học: mọi phần khác lưu gì vào trình duyệt đều đi qua đây
  const ls = { key: k => People.pre(People.cur) + k, get(k) { return raw.get(this.key(k)); }, set(k, v) { return raw.set(this.key(k), v); }, del(k) { raw.del(this.key(k)); } };
  const LS_KEY = 'tocfl-tw-state-v1';
  function freshState() {
    return {
      v: 1, gen: 2, updatedAt: 0,
      settings: { ann: 'pinyin', showTrans: true, hints: 'auto', rate: 0.9, voiceURI: '', ai: true, claudeVoice: false, en: true, theme: '', voiceEn: '', zh2: true },
      lessons: {}, structures: {}, vocab: {}, evocab: {}, errors: [], ex: {}, listening: {}, reading: {}, writing: {}, created: [],
      notebooks: [{ id: 'nb-main', name: 'Sổ tay của tôi', words: [] }], history: [], wordInfo: {}, aiCache: {},
      last: null, days: {}, play: {}, cls: {}
    };
  }
  /* ---------- Gộp tiến độ từ hai nơi (hai thiết bị, hai tài khoản, tệp sao lưu) ---------- */
  const tm = x => x || 0;
  const cardMod = c => Math.max(tm(c.mod), tm(c.last), tm(c.mastered), tm(c.added));
  function mergeState(a, b) {
    const o = JSON.parse(JSON.stringify(a)); b = b || {};
    const each = (obj, fn) => Object.keys(obj || {}).forEach(k => fn(k, obj[k]));
    each(b.lessons, (id, r) => { const l = o.lessons[id]; if (!l) { o.lessons[id] = r; return; } if (tm(r.max) > tm(l.max)) l.step = r.step; l.max = Math.max(tm(l.max), tm(r.max)); l.done = !!(l.done || r.done); l.doneAt = l.doneAt || r.doneAt; if (tm(r.rt) > tm(l.rt)) { l.r = r.r; l.rt = r.rt; } l.results = Object.assign({}, r.results, l.results); l.errors = Array.from(new Set((l.errors || []).concat(r.errors || []))); });
    each(b.structures, (id, r) => { const l = o.structures[id]; if (!l) { o.structures[id] = r; return; } const intro = [l.introduced, r.introduced].filter(Boolean); if (tm(r.attempts) > tm(l.attempts)) Object.assign(l, { mastery: r.mastery, attempts: r.attempts, correct: r.correct }); l.introduced = intro.length ? Math.min(...intro) : l.introduced; });
    ['vocab', 'evocab'].forEach(k => each(b[k], (w, r) => { const l = (o[k] = o[k] || {})[w]; if (!l || cardMod(r) > cardMod(l)) o[k][w] = l && l.i && !r.i ? Object.assign({ i: l.i }, r) : r; }));
    const errs = new Map(); (o.errors || []).forEach(e => errs.set(e.id, e));
    (b.errors || []).forEach(e => { const l = errs.get(e.id); if (!l || Math.max(tm(e.mod), tm(e.t)) > Math.max(tm(l.mod), tm(l.t))) errs.set(e.id, e); });
    o.errors = Array.from(errs.values()).sort((x, y) => tm(x.t) - tm(y.t));
    each(b.ex, (id, r) => { const l = o.ex[id]; if (!l || tm(r.tries) > tm(l.tries)) o.ex[id] = r; });
    ['listening', 'reading'].forEach(k => each(b[k], (id, r) => { const l = (o[k] = o[k] || {})[id]; if (!l || tm(r.t) > tm(l.t)) o[k][id] = r; }));
    each(b.writing, (id, r) => { const l = (o.writing = o.writing || {})[id]; if (!l) { o.writing[id] = r; return; } const vs = new Map(); (l.versions || []).concat(r.versions || []).forEach(v => vs.set(v.t, v)); l.versions = Array.from(vs.values()).sort((x, y) => x.t - y.t).slice(-20); if (!l.draft) l.draft = r.draft; });
    const cr = new Map(); (o.created || []).concat(b.created || []).forEach(c => cr.set(c.t + '|' + c.text, c)); o.created = Array.from(cr.values()).sort((x, y) => x.t - y.t).slice(-200);
    // những thứ người học đã xóa (từ trong sổ, cả sổ, lịch sử tra): nhớ giờ xóa để máy khác không chép ngược trở lại
    const gone = o.gone = Object.assign({}, o.gone); each(b.gone, (k, t) => { gone[k] = Math.max(tm(gone[k]), t); }); Object.keys(o.evocab || {}).forEach(w => { if (tm(gone['e|' + w]) >= cardMod(o.evocab[w])) delete o.evocab[w]; });
    const nbs = new Map(); (o.notebooks || []).forEach(n => nbs.set(n.id, n));
    (b.notebooks || []).forEach(n => { const l = nbs.get(n.id); if (!l) { nbs.set(n.id, JSON.parse(JSON.stringify(n))); return; } if (tm(n.mod) > tm(l.mod)) { l.name = n.name; l.mod = n.mod; } const have = new Map(l.words.map(x => [x.w, x])); n.words.forEach(x => { const h = have.get(x.w); if (!h) l.words.push(x); else if (tm(x.t) > tm(h.t)) h.t = x.t; }); });
    const kept = Array.from(nbs.values()).filter(n => !gone['n|' + n.id]); kept.forEach(n => { n.words = n.words.filter(x => !(gone['w|' + n.id + '|' + x.w] >= tm(x.t))); });
    o.notebooks = kept.length ? kept : [{ id: 'nb-main', name: 'Sổ tay của tôi', words: [] }];
    const hs = new Map(); (o.history || []).concat(b.history || []).forEach(h => { const l = hs.get(h.q); if (!l || h.t > l.t) hs.set(h.q, h); });
    o.history = Array.from(hs.values()).filter(h => tm(h.t) > tm(gone.h)).sort((x, y) => y.t - x.t).slice(0, 60);
    o.wordInfo = Object.assign({}, b.wordInfo, o.wordInfo);
    each(b.days, (d, n) => { o.days[d] = Math.max(tm(o.days[d]), tm(n)); });
    if (b.xp) { const x = o.xp = o.xp || { total: 0, days: {} }; each(b.xp.days, (d, n) => { x.days[d] = Math.max(tm(x.days[d]), tm(n)); }); x.total = Math.max(tm(x.total), tm(b.xp.total), Object.values(x.days).reduce((s, n) => s + n, 0)); }
    each(b.topicBest, (id, r) => { const l = (o.topicBest = o.topicBest || {})[id]; if (!l) { o.topicBest[id] = r; return; } if (r.quiz !== undefined) l.quiz = Math.max(l.quiz ?? 0, r.quiz); if (r.match) l.match = l.match ? Math.min(l.match, r.match) : r.match; });
    each(b.hanzi, (c, r) => { const l = (o.hanzi = o.hanzi || {})[c]; if (!l || tm(r.t) > tm(l.t)) o.hanzi[c] = r; });
    each(b.exams, (id, r) => { const l = (o.exams = o.exams || {})[id]; if (!l) { o.exams[id] = r; return; } const at = new Map(); (r.attempts || []).concat(l.attempts || []).forEach(x => at.set(x.t, x)); l.attempts = Array.from(at.values()).sort((x, y) => x.t - y.t).slice(-10); const best = [l.best, r.best].filter(x => typeof x === 'number'); l.best = best.length ? Math.max(...best) : null; });
    each(b.daily, (d, r) => { o.daily = o.daily || {}; o.daily[d] = Object.assign({}, r, o.daily[d]); });
    // trò chơi, chuyến đi, nhập môn, câu đố mỗi ngày: giữ kết quả tốt nhất và lần chơi mới nhất
    each(b.play, (k, r) => { const l = (o.play = o.play || {})[k]; if (!l) { o.play[k] = r; return; } l.best = Math.max(tm(l.best), tm(r.best)); l.n = Math.max(tm(l.n), tm(r.n)); if (tm(r.t) > tm(l.t)) { l.t = r.t; if (r.x !== undefined) l.x = r.x; } });
    if (b.self || o.self) { const sf = new Map(); (o.self || []).concat(b.self || []).forEach(x => sf.set(x.t, x)); o.self = Array.from(sf.values()).sort((x, y) => x.t - y.t).slice(-40); } // các lần tự đánh giá
    each(b.cls, (c, r) => { const l = (o.cls = o.cls || {})[c]; if (!l || tm(r.t) > tm(l.t)) o.cls[c] = r; }); Object.keys(o.cls || {}).forEach(c => { if (tm(gone['c|' + c]) >= tm(o.cls[c].t)) delete o.cls[c]; });
    if (b.me && (!o.me || tm(b.me.mod) > tm(o.me.mod))) o.me = b.me;
    if (b.plan && (!o.plan || tm(b.plan.savedAt) > tm(o.plan.savedAt))) o.plan = b.plan;
    if (b.last && (!o.last || tm(b.last.t) > tm(o.last.t))) o.last = b.last;
    o.updatedAt = Math.max(tm(a.updatedAt), tm(b.updatedAt));
    return o;
  }

  // Cập nhật tiến độ tại chỗ: trang đang mở (bài học, bài viết, cài đặt) vẫn giữ đúng đối tượng nó đang dùng, nên việc đang làm không bị lạc
  function graft(t, s) {
    const obj = x => x && typeof x === 'object';
    const one = (a, b) => { if (a === b || !obj(a) || !obj(b) || Array.isArray(a) !== Array.isArray(b)) return b; graft(a, b); return a; };
    if (Array.isArray(t)) { const by = new Map(); t.forEach(x => { if (obj(x) && x.id) by.set(x.id, x); }); const n = s.map(x => obj(x) && x.id && by.has(x.id) ? one(by.get(x.id), x) : x); t.length = 0; n.forEach(x => t.push(x)); return t; }
    Object.keys(t).forEach(k => { if (!(k in s)) delete t[k]; }); Object.keys(s).forEach(k => { t[k] = one(t[k], s[k]); }); return t;
  }

  /* ---------- Nén + mã hóa base64 (dùng cho lưu đám mây và đồng bộ) ---------- */
  const b64 = { enc(buf) { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }, dec(str) { const s = atob(str); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; } };
  async function gz(text) { const enc = new TextEncoder().encode(text); if (typeof CompressionStream === 'undefined') return { z: false, bytes: enc }; const st = new Blob([enc]).stream().pipeThrough(new CompressionStream('gzip')); return { z: true, bytes: new Uint8Array(await new Response(st).arrayBuffer()) }; }
  async function gunz(bytes, z) { if (!z) return new TextDecoder().decode(bytes); const st = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')); return new Response(st).text(); }
  // bản sao gọn để gửi đi: bỏ bộ nhớ tạm của AI
  const portable = st => { const c = Object.assign({}, st); delete c.aiCache; return c; };

  const Store = {
    state: freshState(), docRef: null, saving: false, pending: false, timer: null, status: 'local', canWrite: null, account: '',
    listeners: [], onSave: [], raw: null, full: false, // raw: bản cuối mà tab này đã đọc hoặc ghi
    load() {
      const raw = ls.get(LS_KEY);
      if (raw) { try { this.state = this.normalize(JSON.parse(raw)); } catch (e) { ls.set(LS_KEY + '-hong', raw); /* hỏng thì dùng mới, giữ lại bản cũ */ } }
      this.raw = raw;
      // Tab khác vừa lưu: nhận ngay tiến độ của tab đó
      W.addEventListener('storage', ev => {
        if (ev.key === ls.key(LS_KEY) && ev.newValue && ev.newValue !== this.raw) this.fromTab(ev.newValue);
        if (ev.key === PK && !People.list().some(p => p.id === People.cur)) { this.dead = true; W.location.reload(); } // người này vừa bị xóa khỏi máy ở tab khác: không ghi lại nữa
      });
      return this.state;
    },
    normalize(s) { const st = Object.assign(freshState(), s); st.gen = s.gen || 1; // gen 1: người dùng có từ trước khi trang mở cho nhiều người
       st.settings = Object.assign(freshState().settings, s.settings); return st; },
    fromTab(raw) { try { graft(this.state, this.normalize(JSON.parse(raw))); this.raw = raw; this.listeners.forEach(f => f('tab')); } catch (e) { /* bỏ qua */ } },
    // Ghi xuống trình duyệt. Tab khác đã ghi mà tab này chưa biết (bị tạm dừng ở nền) thì gộp trước, không ghi đè
    write() {
      if (this.dead) return;
      const disk = ls.get(LS_KEY);
      if (disk && disk !== this.raw) try { const o = this.normalize(JSON.parse(disk)); graft(this.state, tm(o.resetAt) > tm(this.state.resetAt) ? o : this.normalize(mergeState(this.state, o))); } catch (e) { /* bỏ qua */ }
      let s = JSON.stringify(this.state), ok = ls.set(LS_KEY, s);
      if (!ok && Object.keys(this.state.aiCache || {}).length) { this.state.aiCache = {}; s = JSON.stringify(this.state); ok = ls.set(LS_KEY, s); } // hết chỗ: bỏ bộ nhớ tạm trước
      if (ok) this.raw = s; const was = this.full; this.full = !ok; if (was !== this.full) this.listeners.forEach(f => f('full'));
    },
    forget(k) { const g = this.state.gone = this.state.gone || {}; g[k] = Date.now(); const ks = Object.keys(g); if (ks.length > 600) ks.sort((a, b) => g[a] - g[b]).slice(0, ks.length - 600).forEach(x => delete g[x]); },
    // Gộp dữ liệu từ nơi khác vào máy này. live: cùng một người ở máy khác, nên lệnh “Xóa toàn bộ tiến độ” bên nào mới hơn thì theo bên đó
    mergeIn(other, live) {
      if (live && tm(this.state.resetAt) > tm(other.resetAt)) return false;
      const before = JSON.stringify(portable(this.state)), all = live && tm(other.resetAt) > tm(this.state.resetAt), ai = this.state.aiCache; graft(this.state, this.normalize(all ? other : mergeState(this.state, this.normalize(other)))); if (all) this.state.aiCache = ai || {}; const changed = before !== JSON.stringify(portable(this.state)); this.write(); if (changed) this.listeners.forEach(f => f('remote')); return changed; },
    async connectRemote() {
      if (!W.claude || typeof W.claude.use !== 'function') return;
      try {
        const [db, user] = await Promise.all([W.claude.use('db'), W.claude.use('user')]);
        if (!user) { this.status = 'signed-out'; this.listeners.forEach(f => f('status')); return; }
        try { const me = await user.me(); this.account = (me && me.name) || ''; } catch (e) { /* bỏ qua */ }
        if (!db) { this.status = 'signed-out'; this.listeners.forEach(f => f('status')); return; }
        const id = await user.id(); if (!id) { this.status = 'signed-out'; this.listeners.forEach(f => f('status')); return; }
        try { this.canWrite = await user.can('data.write'); } catch (e) { this.canWrite = null; }
        if (this.canWrite === false) { this.status = 'view-only'; this.listeners.forEach(f => f('status')); return; }
        this.docRef = db.doc('data/users/' + id + '/progress');
        const snap = await this.docRef.get();
        if (snap.exists) {
          const d = snap.data() || {};
          let remote = null;
          if (d.z) remote = JSON.parse(await gunz(b64.dec(d.z), d.gz !== false)); else if (d.json) remote = JSON.parse(d.json);
          if (remote) this.mergeIn(remote, true);
        }
        this.status = 'cloud'; this.listeners.forEach(f => f('status'));
        this.flush();
      } catch (e) { this.status = this.docRef ? 'cloud-error' : 'local'; this.listeners.forEach(f => f('status')); }
    },
    save() {
      this.state.updatedAt = Date.now();
      const today = day();
      this.state.days[today] = (this.state.days[today] || 0) + 1;
      // giới hạn kích thước
      if (this.state.errors.length > 400) this.state.errors = this.state.errors.filter(e => !e.resolved).slice(-400);
      const ac = this.state.aiCache || {}; const ak = Object.keys(ac); if (ak.length > 120) ak.slice(0, ak.length - 120).forEach(k => delete ac[k]);
      this.write();
      if (this.docRef) { clearTimeout(this.timer); this.timer = setTimeout(() => this.flush(), 1500); }
      this.onSave.forEach(f => f());
    },
    async flush() {
      if (!this.docRef) return;
      if (this.saving) { this.pending = true; return; }
      this.saving = true;
      try { const p = await gz(JSON.stringify(portable(this.state))); await this.docRef.set({ z: b64.enc(p.bytes), gz: p.z, updatedAt: this.state.updatedAt }); this.status = 'cloud'; }
      catch (e) { this.status = (e && e.code === 'invalid_argument' && this.canWrite !== true) ? 'view-only' : 'cloud-error'; if (this.status === 'view-only') this.docRef = null; }
      this.saving = false;
      this.listeners.forEach(f => f('status'));
      if (this.pending) { this.pending = false; this.flush(); }
    },
    reset() { graft(this.state, freshState()); this.state.resetAt = Date.now(); this.raw = ls.get(LS_KEY); this.save(); },
    exportJSON() { return JSON.stringify(Object.assign({ app: 'hoa-ngu-dai-loan', exportedAt: Date.now() }, portable(this.state))); },
    // mode 'merge' (mặc định) gộp với tiến độ hiện có, 'replace' thay thế
    importJSON(txt, mode) {
      const s = JSON.parse(txt); if (!s || s.v !== 1) throw new Error('Tệp không đúng định dạng');
      if (mode === 'replace') { const ai = this.state.aiCache; graft(this.state, this.normalize(s)); this.state.aiCache = ai; this.state.resetAt = Date.now(); this.raw = ls.get(LS_KEY); } else this.mergeIn(s);
      this.save();
    }
  };

  /* ---------- SRS (lặp lại ngắt quãng) ---------- */
  const DAY = 86400000;
  // Ngày theo giờ của máy (không theo UTC: ở Đài Loan học lúc 7 giờ sáng vẫn phải tính là hôm nay)
  function day(ago) { const d = new Date(); if (ago) d.setDate(d.getDate() - ago); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  // key: 'vocab' là thẻ tiếng Hoa, 'evocab' là thẻ tiếng Anh (khóa là từ viết thường)
  const deck = key => ({
    card(word) { const v = Store.state[key]; if (!v[word]) v[word] = { ease: 2.4, ivl: 0, reps: 0, lapses: 0, due: Date.now(), added: Date.now(), mod: Date.now() }; return v[word]; },
    // g: 0 quên, 1 khó, 2 nhớ, 3 dễ
    grade(word, g) {
      const c = this.card(word);
      if (g === 0) { c.reps = 0; c.lapses++; c.ease = Math.max(1.3, c.ease - 0.2); c.ivl = 0; c.due = Date.now() + 10 * 60000; }
      else {
        if (g === 1) { c.ease = Math.max(1.3, c.ease - 0.15); c.ivl = Math.max(1, c.ivl * 1.2); }
        else if (g === 2) c.ivl = c.reps === 0 ? 1 : c.reps === 1 ? 3 : c.ivl * c.ease;
        else { c.ivl = c.reps === 0 ? 3 : Math.max(4, c.ivl * c.ease * 1.3); c.ease += 0.15; }
        c.reps++; c.due = Date.now() + c.ivl * DAY;
      }
      c.last = Date.now(); c.mod = Date.now();
    },
    status(word) { const c = Store.state[key][word]; if (!c) return 'new'; if (c.mastered) return 'mastered'; if (c.ivl >= 7) return 'known'; return 'learning'; },
    // Từ đã thuộc: không đưa vào ôn tập nữa (có thể bỏ đánh dấu để học lại)
    isMastered(word) { const c = Store.state[key][word]; return !!(c && c.mastered); },
    master(word, on) { const c = this.card(word); if (on) c.mastered = Date.now(); else { delete c.mastered; c.due = Date.now(); } c.mod = Date.now(); },
    due() { const now = Date.now(); const v = Store.state[key]; return Object.keys(v).filter(w => !v[w].mastered && v[w].due <= now); }
  });
  const SRS = deck('vocab'), ESRS = deck('evocab');

  /* ---------- Giọng đọc ---------- */
  const Speech = {
    mode: 'none', voice: null, voices: [], enVoice: null, enVoices: [], claudeTTS: null, ready: false, note: '',
    init() {
      const synth = W.speechSynthesis;
      const pick = () => {
        if (!synth) return;
        this.voices = synth.getVoices().filter(v => /^(zh|cmn)/i.test(v.lang));
        const s = Store.state.settings.voiceURI;
        let v = this.voices.find(x => x.voiceURI === s);
        if (!v) v = this.voices.find(x => /zh[-_]TW|cmn[-_]Hant[-_]TW/i.test(x.lang));
        if (!v) v = this.voices.find(x => /Taiwan|台灣|國語|Mei-Jia|HsiaoChen|Yating|Hanhan|HsiaoYu|YunJhe/i.test(x.name));
        if (!v) v = this.voices.find(x => /zh[-_]CN|cmn/i.test(x.lang));
        if (!v) v = this.voices[0];
        this.voice = v || null;
        // Giọng tiếng Anh: giọng Mỹ tự nhiên trước, rồi giọng Mỹ bất kỳ, rồi giọng Anh
        const E = this.enVoices = synth.getVoices().filter(x => /^en/i.test(x.lang)), US = x => /en[-_]US/i.test(x.lang); this.enVoice = E.find(x => x.voiceURI === Store.state.settings.voiceEn) || E.find(x => US(x) && /natural|google|samantha|aria|jenny|ava|enhanced|premium/i.test(x.name)) || E.find(US) || E.find(x => /en[-_]GB/i.test(x.lang)) || E[0] || null;
        if (v) { this.mode = 'web'; this.note = /TW|Taiwan|台灣|Hant/i.test(v.lang + v.name) ? '' : 'Giọng hiện có không phải giọng Đài Loan (' + v.lang + '). Thanh điệu vẫn đúng nhưng ngữ điệu khác.'; }
        this.ready = true;
        if (W.App) App.onSpeechChange();
      };
      if (synth) { // iPhone và vài máy Android trả danh sách giọng chậm mà không báo: hỏi lại vài lần
        pick(); synth.onvoiceschanged = pick; let n = 0; const again = setInterval(() => { if ((this.voice && this.enVoice) || ++n > 12) return clearInterval(again); if (synth.getVoices().length) pick(); }, 700);
      }
      // phương án dự phòng: giọng Claude trên claude.ai
      if (W.claude && W.claude.use) {
        W.claude.use('tts').then(t => { this.claudeTTS = t; if (this.mode === 'none' && t && Store.state.settings.claudeVoice) { this.mode = 'claude'; this.note = 'Đang dùng giọng đọc của Claude (không phải giọng bản xứ Đài Loan).'; if (W.App) App.onSpeechChange(); } }).catch(() => { });
      }
      setTimeout(() => { this.ready = true; if (W.App) App.onSpeechChange(); }, 1500);
    },
    available(lang) { return lang === 'en' ? !!this.enVoice || (this.mode === 'claude' && !!this.claudeTTS) : this.mode !== 'none'; },
    RATES: [0.6, 0.75, 0.9, 1, 1.25, 1.5, 1.75, 2],
    job: null,
    stop() { const j = this.job; this.job = null; if (j) j.end(false); try { W.speechSynthesis && W.speechSynthesis.cancel(); } catch (e) { } if (this.mode === 'claude') try { this.claudeTTS.stop(); } catch (e) { } },
    // Đoạn dài: đọc theo từng cụm câu, vì vài trình duyệt tự ngắt giọng sau khoảng 15 giây
    partsEn(t) { const o = []; (t.length <= 160 ? [t] : t.match(/[^.!?;\n]+(?:[.!?;](?!\s|$)[^.!?;\n]*)*[.!?;\n"”)]*\s*|[.!?;\n]+/g) || [t]).forEach(s => { if (o.length && o[o.length - 1].length + s.length <= 160) o[o.length - 1] += s; else o.push(s); }); return o.filter(s => s.trim()); },
    parts(t) { if (t.length <= 80) return [t]; const o = []; (t.match(/[^。！？；!?;\n]+[。！？；!?;\n」』”）]*|[。！？；!?;\n]+/g) || [t]).forEach(s => { if (o.length && o[o.length - 1].length + s.length <= 80) o[o.length - 1] += s; else o.push(s); }); return o.filter(s => s.trim()); },
    // trả về Promise kết thúc khi đọc xong: true nếu đọc hết, false nếu bị ngắt (bấm dừng, đọc câu khác, rời trang) hoặc lỗi
    // who: người nói thứ mấy trong hội thoại. Máy có nhiều giọng Đài Loan thì mỗi người một giọng, không thì đổi cao thấp cho dễ phân biệt
    // lang: 'en' thì đọc bằng giọng tiếng Anh, bỏ trống là tiếng Hoa
    speak(text, rate, who, lang) {
      const en = lang === 'en', main = en ? this.enVoice : this.voice;
      rate = rate || Store.state.settings.rate || 0.9;
      const clean = en ? text : text.replace(/[A-Za-z]+:/g, '');
      const synth = W.speechSynthesis, was = synth && (synth.speaking || synth.pending);
      this.stop();
      const claude = !(en && main) && this.mode === 'claude' && this.claudeTTS; if (!(main && (en || this.mode === 'web')) && !claude) return Promise.resolve(false);
      return new Promise(res => {
        let over = false, wd = 0; const job = this.job = { end: ok => { if (over) return; over = true; clearInterval(wd); if (this.job === job) this.job = null; res(ok); } };
        if (claude) { this.claudeTTS.speak(clean, { language: en ? 'en-US' : 'zh-TW', rate: Math.max(0.7, Math.min(1.5, rate)) }).then(() => job.end(true), () => job.end(false)); return; }
        const ps = en ? this.partsEn(clean) : this.parts(clean); let k = 0, since = 0, idle = 0, max = 0;
        const next = () => {
          if (over) return; if (k >= ps.length) return job.end(true);
          try {
            const t = ps[k++], u = job.u = new SpeechSynthesisUtterance(t); // giữ tham chiếu, nếu không Chrome có thể quên báo “đọc xong”
            const alt = who ? (en ? this.enVoices.filter(v => v !== main && /en[-_](US|GB)/i.test(v.lang)) : this.voices.filter(v => v !== main && /TW|Hant/i.test(v.lang)))[who - 1] : null; u.voice = alt || main; u.lang = u.voice.lang; u.rate = rate; if (who && !alt) u.pitch = [1, .78, 1.25][who % 3]; since = Date.now(); idle = 0; max = 8000 + t.length * 900 / rate;
            u.onend = () => { if (job.u === u) next(); }; u.onerror = () => { if (job.u === u) job.end(false); };
            synth.speak(u);
          } catch (e) { job.end(false); }
        };
        // Trình duyệt quên báo hoặc bị treo: không để trang chờ mãi
        wd = setInterval(() => { if (!since) return; idle = synth.speaking || synth.pending ? 0 : idle + 1; if (idle >= 4) next(); else if (Date.now() - since > max) { job.u = null; synth.cancel(); next(); } }, 500);
        if (was) setTimeout(next, 60); else next(); // vừa hủy câu trước: chờ một nhịp, vài trình duyệt bỏ mất câu mới nếu đọc ngay
      });
    }
  };

  /* ---------- Tiện ích ---------- */
  function lcs(a, b) { // trả về mảng cặp chỉ số khớp
    const n = a.length, m = b.length, dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const pairs = []; let i = 0, j = 0;
    while (i < n && j < m) { if (a[i] === b[j]) { pairs.push([i, j]); i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
    return pairs;
  }
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Tách đoạn thành câu, dấu câu ở lại cuối câu. Không dùng (?<=…): iPhone/iPad trước iOS 16.4 không hiểu, cả trang sẽ trắng
  const cut = t => ((t || '').match(/[^。！？!?\n]*[。！？!?]+[」』”）]*|[^。！？!?\n]+/g) || []).map(x => x.trim()).filter(Boolean);
  const stripPunct = s => (s || '').replace(/[\s，。！？、；：「」『』（）,.!?;:"'()…—\-]/g, '');
  const uid = () => Math.random().toString(36).slice(2, 10);

  W.Core = { People, local: ls, device: raw, sandhi, segmentShow, parseSyl, sylls, mark, numToMarked, toneless, tonesOf, sylToZhuyin, toZhuyin, loadLexicon, addEntry, lookup, LEX, LEX_LIST, segment, pinyinOf, esc, ruby, rt, ann2, isHan, imeCandidates, imeConsume, typedTones, Store, SRS, ESRS, Speech, mergeState, gz, gunz, b64, portable, lcs, shuffle, cut, stripPunct, uid, DAY, day };
})();


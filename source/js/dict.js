/* Từ điển: tải dữ liệu, tìm kiếm (chữ Hán, pinyin, Hán Việt, tiếng Việt), thông tin chữ, nhận dạng chữ viết tay */
(function () {
  'use strict';
  const C = window.Core;
  const BASE = 'data/';
  const D = window.Dict = {
    ready: false, loading: null, error: '',
    T: [], S: [], P: [], M: [], R: [], hv: {}, byW: new Map(), byS: new Map(),
    pyIdx: null, hvIdx: null, sylls: new Set(), chars: null, shards: {}, hwData: null
  };

  /* ---------- Tải ---------- */
  async function getText(f) { const r = await fetch(BASE + f); if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }
  D.load = () => {
    if (D.ready) return Promise.resolve();
    if (D.loading) return D.loading;
    D.loading = Promise.all([getText('dict.txt'), getText('hanviet.json')]).then(([txt, hv]) => {
      D.hv = JSON.parse(hv);
      const lines = txt.split('\n');
      for (const l of lines) {
        if (!l || l.charCodeAt(0) === 35) continue;
        const c = l.split('\t'); const i = D.T.length;
        D.T.push(c[0]); D.S.push(c[1] || c[0]); D.P.push(c[2]); D.M.push(c[3]); D.R.push(+c[4] || 0);
        push(D.byW, c[0], i); if (c[1]) push(D.byS, c[1], i);
      }
      D.ready = true;
      if (C.Store.state.settings.en !== false) return D.loadEn();
    }).catch(e => { D.error = location.protocol === 'file:' ? 'Từ điển cần được mở qua máy chủ web (xem README) hoặc trên claude.ai.' : 'Không tải được dữ liệu từ điển (' + e.message + ').'; D.loading = null; throw e; });
    return D.loading;
  };
  function push(map, k, v) { const a = map.get(k); if (a) a.push(v); else map.set(k, [v]); }
  // Nghĩa tiếng Anh (CC-CEDICT), mỗi dòng ứng với một mục từ của dict.txt
  D.E = null; D.enLoading = null;
  D.loadEn = () => D.E ? Promise.resolve(D.E) : (D.enLoading = D.enLoading || getText('en.txt').then(t => { D.E = t.split('\n'); return D.E; }).catch(() => { D.enLoading = null; return null; }));
  D.enSenses = i => !D.E || !D.E[i] ? [] : D.E[i].split('/').map(s => s.trim()).filter(s => s && !/^CL:/.test(s));
  D.enShort = i => { const s = D.enSenses(i).filter(x => !/^(variant of|old variant of|see |also pr\.|also written)/.test(x)); let t = s.slice(0, 2).join('; '); return t.length > 80 ? t.slice(0, 77).replace(/\s+\S*$/, '') + '…' : t; };
  D.enFor = w => { if (!D.E) return ''; const ix = (D.byW.get(w) || []); return ix.length ? D.enShort(ix[0]) : ''; };
  D.loadChars = () => D.chars ? Promise.resolve(D.chars) : getText('chars.json').then(t => (D.chars = JSON.parse(t)));
  D.strokeData = ch => {
    const n = 's' + String(ch.codePointAt(0) % 64).padStart(2, '0');
    if (!D.shards[n]) D.shards[n] = getText('strokes/' + n + '.json').then(JSON.parse).catch(e => { delete D.shards[n]; throw e; });
    return D.shards[n].then(s => { if (!s[ch]) throw new Error('Chưa có dữ liệu nét cho chữ này'); return s[ch]; });
  };

  /* ---------- Pinyin ---------- */
  // "zhong1 guo2" -> "zhōng guó" (giữ chữ hoa của tên riêng)
  D.mark = py => (py || '').split(' ').map(s => {
    const m = s.match(/^([A-Za-züÜvV:]+)([1-5])$/); if (!m) return s;
    const up = /^[A-Z]/.test(m[1]); const r = C.mark(m[1].toLowerCase().replace(/ü/g, 'v'), (+m[2]) % 5);
    return up ? r[0].toUpperCase() + r.slice(1) : r;
  }).join(' ');
  const keyOf = py => (py || '').toLowerCase().replace(/[^a-zv]/g, '');
  const numKey = py => (py || '').toLowerCase().replace(/[^a-zv1-5]/g, '');
  // cách đọc ở Đài Loan: ghi chú trong CVDICT, rồi từ điển khóa học
  D.twPy = i => {
    const m = D.M[i].match(/Đài Loan[^/[]{0,30}\[([A-Za-zü:]+[1-5](?: [A-Za-zü:]+[1-5])*)\]/);
    if (m) return { py: D.mark(m[1].replace(/u:/g, 'v')), tw: true };
    const e = C.LEX.get(D.T[i]);
    if (e) { const x = e.find(z => z.key === keyOf(D.P[i]).replace(/v/g, 'v')) || null; if (x) return { py: x.py, tw: x.py !== D.mark(D.P[i]).toLowerCase(), core: true }; }
    return { py: D.mark(D.P[i]), tw: false };
  };

  /* ---------- Hán Việt ---------- */
  // Sửa âm Hán Việt theo cách dùng phổ biến (效率 hiệu suất, 頻率 tần suất, 功率 công suất)
  const HV_FIX = { '率': { lv4: 'suất' } };
  D.hvChar = (ch, pyNum) => {
    const p = (pyNum || '').toLowerCase().replace(/ü/g, 'v');
    if (HV_FIX[ch] && HV_FIX[ch][p]) return HV_FIX[ch][p];
    const o = D.hv[ch]; if (!o) return '';
    return o[p] || o['*'] || o[p.replace(/5$/, '')] || Object.values(o)[0] || '';
  };
  D.hvWord = (w, py) => {
    const chars = Array.from(w); const ss = (py || '').split(' ');
    return chars.map((c, k) => /[\u3400-\u9fff]/.test(c) ? (D.hvChar(c, ss[k] || '').split(',')[0] || '_') : c).join(' ');
  };
  const noTone = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  D.noTone = noTone;

  /* ---------- Chỉ mục ---------- */
  function buildIdx() {
    if (D.pyIdx) return;
    D.pyIdx = new Map(); D.hvIdx = new Map();
    for (let i = 0; i < D.T.length; i++) {
      push(D.pyIdx, keyOf(D.P[i]), i);
      D.P[i].split(' ').forEach(s => { const k = s.toLowerCase().replace(/[1-5]/, ''); if (/^[a-zv]+$/.test(k)) D.sylls.add(k); });
      if (D.T[i].length <= 4) push(D.hvIdx, noTone(D.hvWord(D.T[i], D.P[i])).replace(/\s+/g, ' '), i);
    }
  }
  function isPinyin(q) {
    const s = q.toLowerCase().replace(/ü/g, 'v').replace(/[\s'1-5]/g, '');
    if (!s || !/^[a-zv]+$/.test(s)) return false;
    // tách âm tiết tham lam có quay lui
    const memo = {};
    const ok = i => { if (i === s.length) return true; if (i in memo) return memo[i]; for (let L = Math.min(6, s.length - i); L >= 1; L--) if (D.sylls.has(s.slice(i, i + L)) && ok(i + L)) return (memo[i] = true); return (memo[i] = false); };
    return ok(0);
  }
  const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
  const uniq = a => Array.from(new Set(a));
  const byRank = (a, b) => (D.R[a] || 1e9) - (D.R[b] || 1e9) || a - b;

  /* ---------- Tìm kiếm ---------- */
  D.isHanQuery = q => /[\u3400-\u9fff\uf900-\ufaff]/.test(q);
  D.search = raw => {
    const q = raw.trim(); const out = { q, sections: [], sentence: null };
    if (!q || !D.ready) return out;
    buildIdx();
    if (D.isHanQuery(q)) {
      const h = q.replace(/[\s，。！？、；：,.!?]/g, '');
      const exact = uniq((D.byW.get(h) || []).concat(D.byS.get(h) || []));
      const pre = [], inc = [];
      if (Array.from(h).length <= 6) {
        for (let i = 0; i < D.T.length && (pre.length < 60 || inc.length < 40); i++) {
          const t = D.T[i]; if (t === h) continue;
          if (t.startsWith(h) || D.S[i].startsWith(h)) { if (pre.length < 60) pre.push(i); }
          else if (t.includes(h) || D.S[i].includes(h)) { if (inc.length < 40) inc.push(i); }
        }
      }
      if (exact.length) out.sections.push({ title: 'Khớp chính xác', items: exact });
      if (Array.from(h).length > 1 && (!exact.length || Array.from(h).length >= 5)) out.sentence = D.segment(h);
      if (pre.length) out.sections.push({ title: 'Từ bắt đầu bằng ' + h, items: pre });
      if (inc.length) out.sections.push({ title: 'Từ có chứa ' + h, items: inc });
      return out;
    }
    const ql = q.toLowerCase();
    const secs = [];
    if (isPinyin(q)) {
      const hasNum = /[1-5]/.test(q); const k = hasNum ? numKey(q.replace(/ü/g, 'v')) : keyOf(q.replace(/ü/g, 'v'));
      const ex = [], pre = [];
      if (hasNum) { for (let i = 0; i < D.T.length; i++) { const nk = numKey(D.P[i]); if (nk === k) ex.push(i); else if (pre.length < 40 && nk.startsWith(k)) pre.push(i); } }
      else { (D.pyIdx.get(k) || []).forEach(i => ex.push(i)); if (k.length >= 2) for (const [kk, arr] of D.pyIdx) { if (kk !== k && kk.startsWith(k)) arr.forEach(i => pre.push(i)); if (pre.length > 400) break; } }
      ex.sort(byRank); pre.sort(byRank);
      if (ex.length || pre.length) secs.push({ title: 'Theo pinyin', items: ex.slice(0, 80).concat(pre.slice(0, 40)), kind: 'py' });
    }
    // Hán Việt
    const hk = noTone(q).replace(/\s+/g, ' ');
    const hvRes = (D.hvIdx.get(hk) || []).slice().sort(byRank).filter(i => !VI.test(q) || D.hvWord(D.T[i], D.P[i]).toLowerCase() === ql || true);
    if (VI.test(q)) hvRes.sort((a, b) => (D.hvWord(D.T[b], D.P[b]).toLowerCase() === ql) - (D.hvWord(D.T[a], D.P[a]).toLowerCase() === ql) || byRank(a, b));
    if (hvRes.length) secs.push({ title: 'Theo âm Hán Việt', items: hvRes.slice(0, 60), kind: 'hv' });
    // Nghĩa tiếng Việt
    if (ql.length >= 2) {
      const sc = [];
      for (let i = 0; i < D.M.length; i++) {
        const m = D.M[i]; const ml = m.toLowerCase(); if (!ml.includes(ql)) continue;
        let s = 1;
        for (const part of ml.split(/[/;]/)) { const p = part.trim().replace(/^\([^)]*\)\s*/, ''); if (p === ql) { s = 3; break; } if (p.startsWith(ql + ' ') || p.startsWith(ql + ',')) s = Math.max(s, 2); }
        if (s === 1 && !new RegExp('(^|[\\s/;,(])' + ql.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[\\s/;,)])').test(ml)) continue;
        sc.push([i, s]);
      }
      sc.sort((a, b) => b[1] - a[1] || byRank(a[0], b[0]));
      if (sc.length) secs.push({ title: 'Theo nghĩa tiếng Việt', items: sc.slice(0, 80).map(x => x[0]), kind: 'vi' });
    }
    // Nghĩa tiếng Anh (chỉ khi gõ chữ Latin không dấu)
    if (D.E && ql.length >= 2 && /^[a-z][a-z '\-]*$/.test(ql)) {
      const sc = []; const re = new RegExp('(^|[\\s/;,(])' + ql.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[\\s/;,)])');
      for (let i = 0; i < D.E.length; i++) {
        const m = D.E[i]; if (!m) continue; const ml = m.toLowerCase(); if (!ml.includes(ql) || !re.test(ml)) continue;
        let s = 1; for (const part of ml.split('/')) { const p = part.trim().replace(/^\([^)]*\)\s*/, '').replace(/^to /, ''); if (p === ql || p === 'to ' + ql) { s = 3; break; } if (p.startsWith(ql + ' ')) s = Math.max(s, 2); }
        sc.push([i, s]);
      }
      sc.sort((a, b) => b[1] - a[1] || byRank(a[0], b[0]));
      if (sc.length) secs.push({ title: 'Theo nghĩa tiếng Anh', items: sc.slice(0, 60).map(x => x[0]), kind: 'en' });
    }
    if (VI.test(q)) secs.sort((a, b) => ['vi', 'hv', 'py'].indexOf(a.kind) - ['vi', 'hv', 'py'].indexOf(b.kind));
    out.sections = secs;
    return out;
  };

  // Tách câu bằng từ điển (khớp dài nhất)
  D.segment = text => {
    const ch = Array.from(text); const out = []; let i = 0;
    while (i < ch.length) {
      if (!/[\u3400-\u9fff\uf900-\ufaff]/.test(ch[i])) { out.push({ w: ch[i], idx: [] }); i++; continue; }
      let found = null;
      for (let L = Math.min(8, ch.length - i); L >= 1; L--) { const w = ch.slice(i, i + L).join(''); if (D.byW.has(w) || C.LEX.has(w) || D.byS.has(w)) { found = w; break; } }
      if (!found) found = ch[i];
      out.push({ w: found, idx: uniq((D.byW.get(found) || []).concat(D.byS.get(found) || [])) });
      i += Array.from(found).length;
    }
    return out;
  };

  /* ---------- Thông tin mục từ ---------- */
  D.entries = w => uniq((D.byW.get(w) || []).concat(D.byS.get(w) || [])).sort((a, b) => a - b);
  D.parseMeaning = i => {
    const senses = [], measure = [], variants = [], notes = []; let twOnly = false;
    D.M[i].split('/').forEach(s => {
      s = s.trim(); if (!s) return;
      let m;
      if ((m = s.match(/^(?:LT|lượng từ):?\s*(.+)$/i))) { m[1].split(/[,，、]/).forEach(x => { const c = x.trim().split('[')[0].split('|')[0]; if (c) measure.push(c); }); return; }
      if (/Đài Loan[^[]{0,30}\[/.test(s) && s.length < 60) { notes.push(s); return; }
      if ((m = s.match(/^(?:biến thể của|dạng cũ của|dạng cổ của|cũng viết là)\s+([^\s[|]+)/i))) variants.push(m[1]);
      if (/^\(Đài Loan\)/.test(s)) twOnly = true;
      senses.push(s);
    });
    return { senses, measure, variants, notes, twOnly };
  };
  D.short = i => { const p = D.parseMeaning(i); return p.senses.slice(0, 3).join('; '); };
  // Từ ghép chứa chữ/từ
  D.compounds = (w, limit) => {
    const res = []; for (let i = 0; i < D.T.length && res.length < (limit || 40); i++) { if (D.T[i] !== w && D.T[i].includes(w) && D.T[i].length <= w.length + 3) res.push(i); }
    return res;
  };
  D.charInfo = ch => {
    const c = D.chars && D.chars[ch]; const o = D.hv[ch] || {};
    const hvAll = uniq(Object.values(o).join(',').split(',').filter(Boolean));
    return { radical: c ? c[0] : '', decomp: c ? c[1] : '', strokes: c ? c[2] : 0, etym: c ? c[3] : '', sem: c ? c[4] : '', phon: c ? c[5] : '', hv: hvAll };
  };

  /* ---------- Nhận dạng chữ viết tay ---------- */
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  D.loadHW = () => {
    if (D.hwData) return Promise.resolve(D.hwData);
    return getText('hw.txt').then(t => {
      D.hwData = t.split('\n').filter(Boolean).map(l => {
        const [ch, s] = l.split('\t');
        const strokes = s.split(' ').map(st => { const p = []; for (let k = 0; k < st.length; k += 2) p.push([A.indexOf(st[k]), A.indexOf(st[k + 1])]); return p; });
        return { ch, strokes: normalize(strokes) };
      });
      return D.hwData;
    });
  };
  function normalize(strokes) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    strokes.forEach(s => s.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }));
    const sc = 100 / Math.max(x1 - x0, y1 - y0, 1); const ox = (100 - (x1 - x0) * sc) / 2, oy = (100 - (y1 - y0) * sc) / 2;
    return strokes.map(s => s.map(([x, y]) => [(x - x0) * sc + ox, (y - y0) * sc + oy]));
  }
  function resample(pts, n) {
    if (pts.length === 1) return Array.from({ length: n }, () => pts[0].slice());
    const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = d[d.length - 1] || 1; const out = [];
    for (let k = 0; k < n; k++) { const t = L * k / (n - 1); let j = 1; while (j < d.length - 1 && d[j] < t) j++; const a = pts[j - 1], b = pts[j]; const seg = (d[j] - d[j - 1]) || 1; const u = Math.max(0, Math.min(1, (t - d[j - 1]) / seg)); out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
    return out;
  }
  function sDist(a, b) { let s = 0; for (let k = 0; k < 5; k++) s += Math.hypot(a[k][0] - b[k][0], a[k][1] - b[k][1]); return s / 5; }
  D.recognize = (userStrokes, limit) => {
    if (!D.hwData || !userStrokes.length) return [];
    const U = normalize(userStrokes.map(s => resample(s, 5)));
    const M = U.length; const pass1 = [];
    // Lượt 1: so khớp theo thứ tự viết (nhanh)
    for (const c of D.hwData) {
      const N = c.strokes.length; if (Math.abs(N - M) > 2) continue;
      let ord = 0; const k = Math.min(N, M);
      for (let i = 0; i < k; i++) ord += sDist(U[i], c.strokes[i]);
      pass1.push([c, ord / k + Math.abs(N - M) * 9]);
    }
    pass1.sort((a, b) => a[1] - b[1]);
    // Lượt 2: với các ứng viên tốt nhất và các chữ cùng số nét, thử ghép nét không theo thứ tự
    const res = pass1.map(([c, cost], idx) => {
      const N = c.strokes.length;
      if (idx < 200 || N === M) {
        const used = new Set(); let gr = 0;
        for (let i = 0; i < M; i++) { let best = 1e9, bj = -1; for (let j = 0; j < N; j++) { if (used.has(j)) continue; const d = sDist(U[i], c.strokes[j]); if (d < best) { best = d; bj = j; } } if (bj >= 0) { used.add(bj); gr += best; } }
        cost = Math.min(cost, gr * 1.15 / Math.min(N, M) + Math.abs(N - M) * 9);
      }
      return [c.ch, cost];
    });
    res.sort((a, b) => a[1] - b[1]);
    return res.slice(0, limit || 12).map(r => r[0]);
  };
})();


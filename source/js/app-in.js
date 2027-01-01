/* Giấy tập viết: chọn từ, chọn kiểu ô, in ra giấy A4 hoặc lưu PDF. Nét chữ mẫu lấy từ data/strokes nên là chữ khải đúng thứ tự nét, không phụ thuộc phông của máy.
   Mọi đường kẻ là nét SVG chứ không phải màu nền, vì trình duyệt mặc định không in màu nền. */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, D = window.Dict, { $, $$ } = A, view = () => $('#view'), icon = A.icon;
  const OPT = 'hn-in', HAN = /[㐀-鿿]/, onClaude = !!(window.claude && window.claude.use), MAXC = 120;
  const opt = () => { try { return Object.assign({ grid: 'tian', cols: 10, rows: 1, trace: 3, order: true, py: 'both' }, JSON.parse(C.local.get(OPT)) || {}); } catch (e) { return { grid: 'tian', cols: 10, rows: 1, trace: 3, order: true, py: 'both' }; } };
  function wordsOf(id) { // → [tên, từ]
    const k = id.split('-')[0], r = id.slice(k.length + 1);
    if (k === 'tp') { const t = window.TOPICS.find(x => x.id === r); return t && [t.title, t.words.map(x => x[0])]; }
    const s = A.writeSets().find(x => x.id === id); return s ? [s.t.replace(/^(Sổ: |\w\d · )/, ''), s.ws] : null; // cùng các bộ của trang Luyện viết chữ
  }
  // Lưới của một ô 100×100 đặt ở x
  const cell = (x, g) => { const L = (a, b, c, d) => `<path d="M${x + a} ${b}L${x + c} ${d}" class="g2"/>`; return `<rect x="${x}" y="0" width="100" height="100" class="g1"/>` + (g === 'o' ? '' : L(0, 50, 100, 50) + L(50, 0, 50, 100)) + (g === 'mi' ? L(0, 0, 100, 100) + L(100, 0, 0, 100) : ''); };
  const glyph = (paths, n, cls) => `<g class="${cls}">${paths.slice(0, n).map(p => `<path d="${p}"/>`).join('')}</g>`, at = (x, s, inner) => `<g transform="translate(${x} 0) scale(${s})"><g transform="translate(0 900) scale(1 -1)">${inner}</g></g>`; // hệ trục của dữ liệu nét: gốc dưới, cao 900
  let n0 = 0;
  async function sheet(chars, of, o) {
    const out = []; const data = await Promise.all(chars.map(c => D.strokeData(c).catch(() => new Promise(r => setTimeout(r, 500)).then(() => D.strokeData(c))).catch(() => null))), rid = 'g' + (++n0);
    chars.forEach((c, k) => {
      const d = data[k], e = of.get(c), W = o.cols * 100, sid = rid + k, use = (x, cls) => `<use href="#${sid}" x="${x + 5}" y="5" width="90" height="90" class="${cls}"/>`;
      const line = first => `<svg class="pw-c" viewBox="-1 -1 ${W + 2} 102" aria-hidden="true">${Array.from({ length: o.cols }, (z, i) => cell(i * 100, o.grid)).join('')}${d ? Array.from({ length: first ? o.trace + 1 : 0 }, (z, i) => use(i * 100, i ? 'mo' : 'ink')).join('') : first ? `<text x="50" y="80" text-anchor="middle" font-size="82" class="ink">${esc(c)}</text>` : ''}</svg>`;
      out.push(`<section class="pw-r">${d ? `<svg width="0" height="0" class="pw-d"><symbol id="${sid}" viewBox="0 0 1024 1024">${`<g transform="translate(0 900) scale(1 -1)">${d.strokes.map(p => `<path d="${p}"/>`).join('')}</g>`}</symbol></svg>` : ''}<div class="pw-h"><b lang="zh-Hant-TW">${esc(c)}</b>${o.py !== 'zhuyin' ? `<span class="d-py">${esc(e.py)}</span>` : ''}${o.py !== 'pinyin' ? `<span lang="zh-Hant-TW">${esc(C.toZhuyin(e.py))}</span>` : ''}<i>${esc(e.hv)}</i><span class="pw-v">${esc(e.w !== c ? `${e.w} ${e.wpy}: ${e.vi}` : e.vi)}</span></div>${o.order && d ? `<div class="pw-s">${d.strokes.length > 24 ? '' : d.strokes.map((z, i) => `<svg viewBox="0 0 102.400 102.400">${at(0, .1, glyph(d.strokes, i, 'old') + `<path class="new" d="${d.strokes[i]}"/>`)}</svg>`).join('')}<small>${d.strokes.length} nét</small></div>` : ''}${Array.from({ length: o.rows }, (z, i) => line(!i)).join('')}</section>`);
    }); return out.join('');
  }
  A.routes.in = () => page('', ''); A.routes['in-x'] = id => { const s = wordsOf(id); if (!s) return A.go('in'); page(s[1].join(' '), s[0]); };
  function page(text, name) {
    const o = opt(); let job = 0;
    const src = [['', 'Chọn nguồn từ…']].concat((S.state.notebooks || []).filter(n => n.words.length).map(n => ['so-' + n.id, 'Sổ: ' + n.name]), window.LESSONS.filter(l => A.showPro() || !l.pro).map(l => ['bai-' + l.id, `${l.level} · ${l.title}`]), window.TOPICS.filter(t => A.showPro() || !t.pro).map(t => ['tp-' + t.id, 'Chủ đề: ' + t.title]));
    view().innerHTML = `<div class="pw-o"><a class="back" href="#viet">${icon('back')} Luyện viết chữ</a><h1>In giấy tập viết</h1><p class="lead">Chữ mẫu nét khải, có thứ tự nét, pinyin, chú âm, âm Hán Việt và nghĩa. In ra giấy A4, hoặc lưu thành PDF để viết trên tablet.</p>
      <section class="panel pw-f"><label class="field">Lấy từ<select id="iS">${src.map(x => `<option value="${esc(x[0])}">${esc(x[1])}</option>`).join('')}</select></label><label class="field">hoặc gõ chữ muốn tập<textarea id="iT" rows="2" lang="zh-Hant-TW" placeholder="學習 朋友 咖啡">${esc(text)}</textarea></label>
        <div class="pw-g"><label class="inline">Kiểu ô <select id="iG"><option value="tian">田 chữ điền</option><option value="mi">米 chữ mễ</option><option value="o">Ô trống</option></select></label><label class="inline">Cỡ ô <select id="iC"><option value="12">Nhỏ, 12 ô</option><option value="10">Vừa, 10 ô</option><option value="8">To, 8 ô</option><option value="6">Rất to, 6 ô</option></select></label><label class="inline">Chữ mờ để tô <select id="iN">${[0, 1, 2, 3, 5].map(x => `<option value="${x}">${x}</option>`).join('')}</select></label><label class="inline">Số hàng mỗi chữ <select id="iR">${[1, 2, 3].map(x => `<option>${x}</option>`).join('')}</select></label><label class="inline">Phiên âm <select id="iP"><option value="both">Pinyin và chú âm</option><option value="pinyin">Pinyin</option><option value="zhuyin">Chú âm</option></select></label><label class="check"><input type="checkbox" id="iO"> In thứ tự nét</label></div>
        <div class="row gap wrap"><button type="button" class="btn primary" id="iB" disabled>${icon('print')} In hoặc lưu PDF</button><span class="small muted" id="iM" aria-live="polite"></span></div>${onClaude ? '<div class="notice warn">Bản trên claude.ai không in được. Hãy mở trang web riêng rồi vào lại mục này.</div>' : ''}</section></div><div class="paper" id="iX"></div>`;
    $('#iG').value = o.grid; $('#iC').value = o.cols; $('#iN').value = o.trace; $('#iR').value = o.rows; $('#iP').value = o.py; $('#iO').checked = o.order;
    const draw = async () => {
      if (!$('#iT')) return; // gõ xong rời trang ngay: hẹn giờ vẽ lại đến lúc trang đã đổi
      const me = ++job, t = $('#iT').value, X = $('#iX'), M = $('#iM'), B = $('#iB'); B.disabled = true; const parts = t.split(/[^㐀-鿿]+/).filter(Boolean); if (!parts.length) { X.innerHTML = '<p class="muted center-t">Chọn nguồn từ hoặc gõ chữ ở trên, giấy tập viết hiện ra ở đây.</p>'; M.textContent = ''; return; }
      M.textContent = 'Đang dựng…'; try { await D.load(); if (parts.some(p => !C.LEX.has(p) && !D.byW.has(p))) await D.whole(); } catch (e) { /* vẫn in được chữ có trong khóa học */ } if (me !== job || !X.isConnected) return;
      const of = new Map(); let cut = false; parts.flatMap(p => p.length > 1 && !C.LEX.has(p) && !(D.ready && D.byW.has(p)) ? C.segment(p).map(z => z.w) : [p]).forEach(w => { const e = A.wordInfo(w), s = C.sylls(e.py), cs = Array.from(w); cs.forEach((c, i) => { if (!HAN.test(c) || of.has(c)) return; if (of.size >= MAXC) { cut = true; return; } const one = A.wordInfo(c), hv = A.hv(w).split(' '); of.set(c, { w, wpy: e.py || '', vi: String((cs.length > 1 && e.vi ? e.vi : one.vi) || '').split(';')[0].slice(0, 60), py: s.length === cs.length ? s[i] : one.py || '', hv: hv.length === cs.length ? hv[i] : A.hv(c) }); }); });
      let h = ''; try { h = await sheet(Array.from(of.keys()), of, o); } catch (e) { h = ''; } if (me !== job || !X.isConnected) return; if (!h) { M.textContent = 'Không tải được nét chữ. Kiểm tra mạng rồi thử lại.'; return; }
      X.innerHTML = `<header class="pw-t"><b>${esc(name || 'Giấy tập viết')}</b><span>Họ tên: ____________________ &nbsp; Ngày: ____ / ____</span></header>${h}`; const mm = 186 / o.cols * o.rows + 7 + (o.order ? 9 : 0); M.textContent = `${of.size} chữ, khoảng ${Math.max(1, Math.ceil(of.size / Math.floor(262 / mm)))} trang A4${cut ? `. Mỗi lần in tối đa ${MAXC} chữ` : ''}.`; B.disabled = onClaude;
    };
    const set = (k, v) => { o[k] = v; C.local.set(OPT, JSON.stringify(o)); draw(); }; let tm = 0;
    $('#iG').onchange = e => set('grid', e.target.value); $('#iC').onchange = e => set('cols', +e.target.value); $('#iN').onchange = e => set('trace', +e.target.value); $('#iR').onchange = e => set('rows', +e.target.value); $('#iP').onchange = e => set('py', e.target.value); $('#iO').onchange = e => set('order', e.target.checked);
    $('#iS').onchange = e => { const s = wordsOf(e.target.value); if (!s) return; name = s[0]; $('#iT').value = s[1].join(' '); draw(); }; $('#iT').oninput = () => { name = ''; $('#iS').value = ''; clearTimeout(tm); tm = setTimeout(draw, 350); };
    $('#iB').onclick = () => window.print(); draw();
  }
})();

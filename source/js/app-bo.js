/* Bộ từ của riêng bạn: dán danh sách từ của giáo trình, của lớp vào sổ tay, rồi học bằng thẻ, trò chơi, đấu từ, giấy tập viết; chia sẻ cả bộ bằng link.
   Link chứa chính các từ đó (không qua máy chủ): #bo-<gói>, gói = { v, n: tên bộ, w: [từ], x: { từ không có trong khóa học: [pinyin, nghĩa] } } */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, { $, $$ } = A, view = () => $('#view'), icon = A.icon, MAX = 400, SHARE = 150;
  const isHan = w => /^[㐀-鿿]+$/.test(w), hasTone = s => /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/i.test(s), numPy = s => /^(?:[a-zü:]+[1-5]\s*)+$/i.test(s.trim());

  /* ---------- Đọc danh sách dán vào ---------- */
  // Mỗi dòng: một từ, hoặc “từ, pinyin, nghĩa” (chép từ Excel, từ sách, từ Anki), hoặc nhiều từ cách nhau bằng dấu phẩy, dấu 、
  function parseList(raw) {
    const out = [], seen = new Set(), add = (w, py, vi) => { if (w.length > 8 || seen.has(w) || out.length >= MAX) return; seen.add(w); out.push({ w, py: py || '', vi: vi || '' }); };
    String(raw || '').slice(0, 1e5).split(/\r?\n/).forEach(l => {
      l = l.replace(/^\s*(?:\(?\d+[.)、:]|[-•*·])\s*/, '').trim(); if (!l) return; const runs = l.match(/[㐀-鿿]+/g); if (!runs) return; const rest = l.replace(/[㐀-鿿]+/g, ' ').trim();
      if (runs.length > 1 && !/[a-zà-ỹ]/i.test(rest)) return runs.forEach(w => add(w)); // chỉ có chữ Hán: nhiều từ trên một dòng
      const tail = l.slice(l.indexOf(runs[0]) + runs[0].length).replace(/^[\s|,;:：，\-–—/([（【]+/, ''), cols = tail.split(/\t|\s*[|]\s*|\s+[-–—]\s+|\s{2,}|[\])）】]\s*|\s*[;；]\s*/).map(x => x.trim()).filter(Boolean); let py = '', vi = '';
      if (cols.length && (hasTone(cols[0]) && !/[ăâđêôơưạảãậẩẫắằặẳẵẹẻẽệểễếềịỉĩọỏõộổỗốồợởỡớờụủũựửữứừỵỷỹỳ]/i.test(cols[0]) || numPy(cols[0]))) { py = cols.shift(); }
      vi = cols.filter(x => /[a-zà-ỹ]/i.test(x)).join('; ').replace(/^[\s,;:.\-]+/, '').slice(0, 120);
      if (!py && vi) { const m = /^((?:[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+[\s'’]*)+?)(?:[:：,，]\s*|\s+(?=\S*[ăâđêôơưạảãậẩẫắằặẳẵẹẻẽệểễếềịỉĩọỏõộổỗốồợởỡớờụủũựửữứừỵỷỹỳ]))(.+)$/i.exec(vi); if (m && hasTone(m[1])) { py = m[1].trim(); vi = m[2].trim(); } }
      add(runs[0], numPy(py) ? C.numToMarked(py.replace(/u:/g, 'ü')) : py.toLowerCase(), vi);
    }); return out;
  }
  A.parseWords = parseList;
  // Tra từng từ: chữ giản thể đổi sang phồn thể, thiếu pinyin hay nghĩa thì lấy từ từ điển
  function fill(list) {
    const D = window.Dict, seen = new Set();
    return list.map(x => {
      let w = x.w, from = ''; if (!C.LEX.has(w) && D.ready && !D.byW.has(w) && D.byS.has(w)) { from = w; w = D.T[D.byS.get(w)[0]]; } const e = A.wordInfo(w) || {}, syl = C.sylls(x.py).length === Array.from(w).length;
      return { w, from, py: e.py || (syl ? x.py : x.py), vi: e.vi || x.vi, own: x.vi, ok: !!((e.py || x.py) && (e.vi || x.vi)) };
    }).filter(x => !seen.has(x.w) && seen.add(x.w));
  }
  function put(nb, rows, srs) {
    const S2 = S.state, have = new Set(nb.words.map(x => x.w)); let n = 0; S2.wordInfo = S2.wordInfo || {};
    rows.filter(x => x.ok).slice().reverse().forEach(x => { if (!C.LEX.has(x.w)) S2.wordInfo[x.w] = Object.assign({}, S2.wordInfo[x.w], { py: x.py, vi: x.vi }); if (!have.has(x.w)) { nb.words.unshift({ w: x.w, t: Date.now() }); have.add(x.w); n++; } if (srs) C.SRS.card(x.w); }); S.save(); return n;
  }
  const rowsHTML = rows => rows.map(x => `<li class="${x.ok ? '' : 'no'}"><b lang="zh-Hant-TW">${esc(x.w)}</b><span><span class="d-py">${esc(x.py)}</span> ${esc(x.vi || 'chưa tìm thấy nghĩa, sẽ bỏ qua')}${x.from ? ` <small class="muted">(đổi từ chữ giản thể ${esc(x.from)})</small>` : ''}</span></li>`).join('');

  /* ---------- Hộp dán từ ---------- */
  A.pasteWords = (nbId, done) => {
    const nb = S.state.notebooks.find(n => n.id === nbId) || S.state.notebooks[0], m = A.modal(`<div id="bP"><p>Chép cột từ mới trong sách, trong Excel hay trong nhóm lớp rồi dán vào đây. Mỗi dòng một từ. Có sẵn pinyin và nghĩa thì cứ để nguyên, không có thì trang tự tra.</p><label class="field">Danh sách từ<textarea id="bX" rows="8" lang="zh-Hant-TW" placeholder="禮物&#10;準備  zhǔnbèi  chuẩn bị&#10;生日、蛋糕、蠟燭"></textarea></label><button type="button" class="btn primary" id="bG">Xem trước</button><p class="small" id="bM" aria-live="polite"></p></div>`, { title: 'Dán danh sách từ vào “' + nb.name + '”', wide: true });
    $('#bG', m.el).onclick = () => {
      const l = parseList($('#bX', m.el).value), M = $('#bM', m.el); if (!l.length) { M.className = 'small bad-t'; M.textContent = 'Chưa thấy từ tiếng Hoa nào. Mỗi từ dài tối đa 8 chữ.'; return; } M.className = 'small'; M.textContent = 'Đang tra từ điển…';
      const show = () => { if (!m.el.isConnected) return; const rows = fill(l), good = rows.filter(x => x.ok).length; $('#bP', m.el).innerHTML = `<p><b>${good} từ</b> sẽ vào sổ “${esc(nb.name)}”${rows.length - good ? `, ${rows.length - good} từ không tra được nghĩa` : ''}.</p><ul class="bo-l">${rowsHTML(rows)}</ul><label class="check"><input type="checkbox" id="bS" ${good <= 20 ? 'checked' : ''}> Đưa luôn vào thẻ ôn hằng ngày${good > 20 ? ` (${good} thẻ sẽ đến hạn cùng lúc)` : ''}</label><div class="row gap wrap"><button type="button" class="btn primary" id="bY" ${good ? '' : 'disabled'}>Lưu ${good} từ</button><button type="button" class="btn ghost" id="bN">Sửa danh sách</button></div>`;
        $('#bY', m.el).onclick = () => { const n = put(nb, rows, $('#bS', m.el).checked); m.close(); A.toast(n ? `Đã thêm ${n} từ vào “${nb.name}”.` : 'Các từ này đã có sẵn trong sổ.'); done && done(); }; $('#bN', m.el).onclick = () => { m.close(); A.pasteWords(nbId, done); setTimeout(() => { const t = $('#bX'); if (t) t.value = l.map(x => [x.w, x.py, x.vi].filter(Boolean).join('  ')).join('\n'); }, 0); }; };
      const D = window.Dict; D.load().then(() => l.every(x => C.LEX.has(x.w) || D.byW.has(x.w)) ? 0 : D.whole()).then(show, show); // có từ chưa tra ra thì chờ đủ từ điển
    };
    setTimeout(() => { const t = $('#bX', m.el); if (t) t.focus(); }, 60);
  };

  /* ---------- Trò chơi với sổ ---------- */
  A.playWords = (ws, title, back, route, nbId) => {
    const inf = w => { const e = A.wordInfo(w); return { py: e.py || '', vi: String(e.vi || '').split(';')[0] }; }, all = ws.filter(w => inf(w).vi), hear = C.Speech.available(); if (all.length < 4) return A.toast('Cần ít nhất 4 từ có nghĩa để chơi.');
    const left = all.filter(w => !C.SRS.isMastered(w)), pick = C.shuffle(left.length >= 4 ? left : all).slice(0, 10), why = (w, e) => `<b lang="zh-Hant-TW">${esc(w)}</b> ${A.py(e.py)} ${A.hvTag(w)} · ${esc(e.vi)}`;
    const near = w => { const o = []; for (const x of C.shuffle(all)) { if (o.length === 3) break; if (x !== w && ![w].concat(o).some(y => A.clash(x, y) || inf(x).vi === inf(y).vi)) o.push(x); } return o; };
    A.drill({ route, title, back, key: 'so:' + (nbId || route), out: back[0], redo: () => A.playWords(ws, title, back, route, nbId), next: ws.length >= 12 && nbId ? { r: 'dau', t: 'Đấu từ với 阿熊', k: 'Thuộc rồi thì' } : null, qs: pick.map((w, k) => { const e = inf(w), o = [w].concat(near(w)), ty = ['zv', hear ? 'nv' : 'zv', 'vz'][k % 3], zh = x => ({ t: x, ok: x === w, h: `<b class="am-o" lang="zh-Hant-TW">${esc(x)}</b>` }), vi = x => ({ t: inf(x).vi, ok: x === w });
      return ty === 'vz' ? { ask: 'Chữ nào nghĩa là…', cls: 'short', after: w, html: `<p class="q-vi center-t">${esc(e.vi)}</p>`, ops: o.map(zh), why: why(w, e) } : ty === 'nv' ? { ask: 'Nghe rồi chọn nghĩa', cls: 'short', say: w, html: `<div class="center-t"><button type="button" class="btn primary big-play" data-say="${esc(w)}">${icon('play')} Nghe lại</button></div>`, ops: o.map(vi), why: why(w, e) } : { ask: 'Từ này nghĩa là gì?', cls: 'short', after: w, html: `<p class="q-zh" lang="zh-Hant-TW">${esc(w)}</p>`, ops: o.map(vi), why: why(w, e) }; }) });
  };

  /* ---------- Chia sẻ, mở bộ từ người khác gửi ---------- */
  A.shareWords = async (name, ws) => {
    const w = ws.filter(x => isHan(x)).slice(0, SHARE), x = {}; if (!w.length) return A.toast('Sổ này chưa có từ nào để chia sẻ.'); w.forEach(z => { if (!C.LEX.has(z)) { const e = A.wordInfo(z); x[z] = [String(e.py || '').slice(0, 60), String(e.vi || '').slice(0, 80)]; } });
    const code = await A.pack({ v: 1, n: name.slice(0, 40), w, x }); A.sendLink(name, `Bộ từ tiếng Hoa “${name}”, ${w.length} từ. Mở ra là học được ngay:`, A.pageURL() + '#bo-' + code); if (ws.length > w.length) A.toast(`Link chứa ${w.length} từ đầu tiên của sổ.`);
  };
  A.routes['bo-x'] = async code => {
    const at = location.hash; view().innerHTML = '<p class="muted">Đang mở bộ từ…</p>'; let o = null, rows = [];
    try { o = await A.unpack(code); const str = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').slice(0, n).trim(); if (o.v !== 1 || !Array.isArray(o.w)) o = null; else { const x = o.x || {}, seen = new Set(); o.n = str(o.n, 40) || 'Bộ từ'; rows = o.w.slice(0, SHARE).map(w => str(w, 8)).filter(w => isHan(w) && !seen.has(w) && seen.add(w)).map(w => { const e = C.LEX.has(w) ? C.lookup(w) : { py: str((x[w] || [])[0], 60), vi: str((x[w] || [])[1], 80) }; return { w, py: e.py, vi: e.vi, ok: !!(e.py && e.vi) }; }); if (!rows.some(r => r.ok)) o = null; } } catch (e) { o = null; } if (location.hash !== at) return;
    if (!o) { view().innerHTML = `<a class="back" href="#notes">${icon('back')} Sổ tay</a><div class="notice warn"><b>Link bộ từ này không mở được.</b> Có thể link bị cắt bớt khi gửi, hãy xin lại link.</div>`; return; }
    const good = rows.filter(r => r.ok); view().innerHTML = `<a class="back" href="#notes">${icon('back')} Sổ tay</a><section class="step chal">${A.picHTML('📚', 'xl')}<h1>${esc(o.n)}</h1><p class="lead">Có người gửi bạn bộ ${good.length} từ này. Lưu vào sổ tay là ôn thẻ, chơi, đấu và in giấy tập viết được.</p><div class="row gap wrap center"><button type="button" class="btn primary" id="bY">Lưu thành sổ của tôi</button></div></section><ul class="bo-l">${rowsHTML(good)}</ul>`;
    $('#bY').onclick = () => { const old = S.state.notebooks.find(n => n.name === o.n), nb = old || { id: 'nb-' + C.uid(), name: o.n, words: [], mod: Date.now() }; if (!old) S.state.notebooks.push(nb); const n = put(nb, good, false); A.toast(n ? `Đã lưu ${n} từ vào sổ “${o.n}”.` : 'Bạn đã có đủ các từ này rồi.'); A.openNb = nb.id; A.go('notes'); };
  };
  A.copyWords = ws => { const t = ws.map(w => { const e = A.wordInfo(w); return [w, e.py, A.hv(w), e.vi].join('\t'); }).join('\n'); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => A.toast('Đã chép. Dán vào Excel hoặc Anki là thành bảng.'), () => { const m = A.modal(`<p>Bôi đen rồi chép:</p><textarea class="lk" rows="9" readonly>${esc(t)}</textarea>`, { title: 'Danh sách từ' }); $('textarea', m.el).select(); }); };
})();

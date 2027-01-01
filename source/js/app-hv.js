/* Âm Hán Việt: hiện trên mọi thẻ từ, và trang “Cầu Hán Việt” dạy cách đi từ âm Hán Việt sang pinyin và ngược lại.
   Dữ liệu HV (js/data-hv.js) do tools/am.py dựng; các con số “đúng bao nhiêu chữ” cũng đếm ở đó, trên chính các chữ của khóa học. */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, H = window.HV, { $ } = A, view = () => $('#view'), icon = A.icon;
  const CH = new Map(H.c.split(' ').map(x => { const a = Array.from(x); return [a[0], a.slice(1).join('')]; })), WD = new Map(H.w.split('|').map(x => { const i = x.indexOf(' '); return [x.slice(0, i), x.slice(i + 1)]; })), KNOW = H.v.split(' ');
  // Âm Hán Việt của một từ; rỗng nếu có chữ không rõ âm (trợ từ, thán từ)
  A.hv = w => { if (WD.has(w)) return WD.get(w); const o = []; for (const c of String(w)) { const a = CH.get(c); if (!a) { const D = window.Dict, d = D && D.ready && C.isHan(c) ? D.hvChar(c, '').split(',')[0] : ''; if (!d) return ''; o.push(d); } else o.push(a); } return o.join(' '); };
  A.hvTag = w => { const h = A.hv(w); return h ? `<span class="hv" title="Âm Hán Việt">${esc(h)}</span>` : ''; };
  const py = w => (C.lookup(w) || {}).py || '', vi = w => (C.lookup(w) || {}).vi || '', R = H.r, sum = o => Object.values(o).reduce((a, b) => a + b, 0);
  const hit = (o, ks) => ks.reduce((n, k) => n + (o[k] || 0), 0); // số chữ đi đúng theo quy tắc

  /* ---------- Các quy tắc ---------- */
  // rows: [âm Hán Việt, thành gì trong pinyin, số chữ đúng, trên tổng, chữ ví dụ]
  const row = (a, b, k, to, ex, o) => { const d = (o || R.am)[k]; return [a, b, hit(d, to), sum(d), ex]; }, D = R.duoi, U = R.dau, nang = { a: hit(U['sắc'], ['4']) + hit(U['nặng'], ['4']), b: sum(U['sắc']) + sum(U['nặng']) };
  const LAW = [
    { id: 'duoi', t: 'Đuôi của âm', d: 'Chắc nhất: gần như không có ngoại lệ', lead: 'Nhìn chữ cuối của âm Hán Việt là biết pinyin kết thúc bằng n, bằng ng, hay không có gì.', rows: [
      row('-n', '-n', 'n', ['n'], '民安天', D), row('-m', '-n', 'm', ['n'], '三心南', D), row('-ng, -nh', '-ng', 'ng', ['ng'], '東明正', D), row('-p, -t, -c, -ch', 'mất hẳn', 'tắc', ['-'], '十一學白', D)],
      note: 'Vì tiếng Hoa không còn đuôi p, t, c, ch nên 一 (nhất) và 衣 (y) giờ nghe giống nhau: yī. Nhớ âm Hán Việt là bạn phân biệt được hai chữ mà người học nước khác hay lẫn.' },
    { id: 'dau', t: 'Dấu thành thanh', d: 'Nhìn dấu đoán thanh, trúng khoảng 9 trên 10', lead: 'Dấu của âm Hán Việt cho biết thanh điệu. Chỉ trừ các âm có đuôi p, t, c, ch.', rows: [
      row('không dấu', 'thanh 1', 'ngang', ['1'], '東天三', U), row('không dấu, bắt đầu bằng m n nh ng l v d', 'thanh 2', 'ngang mũi', ['2'], '人南明', U), row('huyền', 'thanh 2', 'huyền', ['2'], '平同時', U), row('hỏi', 'thanh 3', 'hỏi', ['3'], '保可手', U), row('ngã', 'thanh 3, đôi khi 4', 'ngã', ['3', '4'], '雨馬', U), ['sắc, nặng', 'thanh 4', nang.a, nang.b, '正電意']],
      note: 'Âm có đuôi p, t, c, ch thì dấu nặng thường thành thanh 4 hoặc 2 (學 xué, 日 rì); dấu sắc thì không đoán được, phải nhớ.' },
    { id: 'am', t: 'Âm đầu', d: 'Mỗi âm đầu Hán Việt đi về một hai âm pinyin', lead: 'Không chắc bằng hai quy tắc trên, nhưng giúp bạn thu hẹp còn một hai lựa chọn.', rows: [
      row('đ', 'd, t', 'đ', ['d', 't'], '大東同'), row('b', 'b, p', 'b', ['b', 'p'], '本平'), row('ph', 'f, p', 'ph', ['f', 'p'], '方品'), row('tr, ch', 'zh, ch', 'tr', ['zh', 'ch'], '中程主'), row('th', 'sh, t, q, c, ch', 'th', ['sh', 't', 'q', 'c', 'ch'], '時天清'), row('t', 'x, j, z, s', 't', ['x', 'j', 'z', 's'], '心進三'), row('gi', 'j', 'gi', ['j'], '家間'), row('c, k', 'j, g, q', 'c', ['j', 'g', 'q'], '高金近'), row('kh', 'k, q', 'kh', ['k', 'q'], '開輕'), row('qu', 'g', 'qu', ['g'], '關國'), row('h', 'h, x', 'h', ['h', 'x'], '海學'), row('v', 'w, y', 'v', ['w', 'y'], '文雲'), row('d', 'y', 'd', ['y'], '用油'), row('nh', 'r, y, er', 'nh', ['r', 'y', '-'], '人一二'), row('ng, ngh', 'y, w', 'ng', ['y', 'w'], '語五'), row('l, m, n', 'giữ nguyên', 'l', ['l'], '來民南')],
      note: 'Trước i và ü, âm k và h cổ đã đổi thành j, q, x. Vì vậy 家 (gia) là jiā, 學 (học) là xué.' }
  ];
  // Từ nghe Hán Việt thì quen mà nghĩa lại khác: [từ, người Việt dễ hiểu là, nghĩa thật, ghi chú]
  const TRAP = [
    ['博士', 'bác sĩ', 'tiến sĩ', 'Bác sĩ chữa bệnh là 醫生.'], ['方便', 'phương tiện', 'tiện, thuận tiện', ''], ['便宜', 'tiện nghi', 'rẻ', 'Khi nghĩa là rẻ, 便 đọc pián, không đọc biàn.'], ['東西', 'đông và tây', 'đồ, đồ vật', ''], ['大家', 'đại gia', 'mọi người', ''], ['生氣', 'sinh khí', 'giận', ''], ['環境', 'hoàn cảnh', 'môi trường', ''], ['生產', 'sinh sản', 'sản xuất', ''],
    ['緊張', 'khẩn trương, làm nhanh lên', 'căng thẳng, hồi hộp', ''], ['工作', 'công tác xa nhà', 'làm việc, việc làm', 'Đi công tác xa là 出差.'], ['出口', 'chỉ có nghĩa xuất khẩu', 'lối ra (và xuất khẩu)', 'Chữ treo ở ga tàu, hầm xe là lối ra.'], ['照相', 'chiếu tướng', 'chụp ảnh', ''], ['顏色', 'nhan sắc', 'màu sắc', ''], ['小心', 'tiểu tâm, nhỏ nhen', 'cẩn thận', 'Trên tàu hay nghe: 小心月台間隙.'], ['點心', 'bữa sáng', 'món ăn nhẹ, bánh trái', ''], ['表情', 'biểu tình', 'nét mặt', ''], ['停工', 'đình công', 'tạm ngừng làm việc', 'Đình công là 罷工.'], ['先生', 'thầy giáo', 'ông, anh; chồng', ''], ['困難', 'khốn nạn', 'khó khăn', ''], ['品質', 'phẩm chất con người', 'chất lượng', ''], ['心得', 'tâm đắc', 'điều rút ra, bài thu hoạch', '']
  ];
  const TURN = [['聲音', 'âm thanh'], ['簡單', 'đơn giản'], ['語言', 'ngôn ngữ'], ['命運', 'vận mệnh'], ['感情', 'tình cảm']];
  const ACT = [{ id: 'bay', t: 'Bạn giả: nghe quen mà nghĩa khác', d: '博士 không phải bác sĩ, 方便 không phải phương tiện' }, { id: 'nghe', t: 'Nghe tiếng Hoa, bắt ra tiếng Việt', d: `${KNOW.length} từ bạn biết sẵn mà chưa biết là mình biết` }];
  A.hvParts = () => LAW.concat(ACT); const bestOf = id => (A.playOf('hv:' + id) || {}).best || 0;

  A.routes.hv = () => {
    const eg = ['電影', '注意', '目標', '安全', '設計', '經驗'], more = C.shuffle(KNOW).slice(0, 24);
    view().innerHTML = `<h1>Cầu Hán Việt</h1><p class="lead">Người Việt có sẵn một kho từ gốc Hán. Chỉ cần biết âm đổi thế nào là nghe <b lang="zh-Hant-TW">注意</b> zhùyì ra ngay “chú ý”. Người học nước khác không có lợi thế này.</p>
      <div class="hv-eg">${eg.map(w => `<button type="button" class="hv-c" data-say="${w}"><b lang="zh-Hant-TW">${w}</b><span class="d-py">${py(w)}</span><i aria-hidden="true">↕</i><span class="hv">${A.hv(w)}</span></button>`).join('')}</div>
      <section class="block"><h2>Ba quy tắc</h2><div class="item-list">${LAW.map((l, i) => `<a class="item" href="#hv-${l.id}"><span class="hv-n">${i + 1}</span><div><b>${l.t}</b><small class="muted">${l.d}</small></div>${bestOf(l.id) ? A.stars3(bestOf(l.id)) : ''}</a>`).join('')}</div></section>
      <section class="block"><h2>Dùng thử</h2><div class="item-list">${ACT.map(l => `<a class="item" href="#hv-${l.id}"><div><b>${l.t}</b><small class="muted">${l.d}</small></div>${bestOf(l.id) ? A.stars3(bestOf(l.id)) : ''}</a>`).join('')}</div></section>
      <section class="panel"><div class="row gap wrap between"><h2>Từ bạn biết sẵn</h2><button type="button" class="btn sm" id="hvM">Đổi từ khác</button></div><p class="muted small">Âm Hán Việt của các từ này cũng chính là từ tiếng Việt cùng nghĩa. Chạm để nghe và xem ví dụ.</p><div class="hv-k" id="hvK"></div></section>
      <section class="panel"><h2>Đảo lại là ra tiếng Việt</h2><div class="hv-k">${TURN.map(x => `<button type="button" class="hv-w" data-w="${x[0]}"><b lang="zh-Hant-TW">${x[0]}</b><span class="d-py">${py(x[0])}</span><span>${A.hv(x[0])} → <b>${x[1]}</b></span></button>`).join('')}</div></section>`;
    const draw = l => { $('#hvK').innerHTML = l.map(w => `<button type="button" class="hv-w" data-w="${w}"><b lang="zh-Hant-TW">${w}</b><span class="d-py">${py(w)}</span><span class="hv">${A.hv(w)}</span></button>`).join(''); }; draw(more);
    $('#hvM').onclick = () => { draw(C.shuffle(KNOW).slice(0, 24)); A.enter($('#hvK'), 0); };
  };

  // Ô từ dùng chung (ở đây, trang kết quả đấu từ): chạm là mở nghĩa tại chỗ
  document.addEventListener('click', ev => { const b = ev.target.closest('.hv-w[data-w]'); if (b && A.wordModal) A.wordModal(b.dataset.w); });

  /* ---------- Câu hỏi luyện ---------- */
  const cut = a => { const n = a.normalize('NFD'), t = /\u0300/.test(n) ? 2 : /\u0301|\u0323/.test(n) ? 4 : /\u0309|\u0303/.test(n) ? 3 : 0, b = n.replace(/[\u0300\u0301\u0309\u0303\u0323]/g, '').normalize('NFC'), i = (/^(ngh|ng|nh|ch|tr|th|ph|kh|gh|gi|qu|[bcdđghklmnprstvx])/.exec(b) || [''])[0], e = (/(ng|nh|ch|[mnptc])$/.exec(b.slice(i.length)) || [''])[0]; return { t: t || (/^(m|n|nh|ng|ngh|l|v|d)$/.test(i) ? 2 : 1), i, e }; };
  // Chữ đơn thông dụng trong khóa học: [chữ, Hán Việt, âm pinyin không dấu, thanh]
  let CHARS = null; const chars = () => CHARS || (CHARS = C.LEX_LIST.filter(x => x.w.length === 1 && CH.has(x.w) && x.tones[0] && C.LEX.get(x.w).length === 1).map(x => ({ w: x.w, h: A.hv(x.w), s: x.key, t: x.tones[0], vi: x.vi })));
  const ask = (c, ops, why) => ({ ask: 'Chữ này đọc thế nào?', cls: 'am-op', after: c.w, html: `<div class="hv-q"><b lang="zh-Hant-TW">${c.w}</b><span class="hv">${c.h}</span>${c.vi.toLowerCase() === c.h ? '' : `<small>${esc(c.vi)}</small>`}</div>`, ops: ops.map((x, i) => ({ t: x, ok: !i, h: `<b class="am-o">${x}</b>` })), why });
  const ending = s => (/(ng|n)$/.exec(s) || [''])[0], stem = s => s.slice(0, s.length - ending(s).length);
  const Q = {
    duoi: () => C.shuffle(chars()).filter(c => { const b = stem(c.s), e = cut(c.h).e, want = /^[mn]$/.test(e) ? 'n' : /^n[gh]$/.test(e) ? 'ng' : ''; return e && ending(c.s) === want && ['', 'n', 'ng'].filter(x => A.amHas(b + x)).length > 1; }).slice(0, 10).map(c => { const b = stem(c.s), e = cut(c.h).e; return ask(c, [c.s].concat(['', 'n', 'ng'].map(x => b + x).filter(x => x !== c.s && A.amHas(x))).map(x => C.mark(x, c.t)), `“${c.h}” có đuôi <b>-${e}</b>, nên pinyin ${/^[mn]$/.test(e) ? 'kết thúc bằng <b>n</b>' : /^n[gh]$/.test(e) ? 'kết thúc bằng <b>ng</b>' : 'không còn đuôi'}: ${A.py(C.mark(c.s, c.t))}`); }),
    dau: () => C.shuffle(chars()).filter(c => { const x = cut(c.h); return !/^(p|t|c|ch)$/.test(x.e) && x.t === c.t; }).reduce((o, c) => { if (o.length < 10 && o.filter(y => y.t === c.t).length < 3) o.push(c); return o; }, []).map(c => Object.assign(ask(c, [c.t].concat([1, 2, 3, 4].filter(t => t !== c.t)).map(t => C.mark(c.s, t)), `“${c.h}” ${{ 1: 'không dấu → thanh 1', 2: /\u0300/.test(c.h.normalize('NFD')) ? 'dấu huyền → thanh 2' : 'không dấu, bắt đầu bằng ' + cut(c.h).i + ' → thanh 2', 3: 'dấu ' + (/\u0309/.test(c.h.normalize('NFD')) ? 'hỏi' : 'ngã') + ' → thanh 3', 4: 'dấu ' + (/\u0301/.test(c.h.normalize('NFD')) ? 'sắc' : 'nặng') + ' → thanh 4' }[c.t]}: ${A.py(C.mark(c.s, c.t))}`), { cls: 'am-op four' })),
    am: () => { const ini = s => (/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])/.exec(s) || [''])[0], RU = LAW[2].rows.flatMap(r => r[0].split(', ').map(k => [k, r[1]])); return C.shuffle(chars()).map(c => { const i = cut(c.h).i, r = RU.find(x => x[0] === i); if (!r || !r[1].split(', ').includes(ini(c.s))) return null; const f = c.s.slice(ini(c.s).length), no = C.shuffle(['b', 'p', 'f', 'd', 't', 'g', 'k', 'h', 'j', 'q', 'x', 'zh', 'ch', 'sh', 'r', 'z', 's', 'l', 'm', 'n']).filter(x => !r[1].split(', ').includes(x) && A.amHas(x + f)).slice(0, 2); return no.length < 2 ? null : ask(c, [c.s].concat(no.map(x => x + f)).map(x => C.mark(x, c.t)), `Âm đầu <b>${i}</b> thường thành <b>${r[1]}</b>: ${A.py(C.mark(c.s, c.t))}`); }).filter(Boolean).slice(0, 10); },
    bay: () => { const L = C.shuffle(TRAP).slice(0, 10); return L.map(x => ({ ask: 'Nghĩa thật là gì?', cls: 'one', say: x[0], html: `<div class="hv-q"><b lang="zh-Hant-TW">${x[0]}</b>${A.py(py(x[0]))}<span class="hv">${A.hv(x[0])}</span></div>`, ops: [{ t: x[2], ok: 1 }, { t: x[1] }, { t: C.shuffle(TRAP.filter(y => y !== x))[0][2] }], why: `<b lang="zh-Hant-TW">${x[0]}</b> là <b>${esc(x[2])}</b>. ${esc(x[3])}` })); },
    nghe: () => { const v = C.Speech.available(); return C.shuffle(KNOW).slice(0, 10).map(w => { const first = py(w).split(' ')[0], ops = C.shuffle(KNOW.filter(x => x !== w && py(x).split(' ')[0] !== first)).slice(0, 3); return { ask: v ? 'Nghe rồi chọn từ tiếng Việt' : 'Từ tiếng Việt nào đây?', cls: 'short', say: v ? w : '', html: v ? `<div class="center-t"><button type="button" class="btn primary big-play" data-say="${w}">${icon('play')} Nghe lại</button></div>` : `<div class="hv-q"><b lang="zh-Hant-TW">${w}</b>${A.py(py(w))}</div>`, ops: [w].concat(ops).map((x, i) => ({ t: A.hv(x), ok: !i })), why: `<b lang="zh-Hant-TW">${w}</b> ${A.py(py(w))} · ${esc(vi(w))}` }; }); }
  };
  A.routes['hv-x'] = id => {
    const l = LAW.find(x => x.id === id), a = ACT.find(x => x.id === id); if (!l && !a) return A.go('hv');
    const go = () => A.drill({ route: 'hv-' + id, title: (l || a).t, back: ['hv', 'Cầu Hán Việt'], key: 'hv:' + id, qs: Q[id](), say: st => st > 1 ? 'Từ giờ gặp chữ mới, thử đọc âm Hán Việt trước xem có đoán ra không.' : 'Xem lại bảng quy tắc rồi thử lượt nữa nhé.', more: id === 'nghe' ? '<a class="btn" href="#hv-bay">Coi chừng bạn giả</a>' : '' });
    if (id === 'nghe') return go(); A.setLast('hv-' + id, 'Hán Việt: ' + (l || a).t);
    view().innerHTML = `<a class="back" href="#hv">${icon('back')} Cầu Hán Việt</a>` + (l ? `<h1>${l.t}</h1><p class="lead">${l.lead}</p>
      <div class="hv-t">${l.rows.map(r => { const p = Math.round(r[2] / r[3] * 100); return `<section class="hv-r"><p class="hv-h"><b>${r[0]}</b>${icon('next')}<b class="to">${r[1]}</b></p><div class="hv-x">${Array.from(r[4]).map(c => `<button type="button" class="hv-m" data-say="${c}"><b lang="zh-Hant-TW">${c}</b><span class="hv">${A.hv(c)}</span><span class="d-py">${py(c)}</span></button>`).join('')}</div><p class="hv-p"><span class="meter"><i style="width:${p}%"></i></span><small>${r[2]}/${r[3]} chữ</small></p></section>`; }).join('')}</div>
      <div class="notice">${l.note}</div><p class="muted small">Con số đếm trên ${CH.size} chữ của khóa học này.</p>`
      : `<h1>${a.t}</h1><p class="lead">Phần lớn từ Hán Việt giữ nguyên nghĩa. ${TRAP.length} từ dưới đây thì không, và đều là từ dùng hằng ngày.</p><div class="hv-k">${TRAP.map(x => `<button type="button" class="hv-w" data-w="${x[0]}"><b lang="zh-Hant-TW">${x[0]}</b><span class="d-py">${py(x[0])}</span><span><s>${esc(x[1])}</s></span><span><b>${esc(x[2])}</b></span></button>`).join('')}</div>`) + `<div class="step-nav"><span></span><button type="button" class="btn primary" id="hvG">Luyện 10 câu ${icon('next')}</button></div>`;
    $('#hvG').onclick = go;
  };
})();

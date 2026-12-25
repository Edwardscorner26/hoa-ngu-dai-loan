/* Dân lab nói gì, tiếng Đài và tiếng Nhật chen vào, nghe rồi ghi lại con số. Nội dung ở data-slang.js, khung đố ở app-chat.js, tiếng ở clip.js.
   Địa chỉ: #doi-mach, #doi-dai, #doi-so. Kết quả: 'doi:mach', 'doi:dai', 'doi:so' */
(function () {
  'use strict';
  const C = window.Core, esc = C.esc, A = window.App, K = A.clip, L = window.LABTALK, N = window.LOANTALK, M = window.NUMTALK, { $, $$ } = A, view = () => $('#view'), icon = A.icon, vz = A.vz, zh = A.zhT;
  const some = (l, n) => C.shuffle(l).slice(0, n), groups = l => Array.from(new Set(l.map(x => x[0]))), DOI = ['doi', 'Ngoài đời'];
  const SEN = 'n:senior', role = r => /^[yg]$/.test(r) ? r : 'n:' + r, hearOk = () => K.groups().length > 0 || C.Speech.available();
  // Lấy vài nghĩa khác làm đáp án sai, không trùng nghĩa đúng
  const wrong = (l, x, k, n) => some(Array.from(new Set(l.filter(y => y[k] !== x[k]).map(y => y[k]))), n).map(t => ({ t }));
  const big = (w, py) => `<p class="slg-q"><b lang="zh-Hant-TW">${esc(w)}</b>${py ? `<span class="d-py">${esc(py)}</span>` : ''}</p>`;

  function lab() {
    K.load('mach');
    A.quizPage('mach', 'Dân lab nói gì', DOI, `<p class="lead">Thuật ngữ trong sách thì đã có ở mục Ngành. Đây là mấy tiếng dân điện tử công suất nói với nhau bên bàn đo, từ lúc gửi làm mạch tới lúc bốc khói.</p>${groups(L).map(g => `<h3>${esc(g)}</h3><div class="slg w">${L.filter(x => x[0] === g).map(x => `<div class="slg-i"><b lang="zh-Hant-TW">${esc(x[1])}</b><span class="d-py">${esc(C.pinyinOf(x[1]))}</span><strong>${esc(x[2])}</strong><div class="slg-e"><div>${zh(x[3])}${A.tr(x[4])}</div>${A.sayClip(SEN, x[3], '', { real: 1 })}</div>${x[5] ? `<small>${vz(x[5])}</small>` : ''}</div>`).join('')}</div>`).join('')}`,
      () => some(L, 12).map((x, i) => i % 2 && hearOk() ? { ask: '學長 vừa nói gì?'.replace('學長', '<span lang="zh-Hant-TW">學長</span>'), cls: 'one', play: () => K.play(K.key(SEN, x[3]), x[3], { real: true }), html: `<div class="row gap wrap center">${A.sayClip(SEN, x[3], 'Nghe lại', { real: 1 })}${A.sayClip(SEN, x[3], 'Chậm', { slow: 1 })}</div>`, ops: [{ t: x[4], ok: 1 }].concat(wrong(L, x, 4, 2)), why: `${zh(x[3])}<br>${esc(x[2])}: <b lang="zh-Hant-TW">${esc(x[1])}</b>. ${vz(x[5])}` }
        : { ask: 'Trong lab, chữ này nghĩa là gì?', cls: 'one', html: big(x[1], C.pinyinOf(x[1])), ops: [{ t: x[2], ok: 1 }].concat(wrong(L, x, 2, 2)), why: `${zh(x[3])} ${A.sayClip(SEN, x[3], '', { real: 1 })}<br>${esc(x[4])} ${vz(x[5])}` }), 'Mai vào lab, thử nghe xem ai nói mấy câu này.');
  }

  function loan() {
    K.load('dai');
    A.quizPage('dai', 'Tiếng Đài, tiếng Nhật chen vào', DOI, `<p class="lead">Người Đài Loan nói tiếng Hoa mà cứ vài câu lại rơi ra một chữ tiếng Đài, một chữ gốc Nhật. Từ điển thường tra không ra, nhưng tai người Việt lại thấy quen: nhiều âm tiếng Đài gần với âm Hán Việt.</p>${groups(N).map(g => `<h3>${esc(g)}</h3><div class="slg w">${N.filter(x => x[0] === g).map(x => `<div class="slg-i"><b lang="zh-Hant-TW">${esc(x[1])}</b><span class="d-py">${esc(x[3])}</span><strong>${esc(x[4])}</strong><div class="slg-e"><div>${x[8] ? zh(x[5]) : `<span class="zh" lang="zh-Hant-TW">${esc(x[5])}</span>`}${A.tr(x[6])}</div>${x[8] ? A.sayClip('r', x[5], '', { real: 1 }) : ''}</div><small>Gốc: <i>${esc(x[2])}</i>. ${vz(x[7])}</small></div>`).join('')}</div>`).join('')}<p class="muted small">Dòng chữ bên cạnh mỗi từ là cách nghe gần đúng bằng chữ Việt hoặc pinyin. Câu nào đọc hẳn bằng tiếng Đài thì không có tiếng thu, vì giọng tổng hợp ở đây chỉ nói tiếng Hoa.</p>`,
      () => some(N, 12).map(x => ({ ask: 'Chữ tô đậm nghĩa là gì?', cls: 'one', html: `<p class="q-vi center-t"><span lang="zh-Hant-TW">${esc(x[5]).replace(x[1], `<mark>${x[1]}</mark>`)}</span></p>`, ops: [{ t: x[4], ok: 1 }].concat(wrong(N, x, 4, 2)), why: `<b lang="zh-Hant-TW">${esc(x[1])}</b> nghe gần như “${esc(x[3])}”, gốc <i>${esc(x[2])}</i>. ${esc(x[6])} ${x[8] ? A.sayClip('r', x[5], '', { real: 1 }) : ''}<br>${vz(x[7])}` })), 'Dùng đúng một từ thôi là họ cười với bạn liền.');
  }

  /* ---------- Nghe rồi ghi lại con số ---------- */
  const norm = s => String(s).replace(/,/g, '.').replace(/[^0-9.]/g, '').replace(/^\.+|\.+$/g, ''), right = (x, v) => { const n = norm(v); return !!n && (x[4].includes(n) || (!x[4][0].includes('.') && x[4].includes(n.replace(/\./g, '')))); };
  A.numRight = right;
  function nums() {
    K.load('so'); A.setLast('doi-so', 'Ghi lại con số');
    view().innerHTML = `<a class="back" href="#doi">${icon('back')} Ngoài đời</a><section class="step"><h2>Ghi lại con số</h2><p class="lead">Số điện thoại, giờ hẹn, địa chỉ, số đo: nghe hụt một chữ là đi nhầm chỗ. Bài này không cho chọn, bạn nghe rồi tự gõ số.</p>
      <div class="slurs">${[['零九一二，三四五，六七八', 'di động đọc theo nhịp 4, 3, 3'], ['兩點四十', '2:40, bỏ hẳn chữ 分'], ['一百零三', '103. Không có 零 thì 一百三 là 130'], ['一百二十巷五弄八號', 'ngõ 120, hẻm 5, số 8'], ['九十四點二趴', '94,2%. 趴 (pā) là phần trăm'], ['四樓之二', 'tầng 4, căn số 2']].map(x => `<div class="slur-i one"><span class="zh" lang="zh-Hant-TW">${C.ruby(x[0])}</span><small>${vz(x[1])}</small></div>`).join('')}</div>
      ${hearOk() ? `<div class="stg-x"><button type="button" class="btn primary" id="eG">Bắt đầu, 10 số ${icon('next')}</button></div>` : '<div class="notice warn">Máy này chưa có giọng đọc và chưa tải được tiếng thu sẵn. Kiểm tra mạng rồi thử lại.</div>'}</section>`;
    const go = $('#eG'); if (go) go.onclick = () => {
      const Q = some(M, 10), marks = []; let k = 0; A.focus(true);
      view().innerHTML = `<div class="lesson-head"><a class="back" href="#doi-so" id="eX">${icon('back')} Thoát</a><div><b>Ghi lại con số</b></div></div><section class="step bs" id="bS"></section>`; window.scrollTo(0, 0); $('#eX').onclick = ev => { ev.preventDefault(); A.rerender(); };
      const box = $('#bS'), draw = () => {
        if (k >= Q.length) return A.quizEnd('so', marks.filter(Boolean).length, Q.length, DOI, 'Số điện thoại với địa chỉ thì lúc nào cũng nên đọc lại cho họ nghe một lần.');
        const x = Q[k], r = role(x[0]), o = x[0] === 'courier' ? { phone: 1 } : {}; let miss = 0, done = false;
        box.innerHTML = `<div class="q-top"><p class="ask">${esc(x[3])}</p><span class="dots" aria-label="Câu ${k + 1} trên ${Q.length}">${Q.map((q, n) => `<i class="${n < k ? (marks[n] ? 'ok' : 'no') : n === k ? 'cur' : ''}"></i>`).join('')}</span></div><div class="row gap wrap center">${A.sayClip(r, x[1], 'Nghe lại', Object.assign({ real: 1 }, o))}${A.sayClip(r, x[1], 'Chậm', { slow: 1 })}</div>
          <form class="num-f" id="nF"><input id="nI" class="num-i" inputmode="decimal" autocomplete="off" enterkeyhint="done" aria-label="Con số bạn nghe được" placeholder="Gõ số"><button class="btn primary">Kiểm tra</button></form><div class="hx" aria-live="polite"></div>`;
        A.enter(box, k ? 1 : 0); const inp = $('#nI'), h = $('.hx', box), at = k; if (matchMedia('(pointer: fine)').matches) inp.focus({ preventScroll: true }); setTimeout(() => { if (box.isConnected && k === at && !done) K.play(K.key(r, x[1]), x[1], { real: true, phone: !!o.phone }); }, 260);
        const reveal = ok => { done = true; marks[k] = ok && !miss ? 1 : 0; inp.disabled = true; $('#nF button').hidden = true; if (ok) A.addXP(miss ? 2 : 5, box); h.innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}">${A.bear(ok ? 'yay' : 'oops', 'sm')}<div>${A.cheer(ok)}<p class="num-a">${esc(x[5])}</p><p>${zh(x[1])}<br>${esc(x[2])}</p>${x[6] ? `<p>${vz(x[6])}</p>` : ''}</div></div><div class="stg-x"><button class="btn primary" type="button" id="bN">${k < Q.length - 1 ? 'Số tiếp' : 'Xem kết quả'} ${icon('next')}</button></div>`; const b = $('#bN'); b.onclick = () => { k++; draw(); }; b.focus({ preventScroll: true }); A.reveal(h); };
        $('#nF').onsubmit = ev => { ev.preventDefault(); if (done) return; if (!norm(inp.value)) { inp.focus(); return; } if (right(x, inp.value)) return reveal(true); if (++miss > 1) return reveal(false); h.innerHTML = '<p class="hm"><span>Chưa đúng. Nghe lại một lần nữa rồi sửa nhé.</span></p>'; K.play(K.key(r, x[1]), x[1], { rate: .8, phone: !!o.phone }); inp.select(); A.reveal(h); };
      };
      draw();
    };
  }
  A.slangPages = { mach: lab, dai: loan, so: nums };
  // Câu cần thu tiếng: [nhóm, vai, câu]
  A.slangLines = () => [].concat(L.map(x => ['mach', SEN, x[3]]), N.filter(x => x[8]).map(x => ['dai', 'r', x[5]]), M.map(x => ['so', role(x[0]), x[1]]));
})();

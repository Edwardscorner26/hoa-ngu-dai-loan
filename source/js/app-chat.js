/* Đọc chữ ngoài đời: tin nhắn kiểu LINE (data-chat.js) và biển, nhãn, giấy dán (data-signs.js).
   Địa chỉ: #doi-nhan, #doi-nhan-<đoạn>, #doi-lanh, #doi-tat, #doi-bien. Kết quả: S.state.play['doi:nhan-<đoạn>'], 'doi:lanh', 'doi:tat', 'doi:bien' */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, D = window.CHATS, G = window.SIGNS;
  const { $, $$ } = A, view = () => $('#view'), icon = A.icon, some = (l, n) => C.shuffle(l).slice(0, n);
  const bestOf = id => (A.playOf('doi:' + id) || {}).best || 0;
  // Chữ Hán nằm trong lời giải thích tiếng Việt: gắn mã ngôn ngữ để đúng phông và đúng giọng đọc màn hình
  const vz = s => esc(s).replace(/([㐀-鿿㄀-ㄯ][㐀-鿿㄀-ㄯ，、… ～]*)/g, '<span lang="zh-Hant-TW">$1</span>'), han = s => /[㐀-鿿]/.test(s);
  const zh = (s, o) => `<span class="zh" lang="zh-Hant-TW">${C.ruby(s, o || { gloss: true })}</span>`;
  // Máy đọc: bỏ hình mặt, chữ tắt không đọc được
  const talk = s => s.replace(/\b(QQ|XD)\b/g, '').replace(/[～~]/g, '，').replace(/3Q/g, 'thank you').replace(/88/g, '掰掰').replace(/ㄎㄎ|ㄏㄏ/g, '呵呵');
  Object.assign(A.NPC, {
    an: { n: '小安', vi: 'người bán đồ cũ', hair: 'bob', hc: '#7a3f22', top: '#ff9f43', girl: 1 },
    zhe: { n: '阿哲', vi: 'bạn cùng lớp', hair: 'short', hc: '#2a2220', hat: 'cap', cc: '#2f7df0', top: '#e8482f', sk: 1 },
    sms: { n: '不明號碼', vi: 'số lạ', hair: 'short', hc: '#8a8f94', top: '#8a8f94' }
  });
  const face = (id, cls) => `<span class="av${cls ? ' ' + cls : ''}">${id === 'sms' ? icon('chat') : A.npc(id)}</span>`;
  const star = b => b ? A.stars3(b) : '';

  /* ---------- Danh sách cuộc trò chuyện ---------- */
  const last = c => { const l = c.m.filter(x => x[0] && !['h', 'r', 's'].includes(x[0])); return l.length ? l[0][1] : c.m.find(x => x[0] === 'r')[1]; };
  const chatRow = c => { const b = bestOf('nhan-' + c.id); return `<a class="chat-i" href="#doi-nhan-${c.id}">${face(c.who[0])}<span class="ci-t"><b lang="zh-Hant-TW">${c.zh}${c.n ? ` (${c.n})` : ''}</b><span class="ci-l"${han(last(c)) ? ' lang="zh-Hant-TW"' : ''}>${esc(last(c))}</span><small>${esc(c.t)}</small></span>${b ? A.stars3(b) : `<i class="ci-n" aria-label="Chưa đọc">${c.m.filter(x => x[0] && !['h', 'r'].includes(x[0])).length}</i>`}</a>`; };
  function home() {
    A.setLast('doi-nhan', 'Tin nhắn kiểu LINE');
    view().innerHTML = `<a class="back" href="#doi">${icon('back')} Ngoài đời</a><h1>Tin nhắn</h1><p class="lead">Ở Đài Loan, nhóm lab, chủ nhà, bạn bè đều nhắn qua LINE. Họ bỏ dấu câu, gõ tắt, và chỉ một chữ <span lang="zh-Hant-TW">喔</span> cũng đủ làm người khác chạnh lòng.</p>
      <section class="block"><h2>Đọc rồi trả lời <small class="muted">${D.chats.filter(c => bestOf('nhan-' + c.id)).length}/${D.chats.length}</small></h2><div class="chats">${D.chats.map(chatRow).join('')}</div></section>
      <section class="block"><h2>Đố nhanh</h2><div class="hub"><a class="hub-card hc-r" href="#doi-lanh">${A.picHTML('🌡️')}<b>Một chữ, mấy độ?</b><span>Cùng là “ừ”, câu nào ấm, câu nào lạnh</span>${star(bestOf('lanh'))}</a><a class="hub-card hc-r" href="#doi-tat">${A.picHTML('📱')}<b>Chữ tắt, chữ lóng</b><span>${D.slang.length} kiểu gõ như <span lang="zh-Hant-TW">3Q, 88, ㄏㄏ</span></span>${star(bestOf('tat'))}</a></div></section>
      <p class="muted small">Các đoạn chat viết riêng cho trang, theo cách người Đài Loan hay nhắn. Từ lóng đổi nhanh: thấy lạ thì cứ hỏi bạn bè, họ thích giải thích lắm.</p>`;
  }

  /* ---------- Một cuộc trò chuyện ---------- */
  // Mới học thì mở sẵn pinyin và nghĩa; từ A2 trở lên thì để chữ trần như điện thoại thật
  const all = () => { const v = C.local.get('hn-chat'); return v === null || v === undefined || v === '' ? A.levelOf() < 'A2' : v === '1'; };
  function chat(c) {
    const Q = c.m.filter(x => x[0] === 'h' || x[0] === 'r').length; let i = 0, ok = 0, asked = 0, hurry = null, open = all(); A.focus(true); A.setLast('doi-nhan-' + c.id, 'Tin nhắn: ' + c.t);
    view().innerHTML = `<div class="lesson-head"><a class="back" href="#doi-nhan">${icon('back')} Thoát</a><button type="button" class="chip-btn" id="cA" aria-pressed="${open}">Hiện hết nghĩa</button></div><span class="meter" id="tM"><i></i></span>
      <section class="chat${open ? ' open' : ''}"><header class="ch-h">${face(c.who[0])}<div><b lang="zh-Hant-TW">${c.zh}${c.n ? ` (${c.n})` : ''}</b><small>${esc(c.goal).replace(/([㐀-鿿][㐀-鿿，、… ]*)/g, '<span lang="zh-Hant-TW">$1</span>')}</small></div></header><ol class="ch-l" id="cL" aria-live="polite"></ol><div class="ch-q" id="cQ"></div></section>`;
    const list = $('#cL'), q = $('#cQ'), on = () => list.isConnected, meter = () => { $('#tM i').style.width = i / c.m.length * 100 + '%'; };
    const nap = ms => new Promise(r => { const t = setTimeout(() => { hurry = null; r(); }, ms); hurry = () => { clearTimeout(t); hurry = null; r(); }; });
    const detail = (z, vi, note) => `<div class="m-x"><div class="m-z">${zh(z)}${han(z) ? A.say(talk(z)) : ''}</div>${vi ? `<p class="m-v">${vz(vi)}</p>` : ''}${note ? `<p class="m-n">${vz(note)}</p>` : ''}</div>`;
    const add = html => { const li = document.createElement('li'); li.className = html[0]; li.innerHTML = html[1]; list.append(li); A.enter(li, 1); if (li.getBoundingClientRect().bottom > innerHeight - 120) li.scrollIntoView({ block: 'center', behavior: 'smooth' }); return li; };
    let prev = '';
    const row = (who, inner) => { const same = prev === who; prev = who; return ['m n' + (same ? ' same' : ''), `${same ? '<span class="av gap"></span>' : face(who)}<div class="m-b">${same || c.who.length < 2 ? '' : `<small class="who" lang="zh-Hant-TW">${A.NPC[who].n}</small>`}${inner}</div>`]; };
    const text = (z, vi, note) => `<div class="m-c"><button type="button" class="m-t" lang="zh-Hant-TW" title="Chạm để xem nghĩa">${esc(z)}</button>${detail(z, vi, note)}</div>`;
    // Tin của mình; mở sẵn để đọc lời nhận xét
    const mine = r => { prev = 'y'; const li = add(['m y', `<div class="m-b">${text(r[1], r[2], r[3])}<small class="seen" lang="zh-Hant-TW"></small></div>`]); li.classList.add('open'); setTimeout(() => { if (on()) $('.seen', li).textContent = c.n ? '已讀 ' + (c.n - 1) : '已讀'; }, 700); return li; };
    const goOn = label => { q.innerHTML = `<div class="stg-x"><button type="button" class="btn primary" id="cN">${label || 'Tiếp'} ${icon('next')}</button></div>`; const b = $('#cN'); b.onclick = () => { q.innerHTML = ''; step(); }; b.focus({ preventScroll: true }); A.reveal(q); };
    function ask(x) {
      const first = { v: true }; asked++; const reply = x[0] === 'r', ops = C.shuffle(reply ? x[2].map((r, n) => ({ n, ok: r[0], h: `<span class="pk-z">${zh(r[1], {})}</span><small>${vz(r[2])}</small>`, why: r[3], r })) : [{ ok: 1, h: `<span>${vz(x[2])}</span>` }].concat(x[3].map(t => ({ ok: 0, h: `<span>${vz(t)}</span>` }))));
      q.innerHTML = `<p class="ask">${vz(x[1])}</p><div class="picks one${reply ? ' rep' : ''}">${ops.map((o, n) => `<button type="button" class="pk" data-n="${n}">${o.h}</button>`).join('')}</div><div class="hx" aria-live="polite"></div>`; A.enter(q, 1); A.hold(); A.reveal(q);
      q.onclick = ev => {
        const b = ev.target.closest('.pk'); if (!b || b.disabled) return; const o = ops[+b.dataset.n], h = $('.hx', q);
        if (!o.ok) { first.v = false; b.disabled = true; b.classList.add('no'); h.innerHTML = `<p class="hm"><span>${reply ? vz(o.why) : 'Chưa đúng. Chạm vào tin nhắn phía trên để xem nghĩa rồi chọn lại.'}</span></p>`; A.reveal(h); return; }
        q.onclick = null; if (first.v) { ok++; A.addXP(4, b); } if (reply) { q.innerHTML = ''; mine(o.r); goOn(); } else { $$('.pk', q).forEach((z, n) => { z.disabled = true; if (ops[n].ok) z.classList.add('yes'); }); h.innerHTML = `<div class="fb ok">${A.bear('yay', 'sm')}<div>${A.cheer(true)}<p>${vz(x[4])}</p></div></div><div class="stg-x"><button type="button" class="btn primary" id="cN">Tiếp ${icon('next')}</button></div>`; const n = $('#cN'); n.onclick = () => { q.innerHTML = ''; step(); }; n.focus({ preventScroll: true }); A.reveal(h); }
      };
    }
    async function step() {
      while (i < c.m.length) {
        const x = c.m[i++]; meter(); if (!on()) return;
        if (x[0] === '') { prev = ''; add(['m t', `<span lang="zh-Hant-TW">${esc(x[1])}</span>`]); await nap(260); if (!on()) return; continue; }
        if (x[0] === 'h' || x[0] === 'r') return ask(x);
        const st = x[0] === 's', who = st ? x[1] : x[0], keep = prev, t = add(['m n typ', `${face(who, prev === who ? 'gap' : '')}<div class="m-b"><span class="typing" aria-label="Đang nhắn"><i></i><i></i><i></i></span></div>`]); await nap(st ? 700 : Math.min(1300, 420 + x[1].length * 42)); if (!on()) return; t.remove(); prev = keep;
        if (st) add(row(who, `<div class="stk">${A.bear(x[2])}<b lang="zh-Hant-TW">${esc(x[3])}</b></div><div class="m-x st-x"><p class="m-v">${vz(x[4])}</p></div>`)); else add(row(who, text(x[1], x[2], x[3])));
        const nx = c.m[i]; await nap(nx && (nx[0] === 'h' || nx[0] === 'r') ? 450 : 620); if (!on()) return;
      }
      meter(); goOn('Xong'); $('#cN').onclick = end;
    }
    function end() {
      A.focus(false); const p = ok / Q, st = p >= .85 ? 3 : p >= .5 ? 2 : 1, first = A.playSave('doi:nhan-' + c.id, st); A.addXP(first ? 20 : 5); if (A.markDaily) A.markDaily('lesson'); if (st > 1) A.party(); const k = c.words.filter(w => C.LEX.has(w[0])); k.forEach(w => C.SRS.card(w[0])); S.save();
      const nx = D.chats[(D.chats.indexOf(c) + 1) % D.chats.length];
      view().innerHTML = `<a class="back" href="#doi-nhan">${icon('back')} Tin nhắn</a><section class="step"><div class="big-stars center-t">${'★'.repeat(st)}<span class="off">${'★'.repeat(3 - st)}</span></div>${A.finish(st > 1, `Đúng ngay ${ok}/${Q} lần`, st === 3 ? 'Nhắn kiểu này thì không ai biết bạn mới sang.' : 'Đọc lại mấy lời nhận xét, rồi thử thêm lượt nữa.')}<div class="row gap wrap">${A.weekNext('nhan-' + c.id) || `<a class="btn primary" href="#doi-nhan-${nx.id}">Đọc tiếp: ${esc(nx.t)}</a>`}<button type="button" class="btn" id="cR">Làm lại</button><a class="btn ghost" href="#doi-nhan">Đoạn khác</a></div></section>
        <section class="panel"><h2>Từ trong đoạn chat</h2>${k.length ? '<p class="muted small">Từ nào có trong từ điển đã được đưa vào thẻ ôn.</p>' : ''}<div class="wchips">${c.words.map(w => `<button type="button" class="wchip" data-say="${esc(han(w[0]) ? w[0] : talk(w[0]))}"><b lang="zh-Hant-TW">${esc(w[0])}</b><span class="d-py">${han(w[0]) ? esc(C.pinyinOf(w[0])) : ''}</span><small>${vz(w[1])}</small></button>`).join('')}</div></section>`; window.scrollTo(0, 0); A.enter(view(), 1); $('#cR').onclick = () => A.rerender();
    }
    list.onclick = ev => { const b = ev.target.closest('.m-t'); if (b) { b.closest('.m').classList.add('open'); return; } if (hurry && !ev.target.closest('.m-x')) hurry(); };
    $('#cA').onclick = ev => { open = !open; C.local.set('hn-chat', open ? '1' : '0'); $('.chat').classList.toggle('open', open); if (!open) $$('.m.n.open', list).forEach(x => x.classList.remove('open')); ev.currentTarget.setAttribute('aria-pressed', open); };
    window.scrollTo(0, 0); step();
  }

  /* ---------- Đố nhanh ---------- */
  // Trang kết thúc chung của các bài đố: sao, điểm, nút sang phần kế tiếp
  A.quizEnd = (id, ok, n, [bh, bt], good) => { A.focus(false); const st = ok >= n * .9 ? 3 : ok >= n * .7 ? 2 : 1; A.playSave('doi:' + id, st); A.addXP(ok * 3 + 5); if (A.markDaily) A.markDaily('game'); if (st > 1) A.party(); view().innerHTML = `<a class="back" href="#${bh}">${icon('back')} ${bt}</a><section class="step"><div class="big-stars center-t">${'★'.repeat(st)}<span class="off">${'★'.repeat(3 - st)}</span></div>${A.finish(st > 1, `Đúng ${ok}/${n}`, good)}<div class="row gap wrap">${A.weekNext(id)}<button type="button" class="btn${A.weekNext(id) ? '' : ' primary'}" id="eA">Làm lại</button><a class="btn" href="#${bh}">Về ${bt}</a></div></section>`; window.scrollTo(0, 0); A.enter(view(), 1); $('#eA').onclick = () => A.rerender(); };
  function quizPage(id, title, back, intro, make, good) {
    A.setLast('doi-' + id, title); const [bh, bt] = back;
    view().innerHTML = `<a class="back" href="#${bh}">${icon('back')} ${bt}</a><section class="step"><h2>${title}</h2>${intro}<div class="stg-x"><button type="button" class="btn primary" id="eG">Đố nhanh ${icon('next')}</button></div></section>`;
    $('#eG').onclick = () => {
      A.focus(true); view().innerHTML = `<div class="lesson-head"><a class="back" href="#doi-${id}" id="eX">${icon('back')} Thoát</a><div><b>${title}</b></div></div><section class="step bs" id="bS"></section>`; window.scrollTo(0, 0); $('#eX').onclick = ev => { ev.preventDefault(); A.rerender(); };
      A.quickQuiz($('#bS'), make(), (ok, n) => A.quizEnd(id, ok, n, back, good));
    };
  }
  A.quizPage = quizPage; A.vz = vz; A.zhT = zh;
  const mini = w => `<div class="mini"><div class="m n"><div class="m-b"><span class="m-t" lang="zh-Hant-TW">${esc(w[0])}</span><small>${vz(w[1])}</small></div></div><div class="m y"><div class="m-b"><span class="m-t" lang="zh-Hant-TW">${esc(w[2])}</span></div></div></div>`, HOT = [['🥶', 'Lạnh'], ['🌡️', 'Bình thường'], ['☀️', 'Ấm']];
  const warm = () => quizPage('lanh', 'Một chữ, mấy độ?', ['doi-nhan', 'Tin nhắn'], `<p class="lead">Nghĩa trong từ điển giống nhau, cảm giác khi đọc thì khác hẳn. Hai câu này cùng trả lời một tin:</p><div class="two">${mini(D.warm[0])}${mini(D.warm[1])}</div><p>Mẹo: thêm <span lang="zh-Hant-TW">啊, 喔, 啦</span> hoặc dấu ～ thì ấm lên; một chữ trơ trọi hoặc có dấu chấm cuối câu thì lạnh đi. Đây là cảm nhận chung, mỗi người mỗi khác.</p>`,
    () => some(D.warm, 10).map(w => ({ ask: 'Câu trả lời bên phải nghe thế nào?', cls: 'f3', keep: 1, html: mini(w), ops: HOT.map((h, n) => ({ h: `${A.picHTML(h[0])}<b>${h[1]}</b>`, ok: n === w[3] })), why: vz(w[4]) })), 'Từ giờ đọc tin nhắn, bạn nghe được cả giọng của họ.');
  const slang = () => { const g = Array.from(new Set(D.slang.map(x => x[0]))); quizPage('tat', 'Chữ tắt, chữ lóng', ['doi-nhan', 'Tin nhắn'], `<p class="lead">Mấy chữ này không có trong giáo trình, nhưng mở điện thoại là gặp. Đọc hiểu là chính, dùng thì chọn bạn mà dùng.</p>${g.map(n => `<h3>${esc(n)}</h3><div class="slg">${D.slang.filter(x => x[0] === n).map(x => `<div class="slg-i"><b lang="zh-Hant-TW">${esc(x[1])}</b>${x[2] ? `<span class="d-py">${esc(x[2])}</span>` : ''}<strong>${esc(x[3])}</strong><small>${vz(x[4])}</small></div>`).join('')}</div>`).join('')}`,
    () => some(D.slang, 10).map(x => ({ ask: 'Chữ này nghĩa là gì?', cls: 'one', html: `<p class="slg-q"><b lang="zh-Hant-TW">${esc(x[1])}</b></p>`, ops: [{ t: x[3], ok: 1 }].concat(some(D.slang.filter(y => y[3] !== x[3] && !(/bye/.test(x[3]) && /bye/.test(y[3])) && !(/cảm ơn/.test(x[3]) && /cảm ơn/.test(y[3])) && !(/cười/.test(x[3]) && /cười|hề/.test(y[3])) && !(/hề/.test(x[3]) && /cười/.test(y[3])) && !(/đồ (ngốc|khờ)/.test(x[3]) && /đồ (ngốc|khờ)/.test(y[3]))), 2).map(y => ({ t: y[3] }))), why: `${x[2] ? `<span class="d-py">${esc(x[2])}</span> · ` : ''}${vz(x[4])}` })), 'Gặp chữ lạ hơn nữa thì tra ở Từ điển.'); };

  /* ---------- Cửa vào ---------- */
  A.doiMore = id => { if (id === 'nhan') home(); else if (id === 'lanh') warm(); else if (id === 'tat') slang(); else if (A.slangPages && A.slangPages[id]) A.slangPages[id](); else if (/^bien(-\d+)?$/.test(id) && G) A.signs(quizPage, vz, zh, id.slice(5)); else if (id.startsWith('nhan-')) { const c = D.chats.find(x => x.id === id.slice(5)); if (c) chat(c); else A.go('doi-nhan'); } else return false; return true; };
  // Trang từ điển: tin nhắn, biển, nhãn có dùng từ này → [câu, nghĩa, nhãn, địa chỉ, tấm biển, vai có tiếng thu]
  A.readExamples = w => {
    const o = []; (window.LABTALK || []).forEach(x => { if (x[1].includes(w) || x[3].includes(w)) o.push([x[3], x[4], 'Dân lab nói gì', 'mach', null, 'n:senior']); }); (window.LOANTALK || []).forEach(x => { if (x[8] && (x[1].includes(w) || x[5].includes(w))) o.push([x[5], x[6], 'Tiếng Đài, tiếng Nhật chen vào', 'dai', null, 'r']); }); D.chats.forEach(c => c.m.forEach(x => { if (x[0] === 'r') { const r = x[2][0]; if (r[1].includes(w)) o.push([r[1], r[2], 'Tin nhắn: ' + c.t, 'nhan-' + c.id]); } else if (!['', 'h', 's'].includes(x[0]) && x[1].includes(w)) o.push([x[1], x[2], 'Tin nhắn: ' + c.t, 'nhan-' + c.id]); }));
    if (G) G.forEach(s => { const l = s.l.find(z => z[1].includes(w)); if (l) o.push([l[1], l[2], 'Biển, nhãn ngoài phố', 'bien', s]); else if (s.s[0].includes(w)) o.push([s.s[0], s.s[1], 'Biển, nhãn ngoài phố', 'bien']); }); return o;
  };
  // Hai thẻ lớn ở trang Ngoài đời: nhìn là thấy ngay bên trong có gì
  A.doiRead = () => `<div class="rd"><a class="rd-i" href="#doi-nhan"><span class="rd-p">${mini(['在嗎', 'Có đó không?', '在 怎麼了'])}</span><b>Tin nhắn</b><span>${D.chats.length} đoạn chat, chữ tắt, và một chữ <span lang="zh-Hant-TW">喔</span> lạnh cỡ nào</span></a>${G ? `<a class="rd-i" href="#doi-bien"><span class="rd-p sg">${A.sign(G[0])}${A.sign(G[7])}</span><b>Biển, nhãn, giấy dán</b><span>${G.length} tấm gặp ngoài phố, trong quán, ở lab</span></a>` : ''}</div>`;
})();

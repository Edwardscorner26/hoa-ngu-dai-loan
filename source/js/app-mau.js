/* Kho mẫu câu: tra nhanh theo cấp hoặc theo nghĩa, mỗi mẫu hai câu ví dụ; luyện bằng câu để trống. Nội dung ở data-mau.js */
(function () {
  'use strict';
  const C = window.Core, esc = C.esc, A = window.App, { $, $$ } = A, view = () => $('#view'), icon = A.icon;
  const M = window.MAU_TEXT.trim().split('\n').map((l, i) => { const c = l.split('|'); return { i, lv: c[0], p: c[1], vi: c[2], k: c[3], n: c[4], e: c.slice(5).map(x => { const j = x.indexOf('='); return [x.slice(0, j), x.slice(j + 1)]; }) }; });
  A.MAU = M; const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], of = lv => M.filter(x => x.lv === lv), bestOf = lv => (A.playOf('mau:' + lv) || {}).best || 0;
  const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  A.mauSets = () => LV.map(l => [l, `Mẫu câu cấp ${l}`]);
  let keepLv = '';

  const page = q => {
    let lv = keepLv || (LV.includes(A.levelOf()) ? A.levelOf() : 'A1'); q = q || '';
    view().innerHTML = `<a class="back" href="#grammar">${icon('back')} Cấu trúc câu</a><h1>Kho mẫu câu</h1><p class="lead">${M.length} mẫu câu hay gặp, xếp theo cấp TOCFL. Tra khi đọc hoặc viết mà vướng; muốn nhớ thì bấm Luyện. Các cấu trúc học kỹ có trong <a href="#path">bài học</a>.</p>
      <form class="dsearch flow" id="mF"><label class="sr" for="mQ">Tìm mẫu câu</label><input id="mQ" type="search" autocomplete="off" placeholder="Tìm: 除非, chẳng lẽ, so sánh…"></form><div class="chips" id="mL">${LV.map(l => `<button type="button" class="chip-btn" data-l="${l}">${l} · ${of(l).length}</button>`).join('')}</div><div class="row gap wrap" id="mG"></div><div id="mX"></div>`;
    const card = x => `<details class="mau l-${x.lv}"><summary>${A.lvl(x.lv)}<span><b>${A.vz(x.p)}</b><small>${esc(x.vi)}</small></span>${icon('next')}</summary><p>${A.vz(x.n)}</p>${x.e.map(e => `<div class="ex-row"><div class="ex-main">${A.zh(e[0], { gloss: true })}${A.tr(e[1])}</div><div class="ex-act">${A.say(e[0])}</div></div>`).join('')}</details>`;
    const draw = () => { const f = fold(q.trim()), L = f ? M.filter(x => fold(x.p + ' ' + x.vi + ' ' + x.k + ' ' + x.n).includes(f) || x.e.some(e => e[0].includes(q.trim()) || fold(e[1]).includes(f))) : of(lv); $$('#mL [data-l]').forEach(b => b.classList.toggle('on', !f && b.dataset.l === lv)); $('#mG').innerHTML = f ? `<p class="muted small">${L.length ? `${L.length} mẫu có “${esc(q.trim())}”, ở mọi cấp.` : ''}</p>` : `<a class="btn primary" href="#mau-${lv}">${icon('play')} Luyện 10 câu cấp ${lv}</a>${bestOf(lv) ? A.stars3(bestOf(lv)) : ''}`; $('#mX').innerHTML = L.length ? L.map(card).join('') : `<p class="muted">Chưa có mẫu nào khớp. Thử gõ chữ Hán trong mẫu, hoặc một từ tiếng Việt như “nếu”, “mặc dù”.</p>`; if (f && L.length < 4) $$('#mX details').forEach(d => { d.open = true; }); A.ease(view()); };
    $('#mQ').value = q; draw(); $('#mF').onsubmit = ev => ev.preventDefault(); $('#mQ').oninput = ev => { q = ev.target.value; draw(); }; $('#mL').onclick = ev => { const b = ev.target.closest('[data-l]'); if (!b) return; keepLv = lv = b.dataset.l; q = $('#mQ').value = ''; draw(); };
  };

  A.routes.mau = () => page();

  /* ---------- Luyện: câu để trống ---------- */
  // Chữ gần nghĩa nhau không đặt chung một câu hỏi, vì điền chữ nào cũng nghe xuôi
  const NEAR = ['關於 對於 至於 鑑於', '否則 要不然', '都 也', '何況 更 也 還沒', '來說 來看 方面', '仍然 也 還沒', '後來 結果', '說不定 恐怕 未必', '反正 畢竟 總之', '進而 從而 以便', '不免 未免 忍不住', '可見 總之 換句話說 有鑑於此', '要 得 應該 會', '最 更 太', '無論 都', '並 不 沒', '原來 難怪 竟然', '寧可 不如 不如說', '縱使 也 就', '不得不 不可', '的話 就', '一樣 差不多', '跟 幫 給 讓', '有助於 足以', '取決於 在於', '起來 出來 下去', '怎麼 為什麼', '沒 還沒 沒有', '無非 不外乎', '若非 多虧', '以免 以致'].map(x => x.split(' ')), near = (a, b) => NEAR.some(l => l.includes(a) && l.includes(b));
  function questions(lv) {
    const at = LV.indexOf(lv), pool = M.filter(x => Math.abs(LV.indexOf(x.lv) - at) < 2);
    return C.shuffle(of(lv)).slice(0, 10).map(x => {
      const [zh, vi] = x.e[Math.random() < .5 ? 0 : 1], j = zh.indexOf(x.k), no = []; C.shuffle(pool).concat(C.shuffle(M)).forEach(y => { if (no.length < 3 && y.k !== x.k && !no.includes(y.k) && !zh.includes(y.k) && !near(y.k, x.k) && !no.some(z => near(z, y.k)) && Math.abs(y.k.length - x.k.length) < 3) no.push(y.k); });
      return { ask: 'Điền chữ nào cho đúng nghĩa?', cls: 'short', after: zh, html: `<div class="mau-q">${j ? A.zh(zh.slice(0, j), { big: true }) : ''}<span class="gap-w" aria-label="chỗ trống">？</span>${A.zh(zh.slice(j + x.k.length), { big: true })}<p>${A.trIn(vi)}</p></div>`, ops: [x.k].concat(no).map((t, i) => ({ t, ok: !i, h: `<b class="am-o" lang="zh-Hant-TW">${esc(t)}</b><small>${A.py(C.pinyinOf(t))}</small>` })), why: `${A.zh(zh, { gloss: true })}<br><b>${A.vz(x.p)}</b>: ${esc(x.vi)}. <span class="small">${A.vz(x.n)}</span>` };
    });
  }
  A.routes['mau-x'] = lv => { if (lv.startsWith('q-')) { let t = ''; try { t = decodeURIComponent(lv.slice(2)); } catch (e) { /* địa chỉ hỏng */ } return page(t); } if (!LV.includes(lv)) return A.go('mau'); keepLv = lv; A.drill({ route: 'mau-' + lv, title: 'Mẫu câu cấp ' + lv, back: ['mau', 'Kho mẫu câu'], key: 'mau:' + lv, qs: questions(lv), say: () => 'Mỗi lượt là mười mẫu khác nhau của cấp này.' }); };
})();

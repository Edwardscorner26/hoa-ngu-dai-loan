/* Người học, tài khoản và lớp học.
   - Người học trên máy: mỗi người một ngăn, không cần mạng (Core.People).
   - Tài khoản: đăng nhập để tiến độ theo mình sang máy khác (Cloud).
   - Lớp học: nhóm bạn bè xem điểm tuần của nhau bằng mã 6 ký tự. */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, P = C.People, Cl = window.Cloud, esc = C.esc, A = window.App;
  const { $, $$ } = A; const view = () => $('#view'), icon = A.icon; const onClaude = !!(window.claude && window.claude.use);
  const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // mã lớp: bỏ I, O, 0, 1 cho dễ đọc

  /* ---------- Mặt gấu làm ảnh đại diện ---------- */
  const BG = ['#ffcf4d', '#8fd9cb', '#a5c9ff', '#cdb8ff', '#c2eaab', '#ffb9a8', '#ffdca6', '#ffc8df', '#f6bdd6', '#aee2ea', '#e0d2b4', '#bccaff'];
  const K = '#15141a', HAT = [
    '',
    '<path d="M33 38C34 8 56-6 80-6s46 14 47 44z" fill="#e8482f"/><path d="M80-6c24 0 46 14 47 44h-24C101 14 94 0 80-6z" fill="#c93a24"/><path d="M26 40C52 24 108 24 134 40q8 6 2 10C104 38 56 38 24 50q-6-4 2-10z" fill="#a82d1b"/>',
    '<g fill="#fff" fill-opacity=".16" stroke="#ffc02e" stroke-width="4.500"><circle cx="57" cy="57" r="17"/><circle cx="103" cy="57" r="17"/></g><path d="M74 55q6-4 12 0M40 54l-14-5M120 54l14-5" stroke="#ffc02e" stroke-width="4.500" fill="none" stroke-linecap="round"/>',
    '<path d="M25 56C20-4 140-4 135 56" stroke="#2861d0" stroke-width="9" fill="none"/><rect x="12" y="44" width="22" height="36" rx="10" fill="#2861d0"/><rect x="126" y="44" width="22" height="36" rx="10" fill="#2861d0"/><rect x="26" y="48" width="9" height="28" rx="4.500" fill="#8db4ff"/><rect x="125" y="48" width="9" height="28" rx="4.500" fill="#8db4ff"/>',
    '<g fill="#ff7aa8"><circle cx="118" cy="10" r="9"/><circle cx="131" cy="19" r="9"/><circle cx="126" cy="34" r="9"/><circle cx="110" cy="34" r="9"/><circle cx="105" cy="19" r="9"/></g><circle cx="118" cy="23" r="7" fill="#ffd23f"/>',
    '<path d="M80-13L149 34Q80 54 11 34Z" fill="#eac877"/><path d="M80-13L149 34Q116 44 80 44Z" fill="#d6ad55"/><path d="M80-13L46 41M80-13L114 41M80-13V44M28 26q52 12 104 0M48 12q32 7 64 0" stroke="#b98c37" stroke-width="2.500" fill="none"/>',
    '<path d="M32 88q48 28 96 0l5 15q-53 30-106 0z" fill="#1d9a58"/><path d="M98 104l18 20-13 9-17-24z" fill="#157a45"/><path d="M50 102l3 11M72 108l1 12M110 100l-3 9" stroke="#fff" stroke-width="4" opacity=".7"/>',
    '<path d="M42 18L16 4v30zM42 18L68 4v30z" fill="#ff5c8a"/><path d="M42 18L22 14v10zM42 18l20-4v10z" fill="#d93a6a"/><circle cx="42" cy="18" r="7.500" fill="#ff8fb0"/>',
    '<path d="M46 24L38-8l22 14L80-13l20 19 22-14-8 32q-34 9-68 0z" fill="#ffc02e"/><path d="M46 24q34 9 68 0l-2 8q-32 8-64 0z" fill="#e09a00"/><circle cx="80" cy="13" r="5" fill="#e8482f"/><circle cx="60" cy="15" r="3.500" fill="#2f7df0"/><circle cx="100" cy="15" r="3.500" fill="#2f7df0"/>',
    '<path d="M29 38C29 6 52-8 80-8s51 14 51 46z" fill="#ffd23f"/><path d="M80-8c28 0 51 14 51 46h-28C102 12 94-2 80-8z" fill="#f1b31c"/><rect x="71" y="-12" width="18" height="46" rx="7" fill="#ffe58a"/><rect x="18" y="33" width="124" height="11" rx="5.500" fill="#e09a00"/>',
    '<path d="M36 46h40v7a19 19 0 0 1-38 4zM84 46h40l-2 11a19 19 0 0 1-38-4z" fill="#15141a" stroke="#e8482f" stroke-width="4" stroke-linejoin="round"/><path d="M76 49h8M36 48l-12-4M124 48l12-4" stroke="#e8482f" stroke-width="4.500" stroke-linecap="round"/><path d="M46 51l8 0M94 51l8 0" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>',
    '<path d="M44 16v18q36 15 72 0V16L80 30z" fill="#1f2b50"/><path d="M80-13L146 9 80 31 14 9z" fill="#33467f"/><path d="M80 9l54 4v22" stroke="#ffc02e" stroke-width="4" fill="none"/><circle cx="134" cy="39" r="6" fill="#ffc02e"/>'
  ];
  A.FACES = HAT.length;
  A.face = (n, cls) => {
    n = ((+n || 0) % HAT.length + HAT.length) % HAT.length;
    return `<span class="face${cls ? ' ' + cls : ''}" style="background:${BG[n]}" aria-hidden="true"><svg viewBox="-4 -16 168 134"><circle cx="40" cy="27" r="16" fill="#2b2a34"/><circle cx="120" cy="27" r="16" fill="#2b2a34"/><circle cx="40" cy="28" r="8" fill="#7b5a58"/><circle cx="120" cy="28" r="8" fill="#7b5a58"/>
      <path d="M80 14c36 0 56 20 56 44 0 26-22 44-56 44S24 84 24 58c0-24 20-44 56-44z" fill="#2b2a34"/><path d="M34 44C40 28 56 20 74 19" stroke="#4b4957" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="80" cy="77" rx="25" ry="17" fill="#c99b6d"/><path d="M70 67q10-6 20 0-1 9-10 9t-10-9z" fill="${K}"/><path d="M71 80q4.500 6 9 1 4.500 5 9-1" stroke="${K}" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="57" cy="57" r="7.500" fill="#fff"/><circle cx="103" cy="57" r="7.500" fill="#fff"/><circle cx="58.500" cy="57" r="5" fill="${K}"/><circle cx="101.500" cy="57" r="5" fill="${K}"/><ellipse cx="42" cy="73" rx="8" ry="5" fill="#ef6b58"/><ellipse cx="118" cy="73" rx="8" ry="5" fill="#ef6b58"/>${HAT[n]}</svg></span>`;
  };

  /* ---------- Tôi là ai ---------- */
  A.me = () => { const m = S.state.me || {}, p = P.me(); return { name: m.name || p.name || '', av: m.av !== undefined ? m.av : p.av || 0 }; };
  A.setMe = o => { const m = Object.assign(A.me(), o); m.name = String(m.name || '').replace(/\s+/g, ' ').trim().slice(0, 24); m.mod = Date.now(); S.state.me = m; P.set({ name: m.name, av: m.av }); S.save(); paintWho(); };
  const nameOf = p => p.name || (p.id === 'me' ? 'Người học 1' : 'Người học');
  const myName = () => A.me().name || nameOf(P.me());
  const hasWork = () => { const s = S.state; return !!(Object.keys(s.lessons || {}).length || Object.keys(s.vocab || {}).length || (s.xp && s.xp.total) || Object.keys(s.play || {}).length); };
  const workLine = () => { const s = S.state, d = Object.values(s.lessons || {}).filter(l => l.done).length, v = Object.keys(s.vocab || {}).length, x = (s.xp || {}).total || 0; return [d ? d + ' bài đã xong' : '', v ? v + ' từ trong thẻ ôn' : '', x ? x.toLocaleString('vi-VN') + ' XP' : ''].filter(Boolean).join(', ') || 'chưa học gì'; };

  const base = A.syncLabel;
  A.syncLabel = () => onClaude || !Cl.ready() ? (onClaude ? base() : 'Lưu trên máy này') : ({ out: 'Chưa đăng nhập', wait: 'Đang đồng bộ…', sync: 'Đang đồng bộ…', ok: 'Đã lưu vào tài khoản', offline: 'Mất mạng, đã lưu trên máy', expired: 'Cần đăng nhập lại', quota: 'Đã lưu trên máy', error: 'Chưa gửi lên được, đã lưu trên máy' }[Cl.st] || 'Lưu trên máy này');
  function paintWho() {
    const b = $('#whoBtn'); if (!b) return; const m = A.me(), out = Cl.ready() && !Cl.u; b.innerHTML = A.face(m.av) + `<span class="who-n">${esc(m.name || (out ? 'Đăng nhập' : 'Bạn'))}</span>`; b.classList.toggle('warn', Cl.st === 'expired');
  }
  A.paintWho = paintWho;

  /* ---------- Chọn người học ---------- */
  const personBtn = (p, on) => `<button type="button" class="person${on ? ' on' : ''}" data-go="${esc(p.id)}">${A.face(p.av)}<b>${esc(nameOf(p))}</b>${p.uid ? '<small>có tài khoản</small>' : ''}</button>`;
  function whoMenu() {
    const all = P.list(), rk = A.rank((S.state.xp || {}).total || 0);
    const m = A.modal(`<a class="who-me" href="#me">${A.face(A.me().av)}<span><b>${esc(myName())}</b><small><span lang="zh-Hant-TW">${rk.zh}</span> ${rk.py} · ${rk.vi}</small><small>${esc(A.syncLabel())}</small></span>${icon('next')}</a>
      ${Cl.ready() && !Cl.u ? `<a class="btn primary wide-b" href="#me">Đăng nhập hoặc tạo tài khoản</a>` : ''}
      <h4>Đổi người học trên máy này</h4><div class="people">${all.map(p => personBtn(p, p.id === P.cur)).join('')}<button type="button" class="person add" data-new><span class="face plus">${icon('plus')}</span><b>Thêm người</b></button></div>
      <div class="row gap wrap"><a class="btn sm" href="#lop">Lớp học</a><a class="btn sm" href="#prefs">Cài đặt</a></div>`, { title: 'Người học' });
    m.el.addEventListener('click', ev => tapPerson(ev, m.close));
  }
  function tapPerson(ev, close) {
    const g = ev.target.closest('[data-go]'), n = ev.target.closest('[data-new]');
    if (g) { if (g.dataset.go === P.cur) { try { sessionStorage.setItem('hn-da-chon', '1'); } catch (e) { /* bỏ qua */ } return close && close(); } leave(() => P.go(g.dataset.go)); }
    if (n) { if (close) close(); addPerson(); }
  }
  // Trước khi đổi người: gửi nốt tiến độ của người đang học (không bắt chờ quá 2 giây)
  function leave(go) { C.Speech.stop(); if (!Cl.on() || !Cl.dirty) return go(); A.toast('Đang lưu tiến độ…'); let done = false; const once = () => { if (!done) { done = true; go(); } }; Cl.sync().then(once, once); setTimeout(once, 2000); }
  const facePick = cur => `<div class="faces" role="radiogroup" aria-label="Chọn gấu">${HAT.map((x, i) => `<button type="button" role="radio" aria-checked="${i === cur}" aria-label="Gấu ${i + 1}" class="fp${i === cur ? ' on' : ''}" data-f="${i}">${A.face(i)}</button>`).join('')}</div>`;
  // Hộp chọn tên và gấu. done(name, av)
  function askMe(title, cur, done, note) {
    let av = cur.av || 0; const m = A.modal(`${note ? `<p>${note}</p>` : ''}<label class="field">Tên hiển thị<input id="nmIn" type="text" maxlength="24" autocomplete="nickname" value="${esc(cur.name || '')}" placeholder="vd: Lan, Minh, Tuấn"></label><p class="small muted">Trong lớp học, bạn cùng lớp sẽ thấy tên và gấu này. Không cần dùng tên thật.</p>${facePick(av)}<button class="btn primary wide-b" id="nmOk">Xong</button>`, { title });
    m.el.addEventListener('click', ev => {
      const f = ev.target.closest('[data-f]'); if (f) { av = +f.dataset.f; $$('.fp', m.el).forEach(x => { const on = +x.dataset.f === av; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); }); }
      if (ev.target.closest('#nmOk')) { const n = $('#nmIn', m.el).value.trim(); if (!n) { $('#nmIn', m.el).focus(); return A.toast('Hãy nhập một cái tên.'); } m.close(); done(n, av); }
    });
    $('#nmIn', m.el).addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); $('#nmOk', m.el).click(); } }); setTimeout(() => { const i = $('#nmIn', m.el); if (i) i.focus(); }, 60);
  }
  A.askMe = askMe;
  const freeFace = () => { const used = new Set(P.list().map(p => p.av)); const l = HAT.map((x, i) => i).filter(i => !used.has(i)); return l.length ? l[Math.floor(Math.random() * l.length)] : 0; };
  function addPerson() { askMe('Thêm người học', { name: '', av: freeFace() }, (name, av) => { const id = P.add({ name, av }); C.device.set(P.pre(id) + 'tocfl-tw-state-v1', JSON.stringify({ v: 1, me: { name, av, mod: Date.now() } })); leave(() => P.go(id)); }, 'Người này có ngăn tiến độ riêng trên máy, không lẫn với người khác.'); }
  // Máy có nhiều người học: mỗi lần mở trang hỏi một lần “Ai đang học?”
  function askWho() {
    let asked = '1'; try { asked = sessionStorage.getItem('hn-da-chon'); } catch (e) { /* bỏ qua */ } const all = P.list(); if (asked || all.length < 2 || onClaude) return;
    const m = A.modal(`<div class="people big">${all.map(p => personBtn(p, p.id === P.cur)).join('')}</div>`, { title: 'Ai đang học?', onClose() { try { sessionStorage.setItem('hn-da-chon', '1'); } catch (e) { /* bỏ qua */ } } }); m.el.addEventListener('click', ev => tapPerson(ev, m.close));
  }

  /* ---------- Đăng nhập ---------- */
  const inApp = () => /FBAN|FBAV|FB_IAB|Zalo|Line\/|Instagram|MicroMessenger/i.test(navigator.userAgent);
  const GG = '<svg viewBox="0 0 48 48" class="gg" aria-hidden="true"><path fill="#ea4335" d="M24 9.500c3.500 0 6.700 1.200 9.200 3.600l6.900-6.900C35.900 2.400 30.500 0 24 0 14.600 0 6.500 5.400 2.600 13.200l8 6.200C12.400 13.700 17.700 9.500 24 9.500z"/><path fill="#4285f4" d="M47 24.500c0-1.600-.2-3.100-.4-4.500H24v9h12.900c-.6 3-2.200 5.500-4.800 7.200l7.700 6C44.400 38 47 31.800 47 24.500z"/><path fill="#fbbc05" d="M10.500 28.600a14.500 14.500 0 0 1 0-9.200l-8-6.200a24 24 0 0 0 0 21.600z"/><path fill="#34a853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.500-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z"/></svg>';
  function authHTML() {
    const up = !P.list().some(p => p.uid);
    return `<div class="auth">${Cl.cfg.google ? `<button type="button" class="btn gg-b" id="aG">${GG}<span>Tiếp tục với Google</span></button>${inApp() ? '<p class="small notice warn">Bạn đang mở trang trong ứng dụng khác (Facebook, Zalo, LINE…) nên Google có thể chặn. Hãy bấm menu ⋮ rồi chọn “Mở bằng trình duyệt”, hoặc dùng email bên dưới.</p>' : ''}<p class="or"><span>hoặc dùng email</span></p>` : ''}
      <form id="aF" novalidate><div class="segc" role="tablist"><button type="button" role="tab" data-m="up" class="${up ? 'on' : ''}">Tạo tài khoản</button><button type="button" role="tab" data-m="in" class="${up ? '' : 'on'}">Đăng nhập</button></div>
        <label class="field">Email<input id="aE" type="email" autocomplete="email" inputmode="email" spellcheck="false"></label>
        <label class="field">Mật khẩu<span class="pw"><input id="aP" type="password" autocomplete="${up ? 'new' : 'current'}-password"><button type="button" class="icon-btn" id="aS" aria-label="Hiện mật khẩu">${icon('eye')}</button></span></label>
        <div class="row gap wrap"><button class="btn primary" id="aB">${up ? 'Tạo tài khoản' : 'Đăng nhập'}</button><button type="button" class="linkish" id="aR" ${up ? 'hidden' : ''}>Quên mật khẩu?</button></div><p id="aM" class="small" aria-live="polite"></p></form></div>`;
  }
  function wireAuth(el) {
    if (!$('.auth', el)) return; if (Cl.cfg.google && !inApp()) Cl.sdk().catch(() => { }); // tải sẵn để cửa sổ Google mở được ngay khi bấm
    let mode = $('[data-m].on', el).dataset.m; const msg = (t, bad) => { const m = $('#aM', el); if (m) m.innerHTML = t ? `<span class="${bad ? 'bad-t' : 'ok-t'}">${esc(t)}</span>` : ''; }, wait = on => $$('button', el).forEach(b => { b.disabled = on; });
    const run = async (fn, txt) => { msg(txt || 'Đang kết nối…'); wait(true); try { await arrive(await fn()); } catch (e) { msg(e.message || String(e), true); } wait(false); };
    el.addEventListener('click', async ev => {
      const m = ev.target.closest('[data-m]'); if (m) { mode = m.dataset.m; $$('[data-m]', el).forEach(x => x.classList.toggle('on', x === m)); $('#aB', el).textContent = mode === 'up' ? 'Tạo tài khoản' : 'Đăng nhập'; $('#aR', el).hidden = mode === 'up'; $('#aP', el).autocomplete = mode === 'up' ? 'new-password' : 'current-password'; msg(''); }
      if (ev.target.closest('#aS')) { const p = $('#aP', el), show = p.type === 'password'; p.type = show ? 'text' : 'password'; ev.target.closest('#aS').setAttribute('aria-label', show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'); }
      if (ev.target.closest('#aG')) run(() => Cl.google(), 'Đang mở cửa sổ Google…');
      if (ev.target.closest('#aR')) { const e = $('#aE', el).value.trim(); if (!e) { $('#aE', el).focus(); return msg('Nhập email của bạn ở ô trên rồi bấm lại.', true); } try { await Cl.reset(e); msg('Đã gửi thư đặt lại mật khẩu (nếu email này có tài khoản). Không thấy thì xem cả hộp thư rác.'); } catch (x) { msg(x.message, true); } }
    });
    $('#aF', el).addEventListener('submit', ev => { ev.preventDefault(); const e = $('#aE', el).value.trim(), p = $('#aP', el).value; if (!/^\S+@\S+\.\S+$/.test(e)) { $('#aE', el).focus(); return msg('Địa chỉ email chưa đúng.', true); } if (p.length < 6) { $('#aP', el).focus(); return msg('Mật khẩu cần ít nhất 6 ký tự.', true); } run(() => Cl.email(mode, e, p)); });
  }
  // Vừa đăng nhập xong: tiến độ đang có trên máy là của ai?
  async function arrive(a) {
    const same = P.list().find(p => p.uid === a.uid), slot = id => C.device.set(P.pre(id) + 'hn-tk', JSON.stringify({ uid: a.uid, email: a.email, rt: a.rt, how: a.how }));
    if (same && same.id !== P.cur) { slot(same.id); A.toast('Mở lại ngăn học của tài khoản này…'); return P.go(same.id, location.hash); }
    if (same || (!P.me().uid && !hasWork())) return joinIn(a);
    // Ngăn này đang thuộc tài khoản khác, hoặc có tiến độ chưa rõ của ai
    const far = await Cl.peek(a), fresh = () => { const id = P.add({ name: a.name || '', av: freeFace(), uid: a.uid }); slot(id); P.go(id, location.hash); };
    if (P.me().uid) return fresh();
    const m = A.modal(`<div class="ask-own">${A.face(A.me().av)}<p>Máy này đang có tiến độ${A.me().name ? ' của <b>' + esc(A.me().name) + '</b>' : ''}: <b>${esc(workLine())}</b>.</p></div><p>Đây có phải tiến độ của bạn không?</p>
      <div class="stack"><button class="btn primary" data-own="1">Đúng, của tôi${far ? ' · gộp với tài khoản' : ' · đưa vào tài khoản'}</button><button class="btn" data-own="0">Không, mở ngăn riêng cho tôi</button></div><p class="small muted">Chọn “Không” nếu máy này là máy dùng chung và người khác đã học trước bạn. Tiến độ của họ vẫn còn nguyên.</p>`, { title: 'Tiến độ trên máy này' });
    m.el.addEventListener('click', ev => { const b = ev.target.closest('[data-own]'); if (!b) return; m.close(); if (b.dataset.own === '1') joinIn(a); else fresh(); });
  }
  async function joinIn(a) {
    Cl.link(a); await Cl.sync(); const go = () => { paintWho(); A.paintToggles(); A.toast(`Xin chào${A.me().name ? ' ' + A.me().name : ''}! Tiến độ của bạn giờ được lưu vào tài khoản.`); A.party(); A.rerender(); };
    if (!A.me().name) askMe('Bạn muốn được gọi là gì?', { name: a.name || '', av: A.me().av || freeFace() }, (name, av) => { A.setMe({ name, av }); go(); }); else go();
  }
  async function countRecs() { try { return await new Promise(res => { const q = indexedDB.open(P.dbName(), 1); q.onupgradeneeded = () => { q.transaction.abort(); res(0); }; q.onerror = () => res(0); q.onsuccess = () => { try { const r = q.result.transaction('recs').objectStore('recs').count(); r.onsuccess = () => { q.result.close(); res(r.result); }; r.onerror = () => res(0); } catch (e) { q.result.close(); res(0); } }; }); } catch (e) { return 0; } }
  async function signOut() {
    A.toast('Đang lưu tiến độ…'); const ok = await Cl.out(), recs = await countRecs();
    const m = A.modal(`${ok ? '<p>Mọi tiến độ đã nằm trong tài khoản của bạn.</p>' : `<div class="notice warn"><b>Phần học gần đây chưa gửi lên được</b> (${esc(Cl.msg || 'mất mạng')}). Nếu xóa khỏi máy lúc này, phần đó sẽ mất.</div>`}
      <div class="stack"><button class="btn primary" data-out="keep">Đăng xuất, giữ tiến độ trên máy này</button><button class="btn danger" data-out="wipe">Đăng xuất và xóa tiến độ của tôi khỏi máy này</button></div>
      <p class="small muted">Nên chọn xóa ở máy dùng chung.${recs ? ` <b class="bad-t">Có ${recs} bài ghi âm chỉ nằm trên máy này, xóa là mất.</b>` : ''}</p>`, { title: 'Đăng xuất' });
    m.el.addEventListener('click', ev => { const b = ev.target.closest('[data-out]'); if (!b) return; m.close(); if (b.dataset.out === 'keep') { Cl.forget(); paintWho(); A.paintToggles(); A.rerender(); A.toast('Đã đăng xuất.'); } else { S.dead = true; const id = P.cur; P.wipe(id); P.go('me'); } });
  }
  function removeAccount() {
    const m = A.modal(`<p>Xóa tài khoản <b>${esc(Cl.u.email)}</b> cùng toàn bộ tiến độ trên mạng và tên của bạn trong các lớp. <b>Không khôi phục được.</b></p><p>Tiến độ trên máy này vẫn còn, bạn có thể học tiếp mà không cần tài khoản.</p><div class="stack"><button class="btn danger" id="rmYes">Xóa tài khoản vĩnh viễn</button><button class="btn" data-close>Giữ lại</button></div><p id="rmM" class="small" aria-live="polite"></p>`, { title: 'Xóa tài khoản' });
    m.el.addEventListener('click', async ev => { const b = ev.target.closest('#rmYes'); if (!b) return; b.disabled = true; $('#rmM', m.el).textContent = 'Đang xóa…'; try { await Cl.remove(); S.state.cls = {}; S.save(); m.close(); paintWho(); A.paintToggles(); A.rerender(); A.toast('Đã xóa tài khoản.'); } catch (e) { b.disabled = false; $('#rmM', m.el).innerHTML = `<span class="bad-t">${esc(e.message)}</span>`; if (e.code === 'CREDENTIAL_TOO_OLD_LOGIN_AGAIN') { Cl.forget(); m.close(); A.rerender(); A.toast(e.message); } } });
  }

  /* ---------- Trang Tài khoản ---------- */
  A.routes.me = () => {
    if (onClaude) return A.go('sync'); const m = A.me(), x = (S.state.xp || {}).total || 0, rk = A.rank(x), on = Cl.ready(), all = P.list();
    view().innerHTML = `<h1>Tài khoản</h1>
      <section class="panel me-card"><button type="button" class="me-face" id="edMe" aria-label="Đổi tên và gấu">${A.face(m.av)}<span class="tag">Đổi</span></button><div><h2>${esc(myName())}</h2><p class="me-rk"><b lang="zh-Hant-TW">${rk.zh}</b> <span class="d-py">${rk.py}</span> · ${rk.vi}</p><span class="meter"><i style="width:${rk.pct}%"></i></span><p class="small muted">Bậc ${rk.n} · ${x.toLocaleString('vi-VN')} XP${rk.to ? ` · còn ${(rk.to - x).toLocaleString('vi-VN')} XP lên bậc ${rk.n + 1}` : ''}</p></div></section>
      ${on ? (Cl.u ? `<section class="panel" id="acc"><h2>Đã đăng nhập</h2><p>${esc(Cl.u.email)}</p><p id="accSt" class="small" aria-live="polite">${stLine()}</p><div class="row gap wrap"><button class="btn" id="accSync">Đồng bộ ngay</button><button class="btn" id="accOut">Đăng xuất</button></div></section>`
        : `<section class="panel" id="acc"><h2>Đăng nhập để học ở mọi máy</h2><p class="muted">Miễn phí. Tiến độ tự lưu và gộp giữa điện thoại, máy tính, máy ở lab. Không đăng nhập vẫn học bình thường, tiến độ nằm trên máy này.</p>${authHTML()}</section>`)
        : `<section class="panel" id="acc"><h2>Đăng nhập ở nhiều máy</h2><p>Trang này chưa bật tài khoản trên mạng. Bạn vẫn học đủ mọi phần, tiến độ nằm trên máy này; chuyển sang máy khác bằng <a href="#sync">tệp tiến độ</a>.</p><details id="own"><summary>Bạn là chủ trang? Bật tài khoản cho mọi người (khoảng 10 phút, miễn phí)</summary><div id="setup"></div></details></section>`}
      <section class="panel"><h2>Người học trên máy này</h2><p class="muted small">Gia đình hoặc bạn cùng phòng dùng chung một máy: mỗi người một ngăn, tiến độ không lẫn nhau.</p><div class="people">${all.map(p => personBtn(p, p.id === P.cur)).join('')}<button type="button" class="person add" data-new><span class="face plus">${icon('plus')}</span><b>Thêm người</b></button></div>${all.length > 1 ? `<button class="linkish small" id="rmPer">Xóa ngăn của ${esc(myName())} khỏi máy này</button>` : ''}</section>
      <section class="panel link-row"><a class="hub-card h-lop" href="#lop">${icon('users')}<b>Lớp học</b><span>Rủ bạn bè, xem điểm tuần của nhau</span></a><a class="hub-card h-sync" href="#sync">${icon('down')}<b>Sao lưu bằng tệp</b><span>Tải tiến độ về, hoặc chuyển sang máy khác</span></a></section>
      ${on ? `<details class="panel small"><summary>Trang lưu gì về bạn?</summary><ul><li>Email và mật khẩu (đã mã hóa) do Google Firebase giữ; trang này không thấy được mật khẩu.</li><li>Tiến độ học: bài đã làm, từ đã học, điểm, câu bạn tự viết, sổ tay. Chỉ tài khoản của bạn đọc được trên trang; người quản trị máy chủ về kỹ thuật cũng có thể mở dữ liệu này.</li><li>Trong lớp học, bạn cùng lớp thấy: tên hiển thị, hình gấu, điểm tuần, chuỗi ngày, số tem. Không thấy email.</li><li>Bản ghi âm và khóa Claude API không bao giờ gửi lên.</li></ul>${Cl.u ? '<button class="linkish bad-t" id="accDel">Xóa tài khoản và dữ liệu trên mạng</button>' : ''}</details>` : ''}`;
    const v = view(); if (on && !Cl.u) wireAuth($('#acc', v)); const own = $('#own', v); if (own) own.addEventListener('toggle', () => { if (own.open && !$('#setup', v).innerHTML) setup($('#setup', v)); });
    v.onclick = async ev => {
      tapPerson(ev); const id = (ev.target.closest('button') || {}).id;
      if (id === 'edMe') askMe('Tên và gấu của bạn', A.me(), (name, av) => { A.setMe({ name, av }); A.rerender(); });
      if (id === 'accSync') { await Cl.sync(); const e = $('#accSt'); if (e) e.innerHTML = stLine(); }
      if (id === 'accOut') signOut(); if (id === 'accDel') removeAccount();
      if (id === 'rmPer') { const m2 = A.modal(`<p>Xóa toàn bộ tiến độ của <b>${esc(myName())}</b> (${esc(workLine())}) khỏi máy này?${Cl.u ? ' Tiến độ trong tài khoản trên mạng vẫn còn.' : ' <b>Không khôi phục được.</b>'}</p><div class="stack"><button class="btn danger" id="rpY">Xóa khỏi máy này</button><button class="btn" data-close>Giữ lại</button></div>`, { title: 'Xóa người học' }); m2.el.addEventListener('click', e2 => { if (!e2.target.closest('#rpY')) return; S.dead = true; const cur = P.cur, other = P.list().find(p => p.id !== cur); P.wipe(cur); P.go(other ? other.id : 'me'); }); }
    };
  };
  const stLine = () => Cl.st === 'ok' ? `<span class="ok-t">Đã lưu vào tài khoản</span> <span class="muted">lúc ${new Date(Cl.last).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</span>` : Cl.st === 'sync' || Cl.st === 'wait' ? 'Đang đồng bộ…' : `<span class="bad-t">${esc(Cl.msg || A.syncLabel())}</span>`;

  /* ---------- Bậc người học ---------- */
  const RANK = [[0, '新朋友', 'xīn péngyǒu', 'bạn mới'], [100, '觀光客', 'guānguāngkè', 'khách du lịch'], [300, '背包客', 'bēibāokè', 'dân phượt'], [700, '交換學生', 'jiāohuàn xuéshēng', 'sinh viên trao đổi'], [1300, '留學生', 'liúxuéshēng', 'du học sinh'], [2200, '上班族', 'shàngbānzú', 'dân văn phòng'], [3500, '老饕', 'lǎotāo', 'người sành ăn'], [5500, '在地人', 'zàidìrén', 'dân bản địa'], [8000, '台灣通', 'Táiwāntōng', 'người rành Đài Loan']];
  A.rank = x => { let n = 0; RANK.forEach((r, i) => { if (x >= r[0]) n = i; }); const r = RANK[n], nx = RANK[n + 1]; return { n: n + 1, zh: r[1], py: r[2], vi: r[3], from: r[0], to: nx ? nx[0] : 0, pct: nx ? Math.round((x - r[0]) / (nx[0] - r[0]) * 100) : 100 }; };

  /* ---------- Lớp học ---------- */
  const week = d => { d = d || new Date(); const t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 3 - (d.getDay() + 6) % 7), y = t.getFullYear(), j4 = new Date(y, 0, 4); return y + '-W' + String(1 + Math.round(((t - j4) / 864e5 - 3 + (j4.getDay() + 6) % 7) / 7)).padStart(2, '0'); };
  const weekXP = () => { const n = (new Date().getDay() + 6) % 7, d = (S.state.xp || {}).days || {}; let s = 0; for (let i = 0; i <= n; i++) s += d[C.day(i)] || 0; return s; };
  A.weekId = week; A.weekXP = weekXP;
  const row = () => ({ n: myName().slice(0, 24), a: A.me().av, w: week(), x: Math.min(50000, weekXP()), s: Math.min(5000, A.streak()), d: Math.min(99, A.stamps().filter(x => x.on).length), t: Date.now() });
  const sig = r => [r.n, r.a, r.w, r.x, r.s, r.d].join('|'); const sentRow = {}, cache = {};
  // Sau mỗi lần đồng bộ: cập nhật dòng của mình trong các lớp (tối đa mỗi phút một lần)
  Cl.after = async () => {
    for (const c of Object.keys(S.state.cls || {})) {
      const r = row(), l = sentRow[c]; if (l && (l.sig === sig(r) || Date.now() - l.t < 60000)) continue; sentRow[c] = { sig: sig(r), t: Date.now() };
      try { await Cl.put('classes/' + c + '/members/' + Cl.u.uid, r, true); } catch (e) { if (e.code === 'NOT_FOUND' || e.code === 'FAILED_PRECONDITION' || e.code === 'PERMISSION_DENIED') { const n = (S.state.cls[c] || {}).name || c; drop(c); A.toast(`Bạn không còn ở lớp “${n}”.`); } }
    }
  };
  const drop = c => { delete S.state.cls[c]; S.forget('c|' + c); S.save(); };
  const link = c => location.origin + location.pathname + '#lop-' + c;
  const needIn = why => `<section class="panel" id="acc"><h2>${why}</h2><p class="muted">Lớp học cần tài khoản để bạn bè nhận ra nhau.</p>${authHTML()}</section>`;
  A.routes.lop = () => {
    if (onClaude) return A.go('sync');
    if (!Cl.ready()) { view().innerHTML = `<h1>Lớp học</h1><p class="lead">Lập một lớp, gửi mã cho bạn bè, cả lớp cùng thấy điểm tuần của nhau.</p><div class="notice">Lớp học cần tài khoản trên mạng, mà trang này chưa bật. Chủ trang có thể bật ở mục <a href="#me">Tài khoản</a>.</div>`; return; }
    const cls = Object.entries(S.state.cls || {});
    view().innerHTML = `<h1>Lớp học</h1><p class="lead">Lập một lớp, gửi mã cho bạn bè, cả lớp cùng thấy điểm tuần của nhau.</p>${!Cl.u ? needIn('Đăng nhập để vào lớp') : `
      ${cls.length ? `<div class="hub">${cls.map(([c, x]) => `<a class="hub-card h-lop" href="#lop-${esc(c)}">${icon('users')}<b>${esc(x.name || 'Lớp ' + c)}</b><span>Mã ${esc(c)}</span></a>`).join('')}</div>` : ''}
      <div class="grid2"><form class="panel" id="jF"><h2>Vào lớp bằng mã</h2><label class="field">Mã lớp 6 ký tự<input id="jC" type="text" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="vd: K7QMPX"></label><button class="btn primary">Vào lớp</button><p id="jM" class="small" aria-live="polite"></p></form>
      <form class="panel" id="mF"><h2>Lập lớp mới</h2><label class="field">Tên lớp<input id="mN" type="text" maxlength="40" autocomplete="off" placeholder="vd: Phòng lab 512, Hội Việt ở Tân Trúc"></label><button class="btn">Lập lớp</button><p id="mM" class="small" aria-live="polite"></p></form></div>`}`;
    if (!Cl.u) return wireAuth($('#acc'));
    $('#jF').onsubmit = ev => { ev.preventDefault(); const c = code($('#jC').value); if (c.length !== 6) { $('#jM').innerHTML = '<span class="bad-t">Mã lớp gồm 6 ký tự chữ và số.</span>'; return; } A.go('lop-' + c); };
    $('#mF').onsubmit = ev => { ev.preventDefault(); const n = $('#mN').value.replace(/\s+/g, ' ').trim(); if (!n) { $('#mN').focus(); return; } named(() => make(n)); };
  };
  const code = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(-6);
  // Vào lớp thì phải có tên hiển thị
  const named = fn => { if (A.me().name) return fn(); askMe('Tên của bạn trong lớp', { name: '', av: A.me().av || freeFace() }, (name, av) => { A.setMe({ name, av }); fn(); }); };
  async function make(name) {
    const say = t => { const e = $('#mM'); if (e) e.innerHTML = t; }; say('Đang lập lớp…');
    try {
      let c; for (let k = 0; ; k++) { c = Array.from(crypto.getRandomValues(new Uint8Array(6)), b => ALPHA[b % ALPHA.length]).join('').replace(/L/g, 'M'); try { await Cl.put('classes/' + c, { name, owner: Cl.u.uid, t: Date.now() }, null); break; } catch (e) { if (k > 4 || !['ALREADY_EXISTS', 'FAILED_PRECONDITION'].includes(e.code)) throw e; } }
      await Cl.put('classes/' + c + '/members/' + Cl.u.uid, row()); remember(c, name); A.party(); A.go('lop-' + c);
    } catch (e) { say(`<span class="bad-t">${esc(e.message)}</span>`); }
  }
  const remember = (c, name) => { S.state.cls = S.state.cls || {}; S.state.cls[c] = { name, t: Date.now() }; S.save(); Cl.sync(); };
  const GOAL = 300; // mục tiêu chung: mỗi thành viên góp trung bình 300 XP một tuần
  A.routes['lop-x'] = async raw => {
    const c = code(raw); if (onClaude) return A.go('sync'); if (!Cl.ready()) return A.go('lop');
    view().innerHTML = `<a class="back" href="#lop">${icon('back')} Lớp học</a><div id="cls"></div>`; const box = $('#cls');
    if (!Cl.u) { box.innerHTML = needIn(`Bạn được mời vào lớp ${esc(c)}`); return wireAuth($('#acc')); }
    box.innerHTML = '<div class="dict-loading"><span class="spinner"></span> Đang mở lớp…</div>';
    try {
      const k = await Cl.get('classes/' + c); if (!box.isConnected) return;
      if (!k) { if ((S.state.cls || {})[c]) drop(c); box.innerHTML = `<div class="notice warn"><b>Không có lớp nào mang mã ${esc(c)}.</b> Kiểm tra lại mã, hoặc lớp đã bị giải tán.</div>`; return; }
      if (!(S.state.cls || {})[c]) {
        box.innerHTML = `<section class="panel invite">${A.bear('hi')}<div><h2>${esc(k.data.name)}</h2><p>Bạn được mời vào lớp này. Bạn cùng lớp sẽ thấy tên hiển thị, hình gấu, điểm tuần, chuỗi ngày và số tem của bạn. Không ai thấy email.</p><button class="btn primary" id="cIn">Vào lớp</button><p id="cM" class="small" aria-live="polite"></p></div></section>`;
        $('#cIn').onclick = () => named(async () => { const e = $('#cM'); if (e) e.textContent = 'Đang vào lớp…'; try { await Cl.put('classes/' + c + '/members/' + Cl.u.uid, row()); remember(c, k.data.name); A.party(); A.rerender(); } catch (x) { if ($('#cM')) $('#cM').innerHTML = `<span class="bad-t">${esc(x.message)}</span>`; } }); return;
      }
      const hit = cache[c]; let ms; if (hit && Date.now() - hit.t < 30000) ms = hit.ms; else { await Cl.put('classes/' + c + '/members/' + Cl.u.uid, row(), true).catch(e => { if (e.code === 'NOT_FOUND') throw new Cl.Err('GONE'); throw e; }); ms = await Cl.list('classes/' + c + '/members', 100); cache[c] = { t: Date.now(), ms }; }
      if (!box.isConnected) return; if (S.state.cls[c].name !== k.data.name) S.state.cls[c].name = k.data.name; drawClass(box, c, k.data, ms);
    } catch (e) {
      if (!box.isConnected) return; if (e.code === 'GONE') { const n = (S.state.cls[c] || {}).name; drop(c); box.innerHTML = `<div class="notice warn">Bạn không còn ở lớp ${esc(n || c)}.</div>`; return; }
      box.innerHTML = `<div class="fb bad">${icon('x')}<div><b>Chưa mở được lớp.</b> ${esc(e.message)}<div class="row gap"><button class="btn sm" id="cRe">Thử lại</button></div></div></div>`; $('#cRe').onclick = () => A.rerender();
    }
  };
  const go = () => { const r = A.resume(), t = r.now ? { href: r.now.route, t: r.now.title } : r.next; return t ? `<p><a class="btn primary" href="#${esc(t.href)}">Góp điểm ngay: ${esc(t.t)}</a></p>` : ''; };
  // Thẻ lớp trên trang Tổng quan: vẽ từ lần xem gần nhất, tự làm mới tối đa 3 giờ một lần
  const sorted = ms => { const w = week(); return ms.map(m => Object.assign({ id: m.id }, m.data, { x: m.data.w === w ? m.data.x : 0 })).sort((a, b) => b.x - a.x || b.s - a.s || a.n.localeCompare(b.n, 'vi')); };
  const snap = (c, name, l, sum, goal) => { const i = l.findIndex(m => m.id === Cl.u.uid); if (i >= 0) C.local.set('hn-lop', JSON.stringify({ c, name, i: i + 1, n: l.length, up: i ? l[i - 1].n : '', d: i ? l[i - 1].x - l[i].x + 1 : 0, sum, goal, w: week(), t: Date.now() })); };
  A.classCard = async () => {
    const box = $('#clsCard'), c = Object.keys(S.state.cls || {})[0]; if (!box || !c || !Cl.ready() || !Cl.u) return; const read = () => { try { return JSON.parse(C.local.get('hn-lop')); } catch (e) { return null; } };
    const draw = s => { if (s && s.c === c && box.isConnected) box.innerHTML = `<a class="cls-card" href="#lop-${esc(c)}">${A.face(A.me().av)}<span><b>${esc(s.name)}</b><span>${s.n < 2 ? 'Mới có mình bạn, mời thêm bạn bè nhé.' : s.i === 1 ? `Bạn đang dẫn đầu ${s.n} người!` : `Bạn hạng ${s.i}/${s.n}, còn ${s.d.toLocaleString('vi-VN')} XP nữa là vượt ${esc(s.up)}.`}</span><span class="meter"><i style="width:${Math.min(100, s.sum / s.goal * 100)}%"></i></span><small>Cả lớp: ${s.sum.toLocaleString('vi-VN')}/${s.goal.toLocaleString('vi-VN')} XP tuần này</small></span>${icon('next')}</a>`; };
    const s = read(), fresh = s && s.c === c && s.w === week(); if (fresh) draw(s); if (fresh && Date.now() - s.t < 3 * 36e5) return;
    try { const k = await Cl.get('classes/' + c); if (!k) return; const ms = await Cl.list('classes/' + c + '/members', 100), l = sorted(ms); cache[c] = { t: Date.now(), ms }; snap(c, k.data.name, l, l.reduce((n, m) => n + m.x, 0), GOAL * l.length); draw(read()); } catch (e) { /* mất mạng: để lần sau */ }
  };
  function drawClass(box, c, k, ms) {
    const mine = Cl.u.uid, own = k.owner === mine, l = sorted(ms), sum = l.reduce((s, m) => s + m.x, 0), goal = GOAL * l.length, top = Math.max(1, ...l.map(m => m.x)), days = 7 - (new Date().getDay() + 6) % 7; snap(c, k.name, l, sum, goal);
    box.innerHTML = `<section class="cls-head"><div><h1>${esc(k.name)}</h1><p>${l.length} người · còn ${days} ngày hết tuần</p></div><div class="cls-code"><small>Mã lớp</small><b>${esc(c)}</b><button class="btn sm sun" id="cSh">${icon('share')} Mời bạn</button></div></section>
      <section class="panel cls-goal"><h2>Cả lớp cùng góp điểm</h2><span class="meter big"><i style="width:${Math.min(100, sum / goal * 100)}%"></i></span><p><b>${sum.toLocaleString('vi-VN')}</b> / ${goal.toLocaleString('vi-VN')} XP tuần này${sum >= goal ? ' · <b class="ok-t">Đạt mục tiêu, giỏi quá!</b>' : ''}</p></section>
      ${go()}
      <section class="panel"><h2>Bảng điểm tuần</h2><ol class="rank">${l.map((m, i) => `<li class="${m.id === mine ? 'mine' : ''}"><span class="rk">${i + 1}</span>${A.face(m.a)}<span class="rk-b"><b>${esc(m.n)}${m.id === mine ? ' (bạn)' : ''}</b><small>${m.s ? `${m.s} ngày liên tiếp · ` : ''}${m.d} tem</small><span class="meter"><i style="width:${m.x / top * 100}%"></i></span></span><b class="rk-x">${m.x.toLocaleString('vi-VN')}<small> XP</small></b>${own && m.id !== mine ? `<button class="icon-btn" data-kick="${esc(m.id)}" data-n="${esc(m.n)}" aria-label="Mời ${esc(m.n)} ra khỏi lớp">${icon('x')}</button>` : ''}</li>`).join('')}</ol>${l.length < 2 ? '<p class="muted">Mới có mình bạn. Bấm “Mời bạn” để gửi đường link cho bạn bè.</p>' : ''}<p class="small muted">Điểm tính lại từ đầu vào mỗi thứ Hai.</p></section>
      <div class="row gap wrap">${own ? '<button class="btn ghost" id="cNm">Đổi tên lớp</button><button class="btn ghost" id="cEnd">Giải tán lớp</button>' : '<button class="btn ghost" id="cOut">Rời lớp</button>'}</div>`;
    const sure = (t, yes, fn) => { const m = A.modal(`<p>${t}</p><div class="stack"><button class="btn danger" id="sY">${yes}</button><button class="btn" data-close>Thôi</button></div><p id="sM" class="small" aria-live="polite"></p>`, { title: k.name }); m.el.addEventListener('click', async ev => { const b = ev.target.closest('#sY'); if (!b) return; b.disabled = true; try { await fn(); m.close(); } catch (e) { b.disabled = false; $('#sM', m.el).innerHTML = `<span class="bad-t">${esc(e.message)}</span>`; } }); };
    box.onclick = async ev => {
      const id = (ev.target.closest('button') || {}).id, kick = ev.target.closest('[data-kick]');
      if (id === 'cSh') { const d = { title: 'Lớp ' + k.name, text: `Vào lớp “${k.name}” học tiếng Hoa cùng mình nhé! Mã lớp: ${c}`, url: link(c) }; if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share(d).catch(() => { }); else if (navigator.clipboard) navigator.clipboard.writeText(d.text + '\n' + d.url).then(() => A.toast('Đã chép lời mời. Dán vào Zalo, LINE, Messenger…'), () => A.toast('Mã lớp: ' + c)); else A.toast('Mã lớp: ' + c); }
      if (kick) sure(`Mời <b>${esc(kick.dataset.n)}</b> ra khỏi lớp?`, 'Mời ra khỏi lớp', async () => { await Cl.del('classes/' + c + '/members/' + kick.dataset.kick); delete cache[c]; A.rerender(); });
      if (id === 'cOut') sure(`Rời lớp <b>${esc(k.name)}</b>?`, 'Rời lớp', async () => { await Cl.del('classes/' + c + '/members/' + mine); delete cache[c]; drop(c); A.go('lop'); });
      if (id === 'cEnd') sure(`Giải tán lớp <b>${esc(k.name)}</b>? Bảng điểm của cả lớp sẽ mất. Tiến độ học của từng người không ảnh hưởng.`, 'Giải tán lớp', async () => { for (const m of ms) if (m.id !== mine) await Cl.del('classes/' + c + '/members/' + m.id); await Cl.del('classes/' + c + '/members/' + mine); await Cl.del('classes/' + c); delete cache[c]; drop(c); A.go('lop'); });
      if (id === 'cNm') { const m = A.modal(`<label class="field">Tên lớp<input id="rnI" type="text" maxlength="40" value="${esc(k.name)}"></label><button class="btn primary" id="rnY">Lưu</button><p id="rnM" class="small" aria-live="polite"></p>`, { title: 'Đổi tên lớp' }); m.el.addEventListener('click', async e2 => { if (!e2.target.closest('#rnY')) return; const n = $('#rnI', m.el).value.replace(/\s+/g, ' ').trim(); if (!n) return; try { await Cl.put('classes/' + c, { name: n, owner: k.owner, t: k.t }, true); remember(c, n); m.close(); A.rerender(); } catch (e) { $('#rnM', m.el).innerHTML = `<span class="bad-t">${esc(e.message)}</span>`; } }); }
    };
  }

  /* ---------- Dành cho chủ trang: bật tài khoản, có tự kiểm từng bước ---------- */
  function setup(el) {
    const gh = location.hostname.endsWith('.github.io') ? `https://github.com/${location.hostname.split('.')[0]}/${location.pathname.split('/')[1]}` : 'https://github.com/Edwardscorner26/hoa-ngu-dai-loan';
    el.innerHTML = `<ol class="steps"><li>Mở <a href="https://console.firebase.google.com/" target="_blank" rel="noopener">console.firebase.google.com</a>, đăng nhập Google, bấm <b>Create a new Firebase project</b>. Đặt tên (vd: hoa-ngu), tắt Google Analytics, bấm <b>Create project</b>. Không cần thẻ ngân hàng.</li>
      <li>Cột trái chọn <b>Security → Authentication</b>, bấm <b>Get started</b>. Ở thẻ <b>Sign-in method</b> bật <b>Email/Password</b>, rồi bật <b>Google</b> (chọn email hỗ trợ của bạn), bấm <b>Save</b>.</li>
      <li>Vẫn ở Authentication, thẻ <b>Settings → Authorized domains</b>, bấm <b>Add domain</b> và thêm: <code>${esc(location.hostname)}</code></li>
      <li>Cột trái chọn <b>Databases &amp; Storage → Firestore</b>, bấm <b>Create database</b>, chọn <b>Standard edition</b>, nơi đặt máy chủ <b>asia-east1 (Taiwan)</b>, chế độ <b>Production</b>.</li>
      <li>Trong Firestore mở thẻ <b>Rules</b>, xóa hết chữ cũ, dán luật này vào rồi bấm <b>Publish</b>. <button type="button" class="btn sm" id="suR">Chép luật</button></li>
      <li>Bấm bánh răng cạnh <b>Project Overview → Project settings</b>, kéo xuống <b>Your apps</b>, bấm biểu tượng <b>&lt;/&gt;</b>, đặt tên, bấm <b>Register app</b>. Chép cả đoạn <code>firebaseConfig</code> rồi dán vào đây:
        <textarea id="suT" rows="5" spellcheck="false" placeholder='const firebaseConfig = { apiKey: "AIza…", authDomain: "…", projectId: "…" … };'></textarea><button type="button" class="btn primary" id="suC">Kiểm tra</button><ul id="suL" class="checks" aria-live="polite"></ul></li>
      <li id="suLast" hidden>Mọi thứ đã đúng. Còn một việc: <button type="button" class="btn sm" id="suJ">Chép cấu hình</button> rồi <a class="btn sm" id="suG" href="${esc(gh)}/edit/main/tai-khoan.json" target="_blank" rel="noopener">Mở tệp tai-khoan.json trên GitHub</a>. Trong ô soạn thảo bấm Ctrl+A, Ctrl+V, rồi bấm <b>Commit changes</b> hai lần. Sau 1–2 phút tải lại trang này là mọi người đăng nhập được.</li></ol>
      <p class="small muted">Khóa apiKey của Firebase được thiết kế để công khai, đặt trong kho công khai không sao; dữ liệu được bảo vệ bằng luật ở bước 5. Mức miễn phí: mỗi ngày 50.000 lượt đọc và 20.000 lượt ghi, đủ cho vài trăm người học.</p>`;
    let cfg = null; const put = async (t, ok) => { if (navigator.clipboard) await navigator.clipboard.writeText(t).then(() => A.toast(ok), () => A.toast('Trình duyệt không cho chép tự động.')); };
    el.addEventListener('click', async ev => {
      const id = (ev.target.closest('button') || {}).id;
      if (id === 'suR') try { put(await (await fetch('tai-khoan/firestore.rules')).text(), 'Đã chép luật.'); } catch (e) { A.toast('Không tải được tệp luật. Mở tai-khoan/firestore.rules trong kho để chép.'); }
      if (id === 'suJ') put(JSON.stringify({ apiKey: cfg.apiKey, authDomain: cfg.authDomain, projectId: cfg.projectId }, null, 2), 'Đã chép cấu hình.');
      if (id === 'suC') { const g = k => (($('#suT', el).value.match(new RegExp('["\']?' + k + '["\']?\\s*:\\s*["\']([^"\']+)["\']')) || [])[1] || '').trim(); cfg = { apiKey: g('apiKey'), authDomain: g('authDomain'), projectId: g('projectId') }; $('#suLast', el).hidden = !(await probe(cfg, $('#suL', el), ev.target.closest('button'))); }
    });
  }
  async function probe(cfg, ul, btn) {
    ul.innerHTML = ''; const say = (ok, t) => { ul.insertAdjacentHTML('beforeend', `<li class="${ok ? 'ok-t' : 'bad-t'}">${icon(ok ? 'check' : 'x')}<span>${t}</span></li>`); return ok; };
    if (!cfg.apiKey || !cfg.projectId) return say(false, 'Chưa thấy apiKey và projectId trong đoạn vừa dán. Hãy chép cả khối firebaseConfig.');
    btn.disabled = true; const t = Object.create(Cl); t.cfg = Object.assign({ google: true, emulator: Cl.testEmu }, cfg); t.u = null; t.tok = ''; t.keep = () => { }; let good = true;
    try {
      const mail = 'thu-' + Math.random().toString(36).slice(2, 10) + '@example.com'; let a = null;
      try { a = await t.email('up', mail, 'Thu-' + C.uid() + C.uid()); say(true, 'Đăng nhập bằng email đã bật.'); } catch (e) { good = false; say(false, e.code === 'API_KEY_INVALID' ? 'apiKey không đúng. Chép lại đoạn firebaseConfig.' : e.code === 'OPERATION_NOT_ALLOWED' || e.code === 'CONFIGURATION_NOT_FOUND' ? 'Chưa bật Email/Password (bước 2).' : esc(e.message)); }
      try { await t.id('accounts:createAuthUri', { providerId: 'google.com', continueUri: location.origin + location.pathname }); say(true, 'Đăng nhập bằng Google đã bật.'); } catch (e) { say(false, e.code === 'OPERATION_NOT_ALLOWED' ? 'Chưa bật Google (bước 2). Có thể bỏ qua nếu chỉ dùng email.' : 'Google: ' + esc(e.message)); }
      try { const r = await fetch(t.b('id') + 'projects?key=' + encodeURIComponent(cfg.apiKey)), j = await r.json(); if (j.authorizedDomains) good = say(j.authorizedDomains.includes(location.hostname), j.authorizedDomains.includes(location.hostname) ? 'Địa chỉ trang đã được phép.' : `Chưa thêm ${esc(location.hostname)} vào Authorized domains (bước 3).`) && good; } catch (e) { /* không chặn */ }
      if (a) {
        t.u = { uid: a.uid, rt: a.rt }; t.tok = a.tok; t.exp = a.exp; const p = 'users/' + a.uid;
        try { await t.put(p, { v: 1, z: 'thu', gz: false, t: Date.now() }); const d = await t.get(p); let open = false; try { await t.get('users/nguoi-khac'); open = true; } catch (e) { /* đúng là phải bị chặn */ } await t.del(p); if (!d) throw new Error('đọc lại không thấy'); if (open) { good = false; say(false, 'Luật đang cho người này xem dữ liệu của người khác. Hãy dán lại luật ở bước 5 rồi bấm Publish.'); } else say(true, 'Firestore ghi, đọc được và đã khóa dữ liệu giữa các tài khoản.'); }
        catch (e) { good = false; say(false, /has not been used|SERVICE_DISABLED|does not exist/i.test(e.message + e.code) || e.code === 'NOT_FOUND' ? 'Chưa tạo cơ sở dữ liệu Firestore (bước 4).' : e.code === 'PERMISSION_DENIED' ? 'Luật chưa đúng hoặc chưa bấm Publish (bước 5). Vừa bấm thì đợi một phút rồi thử lại.' : esc(e.message)); }
        await t.id('accounts:delete', { idToken: a.tok }).catch(() => { });
      }
    } catch (e) { good = false; say(false, esc(e.message)); }
    btn.disabled = false; return good;
  }

  /* ---------- Khởi động ---------- */
  A.startAccount = () => {
    if (onClaude) return; const m = S.state.me, p = P.me(); if (m && (m.name !== p.name || m.av !== p.av)) P.set({ name: m.name, av: m.av });
    const b = $('#whoBtn'); if (b) b.addEventListener('click', whoMenu); paintWho(); let was = Cl.st;
    Cl.subs.push(st => { A.paintToggles(); paintWho(); const e = $('#accSt'); if (e) e.innerHTML = stLine(); const flip = (was === 'off') !== (st === 'off'); was = st; if (flip && ['#me', '#lop'].includes(location.hash.slice(0, 4)) && !A.busy()) A.rerender(); });
    S.listeners.push(k => { if (k === 'remote' || k === 'tab') { const n = S.state.me, q = P.me(); if (n && (n.name !== q.name || n.av !== q.av)) P.set({ name: n.name, av: n.av }); paintWho(); } });
    Cl.init(); askWho();
  };
})();

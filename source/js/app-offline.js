/* Học không cần mạng: cài lên máy, tải sẵn từ điển và nét chữ, báo có bản mới, nhận tệp chia sẻ từ ứng dụng khác */
(function () {
  'use strict';
  const C = window.Core, esc = C.esc, A = window.App, D = window.Dict;
  const { $ } = A; const view = () => $('#view'); const icon = A.icon;
  if (window.claude && window.claude.use) return; // trang trên claude.ai do claude.ai quản lý
  const BOX = 'hn-data-v1', can = 'caches' in window && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol);
  const PACKS = [
    { id: 'dict', t: 'Từ điển', d: 'Tra từ, học từ ghi âm, nhận dạng chữ viết tay', mb: 8, f: ['dict.txt', 'hanviet.json', 'en-2.txt', 'chars.json', 'hw.txt'] },
    { id: 'anh', t: 'Từ điển Anh', d: 'Tra từ tiếng Anh, chạm vào chữ để xem nghĩa, đo vốn từ', mb: 2, f: ['anh-2.txt'] },
    { id: 'net', t: 'Thứ tự nét chữ', d: 'Xem và luyện viết từng chữ Hán', mb: 13, f: Array.from({ length: 64 }, (_, i) => 'strokes/s' + String(i).padStart(2, '0') + '.json') }
  ];
  if (A.clip && A.clip.groups().length) PACKS.push({ id: 'doi', t: 'Giọng thu sẵn', d: 'Tiếng nói của khu Ngoài đời, bài Luyện nghe và truyện Phiêu lưu', mb: window.DOI_CLIPS.mb || 5, f: A.clip.groups().map(g => A.clip.file(g)) });
  const url = f => new URL('data/' + f, location.href.split('#')[0]).href;
  const missing = async p => { const c = await caches.open(BOX); const have = new Set((await c.keys()).map(r => r.url)); return p.f.filter(f => !have.has(url(f))); };
  const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let ask = null; const run = {};
  addEventListener('beforeinstallprompt', ev => { ev.preventDefault(); ask = ev; if (location.hash === '#offline') drawInstall(); });
  addEventListener('appinstalled', () => { ask = null; if (location.hash === '#offline') drawInstall(); });

  async function fetchPack(p) {
    if (run[p.id]) return; run[p.id] = { n: 0, of: 1 }; drawPacks();
    try {
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
      const todo = await missing(p), c = await caches.open(BOX); run[p.id].of = todo.length || 1;
      const one = async () => { for (let f; (f = todo.shift());) { const r = await fetch(url(f), { cache: 'no-cache' }); if (!r.ok) throw new Error('HTTP ' + r.status); await c.put(url(f), r); run[p.id].n++; drawPacks(); } };
      await Promise.all([one(), one(), one(), one()]); delete run[p.id]; A.toast(p.t + ': đã tải xong, dùng được khi mất mạng.');
    } catch (e) { run[p.id] = null; run.err = navigator.onLine === false ? 'Đang mất mạng. Phần đã tải vẫn được giữ, bấm tải tiếp khi có mạng.' : /quota/i.test(e.name + e.message) ? 'Máy hết chỗ trống cho trình duyệt.' : 'Tải bị ngắt giữa chừng. Bấm tải tiếp.'; }
    drawPacks();
  }
  async function drawPacks() {
    const box = $('#ofPacks'); if (!box) return;
    const rows = await Promise.all(PACKS.map(async p => { const m = await missing(p), r = run[p.id]; return `<div class="of-row"><div><b>${p.t}</b> <span class="small muted">khoảng ${p.mb} MB</span><p class="small muted">${p.d}</p>${r ? `<span class="meter"><i style="width:${Math.round(r.n / r.of * 100)}%"></i></span>` : ''}</div>${!m.length ? '<span class="tag known">Đã có trên máy</span>' : `<button class="btn ${r ? '' : 'primary'}" data-pack="${p.id}" ${r ? 'disabled' : ''}>${r ? `Đang tải ${r.n}/${r.of}` : m.length < p.f.length ? 'Tải tiếp' : 'Tải về'}</button>`}</div>`; }));
    if ($('#ofPacks')) $('#ofPacks').innerHTML = rows.join('') + (run.err ? `<p class="small bad-t">${esc(run.err)}</p>` : '');
  }
  function drawInstall() {
    const b = $('#ofIns'); if (!b) return;
    b.innerHTML = installed() ? '<p><span class="tag known">Đã cài</span> Bạn đang mở bản cài trên máy.</p>'
      : ask ? '<button class="btn primary" id="ofGo">Cài lên máy này</button>'
        : iOS ? '<p>Mở trang này bằng <b>Safari</b>, bấm nút <b>Chia sẻ</b>, chọn <b>Thêm vào MH chính</b>.</p>'
          : '<p>Mở menu của trình duyệt (nút ba chấm), chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>. Nếu không thấy, có thể trang đã được cài rồi.</p>';
  }
  A.routes.offline = () => {
    view().innerHTML = `<h1>Học không cần mạng</h1>
      <p class="lead">Bài học, bài tập, thẻ ôn và đề luyện đã nằm sẵn trong máy sau lần mở đầu tiên. Tải thêm các gói dưới đây để tra từ, luyện viết và luyện nghe trên tàu, máy bay hay chỗ sóng yếu.</p>
      <section class="panel"><h2>Tải về máy này</h2>${can ? '<div id="ofPacks"><p class="muted">Đang kiểm tra…</p></div>' : '<p class="muted">Trình duyệt hoặc cách mở trang này không cho lưu dữ liệu ngoại tuyến.</p>'}</section>
      <section class="panel"><h2>Mở như một ứng dụng</h2><p class="small muted">Có biểu tượng riêng, mở toàn màn hình, không có thanh địa chỉ.</p><div id="ofIns"></div></section>
      <section class="panel"><h2>Bản ghi âm</h2><p>Bài ghi âm học được cả khi mất mạng, nhưng nằm riêng trên từng máy. Trong bài trên laptop, bấm <b>Gửi sang điện thoại</b>; trên điện thoại, mở tệp nhận được trong <a href="#rec">Học từ ghi âm</a>.</p></section>
      <p class="small muted">Phần cần mạng: đồng bộ, nút dùng Claude và một số giọng đọc trực tuyến của trình duyệt.</p>`;
    drawInstall(); if (can) drawPacks();
    view().onclick = async ev => { const p = ev.target.closest('[data-pack]'); if (p) { run.err = ''; fetchPack(PACKS.find(x => x.id === p.dataset.pack)); } if (ev.target.id === 'ofGo' && ask) { ask.prompt(); await ask.userChoice; ask = null; drawInstall(); } };
  };

  A.startOffline = () => {
    if (!can) return;
    const sw = navigator.serviceWorker;
    // Có bản mới: hỏi, không tự tải lại giữa lúc đang học
    sw.addEventListener('controllerchange', async () => {
      await new Promise(r => setTimeout(r, 1500)); // chờ bản mới dọn xong bộ nhớ của bản cũ
      const me = $('meta[name="hn-version"]'), ks = await caches.keys().catch(() => []); if (me && ks.includes('hn-core-' + me.content)) return; // trang đang mở đã là bản mới
      if ($('.newver')) return; const b = document.createElement('div'); b.className = 'newver'; b.setAttribute('role', 'status');
      b.innerHTML = '<span>Trang vừa có bản mới.</span><button class="btn sm primary">Tải lại</button><button class="icon-btn" aria-label="Để sau">' + icon('x') + '</button>';
      b.onclick = ev => { if (ev.target.closest('.primary')) location.reload(); else if (ev.target.closest('.icon-btn')) b.remove(); }; document.body.appendChild(b);
    });
    let seen = Date.now(); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && Date.now() - seen > 1800000) { seen = Date.now(); sw.getRegistration().then(r => r && r.update()).catch(() => {}); } });
    addEventListener('offline', () => A.toast('Mất mạng. Bạn vẫn học tiếp được.'));
    // Từ điển đã có sẵn trong máy thì nạp lúc rảnh, để lúc cần là tra được ngay
    setTimeout(async () => { try { if (!(await missing({ f: ['dict.txt', 'hanviet.json'] })).length) D.load().catch(() => {}); } catch (e) { /* bỏ qua */ } }, 1200);
  };
  // Tệp được chia sẻ vào ứng dụng (Android): sw.js cất tạm, trang ghi âm lấy ra
  A.sharedFiles = async () => { if (!can) return []; try { if (!(await caches.has('hn-chia-se'))) return []; const c = await caches.open('hn-chia-se'); const out = []; for (const k of await c.keys()) { const r = await c.match(k); out.push(new File([await r.blob()], decodeURIComponent(r.headers.get('X-Name') || 'tep.txt'), { type: r.headers.get('Content-Type') || '' })); } await caches.delete('hn-chia-se'); return out; } catch (e) { return []; } };
})();

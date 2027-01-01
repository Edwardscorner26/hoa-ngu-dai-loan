/* Bộ nhớ đệm ngoại tuyến cho bản web riêng: mở trang từ máy ngay lập tức, bản mới tải ngầm; dữ liệu từ điển lưu lại sau lần tải đầu */
const VERSION = '__VERSION__', TIENG = '__TIENG__', TUANH = '__TUANH__'; // TIENG: số bản của tiếng thu sẵn; TUANH: tên tệp từ điển Anh đang dùng
const CORE = 'hn-core-' + VERSION, DATA = 'hn-data-v1', SHARE = 'hn-chia-se';
const PRECACHE = ['manifest.webmanifest', 'icon-192.png', 'icon-512.png'], SAU = 'sau-' + VERSION + '.js', ANH = 'en-' + VERSION + '.js';
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CORE);
    // Chỉ nhận đúng trang của bản này; máy chủ còn trả bản cũ thì bỏ, lần sau thử lại
    // Trang vừa mở xong: hỏi lại máy chủ, chưa đổi thì dùng luôn bản trình duyệt vừa tải, khỏi tải hai lần
    const ok = (r, t) => r.ok && t.includes('content="' + VERSION + '"'); let r = await fetch('./', { cache: 'no-cache' }), t = await r.text();
    if (!ok(r, t)) { r = await fetch('index.html?v=' + VERSION, { cache: 'no-store' }); t = await r.text(); }
    if (!ok(r, t)) { await caches.delete(CORE); throw new Error('chưa có bản mới'); }
    await c.put('index.html', new Response(t, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
    await c.addAll(PRECACHE.map(u => new Request(u, { cache: 'reload' })).concat(SAU, ANH)); // tên tệp SAU đổi theo bản nên lấy từ bộ nhớ trình duyệt cũng đúng
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hn-core-') && k !== CORE).map(k => caches.delete(k)))).then(don).then(() => self.clients.claim()).then(doi)); });
// Dọn tệp dữ liệu cũ: en.txt (đã thay bằng en-2.txt), tiếng thu của các bản trước, phông chữ Hán nặng không dùng nữa
const don = () => caches.open(DATA).then(c => c.keys().then(ks => Promise.all(ks.filter(r => { const p = new URL(r.url).pathname, m = p.match(/\/data\/doi\/.*-(\d+)\.mp3$/); return /\/s\/(notosanstc|huninn|inter)\//.test(p) || /Noto\+Sans\+TC/.test(r.url) || /\/data\/en\.txt$/.test(p) || (m && m[1] !== TIENG); }).map(r => c.delete(r)))));
// Từ điển Anh đổi bản: máy nào đã lưu bản cũ thì tải bản mới về trước rồi mới xóa bản cũ, để ai học không cần mạng không bị mất từ điển. Đang mất mạng thì lần mở trang sau thử lại
let dang = null; const doi = () => dang || (dang = (async () => {
  const c = await caches.open(DATA), cu = (await c.keys()).filter(r => /\/data\/anh-\d+\.txt$/.test(new URL(r.url).pathname) && !r.url.endsWith('/' + TUANH)); if (!cu.length) return;
  const u = new URL('data/' + TUANH, self.registration.scope).href; if (!await c.match(u)) { const r = await fetch(u); if (!r.ok) return; await c.put(u, r); } await Promise.all(cu.map(r => c.delete(r)));
})().catch(() => {}).finally(() => { dang = null; }));
const keep = (req, opts) => caches.open(DATA).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || (opts && r.type === 'opaque')) c.put(req, r.clone()); return r; })));
async function share(req) {
  try {
    const f = await req.formData(), c = await caches.open(SHARE); let k = 0;
    for (const x of f.getAll('tep')) if (x && x.name) await c.put('chia-se/' + k++, new Response(x, { headers: { 'Content-Type': x.type || 'text/plain', 'X-Name': encodeURIComponent(x.name) } }));
  } catch (e) { /* mở trang bình thường */ }
  return Response.redirect('./#rec', 303);
}
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method === 'POST' && url.origin === location.origin && url.pathname.endsWith('/nhan-tep')) { e.respondWith(share(req)); return; }
  if (req.method !== 'GET' || url.pathname.startsWith('/api/')) return;
  if (url.origin !== location.origin) { // phông chữ và thư viện từ CDN: dùng bản đã lưu nếu có
    if (/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(url.host)) e.respondWith(keep(req, true));
    return;
  }
  if (req.mode === 'navigate') e.waitUntil(doi());
  if (url.pathname.includes('/data/')) { e.respondWith(keep(req)); return; }
  if (req.mode === 'navigate') { e.respondWith(caches.open(CORE).then(c => c.match('index.html')).then(hit => hit || fetch(req))); return; }
  e.respondWith(caches.open(CORE).then(c => c.match(req)).then(hit => hit || fetch(req)));
});

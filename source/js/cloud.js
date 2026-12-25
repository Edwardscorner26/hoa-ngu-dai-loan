/* Tài khoản trên mạng (Firebase: đăng nhập + Firestore) gọi thẳng bằng REST, không cần thư viện nặng.
   Chưa có tệp tai-khoan.json thì phần này tắt hẳn, trang vẫn chạy như trước. Mỗi người học một tài liệu users/<mã người dùng>;
   ai đọc, ghi được gì do luật trong tai-khoan/firestore.rules quyết định, không phải do mã ở đây. */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, P = C.People, D = C.device;
  const onClaude = !!(window.claude && window.claude.use);
  const BASE = { id: 'https://identitytoolkit.googleapis.com/v1/', tk: 'https://securetoken.googleapis.com/v1/', db: 'https://firestore.googleapis.com/v1/' };
  const SDK = 'https://www.gstatic.com/firebasejs/13.4.0/'; // chỉ tải khi bấm đăng nhập bằng Google
  const TK = 'hn-tk', CFG = 'hn-tk-cfg';

  const VI = {
    EMAIL_EXISTS: 'Email này đã có tài khoản. Hãy chọn “Đăng nhập”.', INVALID_LOGIN_CREDENTIALS: 'Email hoặc mật khẩu không đúng.', EMAIL_NOT_FOUND: 'Email hoặc mật khẩu không đúng.', INVALID_PASSWORD: 'Email hoặc mật khẩu không đúng.',
    INVALID_EMAIL: 'Địa chỉ email chưa đúng.', MISSING_EMAIL: 'Hãy nhập email.', MISSING_PASSWORD: 'Hãy nhập mật khẩu.', WEAK_PASSWORD: 'Mật khẩu cần ít nhất 6 ký tự.', PASSWORD_DOES_NOT_MEET_REQUIREMENTS: 'Mật khẩu chưa đủ mạnh. Hãy dùng mật khẩu dài hơn, có cả chữ và số.',
    TOO_MANY_ATTEMPTS_TRY_LATER: 'Thử sai quá nhiều lần. Hãy đợi vài phút rồi thử lại.', USER_DISABLED: 'Tài khoản này đã bị khóa.', OPERATION_NOT_ALLOWED: 'Chủ trang chưa bật cách đăng nhập này.', CONFIGURATION_NOT_FOUND: 'Chủ trang chưa bật phần đăng nhập (Authentication).',
    CREDENTIAL_TOO_OLD_LOGIN_AGAIN: 'Để chắc là bạn, hãy đăng nhập lại rồi thử lại.', TOKEN_EXPIRED: 'Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.', INVALID_REFRESH_TOKEN: 'Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.', USER_NOT_FOUND: 'Tài khoản này không còn. Hãy đăng nhập lại.', INVALID_ID_TOKEN: 'Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.',
    RESOURCE_EXHAUSTED: 'Hôm nay trang đã dùng hết lượt miễn phí của máy chủ. Tiến độ vẫn lưu trên máy này và sẽ tự gửi lên vào ngày mai.', QUOTA_EXCEEDED: 'Hôm nay trang đã dùng hết lượt miễn phí của máy chủ. Hãy thử lại vào ngày mai.',
    PERMISSION_DENIED: 'Máy chủ không cho phép. Chủ trang cần kiểm tra lại luật (Rules) của Firestore.', API_KEY_INVALID: 'Khóa API trong tai-khoan.json không đúng.', NETWORK: 'Không kết nối được máy chủ. Hãy kiểm tra mạng rồi thử lại.', POPUP: 'Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên, hoặc đăng nhập bằng email.', CANCEL: 'Bạn đã đóng cửa sổ đăng nhập.', DOMAIN: 'Chủ trang chưa thêm địa chỉ trang này vào danh sách được phép (Authentication → Settings → Authorized domains).'
  };
  class CloudError extends Error { constructor(code, http) { super(VI[code] || 'Có lỗi từ máy chủ (' + code + ').'); this.code = code; this.http = http || 0; } }

  // Đổi qua lại giữa giá trị thường và kiểu của Firestore REST
  const enc = v => v === null || v === undefined ? { nullValue: null } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }) : { stringValue: String(v) };
  const dec = v => 'integerValue' in v ? +v.integerValue : 'doubleValue' in v ? v.doubleValue : 'booleanValue' in v ? v.booleanValue : 'stringValue' in v ? v.stringValue : null;
  const fields = o => { const f = {}; Object.keys(o).forEach(k => { f[k] = enc(o[k]); }); return { fields: f }; };
  const doc = d => { const o = {}; Object.keys(d.fields || {}).forEach(k => { o[k] = dec(d.fields[k]); }); return { id: (d.name || '').split('/').pop(), ut: d.updateTime, data: o }; };
  // So sánh hai bản tiến độ mà không phụ thuộc thứ tự khóa
  const canon = x => Array.isArray(x) ? '[' + x.map(canon).join(',') + ']' : x && typeof x === 'object' ? '{' + Object.keys(x).sort().map(k => x[k] === undefined ? '' : JSON.stringify(k) + ':' + canon(x[k])).filter(Boolean).join(',') + '}' : JSON.stringify(x);
  const body = () => { const o = Object.assign({}, C.portable(S.state)); delete o.updatedAt; return o; };

  const Cloud = window.Cloud = {
    cfg: null, u: null, tok: '', exp: 0, st: 'off', msg: '', last: 0, ut: undefined, sent: '', dirty: false, busy: false, again: false, t1: 0, t2: 0, subs: [], Err: CloudError,
    ready() { return !!this.cfg && !onClaude; },
    on() { return !!(this.ready() && this.u); },
    b(k) { return (this.cfg.emulator && this.cfg.emulator[k]) || BASE[k]; },
    set(st, msg) { this.st = st; this.msg = msg || ''; this.subs.forEach(f => f(st)); },

    /* ---------- Cấu hình ---------- */
    clean(x) { x = x && x.apiKey ? x : null; return x && { apiKey: String(x.apiKey), projectId: String(x.projectId || ''), authDomain: String(x.authDomain || (x.projectId + '.firebaseapp.com')), google: x.google !== false, emulator: x.emulator }; },
    async init() {
      if (onClaude) return;
      this.cfg = this.clean(window.CLOUD_CFG); if (!this.cfg) try { this.cfg = this.clean(JSON.parse(D.get(CFG))); } catch (e) { /* chưa có */ }
      if (this.cfg) this.begin();
      if (window.CLOUD_CFG || !/^https?:$/.test(location.protocol)) return;
      // Chủ trang có thể bật tài khoản chỉ bằng cách thêm tệp tai-khoan.json vào kho, không phải dựng lại trang
      try { const r = await fetch('tai-khoan.json', { cache: 'no-cache' }); if (!r.ok) { if (r.status === 404 && this.cfg && !this.u) { this.cfg = null; D.del(CFG); this.set('off'); } return; } const c = this.clean(await r.json()); if (!c) return; const had = !!this.cfg; this.cfg = c; D.set(CFG, JSON.stringify(c)); if (!had) this.begin(); } catch (e) { /* mất mạng: dùng cấu hình đã nhớ */ }
    },
    begin() {
      try { this.u = JSON.parse(C.local.get(TK)); } catch (e) { this.u = null; }
      if (this.u && !this.u.rt) this.u = null;
      this.set(this.u ? 'wait' : 'out'); if (!this.u) return;
      this.hook(); setTimeout(() => this.sync(), 900);
    },
    hook() {
      if (this._h) return; this._h = true;
      S.onSave.push(() => this.touch());
      document.addEventListener('visibilitychange', () => { if (!this.on()) return; if (document.visibilityState === 'hidden') { if (this.dirty) this.sync({ quick: true }); } else if (Date.now() - this.last > 60000) this.sync(); });
      addEventListener('online', () => { if (this.on()) this.sync(); });
    },

    /* ---------- Gọi máy chủ ---------- */
    async call(url, o) {
      let r, j = {}; try { r = await fetch(url, Object.assign({ referrerPolicy: 'strict-origin-when-cross-origin' }, o)); } catch (e) { throw new CloudError('NETWORK'); }
      try { j = await r.json(); } catch (e) { /* không có nội dung */ }
      if (r.ok) return j;
      const e = Array.isArray(j) ? (j[0] || {}).error : j.error, m = String((e && e.message) || ''), why = ((e && e.details) || []).map(d => d.reason).find(Boolean);
      const code = why === 'SERVICE_DISABLED' ? why : why === 'API_KEY_INVALID' || /API key not valid/i.test(m) ? 'API_KEY_INVALID' : /^[A-Z_]{5,}/.test(m) ? m.match(/^[A-Z_]+/)[0] : (e && e.status) || 'HTTP_' + r.status;
      throw new CloudError(code, r.status);
    },
    id(path, data) { return this.call(this.b('id') + path + '?key=' + encodeURIComponent(this.cfg.apiKey), { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Firebase-Locale': 'vi' }, body: JSON.stringify(data) }); },
    async token() {
      if (this.tok && Date.now() < this.exp - 60000) return this.tok; if (!this.u) throw new CloudError('TOKEN_EXPIRED');
      const j = await this.call(this.b('tk') + 'token?key=' + encodeURIComponent(this.cfg.apiKey), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(this.u.rt) });
      this.tok = j.id_token; this.exp = Date.now() + (+j.expires_in || 3600) * 1000; if (j.refresh_token && j.refresh_token !== this.u.rt) { this.u.rt = j.refresh_token; this.keep(); } return this.tok;
    },
    keep() { if (this.u) C.local.set(TK, JSON.stringify(this.u)); else C.local.del(TK); },
    root() { return 'projects/' + this.cfg.projectId + '/databases/(default)/documents'; },
    path(p) { return this.b('db') + this.root() + (p[0] === ':' ? p : '/' + p); },
    async req(method, p, data, q, keepalive) { const t = await this.token(); return this.call(this.path(p) + (q ? '?' + q : ''), Object.assign({ method, headers: Object.assign({ Authorization: 'Bearer ' + t }, data ? { 'Content-Type': 'application/json' } : {}) }, data ? { body: JSON.stringify(data) } : {}, keepalive ? { keepalive: true } : {})); },
    async get(p) { try { return doc(await this.req('GET', p)); } catch (e) { if (e.code === 'NOT_FOUND' || e.http === 404) return null; throw e; } },
    // ut: chỉ ghi khi tài liệu chưa đổi từ lần đọc trước; null: chỉ ghi khi chưa có; true: chỉ ghi khi đã có
    async put(p, o, ut, keepalive) {
      const w = { update: Object.assign({ name: this.root() + '/' + p }, fields(o)) }; if (ut !== undefined) w.currentDocument = ut === null || ut === true ? { exists: !!ut } : { updateTime: ut };
      const j = await this.req('POST', ':commit', { writes: [w] }, '', keepalive); return { ut: ((j.writeResults || [])[0] || {}).updateTime || j.commitTime, data: o };
    },
    async del(p) { try { await this.req('DELETE', p); } catch (e) { if (e.http !== 404) throw e; } },
    async list(p, n) { const j = await this.req('GET', p, null, 'pageSize=' + (n || 100)); return (j.documents || []).map(doc); },

    /* ---------- Đăng ký, đăng nhập ---------- */
    async email(mode, email, pass) { const j = await this.id('accounts:' + (mode === 'up' ? 'signUp' : 'signInWithPassword'), { email: email.trim(), password: pass, returnSecureToken: true }); return { uid: j.localId, email: j.email, rt: j.refreshToken, how: 'email', tok: j.idToken, exp: Date.now() + (+j.expiresIn || 3600) * 1000, isNew: mode === 'up' }; },
    reset(email) { return this.id('accounts:sendOobCode', { requestType: 'PASSWORD_RESET', email: email.trim() }); },
    // Tải sẵn thư viện khi mở trang đăng nhập: lúc bấm nút thì cửa sổ Google phải mở ngay, chờ tải là trình duyệt chặn
    sdk() {
      if (!this._sdk) this._sdk = Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js')]).then(([a, b]) => {
        const app = a.getApps().length ? a.getApp() : a.initializeApp({ apiKey: this.cfg.apiKey, authDomain: this.cfg.authDomain, projectId: this.cfg.projectId }), auth = b.initializeAuth(app, { persistence: b.inMemoryPersistence, popupRedirectResolver: b.browserPopupRedirectResolver });
        auth.languageCode = 'vi'; if (this.cfg.emulator) b.connectAuthEmulator(auth, this.cfg.emulator.host, { disableWarnings: true }); return { b, auth };
      }).catch(e => { this._sdk = null; throw e; });
      return this._sdk;
    },
    async google() {
      let k; try { k = await this.sdk(); } catch (e) { throw new CloudError('NETWORK'); }
      try {
        const pv = new k.b.GoogleAuthProvider(); pv.setCustomParameters({ prompt: 'select_account' }); const r = await k.b.signInWithPopup(k.auth, pv), t = await r.user.getIdToken(), info = k.b.getAdditionalUserInfo(r);
        return { uid: r.user.uid, email: r.user.email || '', rt: r.user.refreshToken, how: 'google', name: r.user.displayName || '', tok: t, exp: Date.now() + 3500000, isNew: !!(info && info.isNewUser) };
      } catch (e) { const c = String(e.code || ''); throw new CloudError(/popup-blocked/.test(c) ? 'POPUP' : /popup-closed|cancelled/.test(c) ? 'CANCEL' : /unauthorized-domain/.test(c) ? 'DOMAIN' : /operation-not-allowed/.test(c) ? 'OPERATION_NOT_ALLOWED' : /network/.test(c) ? 'NETWORK' : c.replace('auth/', '').toUpperCase().replace(/-/g, '_') || 'UNKNOWN'); }
    },
    // Gắn tài khoản vừa đăng nhập với người đang học trên máy
    link(a) { this.u = { uid: a.uid, email: a.email, rt: a.rt, how: a.how }; this.tok = a.tok; this.exp = a.exp; this.keep(); P.set({ uid: a.uid }); this.ut = undefined; this.sent = ''; this.hook(); this.set('wait'); },
    // Tài khoản đã có tiến độ trên mạng chưa (để hỏi trước khi gộp)
    async peek(a) { const was = [this.u, this.tok, this.exp]; this.u = { uid: a.uid, rt: a.rt }; this.tok = a.tok; this.exp = a.exp; try { return await this.get('users/' + a.uid); } finally { [this.u, this.tok, this.exp] = was; } },

    /* ---------- Đồng bộ ---------- */
    touch() { if (!this.on()) return; this.dirty = true; clearTimeout(this.t1); this.t1 = setTimeout(() => this.sync(), 15000); if (!this.t2) this.t2 = setTimeout(() => this.sync(), 75000); }, // nghỉ tay 15 giây thì gửi; học liền mạch thì 75 giây gửi một lần
    async sync(o) {
      if (!this.on() || S.dead) return false; if (this.busy) { this.again = true; return false; }
      this.busy = true; clearTimeout(this.t1); clearTimeout(this.t2); this.t2 = 0; let changed = false;
      if (this.st !== 'ok') this.set('sync');
      const run = async () => {
        for (let k = 0; k < 4; k++) {
          if (!(o && o.quick && this.ut !== undefined && k === 0)) changed = await this.pull() || changed;
          const now = canon(body()); if (now === this.sent) { this.dirty = false; return; }
          try { await this.push(now, o && o.quick); return; } catch (e) { if (!['FAILED_PRECONDITION', 'ALREADY_EXISTS', 'ABORTED', 'NOT_FOUND'].includes(e.code) || k === 3) throw e; } // máy khác vừa ghi: lấy về gộp rồi ghi lại
        }
      };
      try {
        if (navigator.locks && navigator.locks.request) { const ac = new AbortController(), w = setTimeout(() => ac.abort(), 20000); await navigator.locks.request('hn-dong-bo-' + this.u.uid, { signal: ac.signal }, () => { clearTimeout(w); return run(); }); } else await run(); // hai tab cùng người: lần lượt
        this.last = Date.now(); this.set('ok'); if (this.after) this.after();
      } catch (e) {
        const dead = ['TOKEN_EXPIRED', 'INVALID_REFRESH_TOKEN', 'USER_NOT_FOUND', 'USER_DISABLED', 'INVALID_ID_TOKEN', 'UNAUTHENTICATED'].includes(e.code);
        this.set(dead ? 'expired' : e.code === 'NETWORK' ? 'offline' : e.code === 'RESOURCE_EXHAUSTED' ? 'quota' : 'error', e.message || String(e)); if (!dead) this.dirty = true;
      }
      this.busy = false; if (this.again) { this.again = false; this.touch(); } return changed;
    },
    async pull() {
      const d = await this.get('users/' + this.u.uid); if (!d) { this.ut = null; this.sent = ''; return false; }
      if (d.ut === this.ut && this.sent) return false; this.ut = d.ut; if (!d.data.z) return false;
      const far = JSON.parse(await C.gunz(C.b64.dec(d.data.z), d.data.gz !== false)); const f = Object.assign({}, far); delete f.updatedAt; this.sent = canon(f); return S.mergeIn(far, true);
    },
    async push(now, quick) {
      const p = await C.gz(JSON.stringify(C.portable(S.state))), z = C.b64.enc(p.bytes); if (z.length > 900000) throw new CloudError('TOO_LARGE');
      const r = await this.put('users/' + this.u.uid, { v: 1, z, gz: p.z, t: S.state.updatedAt || Date.now() }, this.ut, quick && z.length < 55000); this.ut = r.ut; this.sent = now; this.dirty = canon(body()) !== now;
    },
    // Thoát: gửi nốt phần chưa gửi. Trả về true nếu mọi thứ đã nằm trên mạng
    async out() { let ok = true; if (this.on()) { await this.sync(); ok = this.st === 'ok' && !this.dirty; } return ok; },
    // Giữ lại mã người dùng trong danh sách: lần sau đăng nhập đúng tài khoản này thì mở lại đúng ngăn cũ
    forget(all) { this.u = null; this.tok = ''; this.sent = ''; this.ut = undefined; this.dirty = false; clearTimeout(this.t1); clearTimeout(this.t2); this.t2 = 0; this.keep(); if (all) P.set({ uid: '' }); this.set('out'); },
    async remove() { const id = this.u.uid; for (const c of Object.keys(S.state.cls || {})) await this.del('classes/' + c + '/members/' + id).catch(() => { }); await this.del('users/' + id); await this.id('accounts:delete', { idToken: await this.token() }); this.forget(true); }
  };
  VI.SERVICE_DISABLED = 'Chủ trang chưa tạo cơ sở dữ liệu Firestore.';
  VI.TOO_LARGE = 'Tiến độ quá lớn, không gửi lên được. Hãy dùng “Chuyển bằng tệp” để sao lưu.';
})();

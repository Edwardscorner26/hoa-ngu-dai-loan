/* Đồng bộ giữa thiết bị và giữa hai tài khoản: mã đồng bộ (mã hóa đầu cuối) và chuyển bằng tệp */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App;
  const { $ } = A; const view = () => $('#view'); const icon = A.icon;
  const LS = 'tocfl-tw-sync';
  const ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // bỏ chữ dễ nhầm: I L O 0 1
  const ls = { get() { try { return JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) { return null; } }, set(v) { try { if (v) localStorage.setItem(LS, JSON.stringify(v)); else localStorage.removeItem(LS); } catch (e) { /* bỏ qua */ } } };

  const Sync = window.Sync = {
    cfg: ls.get() || null, db: null, busy: false, msg: '', lastOk: 0, canPush: null, timer: null,
    has() { return !!(this.cfg && this.cfg.code); },
    unlink() { clearTimeout(this.timer); this.cfg = null; ls.set(null); this.lastOk = 0; },
    newCode() { const r = crypto.getRandomValues(new Uint8Array(20)); let c = ''; r.forEach(b => { c += ALPHA[b % ALPHA.length]; }); return c; },
    fmt(code) { return (code || '').match(/.{1,5}/g).join('-'); },
    clean(code) { return (code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1'); },
    async keyAndId(code) {
      const enc = new TextEncoder();
      const base = await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: enc.encode('hoa-ngu-dai-loan-sync-v1'), iterations: 150000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
      const h = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode('id|' + code)));
      return { key, id: Array.from(h.slice(0, 20)).map(b => b.toString(16).padStart(2, '0')).join('') };
    },
    async ref() {
      if (!window.claude || !window.claude.use) throw new Error('offline');
      if (!this.db) this.db = await window.claude.use('db');
      if (!this.db) throw new Error('no-db');
      if (!this._k || this._k.code !== this.cfg.code) this._k = Object.assign({ code: this.cfg.code }, await this.keyAndId(this.cfg.code));
      return this.db.doc('sync/' + this._k.id);
    },
    async exists() { const ref = await this.ref(); const snap = await ref.get(); return snap.exists; },
    async pull() {
      const ref = await this.ref(); const snap = await ref.get();
      if (!snap.exists) return false;
      const d = snap.data() || {};
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: C.b64.dec(d.iv) }, this._k.key, C.b64.dec(d.ct));
      const remote = JSON.parse(await C.gunz(new Uint8Array(plain), d.gz !== false));
      return S.mergeIn(remote);
    },
    async push() {
      const ref = await this.ref();
      const p = await C.gz(JSON.stringify(C.portable(S.state)));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this._k.key, p.bytes);
      await ref.set({ v: 1, iv: C.b64.enc(iv), ct: C.b64.enc(ct), gz: p.z, t: Date.now() });
    },
    // Đồng bộ hai chiều: lấy về, gộp, rồi gửi bản đã gộp lên
    async run(manual) {
      if (!this.has() || this.busy) return;
      this.busy = true; this.msg = 'Đang đồng bộ…'; this.paint();
      let changed = false;
      try {
        changed = await this.pull();
        try { await this.push(); this.canPush = true; this.msg = changed ? 'Đã đồng bộ và cập nhật tiến độ từ thiết bị khác.' : 'Đã đồng bộ.'; }
        catch (e) { this.canPush = false; this.msg = 'Đã nhận tiến độ, nhưng tài khoản này chỉ có quyền xem trang nên không gửi tiến độ lên được.'; }
        this.lastOk = Date.now(); this.cfg.last = this.lastOk; ls.set(this.cfg);
        if (changed && manual !== 'silent') S.save();
      } catch (e) {
        this.msg = e.message === 'offline' || e.message === 'no-db' ? 'Mã đồng bộ chỉ hoạt động khi mở trang trên claude.ai và đã đăng nhập. Hãy dùng “Chuyển bằng tệp”.' : (e.name === 'OperationError' ? 'Không giải mã được: mã đồng bộ không đúng.' : 'Chưa đồng bộ được (' + (e.code || e.message || 'lỗi') + ').');
      }
      this.busy = false; this.paint();
      return changed;
    },
    schedule() { if (!this.has()) return; clearTimeout(this.timer); this.timer = setTimeout(() => this.run('silent'), 20000); },
    paint() { const el = $('#syncMsg'); if (el) el.innerHTML = esc(this.msg) + (this.lastOk ? ` <span class="muted small">(lần gần nhất: ${new Date(this.lastOk).toLocaleTimeString('vi-VN')})</span>` : ''); const ch = $('#syncChip'); if (ch) ch.textContent = A.syncLabel(); }
  };
  if (Sync.cfg && Sync.cfg.last) Sync.lastOk = Sync.cfg.last;

  // Tự đồng bộ: khi mở trang, sau khi học (chờ 20 giây yên lặng) và khi rời trang
  S.onSave.push(() => Sync.schedule());
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && Sync.has()) Sync.run('silent'); else if (document.visibilityState === 'visible' && Sync.has()) Sync.run('silent'); });
  A.startSync = () => { if (Sync.has()) setTimeout(() => Sync.run('silent'), 1500); };

  A.syncLabel = () => {
    const st = S.status;
    const base = st === 'cloud' ? 'Đã lưu vào tài khoản' : st === 'cloud-error' ? 'Lỗi lưu đám mây, đã lưu trên máy' : st === 'view-only' ? 'Chỉ lưu trên máy này' : 'Lưu trên trình duyệt này';
    return Sync.has() ? base + ' · có mã đồng bộ' : base;
  };

  /* ---------- Trang Đồng bộ ---------- */
  A.routes.sync = () => {
    const st = S.status; const onClaude = !!(window.claude && window.claude.use);
    const acc = S.account ? `<b>${esc(S.account)}</b>` : '';
    const where = {
      cloud: `Bạn đang đăng nhập claude.ai${acc ? ' với tài khoản ' + acc : ''}. Tiến độ được lưu vào tài khoản này và tự đồng bộ trên mọi thiết bị đăng nhập cùng tài khoản.`,
      'cloud-error': 'Có lỗi khi lưu lên tài khoản; tiến độ vẫn được lưu trên trình duyệt này và sẽ thử lại.',
      'view-only': `Tài khoản${acc ? ' ' + acc : ''} chỉ có quyền xem trang này, nên nền tảng không cho lưu tiến độ lên tài khoản. Tiến độ chỉ nằm trên trình duyệt này. Hãy dùng mã đồng bộ (nhận về) hoặc chuyển bằng tệp.`,
      'signed-out': 'Bạn chưa đăng nhập claude.ai (hoặc đang mở bằng link công khai), nên tiến độ chỉ nằm trên trình duyệt này.',
      local: 'Trang đang chạy ngoài claude.ai, tiến độ chỉ nằm trên trình duyệt này. Hãy dùng “Chuyển bằng tệp”.'
    }[st] || '';
    const code = Sync.has() ? Sync.fmt(Sync.cfg.code) : '';
    view().innerHTML = `<h1>Đồng bộ và sao lưu</h1>
      <div class="notice ${st === 'cloud' ? '' : 'warn'}"><b>Trên thiết bị này:</b> ${where}</div>

      ${onClaude ? `
      <section class="panel"><h2><span class="step-n">1</span> Cùng một tài khoản trên laptop và điện thoại</h2>
        <p>Cách đơn giản nhất, không cần làm gì thêm: tiến độ tự đồng bộ.</p>
        <ol class="small"><li>Trên điện thoại, mở ứng dụng Claude hoặc trình duyệt, đăng nhập claude.ai bằng <b>đúng tài khoản</b> đang dùng trên laptop.</li><li>Mở cùng đường link của trang này (có thể ghim lên màn hình chính).</li><li>Góc trên hiện “Đã lưu vào tài khoản” là đã đồng bộ. Mỗi lần mở trang, tiến độ của hai máy được gộp lại.</li></ol>
      </section>

      <section class="panel"><h2><span class="step-n">2</span> Hai tài khoản khác nhau: dùng mã đồng bộ</h2>
        <p>Mã đồng bộ nối tiến độ của các thiết bị dù đăng nhập tài khoản khác nhau. Dữ liệu được mã hóa trên máy bằng chính mã này trước khi gửi lên, nên người khác có quyền vào trang cũng không đọc được.</p>
        ${Sync.has() ? `<div class="code-box"><span class="muted small">Mã đồng bộ của bạn</span><code id="codeTxt">${esc(code)}</code><div class="row gap wrap"><button class="btn sm" id="cpCode">Sao chép mã</button><button class="btn sm primary" id="syncNow">Đồng bộ ngay</button><button class="btn sm ghost danger" id="unlink">Ngắt đồng bộ trên máy này</button></div></div>
          <p id="syncMsg" class="small" aria-live="polite">${esc(Sync.msg || (Sync.lastOk ? 'Đã đồng bộ.' : ''))}${Sync.lastOk ? ` <span class="muted small">(lần gần nhất: ${new Date(Sync.lastOk).toLocaleString('vi-VN')})</span>` : ''}</p>
          <p class="small">Trên thiết bị kia: mở trang này → <b>Đồng bộ</b> → “Nhập mã đồng bộ” → dán mã trên. Sau đó trang tự đồng bộ mỗi khi bạn học, mở hoặc rời trang.</p>`
        : `<div class="row gap wrap"><button class="btn primary" id="mkCode">Tạo mã đồng bộ (trên thiết bị đầu tiên)</button></div>
          <form class="row gap wrap" id="useForm"><label class="sr" for="codeIn">Mã đồng bộ</label><input id="codeIn" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Nhập mã đồng bộ, vd: K7QMP-2XPAH-…" style="flex:1 1 240px"><button class="btn">Nhập mã đồng bộ</button></form>
          <p id="syncMsg" class="small" aria-live="polite">${esc(Sync.msg)}</p>`}
        <details class="small"><summary>Điều kiện để mã đồng bộ hoạt động</summary>
          <ul><li>Cả hai thiết bị mở trang trên claude.ai và đã đăng nhập.</li>
          <li>Tài khoản thứ hai phải được chia sẻ quyền vào trang (nút Chia sẻ trên trang). Để tài khoản đó <b>gửi</b> được tiến độ, hãy cấp quyền <b>Người đóng góp (Contributor)</b>. Quy định của nền tảng: tài khoản ngoài tổ chức của bạn, hoặc chỉ có quyền Người xem, chỉ <b>nhận</b> được tiến độ, không gửi lên được. Khi đó tiến độ học trên thiết bị đó cần chuyển về bằng tệp (mục 3).</li>
          <li>Giữ mã như mật khẩu: ai có mã và có quyền vào trang thì xem được tiến độ của bạn. Muốn đổi mã: ngắt đồng bộ trên các máy rồi tạo mã mới.</li></ul></details>
      </section>

      ` : '<p class="small muted">Bạn đang dùng bản web riêng (ngoài claude.ai): tiến độ lưu trên trình duyệt của từng máy. Để chuyển tiến độ giữa laptop và điện thoại, dùng cách dưới đây.</p>'}
      <section class="panel"><h2><span class="step-n">${onClaude ? 3 : 1}</span> Chuyển bằng tệp (luôn dùng được)</h2>
        <p>Dùng khi không đăng nhập, khi tài khoản chỉ có quyền xem, hoặc khi chạy trang ngoài claude.ai. Tiến độ trong tệp được <b>gộp</b> với tiến độ trên máy nhận, không ghi đè.</p>
        <ol class="small"><li>Máy có tiến độ: bấm “Tải tệp tiến độ” (hoặc “Sao chép dạng chữ”).</li><li>Gửi tệp hay đoạn chữ sang máy kia (Zalo, email, Google Drive…).</li><li>Máy nhận: bấm “Mở tệp tiến độ” hoặc dán đoạn chữ vào ô bên dưới rồi bấm “Gộp vào máy này”.</li></ol>
        <div class="row gap wrap"><button class="btn" id="dlFile">${icon('next')} Tải tệp tiến độ</button><button class="btn" id="cpText">Sao chép dạng chữ</button><label class="btn" for="upFile">Mở tệp tiến độ</label><input id="upFile" type="file" accept=".json,application/json,text/plain" hidden></div>
        <label class="field">Hoặc dán nội dung tiến độ<textarea id="pasteTxt" rows="3" placeholder="Dán đoạn chữ đã sao chép từ máy kia"></textarea></label>
        <div class="row gap wrap"><button class="btn primary sm" id="doMerge">Gộp vào máy này</button><label class="check small"><input type="checkbox" id="replaceAll"> Thay thế hoàn toàn thay vì gộp</label></div>
        <p id="fileMsg" class="small" aria-live="polite"></p>
      </section>`;
    const msg = t => { const e = $('#fileMsg'); if (e) e.innerHTML = t; };
    view().onclick = async ev => {
      const id = ev.target.closest('button') && ev.target.closest('button').id;
      if (id === 'mkCode') { Sync.cfg = { code: Sync.newCode() }; ls.set(Sync.cfg); Sync.msg = ''; A.rerender(); Sync.run(); }
      if (id === 'cpCode') copy(Sync.fmt(Sync.cfg.code), 'Đã sao chép mã đồng bộ.');
      if (id === 'syncNow') Sync.run();
      if (id === 'unlink') { Sync.unlink(); Sync.msg = 'Đã ngắt đồng bộ trên máy này. Tiến độ trên máy vẫn giữ nguyên.'; A.rerender(); }
      if (id === 'dlFile') {
        const data = S.exportJSON(); const name = 'tien-do-hoa-ngu-' + new Date().toISOString().slice(0, 10) + '.json';
        let done = false;
        try { const dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; if (dl) { await dl.save({ filename: name, data: new Blob([data], { type: 'application/json' }) }); done = true; msg('Đã lưu tệp. Gửi tệp này sang máy kia rồi mở bằng “Mở tệp tiến độ”.'); } } catch (e) { if (e && e.code && e.code !== 'unavailable') { msg('Bạn đã hủy lưu tệp.'); return; } }
        if (!done) { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); msg('Đã tải tệp (nếu trình duyệt không tải, hãy dùng “Sao chép dạng chữ”).'); } catch (e) { msg('Không tải được tệp, hãy dùng “Sao chép dạng chữ”.'); } }
      }
      if (id === 'cpText') copy(S.exportJSON(), 'Đã sao chép. Dán vào ô “Hoặc dán nội dung tiến độ” trên máy kia.');
      if (id === 'doMerge') doImport($('#pasteTxt').value);
    };
    view().onchange = ev => { if (ev.target.id === 'upFile' && ev.target.files[0]) { const r = new FileReader(); r.onload = () => doImport(String(r.result)); r.readAsText(ev.target.files[0]); ev.target.value = ''; } };
    view().onsubmit = async ev => {
      if (ev.target.id !== 'useForm') return; ev.preventDefault();
      const c = Sync.clean($('#codeIn').value); if (c.length !== 20) { $('#syncMsg').textContent = 'Mã đồng bộ gồm 20 ký tự (4 nhóm, mỗi nhóm 5 ký tự). Hãy kiểm tra lại.'; return; }
      Sync.cfg = { code: c }; Sync.msg = '';
      try { if (!(await Sync.exists())) { Sync.cfg = null; $('#syncMsg').textContent = 'Không tìm thấy dữ liệu cho mã này. Kiểm tra lại mã, và đảm bảo máy đầu tiên đã bấm “Đồng bộ ngay” ít nhất một lần.'; return; } }
      catch (e) { Sync.cfg = null; $('#syncMsg').textContent = e.message === 'offline' || e.message === 'no-db' ? 'Mã đồng bộ chỉ hoạt động khi mở trang trên claude.ai và đã đăng nhập. Hãy dùng “Chuyển bằng tệp”.' : 'Không kiểm tra được mã (' + (e.code || e.message) + ').'; return; }
      ls.set(Sync.cfg);
      const changed = await Sync.run();
      if (/không đúng|chưa đồng bộ|chỉ hoạt động/i.test(Sync.msg)) { const m = Sync.msg; Sync.cfg = null; ls.set(null); A.rerender(); $('#syncMsg').textContent = m; return; }
      A.rerender(); if (changed) A.toast('Đã nhận tiến độ từ thiết bị kia.');
    };
    function doImport(txt) {
      txt = (txt || '').trim(); if (!txt) return msg('Chưa có nội dung để gộp.');
      try { S.importJSON(txt, $('#replaceAll').checked ? 'replace' : 'merge'); msg('<span class="ok-t">Đã gộp tiến độ vào máy này.</span>'); A.toast('Đã cập nhật tiến độ.'); $('#pasteTxt').value = ''; if (Sync.has()) Sync.run('silent'); }
      catch (e) { msg('<span class="bad-t">Không đọc được nội dung: ' + esc(e.message) + '</span>'); }
    }
    function copy(text, ok) {
      const fallback = () => { const t = $('#pasteTxt'); t.value = text; t.select(); msg('Trình duyệt không cho sao chép tự động: nội dung đã được đặt vào ô bên dưới và được chọn sẵn, hãy nhấn sao chép.'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => A.toast(ok), fallback); else fallback();
    }
  };
})();


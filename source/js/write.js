/* Viết chữ Hán bằng tay: mặt giấy nhận bút/ngón tay/chuột, bộ chấm nét, ô luyện viết */
(function () {
  'use strict';
  const C = window.Core, A = window.App, D = window.Dict, esc = C.esc, { $, $$ } = A;
  const hyp = Math.hypot, sum = a => a.reduce((s, x) => s + x, 0);

  /* ---------- Mặt giấy: mỗi lần nhấc bút trả về một nét, không bỏ sót nét nào ----------
     box: phần tử chứa; size: cạnh của hệ tọa độ trả về. Mực được vẽ ngay khi tay chạm, vẽ nối tiếp chứ không vẽ lại cả hình. */
  A.ink = (box, { size, width, color, onStart, onStroke, onResize }) => {
    const cv = document.createElement('canvas'); cv.className = 'ink'; box.appendChild(cv);
    const ctx = cv.getContext('2d'); // không dùng desynchronized: trên một số card màn hình lớp mực trong suốt bị vẽ thành đen đặc, che hết chữ mẫu
    let k = 1, cur = null, id = null, penAt = 0, rect = null;
    function fit() {
      const w = box.clientWidth; if (!w) return; const r = Math.min(3, window.devicePixelRatio || 1), px = Math.round(w * r);
      if (cv.width !== px) { cv.width = cv.height = px; } k = px / size; if (onResize) onResize(px);
    }
    const at = ev => [(ev.clientX - rect.left) * size / rect.width, (ev.clientY - rect.top) * size / rect.height];
    function seg(a, b, c) { // nét cong mượt qua trung điểm
      ctx.beginPath(); const m1 = a ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] : b; ctx.moveTo(m1[0], m1[1]); if (c) ctx.quadraticCurveTo(b[0], b[1], (b[0] + c[0]) / 2, (b[1] + c[1]) / 2); else ctx.lineTo(b[0] + .01, b[1]); ctx.stroke();
    }
    function pen() { ctx.setTransform(k, 0, 0, k, 0, 0); ctx.strokeStyle = color(); ctx.lineWidth = width; ctx.lineCap = ctx.lineJoin = 'round'; }
    function add(p) { const n = cur.length, l = cur[n - 1]; if (hyp(p[0] - l[0], p[1] - l[1]) < size / 400) return; cur.push(p); seg(cur[n - 2], l, p); }
    function finish() { if (!cur) return; const s = cur, i = id; cur = null; id = null; if (s.length > 1) seg(s[s.length - 2], s[s.length - 1]); try { cv.releasePointerCapture(i); } catch (e) { /* đã nhả */ } onStroke(s); }
    cv.addEventListener('pointerdown', ev => {
      if (ev.button > 0) return; ev.preventDefault();
      if (ev.pointerType === 'pen') penAt = Date.now(); else if (ev.pointerType === 'touch' && Date.now() - penAt < 1500) return; // đang dùng bút thì bỏ qua lòng bàn tay
      if (cur) { if (!ev.isPrimary && ev.pointerType === 'touch') return; finish(); } // chưa kịp nhận lúc nhấc tay: chốt nét cũ rồi viết tiếp
      rect = cv.getBoundingClientRect(); if (Math.abs(rect.width * Math.min(3, window.devicePixelRatio || 1) - cv.width) > 1) fit();
      id = ev.pointerId; try { cv.setPointerCapture(id); } catch (e) { /* bỏ qua */ }
      if (onStart) onStart(ev.pointerType); cur = [at(ev)]; pen(); seg(null, cur[0]);
    });
    cv.addEventListener('pointermove', ev => {
      if (!cur || ev.pointerId !== id) return; if (ev.pointerType === 'pen') penAt = Date.now();
      if (ev.pointerType === 'mouse' && !(ev.buttons & 1)) return finish(); // nhả chuột ở ngoài cửa sổ
      const l = ev.getCoalescedEvents ? ev.getCoalescedEvents() : []; (l.length ? l : [ev]).forEach(e => add(at(e)));
    });
    const up = ev => { if (cur && ev.pointerId === id) { if (ev.type === 'pointerup') add(at(ev)); finish(); } };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => cv.addEventListener(t, up));
    // iPhone/iPad: không cuộn trang, không bật kính lúp hay menu khi đang viết
    ['touchstart', 'touchmove'].forEach(t => cv.addEventListener(t, ev => { if (ev.cancelable) ev.preventDefault(); }, { passive: false }));
    cv.addEventListener('contextmenu', ev => ev.preventDefault());
    const ro = window.ResizeObserver ? new ResizeObserver(() => { if (!cur) fit(); }) : null; if (ro) ro.observe(box);
    fit();
    return {
      cv, fit, get drawing() { return !!cur; },
      clear() { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); },
      paint(strokes) { this.clear(); pen(); strokes.forEach(s => { if (s.length === 1) return seg(null, s[0]); for (let i = 1; i < s.length; i++) seg(s[i - 2], s[i - 1], s[i]); seg(s[s.length - 2], s[s.length - 1]); }); }
    };
  };

  // màn hình thấp: cuộn để cả ô viết nằm gọn trong phần nhìn thấy (vì chạm vào ô là viết chứ không cuộn)
  A.showPad = el => { if (!el) return; const t = $('.tabs'), h = $('.topbar'), r = el.getBoundingClientRect(); if (r.bottom > innerHeight - (t ? t.offsetHeight : 0) || r.top < (h ? h.offsetHeight : 0)) el.scrollIntoView({ block: 'start' }); };

  /* ---------- Chấm một nét ---------- hệ tọa độ của dữ liệu nét: 1024 đơn vị, trục y hướng lên */
  function sample(p, n) {
    if (p.length < 2) return Array.from({ length: n }, () => p[0]);
    const d = [0]; for (let i = 1; i < p.length; i++) d.push(d[i - 1] + hyp(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    const L = d[d.length - 1]; if (!L) return Array.from({ length: n }, () => p[0]);
    const o = []; let j = 1; for (let k = 0; k < n; k++) { const t = L * k / (n - 1); while (j < d.length - 1 && d[j] < t) j++; const u = Math.min(1, (t - d[j - 1]) / ((d[j] - d[j - 1]) || 1)); o.push([p[j - 1][0] + (p[j][0] - p[j - 1][0]) * u, p[j - 1][1] + (p[j][1] - p[j - 1][1]) * u]); } return o;
  }
  const length = p => { let s = 0; for (let i = 1; i < p.length; i++) s += hyp(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; };
  const N = 16;
  // t: độ rộng tay; dir: cùng chiều tối thiểu; lo/hi: tỉ lệ độ dài cho phép
  const LEVELS = { de: { t: 1.7, dir: .2, lo: .35, hi: 2.4 }, vua: { t: 1.25, dir: .45, lo: .45, hi: 1.9 }, ky: { t: .72, dir: .7, lo: .6, hi: 1.5 } };
  function compare(U, u, m, L, drift) {
    const M = sample(m, N), lu = length(U), lm = length(m);
    const ox = sum(u.map((p, i) => p[0] - M[i][0])) / N, oy = sum(u.map((p, i) => p[1] - M[i][1])) / N;
    const raw = sum(u.map((p, i) => hyp(p[0] - M[i][0], p[1] - M[i][1]))) / N;
    const fixed = drift ? sum(u.map((p, i) => hyp(p[0] - M[i][0] - drift[0], p[1] - M[i][1] - drift[1]))) / N : raw;
    const shape = sum(u.map((p, i) => hyp(p[0] - ox - M[i][0], p[1] - oy - M[i][1]))) / N;
    let dir = 0, w = 0; for (let i = 1; i < N; i++) { const ax = u[i][0] - u[i - 1][0], ay = u[i][1] - u[i - 1][1], bx = M[i][0] - M[i - 1][0], by = M[i][1] - M[i - 1][1], la = hyp(ax, ay), lb = hyp(bx, by); if (la && lb) { dir += (ax * bx + ay * by) / la / lb; w++; } } dir = w ? dir / w : 0;
    const pos = Math.min(raw, fixed), tap = lu < 45; // chạm nhẹ một cái
    const ratio = (lu + 60) / (lm + 60), okLen = tap ? lm < 260 : ratio >= L.lo && ratio <= L.hi;
    const okPos = pos <= (95 + lm * .06) * L.t, okShape = tap || shape <= (34 + lm * .11) * L.t, okDir = tap || dir >= L.dir - (lu < 130 ? .25 : 0);
    return { ok: okPos && okShape && okDir && okLen, okPos, okShape, okDir, okLen, ratio, dir, cost: pos + shape * 1.4 + (tap ? 0 : (1 - dir) * 70), off: [ox, oy] };
  }
  const join = (meds, i, n) => [].concat(...meds.slice(i, i + n));
  /* U: nét vừa viết; meds: đường giữa các nét mẫu; i: nét đang chờ. Trả về { ok, n: số nét được tính, why, at } */
  A.judgeStroke = (U, meds, i, level, drift) => {
    const L = LEVELS[level] || LEVELS.de, u = sample(U, N), a = compare(U, u, meds[i], L, drift); let best = a, n = 1;
    if (level !== 'ky') for (let q = 2; q <= 3 && i + q <= meds.length; q++) { // viết liền hai, ba nét
      const c = compare(U, u, join(meds, i, q), L, drift); if (c.ok && c.ratio > .7 && hyp(U[0][0] - meds[i][0][0] - (drift ? drift[0] : 0), U[0][1] - meds[i][0][1] - (drift ? drift[1] : 0)) < 130 * L.t && (!best.ok || (a.ratio > 1.3 && c.cost < best.cost * .7))) { best = c; n = q; }
    }
    // có nét khác khớp rõ hơn hẳn: người viết đang nhảy cóc
    let other = null; for (let j = i + 1; j < meds.length; j++) { const c = compare(U, u, meds[j], L, drift); if (c.ok && (!other || c.cost < other.cost)) { other = c; other.at = j; } }
    if (best.ok && (!other || (n > 1 && other.cost > best.cost) || other.cost > best.cost * .75 || best.cost < 60)) return { ok: true, n, off: best.off, ratio: best.ratio, cost: best.cost };
    if (!best.ok && length(U) >= 45) {
      const r = compare(U, u.slice().reverse(), meds[i], L, drift); // đúng nét nhưng ngược chiều
      if (r.ok && !(other && other.cost < r.cost * .6)) return { ok: level === 'de', n: 1, why: 'nguoc', off: r.off, ratio: r.ratio, cost: r.cost };
    }
    if (other) return { ok: false, why: 'thutu', at: other.at };
    return { ok: false, why: !a.okPos ? 'vitri' : !a.okLen ? (a.ratio < 1 ? 'ngan' : 'dai') : !a.okDir ? 'chieu' : 'dang' };
  };
  const WHY = { nguoc: 'Đúng nét nhưng ngược chiều. Bắt đầu từ chấm tròn.', vitri: 'Lệch chỗ. Nét này nằm ở chỗ khác.', ngan: 'Nét hơi ngắn, kéo dài thêm.', dai: 'Nét hơi dài.', chieu: 'Sai hướng. Bắt đầu từ chấm tròn.', dang: 'Hình nét chưa đúng, xem lại chỗ gập hoặc móc.' };

  /* ---------- Ô luyện viết một chữ ---------- */
  const KEY = 'hn-viet'; let pref = { lv: 'de', guide: true }; try { pref = Object.assign(pref, JSON.parse(window.Core.local.get(KEY) || '{}')); } catch (e) { /* bỏ qua */ }
  if (!LEVELS[pref.lv]) pref.lv = 'de';
  const keepPref = () => { try { window.Core.local.set(KEY, JSON.stringify(pref)); } catch (e) { /* bỏ qua */ } };
  A.writePad = (host, { ch, onDone, onMode, onStart, extra }) => {
    host.innerHTML = `<div class="wp"><div class="wp-box" role="img" aria-label="Ô luyện viết chữ ${esc(ch)}"><canvas class="wp-base"></canvas></div>
      <p class="wp-msg" role="status" aria-live="polite">Đang tải nét chữ…</p>
      <div class="row gap wrap center"><button class="btn sm" data-wp="anim">Xem viết</button><button class="btn sm" data-wp="loop">Lặp lại</button><button class="btn sm" data-wp="hint">Gợi ý nét</button><button class="btn sm" data-wp="again">Viết lại</button>${extra || ''}</div>
      <div class="wp-opts"><div class="segc" role="group" aria-label="Cách luyện"><button data-wg="1">Tô theo mẫu</button><button data-wg="0">Viết từ trí nhớ</button></div>
        <label class="small">Chấm nét <select data-wl><option value="de">Dễ (nên dùng)</option><option value="vua">Vừa</option><option value="ky">Kỹ</option></select></label></div></div>`;
    const box = $('.wp-box', host), base = $('.wp-base', host), bx = base.getContext('2d'), msg = $('.wp-msg', host);
    let d = null, paths = [], i = 0, miss = 0, total = 0, drift = null, done = false, seen = false, anim = 0, ghost = null, frag = null, last = null, gone = false, colors = {}, flash = null;
    const PAD = 40, SZ = 1024 + PAD * 2; // tọa độ mặt giấy: x = X + PAD, y = 900 - Y + PAD
    const theme = () => { const css = getComputedStyle(box); ['ink', 'accent', 'seal'].forEach(n => { colors[n] = css.getPropertyValue('--' + n).trim() || '#555'; }); };
    theme();
    const dark = matchMedia('(prefers-color-scheme: dark)'), re = () => { if (gone || !box.isConnected) { dark.removeEventListener('change', re); return; } theme(); draw(); };
    if (dark.addEventListener) dark.addEventListener('change', re); base.addEventListener('contextrestored', re); // đổi nền sáng/tối, hoặc card màn hình vừa khởi động lại: vẽ lại
    const live = A.ink(box, { size: SZ, width: 46, color: () => colors.accent, onStart: () => { if (onStart) onStart(); stopAnim(); if (done) reset(); }, onStroke: s => stroke(s.map(p => [p[0] - PAD, 900 + PAD - p[1]])), onResize: px => { if (base.width !== px) base.width = base.height = px; draw(); } });
    const say = (t, c) => { msg.textContent = t; msg.className = 'wp-msg' + (c ? ' ' + c : ''); };
    function view1() { const k = base.width / SZ; bx.setTransform(k, 0, 0, -k, PAD * k, (900 + PAD) * k); }
    function part(j, f, col) { // vẽ nét j đến phần f (0–1) theo đúng hướng viết
      const m = d.medians[j], L = length(m) + 120; bx.save(); bx.clip(paths[j]); bx.strokeStyle = col; bx.lineWidth = 230; bx.lineCap = 'round'; bx.lineJoin = 'round'; bx.setLineDash([L * f, L * 2]); bx.beginPath(); m.forEach((p, n) => n ? bx.lineTo(p[0], p[1]) : bx.moveTo(p[0], p[1])); bx.stroke(); bx.restore();
    }
    function draw(o) {
      if (!base.width) return; bx.setTransform(1, 0, 0, 1, 0, 0); bx.clearRect(0, 0, base.width, base.height); if (!d) return; view1(); o = o || {};
      if (pref.guide || o.all !== undefined) { // chữ mẫu mờ; nét đang cần viết được tô màu để biết viết nét nào
        bx.fillStyle = colors.ink; bx.globalAlpha = .24; paths.forEach((p, j) => { if (o.all !== undefined || j > i || (j === i && (pref.lv === 'ky' || o.hint !== undefined))) bx.fill(p); });
        if (o.all === undefined && o.hint === undefined && pref.lv !== 'ky' && i < paths.length) { bx.fillStyle = colors.seal; bx.globalAlpha = .4; bx.fill(paths[i]); } bx.globalAlpha = 1;
      }
      if (o.all !== undefined) { bx.fillStyle = colors.ink; for (let j = 0; j < o.all; j++) bx.fill(paths[j]); if (o.all < paths.length) part(o.all, o.f, colors.accent); return; }
      paths.forEach((p, j) => { if (j < i) { bx.fillStyle = flash && j >= flash.from ? colors.accent : colors.ink; bx.fill(p); } });
      if (o.hint !== undefined && i < paths.length) part(i, o.hint, colors.seal);
      if (i < paths.length && (o.hint !== undefined || miss || (pref.guide && pref.lv !== 'ky'))) { const p = d.medians[i][0]; bx.fillStyle = colors.seal; bx.beginPath(); bx.arc(p[0], p[1], 26, 0, 7); bx.fill(); } // chỗ đặt bút
      if (ghost) { bx.strokeStyle = colors.seal; bx.globalAlpha = .55; bx.lineWidth = 34; bx.lineCap = bx.lineJoin = 'round'; bx.beginPath(); ghost.forEach((p, n) => n ? bx.lineTo(p[0], p[1]) : bx.moveTo(p[0], p[1])); if (ghost.length === 1) bx.lineTo(ghost[0][0] + 1, ghost[0][1]); bx.stroke(); bx.globalAlpha = 1; }
    }
    function stopAnim() { if (anim) { cancelAnimationFrame(anim); anim = 0; draw(); } }
    const still = () => { if (!gone && !box.isConnected) gone = true; return !gone; };
    function play(loop) { // xem viết cả chữ
      stopAnim(); live.clear(); let j = 0, t0 = performance.now(), end = 0; say(loop ? 'Đang lặp lại. Chạm vào ô để tự viết.' : 'Xem thứ tự nét. Chạm vào ô để tự viết.');
      (function step(t) {
        if (!still()) return;
        if (end) { // giữ chữ hoàn chỉnh một lúc
          if (t - end > 800) { if (!loop) { anim = 0; draw(); if (!done) ready(); return; } end = 0; j = 0; t0 = t; }
        } else {
          const ms = 180 + length(d.medians[j]) * .55; draw({ all: j, f: Math.max(0, Math.min(1, (t - t0) / ms)) });
          if (t - t0 > ms + 130) { j++; t0 = t; if (j >= paths.length) { draw({ all: j }); end = t; } }
        }
        anim = requestAnimationFrame(step);
      })(t0);
    }
    function hint(auto) { // chạy mẫu nét đang chờ
      if (!d || i >= paths.length) return; stopAnim(); seen = seen || !auto; const t0 = performance.now(), ms = 260 + length(d.medians[i]) * .5;
      (function step(t) { if (!still()) return; draw({ hint: Math.max(0, Math.min(1, (t - t0) / ms)) }); if (t - t0 < ms + 350) anim = requestAnimationFrame(step); else { anim = 0; draw(); } })(t0);
    }
    function ready() { say(pref.guide ? `Đặt bút ở chấm tròn. Nét ${i + 1}/${paths.length}.` : `Viết nét ${i + 1}/${paths.length} theo trí nhớ.`); }
    function reset() { stopAnim(); i = miss = total = 0; drift = ghost = frag = last = flash = null; done = seen = false; live.clear(); draw(); if (d) ready(); }
    let gt = 0, ft = 0;
    function accept(r, note) {
      const from = i; i = Math.min(paths.length, i + r.n); miss = 0; ghost = null; frag = null;
      if (r.off) drift = drift ? [drift[0] * .5 + r.off[0] * .5, drift[1] * .5 + r.off[1] * .5] : [r.off[0] * .7, r.off[1] * .7]; // cả chữ viết lệch về một phía cũng không sao
      flash = { from }; live.clear(); draw(); clearTimeout(ft); ft = setTimeout(() => { flash = null; if (still() && !anim) draw(); }, 160);
      if (i >= paths.length) { done = true; const s = { ch, total, seen, guide: pref.guide }; say(total ? `Xong! ${total} nét cần viết lại.` : 'Rất tốt, đúng hết các nét!', 'ok'); if (onDone) onDone(s); } else if (note) say(note, 'ok'); else ready();
    }
    function stroke(U) {
      if (!d) { live.clear(); return; }
      stopAnim(); const med = d.medians, now = Date.now(); let r = A.judgeStroke(U, med, i, pref.lv, drift);
      const near = (a, b) => hyp(a[0] - b[0], a[1] - b[1]) < 170;
      if (!r.ok && pref.lv !== 'ky' && frag && now - frag.t < 2500 && near(frag.U[frag.U.length - 1], U[0])) { // một nét gập viết thành hai lần
        const q = A.judgeStroke(frag.U.concat(U), med, i, pref.lv, drift); if (q.ok) { r = q; total = Math.max(0, total - 1); }
      }
      if (!r.ok && pref.lv !== 'ky' && last && now - last.t < 2500 && last.i === i && last.ratio < .85 && near(last.U[last.U.length - 1], U[0])) { // viết nốt đuôi của nét vừa được nhận
        const q = compare(last.U.concat(U), sample(last.U.concat(U), N), med[last.k], LEVELS[pref.lv], drift); if (q.ok) { last = null; live.clear(); ready(); return; }
      }
      if (r.ok) { const k = i; accept(r, r.why === 'nguoc' ? 'Được, nhưng nét này viết theo chiều ngược lại.' : ''); last = { U, t: now, i, k, ratio: r.ratio }; return; }
      miss++; total++; frag = { U, t: now }; last = null; ghost = U; live.clear(); draw();
      clearTimeout(gt); gt = setTimeout(() => { ghost = null; if (still() && !anim) draw(); }, 550);
      if (miss >= ({ de: 4, vua: 6 }[pref.lv] || 99)) { accept({ n: 1 }, 'Mình viết giúp nét này rồi. Bạn viết tiếp nét sau nhé.'); return; } // không để kẹt ở một nét
      say(r.why === 'thutu' ? `Đó là nét thứ ${r.at + 1}. Giờ cần nét thứ ${i + 1}.` : WHY[r.why], 'bad');
      if (miss >= 2) hint(true);
    }
    const paintOpts = () => { $$('[data-wg]', host).forEach(b => { const on = (b.dataset.wg === '1') === pref.guide; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); $('[data-wl]', host).value = pref.lv; if (onMode) onMode(pref.guide); };
    paintOpts();
    $('.wp', host).addEventListener('click', ev => {
      const g = ev.target.closest('[data-wg]'); if (g) { pref.guide = g.dataset.wg === '1'; keepPref(); paintOpts(); reset(); return; }
      const b = ev.target.closest('[data-wp]'); if (!b || !d) return; A.showPad(box);
      if (b.dataset.wp === 'anim') play(); if (b.dataset.wp === 'loop') play(true); if (b.dataset.wp === 'again') reset();
      if (b.dataset.wp === 'hint') { if (done) reset(); hint(); }
    });
    $('[data-wl]', host).onchange = ev => { pref.lv = ev.target.value; keepPref(); reset(); };
    D.strokeData(ch).then(x => { if (!still()) return; d = x; paths = x.strokes.map(s => new Path2D(s)); live.clear(); draw(); ready(); }, e => { if (still()) say(e.message || 'Không có dữ liệu nét cho chữ này.', 'bad'); });
    return { play: () => d && play(), reset, repaint: () => { theme(); draw(); } };
  };
})();

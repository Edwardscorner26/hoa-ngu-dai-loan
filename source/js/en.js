/* Khu Tiếng Anh, phần lõi: đọc nội dung (en-tu, en-canh, en-mau, en-nganh, en-ipa), thẻ nghĩa của một từ, lưu từ để ôn, các kiểu câu hỏi dùng chung,
   trang tổng quan, lộ trình, bài học, từ điển. Các trang còn lại ở en-hoc.js.
   Mỗi câu tiếng Anh có dòng Việt và dòng Trung; nút Dịch trên đầu trang chọn hiện dòng nào. Chọn “Trung” thì các câu hỏi cũng hỏi nghĩa bằng tiếng Trung.
   Tiến độ: S.state.play['en:<loại>:<mã>'] = { best: số sao… }, thẻ ôn: S.state.evocab[từ viết thường] */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App, W = window, { $, $$ } = A, view = () => $('#view'), icon = A.icon, R = C.ESRS, E = W.En = W.En || {}, D = E.dict;
  const V = E.voice = () => C.Speech.available('en'), say = E.say = (t, r, who) => V() ? C.Speech.speak(t, r, who, 'en') : Promise.resolve(false);

  /* ---------- Đọc nội dung ---------- */
  const key = E.key = w => String(w).toLowerCase().replace(/’/g, "'").trim(), IPA = new Map(W.EN_IPA.split('|').map(x => { const i = x.indexOf(':'); return [key(x.slice(0, i)), x.slice(i + 1)]; }));
  const tri = s => { const p = s.split(' = '); return { en: p[0].trim(), vi: p[1].trim(), zh: p[2].trim() }; }, rows = s => s.trim().split('\n').filter(Boolean);
  const OWN = E.own = new Map(), own = o => { o.ipa = IPA.get(key(o.en)) || ''; if (!OWN.has(key(o.en))) OWN.set(key(o.en), o); return o; };
  E.topics = (() => { const T = {}; rows(W.EN_TU).forEach(l => { const p = l.split('|'); T[p[0]] = p.slice(1).map(x => x.split(':')[1]); }); return W.TOPICS.map(t => ({ id: t.id, t: t.title, zh: t.zh, lv: t.level, pic: t.pic, pro: t.pro, w: t.words.map((x, i) => own({ en: T[t.id][i], vi: x[2], zh: x[0], pic: x[3], k: x[0], ex: { get en() { return A.sen(x[5]); }, vi: x[5], zh: x[4] } })) })); /* data-sen.js nằm ở phần tải sau, nên lấy lúc dùng */ })();
  E.canh = []; rows(W.EN_CANH).forEach(l => {
    if (l[0] === '#') { const p = l.slice(2).split('|'); E.canh.push({ id: p[0], t: p[1], zh: p[2], en: p[3], scene: p[4], npc: p[5], lv: p[6], goal: p[7], w: [], l: [], n: [] }); return; }
    const c = E.canh[E.canh.length - 1]; if (l[0] === '+') c.w.push(own(tri(l.slice(2)))); else if (l[0] === '*') c.n.push(l.slice(2)); else c.l.push(Object.assign(tri(l.slice(2)), { me: l[0] === 'Y' }));
  });
  E.mau = rows(W.EN_MAU).map((l, i) => { const p = l.split('|'); return { i, lv: p[0], p: p[1], vi: p[2], zh: p[3], key: p[4], note: p[5], x: [tri(p[6]), tri(p[7])] }; });
  E.nganh = []; rows(W.EN_NGANH).forEach(l => { if (l[0] === '#') { const p = l.slice(2).split('|'); return void E.nganh.push({ id: p[0], t: p[1], zh: p[2], d: p[3], w: [], s: [] }); } const g = E.nganh[E.nganh.length - 1]; if (l[0] === '>') g.s.push(tri(l.slice(2))); else g.w.push(own(tri(l))); });
  const LV = E.LV = ['A1', 'A2', 'B1', 'B2', 'C1'], LVN = E.LVN = { A1: 'Mới bắt đầu', A2: 'Nói chuyện hằng ngày', B1: 'Làm việc được bằng tiếng Anh', B2: 'Trình bày, tranh luận', C1: 'Diễn đạt tinh tế' };
  // Lộ trình: mỗi bài là một tình huống, kèm vài mẫu câu cùng cấp
  E.bai = (() => { const o = []; LV.forEach(lv => { const cs = E.canh.filter(c => c.lv === lv), ms = E.mau.filter(m => m.lv === lv); cs.forEach((c, i) => o.push({ id: c.id, lv, c, m: ms.slice(Math.round(i * ms.length / cs.length), Math.round((i + 1) * ms.length / cs.length)) })); }); o.forEach((b, i) => { b.no = i + 1; }); return o; })();
  // Kho câu để lấy ví dụ cho từ điển
  let POOL = null; E.pool = () => POOL || (POOL = (() => { const s = new Set(), o = [], add = (x, src) => { if (x && x.en && !s.has(x.en)) { s.add(x.en); o.push(Object.assign({ src }, x)); } }; E.canh.forEach(c => c.l.forEach(x => add(x, c.t))); E.mau.forEach(m => m.x.forEach(x => add(x, 'Mẫu câu'))); E.nganh.forEach(g => g.s.forEach(x => add(x, g.t))); E.topics.forEach(t => t.w.forEach(w => add(w.ex, t.t))); (E.docs ? E.docs() : []).forEach(d => d.l.forEach(x => add(x, d.t))); return o; })());

  /* ---------- Tiến độ ---------- */
  const best = E.best = k => (A.playOf('en:' + k) || {}).best || 0; E.save = (k, n, x) => A.playSave('en:' + k, n, x);
  const LAST = 'hn-en-cuoi'; E.setLast = (r, t) => { A.at = { route: r, title: t }; C.local.set(LAST, JSON.stringify({ r, t })); }; E.last = () => { try { return JSON.parse(C.local.get(LAST)); } catch (e) { return null; } };
  E.xp = n => { A.addXP(n); if (A.markDaily) A.markDaily('lesson'); };
  // Đúng bao nhiêu thì mấy sao
  E.stars = (ok, all) => { const p = all ? ok / all : 1; return p >= .9 ? 3 : p >= .6 ? 2 : 1; };

  /* ---------- Nghĩa, theo thứ tiếng người học chọn ở nút Dịch ---------- */
  const onlyZh = E.onlyZh = () => { const s = S.state.settings; return s.noVi2 === true && s.zh2 !== false; };
  const zhs = E.zhs = t => `<span lang="zh-Hant-TW">${esc(t)}</span>`;
  E.mean = o => onlyZh() && o.zh ? zhs(o.zh) : esc(o.vi || o.zh);
  E.both = o => { const s = S.state.settings; return onlyZh() && o.zh ? zhs(o.zh) : esc(o.vi) + (o.zh && s.zh2 !== false ? ` · ${zhs(o.zh)}` : ''); };
  E.ipa = p => p ? `<span class="ipa">/${esc(p)}/</span>` : '';
  E.en = (t, cls) => `<span class="ent${cls ? ' ' + cls : ''}" lang="en">${esc(t)}</span>`;
  E.tr = o => `<div class="tr"><span class="t1${o.zh ? '' : ' solo'}">${esc(o.vi)}</span>${o.zh ? `<span class="t2">${A.zh(o.zh, { gloss: true })}</span>` : ''}</div>`;
  E.row = (o, cls) => `<div class="ex-row${cls ? ' ' + cls : ''}"><div class="ex-main">${E.en(o.en)}${E.tr(o)}</div><div class="ex-act">${A.sayEn(o.en)}</div></div>`;
  // Chữ Việt có chen tiếng Anh trong “…”: bọc phần tiếng Anh để chạm tra được
  E.vx = t => A.vz(t).replace(/“([^”]*[a-zA-Z][^”]*)”/g, (m, x) => /[à-ỹđăâêôơư]/i.test(x) || /</.test(x) ? m : `“<span lang="en">${x}</span>”`);
  E.why = o => `<b lang="en">${esc(o.en)}</b> ${E.ipa(o.ipa)} · ${E.both(o)}`;

  /* ---------- Một từ: thông tin, lưu để ôn ---------- */
  E.info = w => {
    const k = key(w), o = OWN.get(k); if (o) return o; const c = (S.state.evocab || {})[k], d = D.ready && D.find(k), own1 = d && D.at.has(k); if (c && c.i && !own1) return { en: c.i[3] || w, ipa: c.i[0], vi: c.i[1], zh: c.i[2] };
    if (!d) return { en: w, ipa: '', vi: '', zh: '' }; const r = { en: d.en, ipa: d.ipa, vi: E.brief(d.vi, 3), zh: E.brief(d.zh, 3) }; if (c && c.i && own1 && r.vi) c.i = [r.ipa, r.vi, r.zh, r.en]; return r; // từ điển sửa nghĩa thì thẻ đã lưu cũng theo nghĩa mới
  };
  E.add = w => { const k = key(w), o = E.info(k), c = R.card(k); if (!OWN.has(k) && !c.i) c.i = [o.ipa, o.vi, o.zh, o.en]; return c; };
  const has = E.has = w => !!(S.state.evocab || {})[key(w)];
  E.saveBtn = w => { const k = key(w), m = R.isMastered(k), on = has(k); return `<span class="es" data-esw="${esc(k)}"><button type="button" class="mbtn sm${on && !m ? ' on' : ''}" data-es="${esc(k)}" aria-pressed="${on && !m}">${icon('star')}<span>${on && !m ? 'Đang ôn' : 'Lưu để ôn'}</span></button><button type="button" class="mbtn sm${m ? ' on' : ''}" data-em="${esc(k)}" aria-pressed="${m}">${icon('check')}<span>${m ? 'Đã thuộc' : 'Đã thuộc rồi'}</span></button></span>`; };
  const paintSave = k => $$(`[data-esw="${CSS.escape(k)}"]`).forEach(x => { const d = document.createElement('div'); d.innerHTML = E.saveBtn(k); x.replaceWith(d.firstChild); });
  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-es],[data-em]'); if (!b) return; const k = b.dataset.es || b.dataset.em; E.add(k);
    if (b.dataset.em) { const on = !R.isMastered(k); R.master(k, on); A.toast(on ? `Đã thuộc “${k}”: không đưa vào ôn nữa.` : `Đã đưa “${k}” trở lại thẻ ôn.`); }
    else if (b.classList.contains('on')) { delete S.state.evocab[k]; (S.state.gone = S.state.gone || {})['e|' + k] = Date.now(); A.toast(`Đã bỏ “${k}” khỏi thẻ ôn.`); } else { if (R.isMastered(k)) R.master(k, false); A.toast(`Đã lưu “${k}” vào thẻ ôn.`); }
    S.save(); paintSave(k); if (E.onSave) E.onSave();
  });
  // Thẻ từ có hình
  E.card = o => `<div class="vcard en-c">${o.pic ? A.picHTML(o.pic, 'md') : ''}<div class="v-top"><span class="v-w" lang="en">${esc(o.en)}</span>${A.sayEn(o.en)}</div><div class="v-py">${E.ipa(o.ipa)}</div><div class="tr"><span class="t1 v-vi">${esc(o.vi)}</span><span class="t2">${A.zh(o.zh, { gloss: true })}</span></div>${o.ex && o.ex.en ? `<div class="v-ex">${E.en(o.ex.en)} ${A.sayEn(o.ex.en)}${E.tr(o.ex)}</div>` : ''}<div class="v-foot">${E.saveBtn(o.en)}</div></div>`;

  /* ---------- Thẻ nghĩa: chạm vào chữ tiếng Anh ở bất kỳ đâu ---------- */
  const forms = d => d && d.forms ? Array.from(new Set(d.forms.split(','))).slice(0, 5) : [];
  E.examples = (w, n) => { const d = D.ready && D.find(w), l = Array.from(new Set([key(w)].concat(d ? [key(d.en)].concat(forms(d).map(key)) : []))), re = new RegExp('(^|[^a-z])(' + l.map(x => x.replace(/[^a-z' -]/g, '.')).join('|') + ')($|[^a-z])', 'i'); return E.pool().filter(x => re.test(x.en)).sort((a, b) => Math.abs(a.en.length - 45) - Math.abs(b.en.length - 45)).slice(0, n); };
  const senses = (t, zh) => t.split(' / ').map(x => { const m = /^([a-z]+\.)\s*(.*)$/.exec(x); return `<li>${m ? `<i class="pos">${m[1]}</i>` : ''}${zh ? A.zh(m ? m[2] : x, { gloss: true }) : `<span>${esc(m ? m[2] : x)}</span>`}</li>`; }).join('');
  const zhHref = w => '#w-' + Array.from(w).map(c => c.codePointAt(0).toString(16)).join('-'); // trang từ bên tiếng Hoa dùng mã chữ
  const body = (w, full) => { // phần nghĩa dùng chung cho thẻ nhỏ và trang từ
    const o = OWN.get(key(w)), d = D.ready ? D.find(w) : null, sh = D.short(w), en = o ? o.en : d ? d.en : w, ex = E.examples(en, full ? 8 : 3), k = o && o.k;
    if (sh && !o) return `<p class="ew-s"><b lang="en">${esc(w)}</b> = ${E.en(sh)}</p><p class="muted small">Dạng viết tắt. Chạm vào từng chữ ở trên để xem nghĩa.</p>${ex.map(x => E.row(x)).join('')}`;
    if (!o && !d) return `<p>Từ điển chưa có từ <b lang="en">${esc(w)}</b>. Có thể là tên riêng.</p><div class="row gap wrap">${A.sayEn(w, 'Nghe')}</div>`;
    return `<div class="ew-h">${o && o.pic ? A.picHTML(o.pic, 'lg') : ''}<div><p class="ew-w"><b lang="en" class="no-tap">${esc(en)}</b> ${E.ipa((o && o.ipa) || (d && d.ipa))}</p><div class="row gap wrap">${A.sayEn(en, 'Nghe')}${A.sayEn(en, 'Chậm', 1)}</div></div></div>
      ${d && d.via && key(d.via) !== key(en) ? `<p class="small muted"><b lang="en">${esc(d.via)}</b> là một dạng của <b lang="en">${esc(en)}</b>.</p>` : ''}
      ${d && d.base ? `<p class="small muted">Cũng là một dạng của <b lang="en">${esc(d.base)}</b>.</p>` : ''}
      <ul class="ew-m">${o && !(d && d.vi.toLowerCase().includes(o.vi.toLowerCase())) ? `<li><span>${esc(o.vi)}</span></li>` : ''}${d && d.vi ? senses(d.vi) : ''}</ul><ul class="ew-m z">${o && !(d && d.zh.includes(o.zh)) ? `<li>${A.zh(o.zh, { gloss: true })}</li>` : ''}${d && d.zh ? senses(d.zh, 1) : ''}</ul>${k ? `<p class="small"><a href="${zhHref(k)}">Mở <span lang="zh-Hant-TW">${esc(k)}</span> trong từ điển Trung</a></p>` : ''}
      ${forms(d).length ? `<p class="small muted">Các dạng: ${forms(d).map(f => `<span lang="en">${esc(f)}</span>`).join(', ')}</p>` : ''}
      <div class="row gap wrap">${E.saveBtn(en)}</div>${ex.length ? `<h4>Trong câu</h4>${ex.map(x => E.row(x)).join('')}` : ''}`;
  };
  E.pop = w0 => {
    const w = String(w0).replace(/’/g, "'"), m = A.modal('<div class="ew"></div>', { title: w }), box = $('.ew', m.el), draw = () => { if (!box.isConnected) return; box.innerHTML = body(w) + (OWN.has(key(w)) || D.find(w) ? `<p class="small"><a href="#en-w-${encodeURIComponent(w)}">Mở trang của từ này</a></p>` : ''); };
    if (D.ready && (D.full || D.find(w))) { draw(); say(w, .9); return; } box.innerHTML = OWN.has(key(w)) ? body(w) : '<p class="muted">Đang mở từ điển Anh…</p>'; say(w, .9);
    const look = () => { if (D.find(w) || D.full) return draw(); D.whole().then(draw, fail); }, fail = () => { if (box.isConnected && !OWN.has(key(w))) box.innerHTML = `<p>${esc(D.error)}</p>`; }; D.load().then(look, fail);
  };

  /* ---------- Các kiểu câu hỏi ---------- */
  const near = (a, b) => key(a.en) === key(b.en) || (a.pic && a.pic === b.pic) || a.zh === b.zh || a.vi.split(/[;,]/).some(x => b.vi.split(/[;,]/).map(y => y.trim()).includes(x.trim()));
  E.decoys = (o, pool, n) => { const r = []; for (const x of C.shuffle(pool)) { if (r.length === n) break; if (![o].concat(r).some(y => near(x, y))) r.push(x); } return r; };
  const opE = (x, ok) => ({ ok, h: `<span class="pk-e" lang="en">${esc(x.en)}</span>` }), opM = (x, ok) => ({ ok, h: `<span>${E.mean(x)}</span>` }), again = E.again = (t, r) => `<div class="center-t"><button type="button" class="btn primary big-play" data-l="en" data-say="${esc(t)}"${r ? ` data-rate="${r}"` : ''}>${icon('play')} Nghe lại</button></div>`;
  // ty: 'em' thấy chữ chọn nghĩa · 'me' thấy nghĩa chọn chữ · 'ear' nghe chọn nghĩa · 'pic' thấy hình chọn chữ
  E.q = (o, pool, ty, xp) => {
    if (ty === 'ear' && !V()) ty = 'em'; if (ty === 'pic' && !o.pic) ty = 'me'; const no = E.decoys(o, pool, 3), all = [o].concat(no), b = { l: 'en', xp: xp || 2, why: E.why(o) };
    return ty === 'pic' ? Object.assign(b, { ask: 'Hình này là từ nào?', html: `<div class="center-t">${A.picHTML(o.pic, 'xl')}</div>`, after: o.en, ops: all.map((x, i) => opE(x, !i)) })
      : ty === 'me' ? Object.assign(b, { ask: 'Nói tiếng Anh thế nào?', html: `<p class="q-vi center-t">${E.mean(o)}</p>`, after: o.en, ops: all.map((x, i) => opE(x, !i)) })
        : ty === 'ear' ? Object.assign(b, { ask: 'Nghe và chọn nghĩa', say: o.en, html: again(o.en), ops: all.map((x, i) => opM(x, !i)) })
          : Object.assign(b, { ask: 'Từ này nghĩa là gì?', html: `<p class="q-en center-t" lang="en">${esc(o.en)}</p><p class="center-t">${E.ipa(o.ipa)}</p>`, after: o.en, ops: all.map((x, i) => opM(x, !i)) });
  };
  E.wordQs = (ws, pool, types, n) => C.shuffle(ws).slice(0, n || 99).map((w, i) => E.q(w, pool, types[i % types.length]));
  // Điền chỗ trống trong câu ví dụ của mẫu câu
  const TWIN = [['instead of', 'rather than'], ['have to', 'supposed to'], ['because', 'due to'], ['despite', 'although'], ['if', 'unless', 'as long as'], ['going to', 'have to'], ['makes', 'get'], ['too', 'so', 'enough'], ['the', 'that'], ['had', 'would have', 'should have', 'must have']], twin = (a, b) => a === b || TWIN.some(t => t.includes(a) && t.includes(b));
  E.cloze = m => {
    const x = m.x[Math.floor(Math.random() * 2)], at = x.en.toLowerCase().indexOf(m.key.toLowerCase()), cut = x.en.slice(at, at + m.key.length), up = at === 0, k = m.key.toLowerCase(), no = []; C.shuffle(E.mau).sort((a, b) => (a.lv === m.lv ? 0 : 1) - (b.lv === m.lv ? 0 : 1)).forEach(y => { const z = y.key.toLowerCase(); if (no.length < 3 && !twin(z, k) && !no.some(q => twin(q, z)) && !x.en.toLowerCase().includes(z)) no.push(z); });
    const f = t => { const s = /^i('|$)/.test(t) ? 'I' + t.slice(1) : t; return up ? s.charAt(0).toUpperCase() + s.slice(1) : s; };
    return { ask: 'Điền vào chỗ trống', l: 'en', xp: 2, after: x.en, html: `<p class="q-cl" lang="en">${esc(x.en.slice(0, at))}<b class="gap">　　</b>${esc(x.en.slice(at + m.key.length))}</p>${E.tr(x)}`, ops: [{ ok: 1, h: `<span class="pk-e" lang="en">${esc(cut)}</span>` }].concat(no.map(z => ({ h: `<span class="pk-e" lang="en">${esc(f(z))}</span>` }))), why: `${E.en(x.en)}<br><span class="small">${E.vx(m.note)}</span>` };
  };
  /* Xếp câu. o.ear: chỉ nghe, không cho xem nghĩa. Câu dài thì gộp vài từ một mảnh, không quá 8 mảnh */
  E.order = (box, x, o, done) => {
    const ws = x.en.split(' '), per = Math.ceil(ws.length / 8), right = []; for (let i = 0; i < ws.length; i += per) right.push(ws.slice(i, i + per).join(' ')); let bank = C.shuffle(right.map((w, n) => ({ w, n }))), ans = [], first = true; if (bank.map(b => b.w).join(' ') === x.en && bank.length > 1) bank.push(bank.shift()); const ear = o.ear && V();
    const tile = b => `<button type="button" class="tile en-t" data-n="${b.n}"><span lang="en">${esc(b.w)}</span></button>`, draw = () => { $('.o-a', box).innerHTML = ans.map(tile).join('') || '<span class="placeholder">Chạm các mảnh theo thứ tự</span>'; $('.o-b', box).innerHTML = bank.map(tile).join(''); };
    box.innerHTML = `<div class="q-top"><p class="ask">${ear ? 'Nghe rồi xếp lại thành câu' : 'Xếp thành câu tiếng Anh'}</p>${o.top || ''}</div>${ear ? again(x.en, .85) : `<p class="q-vi">${E.mean(x)}</p>`}<div class="answer-zone o-a"></div><div class="bank o-b"></div><div class="hx" aria-live="polite"></div><div class="stg-x"><button type="button" class="btn ghost" id="oS">Xem đáp án</button></div>`; draw(); A.enter(box, 1); if (ear) setTimeout(() => { if (box.isConnected && !ans.length) say(x.en, .85); }, 300);
    const end = ok => { bank = []; ans = right.map((w, n) => ({ w, n })); draw(); $$('.tile', box).forEach(z => { z.disabled = true; }); $('#oS', box).parentElement.remove(); if (ok) A.addXP(3, box); say(x.en); $('.hx', box).innerHTML = `<div class="fb ${ok ? 'ok' : 'info'}">${A.bear(ok ? 'yay' : 'hi', 'sm')}<div>${E.en(x.en)} ${A.sayEn(x.en)}${E.tr(x)}</div></div><div class="stg-x"><button type="button" class="btn primary" id="bN">Tiếp ${icon('next')}</button></div>`; const b = $('#bN', box); b.onclick = () => done(ok ? 1 : 0); b.focus({ preventScroll: true }); A.reveal($('.hx', box)); };
    box.onclick = ev => {
      if (ev.target.closest('#oS')) return end(false); const b = ev.target.closest('.tile'); if (!b || b.disabled) return; const n = +b.dataset.n, f = ans.find(z => z.n === n); if (f) { ans = ans.filter(z => z !== f); bank.push(f); } else { const g = bank.find(z => z.n === n); bank = bank.filter(z => z !== g); ans.push(g); } $('.hx', box).innerHTML = ''; draw(); if (bank.length) return;
      if (ans.map(z => z.w).join(' ') === x.en) { $$('.tile', box).forEach(z => { z.disabled = true; }); return end(first); } first = false; $$('.o-a .tile', box).forEach((z, q) => z.classList.toggle('wrong', ans[q].w !== right[q])); $('.hx', box).innerHTML = '<p class="hm">Chưa đúng. Mảnh viền đỏ đang sai chỗ, chạm để lấy ra rồi xếp lại.</p>';
    };
  };
  const dots = (i, n) => `<span class="dots" aria-label="Câu ${i + 1} trên ${n}">${Array.from({ length: n }, (x, k) => `<i class="${k < i ? 'ok' : k === i ? 'cur' : ''}"></i>`).join('')}</span>`;
  E.orders = (box, list, ear, done) => { let i = 0, ok = 0; const next = () => { if (i >= list.length) return done(ok, list.length); E.order(box, list[i], { ear, top: dots(i, list.length) }, k => { ok += k; i++; next(); }); }; next(); };

  /* ---------- Chép chính tả ---------- */
  const TEN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'], ONE = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), num = n => n < 20 ? [ONE[n]] : n < 100 ? [TEN[n / 10 | 0]].concat(n % 10 ? ONE[n % 10] : []) : n < 1000 ? [ONE[n / 100 | 0], 'hundred'].concat(n % 100 ? num(n % 100) : []) : String(n).split('').map(d => ONE[d]);
  // Chữ hoa, dấu câu, “I'm” hay “I am”, “94%” hay “ninety-four percent” đều coi như nhau
  const tok = E.tok = s => key(s).replace(/%/g, ' percent ').replace(/[-–—/]/g, ' ').replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean).flatMap(w => { const t = w.replace(/^'+|'+$/g, ''), x = D.short(t); return x ? x.toLowerCase().split(' / ')[0].replace(/don't/, 'do not').split(' ') : /^\d+$/.test(t) ? num(+t) : t ? [t] : []; }).map(w => ({ ok: 'okay', cannot: 'can not', mom: 'mom', colour: 'color', center: 'center' })[w] || w).flatMap(w => w.split(' '));
  E.hear = (want, got) => { const a = [], show = want.split(' ').map(w => { const t = tok(w), r = [a.length, a.length + t.length]; a.push(...t); return [w, r]; }), b = tok(got), hit = new Set(C.lcs(a, b).map(p => p[0])), pct = a.length ? Math.round(hit.size / a.length * 100) : 0; return { pct, extra: b.length - hit.size, words: show.map(([w, r]) => { let ok = true; for (let i = r[0]; i < r[1]; i++) if (!hit.has(i)) ok = false; return [w, ok]; }) }; };
  E.dictate = (box, list, done) => {
    let i = 0, ok = 0; const next = () => {
      if (i >= list.length) return done(ok, list.length); const x = list[i]; let tries = 0, hint = 0;
      box.innerHTML = `<div class="q-top"><p class="ask">Nghe rồi gõ lại cả câu</p>${dots(i, list.length)}</div><div class="row gap wrap center">${A.sayEn(x.en, 'Nghe')}${A.sayEn(x.en, 'Chậm', 1)}</div><label class="sr" for="dcI">Câu bạn nghe được</label><textarea id="dcI" class="en-in" lang="en" rows="2" autocapitalize="sentences" autocomplete="off" spellcheck="false" placeholder="Gõ câu bạn nghe được"></textarea><p class="small muted" id="dcH" lang="en" aria-live="polite"></p><div class="row gap wrap"><button type="button" class="btn primary" id="dcC">Kiểm tra</button><button type="button" class="btn ghost" id="dcG">Gợi ý</button><button type="button" class="btn ghost" id="dcS">Xem đáp án</button></div><div class="hx" aria-live="polite"></div>`;
      const I = $('#dcI', box), end = good => { I.disabled = true; $('#dcC', box).parentElement.remove(); $('#dcH', box).textContent = ''; if (good) { ok++; A.addXP(4, box); } $('.hx', box).innerHTML = `<div class="fb ${good ? 'ok' : 'info'}">${A.bear(good ? 'yay' : 'hi', 'sm')}<div>${E.en(x.en)} ${A.sayEn(x.en)}${E.tr(x)}</div></div><div class="stg-x"><button type="button" class="btn primary" id="bN">${i < list.length - 1 ? 'Câu tiếp' : 'Xong'} ${icon('next')}</button></div>`; const b = $('#bN', box); b.onclick = () => { i++; next(); A.enter(box, 1); }; b.focus({ preventScroll: true }); A.reveal($('.hx', box)); };
      const check = () => { if (!I.value.trim()) return I.focus(); const r = E.hear(x.en, I.value); tries++; if (r.pct === 100 && r.extra <= 0) return end(tries <= 2 && hint < 2); $('.hx', box).innerHTML = `<div class="fb bad"><div><b>Đúng ${r.words.filter(w => w[1]).length}/${r.words.length} từ.</b><p class="dc-r" lang="en">${r.words.map(w => w[1] ? `<span class="ok-t">${esc(w[0])}</span>` : `<span class="bad-t">${'_'.repeat(Math.max(2, w[0].replace(/[^\w]/g, '').length))}</span>`).join(' ')}</p>${r.extra > 0 && r.pct > 80 ? '<p class="small">Có từ thừa hoặc viết sai chính tả.</p>' : ''}</div></div>`; A.reveal($('.hx', box)); I.focus({ preventScroll: true }); };
      box.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; if (b.id === 'dcC') check(); else if (b.id === 'dcS') end(false); else if (b.id === 'dcG') { hint++; $('#dcH', box).textContent = x.en.split(' ').map(w => hint > 1 ? w.slice(0, 2) + w.slice(2).replace(/[a-z]/gi, '_') : w.charAt(0) + w.slice(1).replace(/[a-z]/gi, '_')).join(' '); } };
      I.onkeydown = ev => { if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); check(); } }; say(x.en, .9); if (matchMedia('(pointer: fine)').matches) I.focus({ preventScroll: true });
    }; next();
  };

  /* ---------- Chạy một chuỗi màn ---------- */
  E.flow = o => {
    const sp = A.spot.take(o.route); let i = sp ? sp.i : 0, ok = sp ? sp.ok : 0, all = sp ? sp.all : 0; A.focus(true); if (i >= o.screens.length) i = 0;
    view().innerHTML = `<div class="lesson-head"><a class="back" href="#${o.back[0]}">${icon('back')} ${o.back[1]}</a><div><b>${esc(o.title)}</b></div></div><span class="meter" id="bM"><i></i></span><section class="step bs" id="bS"></section>`;
    const show = () => { const box = $('#bS'); if (!box) return; $('#bM i').style.width = i / o.screens.length * 100 + '%'; box.onclick = null; box.className = 'step bs'; C.Speech.stop(); if (i >= o.screens.length) { A.spot.clear(o.route); A.focus(false); return o.end(ok, all); } if (i) A.spot.put(o.route, { i, ok, all }); o.screens[i](box, (a, b) => { ok += a || 0; all += b || 0; i++; show(); }); window.scrollTo(0, 0); A.enter(box, 1); }; show();
  };
  E.nextBtn = (box, go, t) => { box.insertAdjacentHTML('beforeend', `<div class="step-nav"><span></span><button type="button" class="btn primary" id="bN">${t || 'Tiếp'} ${icon('next')}</button></div>`); const b = $('#bN', box); b.onclick = () => go(0, 0); if (matchMedia('(pointer: fine)').matches) b.focus({ preventScroll: true }); };
  // Trang kết quả: lưu sao, điểm, rồi nút đi tiếp
  E.done = (route, k, ok, all, o) => {
    const st = E.stars(ok, all), first = !best(k); E.save(k, st); const xp = first ? 15 : 5; E.xp(xp); if (st > 1) A.party();
    view().innerHTML = `<a class="back" href="#${o.back[0]}">${icon('back')} ${o.back[1]}</a><section class="step"><div class="big-stars center-t">${'★'.repeat(st)}<span class="off">${'★'.repeat(3 - st)}</span></div>${A.finish(st > 1, o.title || `Đúng ${ok}/${all}`, (o.sub || '') + ` Bạn nhận được <b>${xp} XP</b>.`)}${o.html || ''}${A.after(route, { again: 'eAg', more: o.more || '', out: o.back[0] })}</section>`; window.scrollTo(0, 0); A.enter(view(), 1); $('#eAg').onclick = () => o.again ? o.again() : A.rerender();
  };

  /* ---------- Tổng quan ---------- */
  const nextBai = E.nextBai = () => { const lv = (A.playOf('en:test') || {}).x, from = lv && lv.lv ? LV.indexOf(lv.lv) : 0; return E.bai.find(b => LV.indexOf(b.lv) >= from && !best('bai:' + b.id)) || E.bai.find(b => !best('bai:' + b.id)); };
  const HI = () => { const h = new Date().getHours(); return h < 5 || h >= 22 ? ['Still up?', 'Vẫn thức à?'] : h < 12 ? ['Good morning!', 'Chào buổi sáng'] : h < 18 ? ['Good afternoon!', 'Chào buổi chiều'] : ['Good evening!', 'Chào buổi tối']; };
  const dayN = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  E.topicCard = t => { const seen = t.w.filter(w => has(w.en)).length, b = best('tu:' + t.id); return `<a class="topic-card" style="--c:${A.topicHue(t.id)}" href="#en-topic-${t.id}">${A.picHTML(t.pic, 'lg')}<div class="tc-body"><div class="lc-top">${A.lvl(t.lv)}${t.pro ? '<span class="tag pro">Kỹ thuật</span>' : ''}<span class="stars" aria-label="${b} sao">${'★'.repeat(b)}<span class="off">${'★'.repeat(3 - b)}</span></span></div><b>${esc(t.t)}</b><small class="muted">${t.w.length} từ · đang ôn ${seen}</small><span class="meter"><i style="width:${seen / t.w.length * 100}%"></i></span></div></a>`; };
  A.routes.en = () => {
    const work = Object.keys(S.state.play || {}).some(k => k.startsWith('en:')) || Object.keys(S.state.evocab || {}).length, nx = nextBai(), due = R.due().length, last = E.last(), on = last && last.r !== 'en-bai-' + (nx || {}).id && !(last.r.startsWith('en-bai-') && best('bai:' + last.r.slice(7))) ? last : null, hi = HI(), cap = LV.indexOf(((A.playOf('en:test') || {}).x || nx || { lv: 'A2' }).lv), P = E.mau.filter(m => LV.indexOf(m.lv) <= Math.max(1, cap)).flatMap(m => m.x), d = P[(dayN() * 37) % P.length], doneN = E.bai.filter(b => best('bai:' + b.id)).length, t = (A.playOf('en:test') || {}).x;
    const hero = work ? A.hero(nx ? 'Học tiếp nào!' : 'Bạn đã đi hết lộ trình', nx ? `Bài ${nx.no}: <b>${esc(nx.c.t)}</b>. ${esc(nx.c.goal)}.` : 'Giờ là lúc nhại theo phim, đọc song ngữ và ôn lại từ.', `${nx ? `<a class="btn sun" href="#en-bai-${nx.id}">Vào bài ${nx.no}</a>` : '<a class="btn sun" href="#en-nhai">Nhại theo</a>'}${due ? `<a class="btn glass" href="#en-review">Ôn tập (${due})</a>` : ''}${on ? `<a class="btn glass" href="#${esc(on.r)}">${esc(on.t)}</a>` : ''}`, [hi[0], hi[1]])
      : A.hero('Học tiếng Anh, ngay trong trang này', 'Nói được từ bài đầu: gặp bạn cùng lab, gọi cà phê, hỏi đường. Câu nào cũng có tiếng Việt và tiếng Trung đi kèm.', `<a class="btn sun" href="#en-bai-${E.bai[0].id}">Bắt đầu bài 1</a><a class="btn glass" href="#en-test">Tôi đã biết tiếng Anh</a>`, [hi[0], hi[1]]);
    view().innerHTML = `${hero}<div class="xp-row week" id="xpBadge">${A.weekStrip()}</div><div id="voiceNote">${A.speechNoteEn()}</div>
      <div class="duo"><section class="day-card en-day"><span class="day-i">${A.picHTML('💬') || A.picHTML('🗣️')}</span><span><small>Câu hôm nay</small>${E.en(d.en, 'big')}${E.tr(d)}<span class="row gap">${A.sayEn(d.en, 'Nghe')}${A.sayEn(d.en, 'Chậm', 1)}</span></span></section>
        <a class="day-card" href="#en-test"><span class="day-i">${A.picHTML('🎯')}</span><span><b>${t ? `Khoảng ${t.n.toLocaleString('vi-VN')} từ` : 'Bạn biết bao nhiêu từ?'}</b><small>${t ? 'Vốn từ tiếng Anh của bạn lần đo gần nhất. Chạm để đo lại.' : 'Ba phút, ra con số ước tính và cấp nên học.'}</small></span>${icon('next')}</a></div>
      ${A.shortcuts(['en-canh', 'en-am', 'en-nghe', 'en-dau', 'en-topics', 'en-mau', 'en-pro', 'en-nhai', 'en-doc', 'en-notes', 'en-review', 'en-path'])}
      <section class="block"><div class="row gap wrap between"><h2>Lộ trình</h2><a class="btn sm" href="#en-path">${doneN}/${E.bai.length} bài, mở bản đồ</a></div><div class="lvl-row">${LV.map(lv => { const l = E.bai.filter(b => b.lv === lv), n = l.filter(b => best('bai:' + b.id)).length; return `<a class="lvl-card l-${lv}${n === l.length ? ' full' : ''}" href="#en-path"><span class="stn"><b>${lv}</b></span><b>${LVN[lv]}</b><small>${n}/${l.length} bài</small><span class="meter"><i style="width:${n / l.length * 100}%"></i></span></a>`; }).join('')}</div></section>
      <section class="panel en-two"><h2>Học một thứ tiếng bằng thứ tiếng kia</h2><p>Câu tiếng Anh nào ở đây cũng có câu tiếng Trung cùng nghĩa, và bên tiếng Hoa thì ngược lại. Chọn bạn muốn dịch ra tiếng nào:</p><div class="segc" role="group" aria-label="Dịch ra" id="eTm"></div><p class="small muted" id="eTn"></p></section>
      <section class="block"><div class="row gap wrap between"><h2>Từ vựng có hình</h2><a class="btn sm" href="#en-topics">Tất cả ${E.topics.length} chủ đề</a></div><div class="topic-grid2 four">${E.topics.filter(x => !x.pro).sort((a, b) => best('tu:' + a.id) - best('tu:' + b.id)).slice(0, 4).map(E.topicCard).join('')}</div></section>`;
    const NOTE = { vx: 'Hiện cả hai dòng dưới mỗi câu.', vi: 'Chỉ hiện tiếng Việt.', x: 'Học tiếng Anh qua tiếng Trung: chỉ hiện dòng tiếng Trung, câu hỏi cũng hỏi bằng tiếng Trung.', off: 'Đang ẩn bản dịch. Chạm vào dòng mờ để xem.' };
    const paint = () => { const c = A.trMode(), m = $('#eTm'); if (!m) { A.onTrMode = null; return; } m.innerHTML = A.trOpts().map(x => `<button type="button" data-tm="${x[0]}" class="${x[0] === c ? 'on' : ''}" aria-pressed="${x[0] === c}">${x[1]}</button>`).join(''); $('#eTn').textContent = NOTE[c]; }; paint(); A.onTrMode = paint;
    view().onclick = ev => { const b = ev.target.closest('#eTm [data-tm]'); if (b) A.trMode(b.dataset.tm); };
  };

  /* ---------- Lộ trình ---------- */
  A.routes['en-path'] = () => {
    const nx = nextBai();
    view().innerHTML = `<h1>Lộ trình tiếng Anh</h1><p class="lead">${E.bai.length} bài, mỗi bài là một tình huống có thật: tám từ khóa, vài mẫu câu, rồi tới lượt bạn đáp lời. Mỗi bài khoảng 10 phút, học bài nào trước cũng được.</p><div class="row gap wrap">${nx ? `<a class="btn primary" href="#en-bai-${nx.id}">Vào bài ${nx.no}: ${esc(nx.c.t)}</a>` : ''}<a class="btn" href="#en-test">Đo vốn từ, chọn cấp</a></div>
      ${LV.map(lv => { const l = E.bai.filter(b => b.lv === lv); return `<section class="level l-${lv}"><div class="level-head">${A.lvl(lv, 1)}<div><h2>${LVN[lv]}</h2><p class="muted small">${l.filter(b => best('bai:' + b.id)).length}/${l.length} bài đã xong</p></div></div><div class="lesson-list metro">${l.map(b => { const st = best('bai:' + b.id), here = b === nx; return `<a class="lesson-card l-${lv}${st ? ' done' : ''}${here ? ' here' : ''}" href="#en-bai-${b.id}"><span class="stn"><b>${lv}</b><i>${String(b.no).padStart(2, '0')}</i></span><div class="lc-top">${here ? '<span class="tag here-t">Bài kế tiếp</span>' : ''}${st ? `<span class="tag ok">Đã xong</span> ${A.stars3(st)}` : ''}</div><h3>${esc(b.c.t)}</h3><p class="small muted">${esc(b.c.goal)}</p><div class="lc-s">${b.m.slice(0, 3).map(m => `<span class="chip mini" lang="en">${esc(m.p.replace(/ \+ .*/, '…'))}</span>`).join('')}</div></a>`; }).join('')}</div></section>`; }).join('')}
      <p class="muted small">Cấp A1 đến C1 xếp theo độ khó ước lượng, không phải điểm thi.</p>`;
  };

  /* ---------- Một bài ---------- */
  const WHO = E.WHO = { chao: 'Kevin', cafe: 'Người bán', duong: 'Người đi đường', an: 'Phục vụ', tan: 'Kevin', sanbay: 'Nhân viên', ksan: 'Lễ tân', bacsi: 'Bác sĩ', hen: 'Giáo sư', baocao: 'Giáo sư', muon: 'Bạn cùng lab', muahang: 'Người bán', hoponline: 'Trưởng nhóm', thuenha: 'Chủ nhà', hoinghi: 'Người hỏi', phongvan: 'Người phỏng vấn', batdong: 'Đồng nghiệp', khieunai: 'Amy', hoan: 'Quản lý', phanbien: 'Giáo sư', tranluan: 'Quản lý', quanao: 'Người bán', sothich: 'Mei', taxi: 'Tài xế', giaolao: 'Laura', poster: 'Người xem', goloi: 'Bạn cùng lab', tragia: 'Nhà cung cấp' };
  E.bub = (c, x, o) => `<div class="bub ${x.me ? 'y' : 'n'}${(o || {}).cls ? ' ' + o.cls : ''}" ${(o || {}).i !== undefined ? `data-li="${o.i}"` : ''}><p class="who"><b>${x.me ? 'Bạn' : WHO[c.id] || 'Họ'}</b></p><div class="bub-z">${E.en(x.en)} ${A.sayEn(x.en)}</div>${E.tr(x)}</div>`;
  E.mauCard = m => `<article class="panel flat mau-c" data-lv="${m.lv}"><div class="row gap wrap between"><h3 lang="en" class="no-tap">${esc(m.p)}</h3>${A.lvl(m.lv)}</div><div class="tr"><span class="t1"><b>${esc(m.vi)}</b></span><span class="t2">${zhs(m.zh)}</span></div>${m.x.map(x => E.row(x)).join('')}<p class="memo small">${E.vx(m.note)}</p></article>`;
  const stage = (c, mood) => `<div class="stg-p">${A.scene(c.scene)}<div class="stg-b">${A.bear(mood || 'tea')}</div><div class="stg-n">${A.npc(c.npc)}</div></div>`;
  // Đóng vai: họ nói, bạn chọn câu đáp
  E.role = (box, c, done) => {
    const ys = c.l.map((x, i) => x.me ? i : -1).filter(i => i >= 0), turns = ys.filter((i, n) => !(n && ys[n - 1] === i - 1)).slice(0, 8); let t = 0, ok = 0;
    box.innerHTML = `${stage(c, 'hi')}<div class="hook-l" id="roL" aria-live="polite"></div><div class="hook-q" id="roQ"></div>`; const L = $('#roL', box), Q = $('#roQ', box); let from = 0;
    const step = async () => {
      if (t >= turns.length) { const rest = c.l.slice(from); rest.forEach((x, k) => L.insertAdjacentHTML('beforeend', E.bub(c, x))); if (rest.length && !rest[0].me) say(rest[0].en, 0, 1); Q.innerHTML = `<div class="stg-x"><button type="button" class="btn primary" id="bN">Xong ${icon('next')}</button></div>`; $('#bN', Q).onclick = () => done(ok, turns.length); A.reveal(Q); return; }
      const at = turns[t], before = c.l.slice(from, at); before.forEach(x => L.insertAdjacentHTML('beforeend', E.bub(c, x))); if (before.length) { A.enter(L.lastElementChild, 0); A.reveal(L.lastElementChild); }
      const right = c.l[at], no = C.shuffle(ys.filter(i => i !== at && Math.abs(i - at) > 1).map(i => c.l[i])).slice(0, 2), ops = C.shuffle([right].concat(no)); let first = true;
      Q.innerHTML = `<p class="ask">${at ? 'Bạn đáp thế nào?' : 'Bạn mở lời thế nào?'} <span class="muted small">${t + 1}/${turns.length}</span></p><div class="picks">${ops.map((x, n) => `<button type="button" class="pk" data-n="${n}"><span class="pk-s" lang="en">${esc(x.en)}</span></button>`).join('')}</div>`; A.hold(); A.reveal(Q);
      Q.onclick = ev => { const b = ev.target.closest('.pk'); if (!b || b.disabled) return; if (ops[+b.dataset.n] !== right) { first = false; b.classList.add('no'); b.disabled = true; return; } Q.onclick = null; if (first) { ok++; A.addXP(2, b); } L.insertAdjacentHTML('beforeend', E.bub(c, right)); A.enter(L.lastElementChild, 1); from = at + 1; t++; Q.innerHTML = ''; say(right.en).then(() => { if (box.isConnected) setTimeout(step, 250); }); };
      if (before.length) for (const x of before) { if (!await say(x.en, 0, 1)) break; }
    }; step();
  };
  const screens = b => {
    const c = b.c, listen = (box, go) => {
      box.innerHTML = `<div class="hook">${stage(c)}<div class="hook-c"><h2>${esc(c.t)} <small class="muted" lang="en">${esc(c.en)}</small></h2><p>${esc(c.goal)}.</p><p class="muted small">Nghe cả đoạn một lần trước. Chưa hiểu hết cũng không sao, lát nữa học từng phần.</p><div class="row gap wrap"><button type="button" class="btn primary" id="hA">${icon('play')} Nghe cả đoạn</button><button type="button" class="btn" id="hT">Xem chữ</button></div><div id="hL" hidden>${c.l.map((x, i) => E.bub(c, x, { i })).join('')}</div></div></div>`;
      $('#hA', box).onclick = ev => E.playAll(c.l, k => { $$('.bub.now', box).forEach(x => x.classList.remove('now')); const e = $(`[data-li="${k}"]`, box); if (e) e.classList.add('now'); }, ev.currentTarget); $('#hT', box).onclick = ev => { const l = $('#hL', box); l.hidden = !l.hidden; ev.currentTarget.textContent = l.hidden ? 'Xem chữ' : 'Ẩn chữ'; }; E.nextBtn(box, go, 'Học từ khóa');
    };
    const mau = l => (box, go) => { box.innerHTML = `<h2>Mẫu câu dùng được ngay</h2>${l.map(E.mauCard).join('')}`; E.nextBtn(box, go); }, h = Math.ceil(b.m.length / 2), m1 = b.m.slice(0, h), m2 = b.m.slice(h), short = l => l.map(m => m.x[0].en.split(' ').length <= 12 ? m.x[0] : m.x[1]);
    return [listen,
      (box, go) => { c.w.forEach(w => E.add(w.en)); S.save(); box.innerHTML = `<h2>Tám từ khóa</h2><p class="muted small">Đã đưa vào thẻ ôn. Từ nào biết rồi thì bấm “Đã thuộc rồi”.</p><div class="vocab-grid">${c.w.map(E.card).join('')}</div>`; E.nextBtn(box, go, 'Kiểm tra nhanh'); },
      (box, go) => A.quickQuiz(box, E.wordQs(c.w, c.w.concat(E.canh.filter(x => x !== c && x.lv === c.lv).flatMap(x => x.w)), ['ear', 'me', 'em'], 6), go),
      mau(m1), (box, go) => E.orders(box, short(m1), false, go)].concat(m2.length ? [mau(m2)] : [], [(box, go) => A.quickQuiz(box, b.m.map(E.cloze), go),
      (box, go) => E.orders(box, C.shuffle(c.l.filter(x => { const n = x.en.split(' ').length; return n > 3 && n < 12; })).slice(0, 2), true, go),
      (box, go) => E.role(box, c, go)]);
  };
  // Đọc lần lượt: bấm lần nữa là dừng
  let run = 0; E.playAll = async (l, on, btn) => {
    if (btn && btn.dataset.on) { run++; C.Speech.stop(); return; } const me = ++run, old = btn && btn.innerHTML; if (btn) { btn.dataset.on = '1'; btn.innerHTML = 'Dừng'; }
    for (let k = 0; k < l.length; k++) { if (on) on(k); if (!await say(l[k].en, 0, l[k].me ? 0 : 1) || me !== run) break; await new Promise(r => setTimeout(r, 220)); if (me !== run) break; } if (on) on(-1); if (btn) { delete btn.dataset.on; btn.innerHTML = old; }
  };
  A.routes['en-bai-x'] = id => {
    const b = E.bai.find(x => x.id === id); if (!b) return A.go('en-path'); E.setLast('en-bai-' + id, `Bài ${b.no}: ${b.c.t}`);
    E.flow({ route: 'en-bai-' + id, title: `Bài ${b.no}: ${b.c.t}`, back: ['en-path', 'Lộ trình'], screens: screens(b), end: (ok, all) => E.done('en-bai-' + id, 'bai:' + id, ok, all, { back: ['en-path', 'Lộ trình'], title: `Xong bài ${b.no}, đúng ${ok}/${all}`, html: `<h3>Đáng nhớ trong bài</h3><ul class="en-n">${b.c.n.map(n => `<li>${E.vx(n)}</li>`).join('')}</ul>`, more: `<a class="btn" href="#en-noi-${id}">${icon('mic')} Luyện nói câu của bài</a><a class="btn" href="#en-canh-${id}">Xem lại hội thoại</a>` }) });
  };

  /* ---------- Từ điển ---------- */
  /* Cụm từ của bài học (rush hour, traffic light, in a nutshell…) không có trong từ điển lớn: tìm thêm ở đó, cả tiếng Anh, Việt, Trung */
  const flat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  E.ownFind = (q0, have) => {
    const q = q0.toLowerCase().replace(/’/g, "'").trim().replace(/\s+/g, ' '), o = []; if (q.length < (/[㐀-鿿]/.test(q) ? 1 : 2)) return o; const han = /[㐀-鿿]/.test(q), tone = /[à-ỹăâđêôơư]/i.test(q);
    const at = (t, k) => { let s = 0; for (const x of t) { if (x === k) return 4; if (x.startsWith(k + ' ') || (han && x.startsWith(k))) s = 3; else if (!s && (han ? x.includes(k) : (' ' + x + ' ').includes(' ' + k + ' '))) s = 2; } return s; };
    OWN.forEach((x, k) => { if (have.has(k)) return; const vi = x.vi.toLowerCase().split(/[;,]/).map(y => y.trim()); let s = han ? at(x.zh.split(/[、；]/), q) : tone ? at(vi, q) : Math.max(at([k], q), k.startsWith(q) && q.length > 2 ? 3 : 0, at(vi.map(flat), q)); if (s) o.push([s, x]); });
    return o.sort((a, c) => c[0] - a[0] || a[1].en.length - c[1].en.length).slice(0, 10).map(x => x[1]);
  };
  const HIS = 'hn-en-tra', his = () => { try { return JSON.parse(C.local.get(HIS)) || []; } catch (e) { return []; } }, remember = w => { const l = [w].concat(his().filter(x => x !== w)).slice(0, 14); C.local.set(HIS, JSON.stringify(l)); };
  const drow = r => `<a class="drow en-d" href="#en-w-${encodeURIComponent(r.en)}"><span class="d-mid"><b lang="en">${esc(r.en)}</b>${E.ipa(r.ipa)}</span><span class="d-vi">${esc(E.brief(r.vi, 3))}${r.zh ? `<span class="t2" lang="zh-Hant-TW">${esc(E.brief(r.zh, 3))}</span>` : ''}</span>${has(r.en) ? '<span class="tag ok">Đang ôn</span>' : ''}</a>`;
  A.routes['en-dict'] = A.routes['en-dict-x'] = q0 => {
    let q = ''; try { q = decodeURIComponent(q0 || ''); } catch (e) { q = q0; }
    view().innerHTML = `<div class="dict-head"><h1>Từ điển Anh – Việt – Trung</h1></div><form class="dsearch" id="eF" role="search"><label class="sr" for="eq">Từ cần tra</label><input id="eq" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ tiếng Anh, tiếng Việt hoặc 中文" value="${esc(q)}"><button class="btn primary" type="submit">Tra</button></form><div id="eR"></div>`;
    const I = $('#eq'), box = $('#eR'); let t = 0, last = null;
    const home = () => { const h = his(), due = E.pool()[(dayN() * 53 + 11) % E.pool().length]; box.innerHTML = `${h.length ? `<section class="block"><h2>Vừa tra</h2><div class="chips">${h.map(w => `<a class="chip-btn" lang="en" href="#en-w-${encodeURIComponent(w)}">${esc(w)}</a>`).join('')}</div></section>` : ''}<section class="panel"><h2>Tra được những gì?</h2><ul class="en-n"><li>Từ tiếng Anh ở mọi dạng: <a href="#en-dict-went">went</a>, <a href="#en-dict-studies">studies</a>, <a href="#en-dict-won't">won't</a></li><li>Nghĩa tiếng Việt, có dấu hay không dấu: <a href="#en-dict-${encodeURIComponent('hiệu suất')}">hiệu suất</a>, <a href="#en-dict-dien%20tro">dien tro</a></li><li>Chữ Hán: <a href="#en-dict-${encodeURIComponent('電容')}" lang="zh-Hant-TW">電容</a></li></ul><p class="muted small">Ở mọi trang, chạm vào một từ tiếng Anh trong câu là thẻ nghĩa hiện ra, không phải rời bài đang học.</p></section>${E.row(due)}`; };
    const show = () => {
      const v = I.value.trim(); if (!v) { last = ''; return home(); } const key2 = v + '|' + D.W.length; if (last === key2) return; last = key2; if (!D.ready) { box.innerHTML = '<p class="muted">Đang mở từ điển Anh…</p>'; return; } const r = D.search(v), oh = !r.hit && OWN.get(key(v)), have = new Set([r.hit || oh].concat(r.back.slice(0, 6), r.en.slice(0, 6)).filter(Boolean).map(x => key(x.en))), own1 = E.ownFind(v, have), inS = !r.hit && !oh && /^[a-z' -]+ [a-z' -]+$/i.test(v) ? E.examples(v, 6) : [], none = !r.hit && !oh && !own1.length && !inS.length;
      const more = D.full ? '' : '<p class="small muted">Từ điển còn đang tải, từ hiếm sẽ hiện thêm sau vài giây.</p>';
      box.innerHTML = (oh ? `<section class="panel ew">${body(oh.en)}<p class="small"><a href="#en-w-${encodeURIComponent(oh.en)}">Mở trang của từ này</a></p></section>` : r.hit ? `<section class="panel ew">${body(v.toLowerCase() === key(r.hit.en) ? r.hit.en : v)}<p class="small"><a href="#en-w-${encodeURIComponent(r.hit.en)}">Mở trang của từ này</a></p></section>` : D.short(v) ? `<section class="panel ew">${body(v)}</section>` : '')
        + (own1.length ? `<section class="block"><h2>Trong bài học</h2><div class="dlist">${own1.map(drow).join('')}</div></section>` : '') + (inS.length ? `<section class="block"><h2>Trong câu</h2>${inS.map(x => E.row(x)).join('')}</section>` : '')
        + (r.back.length && !(r.hit && r.en.length > 5) ? `<section class="block"><h2>Theo nghĩa “${esc(v)}”</h2><div class="dlist">${r.back.map(drow).join('')}</div></section>` : '') + (r.en.length ? `<section class="block"><h2>Bắt đầu bằng “${esc(v)}”</h2><div class="dlist">${r.en.slice(0, 25).map(drow).join('')}</div></section>` : '') + (r.like.length && none ? `<section class="block"><h2>Có phải bạn muốn tra</h2><div class="dlist">${r.like.map(drow).join('')}</div></section>` : '')
        + (none && !r.back.length && !r.en.length && !r.like.length && !D.short(v) ? `<div class="notice">Không thấy “${esc(v)}”. ${/\s/.test(v) ? 'Thử tra từng từ một.' : 'Thử kiểm tra lại chính tả.'}${/[㐀-鿿]/.test(v) ? ` <a href="${zhHref(v)}">Tra trong từ điển tiếng Hoa</a>` : ''}</div>` : '') + more; A.ease(box);
    };
    I.oninput = () => { clearTimeout(t); t = setTimeout(show, 110); }; $('#eF').onsubmit = ev => { ev.preventDefault(); show(); const r = D.ready && I.value.trim() && D.search(I.value.trim()); if (r && r.hit) remember(r.hit.en); if (matchMedia('(pointer: coarse)').matches) I.blur(); };
    show(); if (q) { const r = D.ready && D.search(q); if (r && r.hit) remember(r.hit.en); } D.load().then(() => { if (box.isConnected) show(); D.whole().then(() => { if (box.isConnected && I.value.trim()) show(); }, () => { }); }, () => { if (box.isConnected) box.innerHTML = `<div class="notice warn">${esc(D.error)}</div>`; }); if (!q && matchMedia('(pointer: fine)').matches) I.focus({ preventScroll: true });
  };
  A.routes['en-w-x'] = w0 => {
    let w = w0; try { w = decodeURIComponent(w0); } catch (e) { /* giữ nguyên */ } const draw = () => { view().innerHTML = `<a class="back" href="#en-dict">${icon('back')} Từ điển Anh</a><section class="panel ew full"><h1 class="sr">${esc(w)}</h1>${body(w, true)}</section>${fam(w)}`; A.ease(view()); }, here = location.hash;
    const fam = x => { const d = D.ready && D.find(x); if (!d) return ''; const k = key(d.en), stem = k.length > 5 ? k.slice(0, Math.max(5, Math.ceil(k.length * .7))) : k, l = []; for (let i = 0; i < D.W.length && l.length < 8; i++) { const z = D.W[i].toLowerCase(); if (z !== k && z.startsWith(stem) && Math.abs(z.length - k.length) < 6) l.push({ i, en: D.W[i], ipa: D.I[i], vi: D.V[i], zh: D.Z[i] }); } return l.length ? `<section class="block"><h2>Từ cùng gốc, gần giống</h2><div class="dlist">${l.map(drow).join('')}</div></section>` : ''; };
    draw(); remember(E.info(w).en); if (!D.full) { if (!OWN.has(key(w)) && !(D.ready && D.find(w))) $('.ew').innerHTML = '<p class="muted">Đang mở từ điển Anh…</p>'; const again2 = () => { if (location.hash === here) { draw(); remember(E.info(w).en); } }; D.load().then(() => { if (D.find(w)) again2(); D.whole().then(again2, () => { }); }, () => { if (location.hash === here && !OWN.has(key(w))) $('.ew').innerHTML = `<p>${esc(D.error)}</p>`; }); }
  };
})();

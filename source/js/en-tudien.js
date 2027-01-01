/* Từ điển Anh – Việt – Trung: tải data/anh-3.txt (tools/anh.py), tra xuôi (tiếng Anh, mọi dạng chia) và tra ngược (tiếng Việt có dấu hay không dấu, tiếng Trung).
   Tệp xếp theo độ thông dụng, nên đọc được SOON từ đầu là tra được ngay, phần sau đọc tiếp phía sau. */
(function () {
  'use strict';
  const C = window.Core, E = window.En = window.En || {}, FILE = 'data/anh-3.txt', SOON = 4000, TOTAL = 25716; /* số từ trong tệp, tests/anh.py kiểm */
  const D = E.dict = { W: [], I: [], V: [], Z: [], R: [], F: [], at: new Map(), form: new Map(), ready: false, full: false, error: '' };
  const tick = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); });
  let whole = null, lines = 0, wait = [];
  const open1 = () => { D.ready = true; wait.splice(0).forEach(f => f()); };
  async function read() {
    const t00 = performance.now(), r = await fetch(FILE); if (!r.ok) throw new Error('HTTP ' + r.status); const skip = lines; let n = 0;
    const feed = async txt => {
      let p = 0, t0 = performance.now();
      while (p < txt.length) {
        let e = txt.indexOf('\n', p); if (e < 0) e = txt.length;
        if (n++ >= skip) {
          if (e > p && txt.charCodeAt(p) !== 35) {
            const c = txt.slice(p, e).split('\t'), i = D.W.length, k = c[0].toLowerCase(); D.W.push(c[0]); D.I.push(c[1]); D.V.push(c[2]); D.Z.push(c[3]); D.R.push(+c[4] || 0); D.F.push(c[5] || '');
            if (!D.at.has(k)) D.at.set(k, i); if (c[5]) c[5].split(',').forEach(f => { f = f.toLowerCase(); if (!D.form.has(f)) D.form.set(f, i); });
          }
          lines = n;
        }
        p = e + 1; if (!(n & 127) && performance.now() - t0 > 12) { await tick(); t0 = performance.now(); }
      }
    };
    if (r.body && r.body.getReader && window.TextDecoder) {
      const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
      for (;;) {
        const { done, value } = await rd.read(); buf += done ? dec.decode() : dec.decode(value, { stream: true }); const cut = done ? buf.length : buf.lastIndexOf('\n') + 1;
        if (cut) { await feed(buf.slice(0, cut)); buf = buf.slice(cut); } if (done) break; if (!D.ready && D.W.length >= SOON && performance.now() - t00 > 400) open1();
      }
    } else await feed(await r.text());
    if (D.W.length < TOTAL - 50) { try { await (await caches.open('hn-data-v1')).delete(FILE); } catch (e) { /* không có bộ nhớ đệm */ } throw new Error('tải chưa trọn'); }
    D.full = true; VI = null; if (!D.ready) open1();
  }
  D.whole = () => D.full ? Promise.resolve() : whole || (whole = read().then(() => { D.error = ''; }, e => { D.error = navigator.onLine === false ? 'Đang không có mạng và từ điển Anh chưa được tải về máy này.' : 'Không tải được từ điển Anh (' + e.message + ').'; whole = null; throw e; }));
  D.load = () => D.ready ? Promise.resolve() : new Promise((ok, no) => { wait.push(ok); D.whole().then(ok, no); });

  /* ---------- Tra một từ: nhận cả dạng chia, viết tắt ---------- */
  const SHORT = { "i'm": 'I am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is / he has', "she's": 'she is / she has', "it's": 'it is / it has', "that's": 'that is', "there's": 'there is', "what's": 'what is', "where's": 'where is', "who's": 'who is', "how's": 'how is', "here's": 'here is', "let's": 'let us', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "can't": 'can not', "couldn't": 'could not', "won't": 'will not', "wouldn't": 'would not', "shouldn't": 'should not', "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not', "i've": 'I have', "you've": 'you have', "we've": 'we have', "they've": 'they have', "i'd": 'I would / I had', "you'd": 'you would / you had', "we'd": 'we would / we had', "i'll": 'I will', "you'll": 'you will', "we'll": 'we will', "they'll": 'they will', "that'll": 'that will', "it'll": 'it will', gonna: 'going to', wanna: 'want to', gotta: 'got to', hafta: 'have to', lemme: 'let me', gimme: 'give me', kinda: 'kind of', lotta: 'lot of', dunno: "don't know", shoulda: 'should have', whatcha: 'what are you', didja: 'did you', outta: 'out of' };
  D.short = w => SHORT[w.toLowerCase().replace(/’/g, "'")] || '';
  const row = (i, via) => ({ i, en: D.W[i], ipa: D.I[i], vi: D.V[i], zh: D.Z[i], rank: D.R[i], forms: D.F[i], via: via || '' });
  // dạng chia mà tệp không ghi: bỏ đuôi rồi thử lại
  const cut = k => [[/ies$/, 'y'], [/(s|x|z|ch|sh|o)es$/, '$1'], [/s$/, ''], [/ied$/, 'y'], [/ed$/, 'e'], [/ed$/, ''], [/([b-df-hj-np-tv-z])\1(ed|ing|er|est)$/, '$1'], [/ing$/, ''], [/ing$/, 'e'], [/ily$/, 'y'], [/ly$/, ''], [/iest$|ier$/, 'y'], [/er$|est$/, ''], [/er$|est$/, 'e']].map(x => x[0].test(k) ? k.replace(x[0], x[1]) : '').filter(x => x.length > 1);
  D.find = w => {
    const k = String(w || '').toLowerCase().replace(/’/g, "'").trim(); if (!k) return null; if (D.at.has(k)) { const r = row(D.at.get(k)), b = D.form.get(k); if (b !== undefined && b !== r.i) r.base = D.W[b]; return r; } if (D.form.has(k)) return row(D.form.get(k), w);
    const b = k.replace(/'s$|s'$/, ''); if (b !== k && (D.at.has(b) || D.form.has(b))) return row(D.at.has(b) ? D.at.get(b) : D.form.get(b), w);
    for (const x of cut(k)) if (D.at.has(x)) return row(D.at.get(x), w); return null;
  };

  /* ---------- Tìm ---------- */
  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); let VI = null;
  const bare = t => t.replace(/(^| \/ )[a-z]+\. /g, '$1').replace(/ \/ /g, '; '), TONE = /[à-ỹăâđêôơư]/i;
  const near = (a, b, max) => { if (Math.abs(a.length - b.length) > max) return 9; let p = Array.from({ length: b.length + 1 }, (x, j) => j); for (let i = 1; i <= a.length; i++) { const q = [i]; let lo = i; for (let j = 1; j <= b.length; j++) { q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); lo = Math.min(lo, q[j]); } if (lo > max) return 9; p = q; } return p[b.length]; };
  // → { hit: đúng từ đó, en: từ bắt đầu như vậy, back: tra ngược từ nghĩa, like: có thể bạn muốn gõ }
  D.search = (q0, n) => {
    const q = String(q0 || '').trim().replace(/\s+/g, ' '), o = { hit: null, en: [], back: [], like: [] }; n = n || 40; if (!q) return o;
    if (/[㐀-鿿]/.test(q)) { const z = []; for (let i = 0; i < D.Z.length; i++) if (D.Z[i].includes(q)) { const p = bare(D.Z[i]).split(/[、；;,，]/).map(x => x.trim()); z.push([p[0] === q ? 0 : p.includes(q) ? 1 : p.some(x => x.startsWith(q)) ? 2 : 3, i]); } o.back = z.sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, n).map(x => row(x[1])); return o; }
    const k = q.toLowerCase().replace(/’/g, "'");
    if (!TONE.test(k)) { o.hit = D.find(k); for (let i = 0; i < D.W.length && o.en.length < n; i++) if (D.W[i].toLowerCase().startsWith(k) && !(o.hit && o.hit.i === i)) o.en.push(row(i)); }
    // tra ngược tiếng Việt: gõ có dấu thì so đúng dấu, gõ không dấu thì bỏ dấu cả hai bên
    const tone = TONE.test(k); if (tone || !o.hit || k.includes(' ')) { if (!tone && !VI) VI = D.V.map(fold); const src = tone ? D.V : VI, f = tone ? k : fold(k), z = []; for (let i = 0; i < src.length; i++) { const t = tone ? src[i].toLowerCase() : src[i], at = t.indexOf(f); if (at < 0) continue; const p = bare(t).split(/[;,]/).map(x => x.trim()); const s = p[0] === f ? 0 : p.includes(f) ? 1 : p.some(x => x.startsWith(f + ' ')) ? 3 : new RegExp('(^|[^a-zà-ỹđ])' + f.replace(/[^a-zà-ỹđ ]/g, '.') + '($|[^a-zà-ỹđ])').test(t) ? 4 : 9; if (s < 9) z.push([s * 4000 + i, i]); } o.back = z.sort((a, b) => a[0] - b[0]).slice(0, n).map(x => row(x[1])); }
    if (!o.hit && !o.en.length && !o.back.length && k.length > 3) { const z = []; for (let i = 0; i < Math.min(18000, D.W.length); i++) { const w = D.W[i].toLowerCase(); if (w[0] !== k[0] && w[1] !== k[1]) continue; const d = near(k, w, 2); if (d < 3) z.push([d * 20000 + i, i]); } o.like = z.sort((a, b) => a[0] - b[0]).slice(0, 8).map(x => row(x[1])); }
    return o;
  };
  // Nghĩa ngắn để đặt vào đáp án, thẻ nhỏ: bỏ nhãn từ loại, lấy một hai nghĩa đầu, không cắt giữa ngoặc
  E.brief = (t, n) => { const p = bare(String(t || '').split(' / ')[0]).split(/[;、](?![^(（]*[)）])/).map(x => x.trim()).filter(Boolean); return p.slice(0, n || 2).join(/[㐀-鿿]/.test(t || '') ? '、' : '; '); };
})();

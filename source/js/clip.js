/* Tiếng thu sẵn cho khu Ngoài đời và tiếng ồn nền.
   - Mỗi nhóm một tệp data/doi/<nhóm>-<bản>.mp3 (nhiều đoạn mp3 nối nhau), mục lục ở window.DOI_CLIPS (js/data-doi-clips.js, do máy dựng tạo).
   - Không có tệp hoặc mất mạng thì đọc bằng giọng của máy.
   - Tiếng ồn (quán, đường, xe, lab, điện thoại rè) được tạo tại chỗ bằng Web Audio, không tải gì. */
(function () {
  'use strict';
  const C = window.Core, A = window.App, IDX = window.DOI_CLIPS || { v: 0, c: {} };
  // Khóa của một câu: vai + chữ. Python tính y hệt khi thu.
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h.toString(36); };
  const plain = s => String(s).replace(/\{([^|}]+)\|[^}]+\}/g, '$1');
  // Giọng máy không biết đọc dính chữ: thay bằng chữ đồng âm
  const SAME = { 'jiàng': '醬', 'jiàng zi': '醬子', 'niàng': '釀', 'biào': '鰾', 'zào': '造', 'zè sì': '仄四', 'zè': '仄', 'sì': '四', 'cī': '疵', 'zī': '資', 'sī': '斯', 'sàng': '喪', 'suō': '縮', 'zàn': '贊', 'zōng sān': '宗三', 'sēng': '僧', 'sū': '蘇' };
  const spoken = s => String(s).replace(/\{([^|}]+)\|([^}]+)\}/g, (m, z, p) => SAME[p] || z);
  const packs = {}; let cur = null, seq = 0;

  /* iPhone chỉ cho phát tiếng từ thẻ audio đã từng được chạm mở. Nên cả trang dùng chung hai thẻ (thường, và qua bộ lọc điện thoại),
     mở khóa bằng một đoạn im lặng ở lần chạm đầu tiên; về sau đổi nguồn rồi phát lúc nào cũng được. */
  const HUSH = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  const box = [new Audio(), new Audio()]; let wired = false, open = false;
  const unlock = () => { if (open) return; open = true; box.forEach(a => { if (a.src) return; a.src = HUSH; const p = a.play(); if (p) p.catch(() => { }); }); };
  ['click', 'touchend', 'keydown'].forEach(e => document.addEventListener(e, unlock, { capture: true, passive: true }));
  function line(phone) { // thẻ cho tiếng điện thoại đi qua bộ lọc cắt trầm, cắt cao
    if (!phone) return box[0]; if (!wired) try { const x = ctx(), hi = x.createBiquadFilter(), lo = x.createBiquadFilter(), g = x.createGain(); hi.type = 'highpass'; hi.frequency.value = 420; lo.type = 'lowpass'; lo.frequency.value = 2900; g.gain.value = 1.5; x.createMediaElementSource(box[1]).connect(hi).connect(lo).connect(g).connect(x.destination); wired = true; } catch (e) { return box[0]; } else ctx();
    return box[1];
  }
  // Phát một địa chỉ âm thanh bằng thẻ dùng chung. Trả về true nếu hết bài, false nếu bị ngắt
  function run(url, rate, phone, free) {
    return new Promise(res => {
      const a = line(phone); let done = false; const end = ok => { if (done) return; done = true; if (cur === end) cur = null; a.onended = a.onerror = null; try { a.pause(); } catch (e) { /* chưa phát */ } if (free) URL.revokeObjectURL(url); res(ok); };
      cur = end; a.src = url; a.preservesPitch = a.webkitPreservesPitch = true; a.playbackRate = rate; a.onended = () => end(true); a.onerror = () => end(false); const p = a.play(); if (p) p.catch(() => end(false));
    });
  }
  const pack = g => packs[g] || (packs[g] = fetch(`data/doi/${g}-${IDX.v}.mp3`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(e => { delete packs[g]; throw e; }));
  const clip = A.clip = {
    key: (role, s) => hash(role + '|' + s), plain, spoken,
    has: k => !!IDX.c[k], groups: () => Array.from(new Set(Object.values(IDX.c).map(x => x[0]))), file: g => `doi/${g}-${IDX.v}.mp3`,
    load(g) { return this.groups().includes(g) ? pack(g).catch(() => null) : Promise.resolve(null); },
    halt() { seq++; const c = cur; cur = null; if (c) c(false); },
    // Phát bản ghi của người học trên cùng thẻ đã mở khóa
    url(u) { C.Speech.stop(); return run(u, 1, false, false); },
    /* o: { rate, real: nói nhanh như ngoài đời, phone: tiếng điện thoại }. Trả về true nếu phát hết, false nếu bị ngắt, null nếu máy không phát được tiếng nào */
    async play(k, text, o) {
      o = o || {}; C.Speech.stop(); const it = IDX.c[k], me = seq; let b = null;
      if (it) try { b = await pack(it[0]); } catch (e) { /* mất mạng: dùng giọng máy */ }
      if (me !== seq) return false; // trong lúc tải đã rời trang hoặc bấm câu khác
      const tts = () => C.Speech.available() ? C.Speech.speak(spoken(text), (o.rate || 1) * (o.real ? 1.15 : 1)) : null; if (!b) return tts();
      const ok = await run(URL.createObjectURL(new Blob([b.slice(it[1], it[1] + it[2])], { type: 'audio/mpeg' })), Math.max(.5, Math.min(2, (o.rate || 1) * (o.real ? it[3] || 1 : 1))), o.phone, true); return ok || me !== seq ? ok : tts(); // tiếng thu hỏng hoặc máy không mở được mp3: đọc bằng giọng máy
    }
  };
  const stop0 = C.Speech.stop; C.Speech.stop = function () { clip.halt(); return stop0.apply(this, arguments); };
  // Nút nghe: dùng tiếng thu sẵn nếu có
  A.sayClip = (role, s, label, o) => { const k = clip.key(role, s), a = Object.entries(o || {}).map(x => ` data-${x[0]}="${x[1]}"`).join(''); return `<button class="say" type="button" data-say="${C.esc(spoken(s))}" data-clip="${k}"${a} ${clip.has(k) || C.Speech.available() ? '' : 'disabled'} aria-label="Nghe">${A.icon(o && o.slow ? 'slow' : 'play')}${label ? `<span>${label}</span>` : ''}</button>`; };
  A.playEl = el => { const d = el.dataset; return d.clip && clip.has(d.clip) ? clip.play(d.clip, d.say, { rate: d.slow ? .72 : +d.rate || 1, real: d.real === '1', phone: d.phone === '1' }) : C.Speech.speak(d.say, d.slow ? .7 : d.rate ? +d.rate : undefined, 0, d.l); };

  /* ---------- Giọng nhân vật (truyện phiêu lưu, bài nghe) ---------- */
  // Người trong truyện → giọng thu sẵn; 't' là gấu 阿熊, 'y' là người học
  const VOICE = { clerk: 'clerk', staff: 'courier', uncle: 'uncle', granny: 'granny', seller: 'seller', host: 'nurse', pilot: 'stylist', captain: 'boss', guide: 'officer', boss: 'boss', police: 'driver', pharm: 'nurse', mei: 'mei', minh: 'waiter' };
  A.voiceOf = (who, npc) => who === 'n' ? VOICE[npc] || 'r' : who === 'b' ? 't' : 'y';
  A.tape = (voice, zh) => { const k = clip.key('v:' + voice, zh); return clip.has(k) ? k : ''; };
  // Đọc một câu bằng giọng đã thu, không có thì dùng giọng của máy. rate: 0 hoặc bỏ trống là bình thường; tone: số thứ tự giọng máy
  A.speakAs = (voice, zh, rate, tone) => { const k = A.tape(voice, zh); return k ? clip.play(k, zh, { rate: rate || 1 }) : C.Speech.available() ? C.Speech.speak(zh, rate, tone) : Promise.resolve(false); };

  /* ---------- Tiếng ồn nền ---------- */
  let ac = null, bed = null;
  const ctx = () => { const X = window.AudioContext || window.webkitAudioContext; if (!ac) ac = new X(); if (ac.state === 'suspended') ac.resume().catch(() => { }); return ac; };
  const noiseBuf = brown => { const x = ctx(), b = x.createBuffer(1, x.sampleRate * 3, x.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; if (brown) { l = (l + .02 * w) / 1.02; d[i] = l * 3.5; } else d[i] = w * .5; } return b; };
  // Mỗi nơi: [loại, tần số, độ rộng, to nhỏ, nhịp rung] …; hum: tiếng ù của máy; ping: tiếng lẻ
  const PLACE = {
    store: { n: [['w', 900, .4, .05], ['b', 200, .5, .3]], hum: [120, .012], ping: 'beep' }, street: { n: [['b', 260, .5, .9, .2], ['w', 1500, .5, .04, .3]], ping: 'scooter' }, griddle: { n: [['w', 5200, .8, .22, 7], ['b', 300, .5, .5]], talk: .5 },
    cafe: { n: [['b', 300, .6, .35]], talk: 1 }, market: { n: [['b', 260, .5, .7, .2]], talk: 1.3, ping: 'scooter' }, room: { n: [['b', 220, .5, .22]], hum: [100, .005] }, lab: { n: [['w', 700, .5, .09], ['b', 260, .5, .4]], hum: [120, .022], ping: 'beep' },
    car: { n: [['b', 120, .6, 1.3, .15], ['w', 500, .4, .05]], ping: 'tick' }, bus: { n: [['b', 90, .6, 1.8, .2], ['w', 700, .4, .06]], hum: [70, .03], talk: .3 }, salon: { n: [['w', 1200, .7, .16, .12], ['b', 260, .5, .4]], hum: [210, .01] }, lift: { n: [['b', 160, .5, .5]], hum: [100, .012] }, phone: { n: [['w', 1700, .5, .035]] }
  };
  const PING = {
    beep: (x, out) => { const o = x.createOscillator(), g = x.createGain(), t = x.currentTime; o.frequency.value = 1900; g.gain.setValueAtTime(.05, t); g.gain.setValueAtTime(0, t + .07); o.connect(g).connect(out); o.start(t); o.stop(t + .08); },
    tick: (x, out) => { for (let k = 0; k < 6; k++) { const o = x.createOscillator(), g = x.createGain(), t = x.currentTime + k * .42; o.type = 'square'; o.frequency.value = k % 2 ? 900 : 1200; g.gain.setValueAtTime(.02, t); g.gain.setValueAtTime(0, t + .012); o.connect(g).connect(out); o.start(t); o.stop(t + .02); } },
    scooter: (x, out) => { const o = x.createOscillator(), f = x.createBiquadFilter(), g = x.createGain(), t = x.currentTime; o.type = 'sawtooth'; o.frequency.setValueAtTime(95, t); o.frequency.linearRampToValueAtTime(150, t + 1.1); o.frequency.linearRampToValueAtTime(80, t + 2.6); f.type = 'lowpass'; f.frequency.value = 620; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + 1.1); g.gain.linearRampToValueAtTime(0, t + 2.6); o.connect(f).connect(g).connect(out); o.start(t); o.stop(t + 2.7); }
  };
  A.noise = {
    start(place, level) {
      this.stop(); const P = PLACE[place]; if (!P || !level) return; let x; try { x = ctx(); } catch (e) { return; } const out = x.createGain(), nodes = [], timers = []; out.gain.value = 0; out.connect(x.destination); out.gain.linearRampToValueAtTime(level, x.currentTime + .6);
      const src = (kind, freq, q, gain, lfo) => { const s = x.createBufferSource(), f = x.createBiquadFilter(), g = x.createGain(); s.buffer = noiseBuf(kind === 'b'); s.loop = true; f.type = kind === 'b' ? 'lowpass' : 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.value = gain; s.connect(f).connect(g).connect(out); s.start(0, Math.random() * 2); nodes.push(s); if (lfo) { const o = x.createOscillator(), a = x.createGain(); o.frequency.value = lfo; a.gain.value = gain * .45; o.connect(a).connect(g.gain); o.start(); nodes.push(o); } return g; };
      P.n.forEach(n => src(...n)); if (P.hum) { const o = x.createOscillator(), g = x.createGain(); o.frequency.value = P.hum[0]; g.gain.value = P.hum[1]; o.connect(g).connect(out); o.start(); nodes.push(o); }
      // tiếng người nói lao xao: vài dải tiếng ồn quanh vùng giọng nói, to nhỏ theo nhịp âm tiết
      if (P.talk) [[420, 3.1], [720, 4.3], [1150, 3.7], [1900, 5.2]].forEach(([f, r]) => { const g = src('w', f, 2.2, .06 * P.talk, r); timers.push(setInterval(() => { try { g.gain.setTargetAtTime((.02 + Math.random() * .09) * P.talk, x.currentTime, .12); } catch (e) { /* đã tắt */ } }, 170 + Math.random() * 120)); });
      if (P.ping) { const go = () => { PING[P.ping](x, out); timers[0] = setTimeout(go, 3500 + Math.random() * 6000); }; timers.unshift(setTimeout(go, 1500 + Math.random() * 2500)); }
      bed = { x, out, nodes, timers, level };
    },
    duck(on) { if (bed) bed.out.gain.setTargetAtTime(on ? bed.level * .3 : bed.level, bed.x.currentTime, .15); },
    stop() { const b = bed; bed = null; if (!b) return; b.timers.forEach(t => { clearTimeout(t); clearInterval(t); }); try { b.out.gain.setTargetAtTime(0, b.x.currentTime, .12); } catch (e) { /* bỏ qua */ } setTimeout(() => { b.nodes.forEach(n => { try { n.stop(); } catch (e) { /* đã dừng */ } }); b.out.disconnect(); }, 600); },
    on: () => !!bed
  };
  addEventListener('pagehide', () => A.noise.stop());
})();

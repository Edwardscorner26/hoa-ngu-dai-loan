/* Từ điển: tải dữ liệu, tìm kiếm (chữ Hán, pinyin, Hán Việt, tiếng Việt), thông tin chữ, nhận dạng chữ viết tay */
(function () {
  'use strict';
  const C = window.Core;
  const BASE = 'data/';
  const D = window.Dict = {
    ready: false, error: '',
    T: [], S: [], P: [], M: [], R: [], hv: {}, byW: new Map(), byS: new Map(),
    pyIdx: null, hvIdx: null, sylls: new Set(), chars: null, shards: {}, hwData: null
  };

  /* ---------- Tải ---------- */
  async function getText(f) { const r = await fetch(BASE + f); if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }
  // Nhường luồng chính giữa các lát việc để trang không bao giờ đứng hình
  const now = () => performance.now();
  const tick = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); });
  const idle = () => new Promise(r => window.requestIdleCallback ? requestIdleCallback(() => r(), { timeout: 200 }) : setTimeout(r, 12));
  /* Tệp từ điển nặng hơn 4 MB dù đã nén, nhưng xếp theo độ thông dụng. Nên vừa tải vừa đọc: đủ SOON từ thông dụng nhất là mở cho tra (D.ready),
     phần còn lại đọc tiếp phía sau, xong hết thì D.full. Đã có sẵn trong máy thì cả tệp xong trong chưa đầy một giây, không qua bước giữa.
     D.load(): chờ tới lúc tra được · D.whole(): chờ đủ cả từ điển · D.onPart: báo mỗi khi có thêm */
  const SOON = 20000, TOTAL = 122596; /* số mục của dict.txt, tudien.py kiểm */ let whole = null, lines = 0, openers = [];
  D.full = false; D.part = () => Math.min(99, Math.floor((D.ready ? D.T.length / TOTAL : D.T.length / SOON) * 100));
  const inBox = async f => { try { return !!(await (await caches.open('hn-data-v1')).match(BASE + f)); } catch (e) { return false; } };
  const open1 = () => { arrange(D.byW); arrange(D.byS); D.ready = true; openers.splice(0).forEach(f => f()); };
  async function read() {
    const t00 = now(), useEn = C.Store.state.settings.en !== false; let en = null; if (useEn && await inBox('en-2.txt')) en = D.loadEn();
    if (!Object.keys(D.hv).length) D.hv = JSON.parse(await getText('hanviet.json'));
    const r = await fetch(BASE + 'dict.txt'); if (!r.ok) throw new Error('HTTP ' + r.status); const skip = lines; let n = 0; // skip: lần trước đứt mạng giữa chừng thì đọc tiếp, không nạp trùng
    const feed = async txt => {
      let p = 0, t0 = now();
      while (p < txt.length) {
        let e = txt.indexOf('\n', p); if (e < 0) e = txt.length;
        if (n++ >= skip) {
          if (e > p && txt.charCodeAt(p) !== 35) {
            const c = txt.slice(p, e).split('\t'), i = D.T.length;
            D.T.push(c[0]); D.S.push(c[1] || c[0]); D.P.push(c[2]); D.M.push(c[3]); D.R.push(+c[4] || 0);
            push(D.byW, c[0], i); if (c[1]) push(D.byS, c[1], i);
          }
          lines = n;
        }
        p = e + 1; if (!(n & 255) && now() - t0 > 14) { await tick(); t0 = now(); }
      }
    };
    if (r.body && r.body.getReader && window.TextDecoder) {
      const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
      for (;;) {
        const { done, value } = await rd.read(); buf += done ? dec.decode() : dec.decode(value, { stream: true }); const cut = done ? buf.length : buf.lastIndexOf('\n') + 1;
        if (cut) { await feed(buf.slice(0, cut)); buf = buf.slice(cut); } if (done) break;
        if (!D.ready && D.T.length >= SOON && now() - t00 > 700) { open1(); D.prepare(true); } if (D.onPart) D.onPart();
      }
    } else await feed(await r.text());
    // Có trình duyệt (Firefox) đứt mạng giữa chừng mà vẫn báo là tải xong: đếm lại, thiếu thì bỏ bản lỗi trong bộ nhớ đệm và coi như chưa xong
    if (D.T.length < TOTAL - 300) { try { await (await caches.open('hn-data-v1')).delete(BASE + 'dict.txt'); } catch (e) { /* không có bộ nhớ đệm */ } throw new Error('tải chưa trọn'); }
    TWC = null; arrange(D.byW); await tick(); arrange(D.byS); const late = D.ready; if (!late) D.full = true;
    if (useEn) { en = en || D.loadEn(); if (!late) await Promise.race([en, new Promise(z => setTimeout(z, 300))]); } // nghĩa tiếng Anh đến sau cũng được
    if (late) prep = (prep || Promise.resolve()).then(build); else setTimeout(() => D.prepare(), 400);
    if (!late) open1(); else { await prep; D.full = true; } if (D.onPart) D.onPart();
  }
  D.whole = () => D.full && !whole ? Promise.resolve() : whole || (whole = read().then(() => { D.error = ''; }, e => {
    D.error = location.protocol === 'file:' ? 'Từ điển cần được mở qua máy chủ web (xem README) hoặc trên claude.ai.' : navigator.onLine === false ? 'Đang không có mạng và từ điển chưa được tải về máy này. Khi có mạng, hãy vào “Học không cần mạng” để tải sẵn.' : 'Không tải được dữ liệu từ điển (' + e.message + ').';
    whole = null; throw e;
  }));
  D.load = () => D.ready ? Promise.resolve() : new Promise((res, rej) => { openers.push(res); D.whole().then(res, rej); });
  // Từ có nhiều cách đọc: tệp từ điển xếp theo chữ cái, nên phải đưa cách đọc thông dụng lên đầu (還 hái trước họ Huán, 結果 jié guǒ trước jiē guǒ)
  const FIRST = new Map(('嗎ma5 要yao4 說shuo1 吧ba5 啊a5 看kan4 著zhe5 祇zhi3 衹zhi3 哦o2 為wei4 爲wei4 麼me5 更geng4 打da3 行xing2 幾ji3 正zheng4 弄nong4 啦la5 跑pao3 號hao4 場chang3 塲chang3 結果jie2guo3 令ling4 待dai4 倒dao4 處chu4 重zhong4 強qiang2 彊qiang2 讀du2 片pian4 作zuo4 剋ke4 底di3 混hun4 嚇xia4 藉jie4 差cha4 追zhui1 約yue1 數shu4 累lei4 圈quan1 背bei4 落luo4 炸zha4 結jie2 趟tang4 刺ci4 合he2 閤he2 奇qi2 稱cheng1 騎qi2 匹pi3 疋pi3 露lu4 闆ban3 胖pang4 重點zhong4dian3 扇shan4 覺jue2 氓mang2 頁ye4 泡pao4 繫xi4 湯tang1 載zai4 惏lan2 便宜pian2yi5 劃hua4 占zhan4 掙zheng1 矇meng2 蒙meng2 石shi2 答da2 校xiao4 散san4 熬ao2 檔dang4 仔zai3 縫feng4 紥zha1 紮zha1 足zu2 尺chi3 柜gui4 裳shang5 翹qiao4 抹mo3 隆long2 伯bo2 禁jin4 芫yan2 拽zhuai1 單子dan1zi5 折zhe2 忪song1 創chuang4 楂zha1 悶men4 槑mei2 唄bei5 肚du4 哄hong3 剝bo1 玢bin1 趄ju1 淺qian3 苕shao2 炮pao4 看好kan4hao3 咳ke2 上頭shang4tou5 調頭diao4tou2 拾shi2 涌yong3 削xue1 行頭xing2tou5 扛kang2 空地kong4di4 摟lou3 崗gang3 漸jian4 攢zan3 絡luo4 盛sheng4 喪sang4 熨yun4 唫yin2 憎惡zeng1wu4 失調shi1tiao2 啞ya3 倒車dao4che1 陸lu4 銾gong3 予yu3 繆mou2 蛤ha2 雀que4 屏ping2 落空luo4kong1 軋ya4 剎sha1 剳zha2 劄zha2 委wei3 供養gong4yang3 刨pao2 桔ju2 倔jue2 褶zhe3 散落san4luo4 蘋ping2 所長suo3zhang3 吭keng1 蝦子xia1zi5 鐺dang1 拓tuo4 造化zao4hua4 糜mi2 渦wo1 枸gou3 禁用jin4yong4 準頭zhun3tou5 麵糊mian4hu4 悄qiao1 綽chuo4 朝陽zhao1yang2 脯pu2 粘連zhan1lian2 瀑pu4 玟wen2 喇la3 螫shi4 馱tuo2 襢tan3 豁huo1 暠hao4 伺ci4 桁heng2 嘬chuai4 潵sa3 綜zong1 剿jiao3 勦jiao3 蕃fan1 下調xia4tiao2 埔pu3 檻kan3 篹zuan3 殷yin1 嘅kai3 琢zuo2 孱can4 杓biao1 難兄難弟nan4xiong1nan4di4 嶃zhan3 厚薄hou4bo2 盡數jin4shu4 齦ken3 搵wen4 薺ji4 厶si1 峙zhi4 謚shi4 硐dong4 楷kai3 螞ma3 好學hao4xue2 保長bao3zhang3 長牙zhang3ya2 樘tang2 莞guan3 鋪面pu4mian4 懟dui4 測度ce4duo2 菸yan1 渠qu2 告訴gao4su5 東西dong1xi5 地方di4fang5 故事gu4shi5 妻子qi1zi5 多少duo1shao5 好處hao3chu5 生意sheng1yi5 人家ren2jia5 大夫dai4fu5 說法shuo1fa5 本事ben3shi5 下場xia4chang5 差事chai1shi5 得罪de2zui5 大方da4fang5 結實jie1shi5 琢磨zuo2mo5 得de5 調tiao2 相xiang4 正當zheng4dang4 摻chan1 靚liang4 喔o5 咯lo5 嗯en5').split(' ').map(x => { const m = x.match(/^([^a-z]+)(.+)$/); return [m[1], m[2]]; }));
  const RARE = /^\(?(biến thể|xem |dùng trong|cách phát âm|họ \[|tên cũ|\(cũ\)|\(cổ\)|\(văn học\)|\(tiếng địa phương\))/;
  const prio = i => FIRST.get(D.T[i]) === D.P[i].replace(/ /g, '') ? -1 : (/^[A-Z]/.test(D.P[i]) ? 2 : 0) + (RARE.test(D.M[i]) ? 1 : 0);
  const arrange = map => { for (const a of map.values()) if (a.length > 1) { const k = new Map(a.map((i, n) => [i, prio(i) * 100 + n])); a.sort((x, y) => k.get(x) - k.get(y)); } };
  function push(map, k, v) { const a = map.get(k); if (a) a.push(v); else map.set(k, [v]); }
  // Nghĩa tiếng Anh (CC-CEDICT), mỗi dòng ứng với một mục từ của dict.txt
  D.E = null; D.enLoading = null;
  D.loadEn = () => D.E ? Promise.resolve(D.E) : (D.enLoading = D.enLoading || getText('en-2.txt').then(t => { D.E = t.split('\n'); if (D.idx) buildEn(); return D.E; }).catch(() => { D.enLoading = null; return null; }));
  D.enSenses = i => !D.E || !D.E[i] ? [] : D.E[i].split('/').map(s => D.plain(s.replace(/\s*\(CL:[^)]*\)/g, '').trim())).filter(s => s && !/^CL:/.test(s));
  D.enShort = i => { const s = D.enSenses(i).filter(x => !/^(variant of|old variant of|erhua variant|Japanese variant|used in|see |also pr\.|also written|abbr\. for|surname |Taiwan pr\.)/.test(x)); let t = s.slice(0, 2).join('; '); return t.length > 80 ? t.slice(0, 77).replace(/\s+\S*$/, '') + '…' : t; };
  D.enFor = w => { if (!D.E) return ''; for (const i of D.byW.get(w) || []) { const s = D.enShort(i); if (s) return s; } return ''; };
  D.loadChars = () => D.chars ? Promise.resolve(D.chars) : getText('chars.json').then(t => (D.chars = JSON.parse(t)));
  D.strokeData = ch => {
    const n = 's' + String(ch.codePointAt(0) % 64).padStart(2, '0');
    if (!D.shards[n]) D.shards[n] = getText('strokes/' + n + '.json').then(JSON.parse).catch(e => { delete D.shards[n]; throw e; });
    return D.shards[n].then(s => { if (!s[ch]) throw new Error('Chưa có dữ liệu nét cho chữ này'); return s[ch]; });
  };

  /* ---------- Pinyin ---------- */
  // "zhong1 guo2" -> "zhōng guó" (giữ chữ hoa của tên riêng)
  D.mark = py => (py || '').replace(/u:/g, 'v').split(' ').map(s => {
    const m = s.match(/^([A-Za-züÜvV:]+)([1-5])$/); if (!m) return s;
    const up = /^[A-Z]/.test(m[1]); const r = C.mark(m[1].toLowerCase().replace(/ü/g, 'v'), (+m[2]) % 5);
    return up ? r[0].toUpperCase() + r.slice(1) : r;
  }).join(' ');
  const keyOf = py => (py || '').toLowerCase().replace(/[^a-zv]/g, '');
  const numKey = py => (py || '').toLowerCase().replace(/[^a-zv1-5]/g, '');
  // Cách đọc ở Đài Loan: từ điển khóa học (đã soát tay) trước, rồi ghi chú trong CVDICT.
  // Chỉ nhận ghi chú đứng thành một mục riêng, kiểu “/cách phát âm ở Đài Loan [xu4]/”. Ghi chú kẹp trong một nghĩa (會: “một lúc” đọc hui3) chỉ đúng cho nghĩa đó.
  const TWN = /^\(?(?:(?:cách|lối|được|người|ở|tại|âm|tiếng|phiên|phát|đọc|nói|là|địa phương|ấn phẩm|trung hoa)[\s:]*)*đài loan(?:[\s:]*(?:phát|âm|đọc|là))*[\s:]*\[([a-zü:]+[1-5](?: [a-zü:]+[1-5])*)\]\)?$/i;
  // Chữ đơn đọc khác ở Đài Loan (液 yè → yì, 期 qī → qí, 質 zhì → zhí) thì từ ghép có chữ đó cũng đọc theo. CVDICT chỉ ghi ở chữ đơn nên phải áp sang.
  // Thanh nhẹ: người Đài Loan thường đọc đủ thanh (朋友 péng yǒu, 太陽 tài yáng), trừ trợ từ và chữ lặp.
  // Bỏ qua: 應, 播, 蠕 (ngoài đời vẫn đọc như thường); 法 chỉ đổi khi là nước Pháp.
  const LIGHT = new Set('子們的了著麼嗎呢吧啊個得地嘛啦喔囉過頭兒'), SAME_TW = new Set('應播蠕喔'), FR = /法[國文語式系屬蘭郎新裔]|[中英德美駐留]法/;
  let TWC = null, FULL = null, TWCH = null; /* các chữ có mặt trong TWC, để bỏ qua nhanh */ const HAND = { '血xue4': 'xie3', '誼yi4': 'yi2', '攜xie2': 'xi1' };
  const ownNote = i => { const h = HAND[D.T[i] + D.P[i]]; if (h) return h; const n = D.P[i].split(' ').length; if (D.M[i].includes('Đài Loan')) for (const s of D.M[i].split('/')) { const m = TWN.exec(s.trim()); if (m && m[1].split(' ').length === n) return m[1]; } return ''; };
  function charMaps() {
    if (TWC) return; TWC = new Map([['識shi5', 'shi4']]); FULL = new Map();
    for (let i = 0; i < D.T.length; i++) { const w = D.T[i]; if (w.length !== 1) continue; const p = D.P[i], t = ownNote(i); if (t && !SAME_TW.has(w)) TWC.set(w + p, t); const k = w + p.slice(0, -1).toLowerCase(), v = p.slice(-1); if (v !== '5') FULL.set(k, FULL.has(k) && FULL.get(k) !== v ? '0' : v); }
    TWCH = new Set(Array.from(TWC.keys(), k => Array.from(k)[0]).concat('法', '血', '誼', '攜'));
  }
  const cap = (a, b) => /^[A-Z]/.test(a) ? b[0].toUpperCase() + b.slice(1) : b;
  function deriveNum(w, py) {
    const c = Array.from(w), a = py.split(' '); if (c.length < 2 || a.length !== c.length) return null; charMaps(); let tw = false, full = false;
    const out = a.map((x, k) => {
      let y = x; if (k && x.endsWith('5') && !LIGHT.has(c[k]) && c[k] !== c[k - 1]) { const f = FULL.get(c[k] + x.slice(0, -1).toLowerCase()); if (f && f !== '0') { y = x.slice(0, -1) + f; full = true; } }
      if (c[k] === '法' && !FR.test(w)) return y; const t = TWC.get(c[k] + y) || TWC.get(c[k] + y.toLowerCase()); if (t) { tw = true; return cap(x, t.toLowerCase()); } return y;
    });
    return tw || full ? { num: out.join(' '), tw, full } : null;
  }
  D.derive = (w, py) => { const r = deriveNum(w, py); return r && { py: D.mark(r.num), tw: r.tw, full: r.full }; };
  // Pinyin số theo cách đọc Đài Loan, rỗng nếu không khác; để gõ “yiti” hay “guaniu” vẫn ra 液體, 蝸牛
  const twNum = i => { charMaps(); const w = D.T[i]; let h = false; for (const c of w) if (TWCH.has(c)) { h = true; break; } if (!h && !D.M[i].includes('Đài Loan')) return ''; const o = ownNote(i); if (o) return o; const r = deriveNum(D.T[i], D.P[i]); return r && r.tw ? r.num : ''; };
  D.twPy = i => {
    const e = C.LEX.get(D.T[i]);
    if (e) { // cùng âm mà khác thanh (那 nà, nǎ; 好 hǎo, hào): mỗi mục giữ thanh của mình, chỉ lấy theo khóa học khi không có mục nào khớp hẳn
      const cv = D.mark(D.P[i]).toLowerCase(), k = keyOf(D.P[i]), same = e.filter(z => z.key === k || z.key === k.replace(/r$/, 'er')), x = same.find(z => z.py === cv) || (same[0] && !(D.byW.get(D.T[i]) || []).some(j => j !== i && D.mark(D.P[j]).toLowerCase() === same[0].py) ? same[0] : null);
      if (x) return { py: x.py, tw: x.py !== cv, core: true };
    }
    const own = ownNote(i); if (own) return { py: D.mark(own.replace(/u:/g, 'v')), tw: true };
    return D.derive(D.T[i], D.P[i]) || { py: D.mark(D.P[i]), tw: false };
  };

  /* ---------- Hán Việt ---------- */
  // Sửa âm Hán Việt theo cách dùng phổ biến (效率 hiệu suất, 頻率 tần suất, 功率 công suất)
  let HV_SOAT = null; const HV_FIX = { '率': { lv4: 'suất' } }, HOACH = /[計企規策筆擘]/; // 計畫 kế hoạch, khác 畫家 hoạ gia
  D.hvChar = (ch, pyNum) => {
    const p = (pyNum || '').toLowerCase().replace(/ü/g, 'v');
    if (HV_FIX[ch] && HV_FIX[ch][p]) return HV_FIX[ch][p];
    const o = D.hv[ch]; if (!o) return '';
    // chữ chỉ có một cách đọc: âm đã soát tay ở bảng của khóa học (data-hv.js) đứng trước, vì nguồn có khi để âm Nôm lên đầu (冷 lạnh, 絲 tơ)
    if (!HV_SOAT) HV_SOAT = new Map(((window.HV || {}).c || '').split(' ').map(x => { const a = Array.from(x); return [a[0], a.slice(1).join('')]; }));
    if (HV_SOAT.has(ch) && Object.keys(o).length === 1) { const m = HV_SOAT.get(ch); return [m].concat(Object.values(o)[0].split(',').filter(x => x !== m)).join(','); }
    return o[p] || o['*'] || o[p.replace(/5$/, '')] || Object.values(o)[0] || '';
  };
  D.hvWord = (w, py) => {
    const chars = Array.from(w); const ss = (py || '').split(' ');
    return chars.map((c, k) => c === '畫' && k && HOACH.test(chars[k - 1]) ? 'hoạch' : /[\u3400-\u9fff]/.test(c) ? (D.hvChar(c, ss[k] || '').split(',')[0] || '_') : c).join(' ');
  };
  const noTone = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  D.noTone = noTone;

  /* ---------- Chỉ mục ---------- */
  // Dựng từng lát ngắn lúc máy rảnh; người dùng đang chờ thì lát dài hơn. Nghĩa được ghép thành khối lớn để dò bằng indexOf.
  D.idx = false; D.twN = new Map(); let prep = null, urgent = false, enPrep = null;
  const BLOCK = 3000, strip = new Map();
  const flat1 = c => { let x = strip.get(c); if (x === undefined) { const n = noTone(c); strip.set(c, x = n.length === 1 ? n : c); } return x; };
  const flatten = s => s.replace(/[\u00c0-\u1ef9]/g, flat1); // bỏ dấu, giữ nguyên độ dài
  function block(lines, a) {
    const part = lines.slice(a, a + BLOCK); const off = new Int32Array(part.length + 1);
    part.forEach((l, k) => { off[k + 1] = off[k] + l.length + 1; });
    let s = part.join('\n').toLowerCase(); if (s.length !== off[part.length] - 1) s = part.map(l => { const x = l.toLowerCase(); return x.length === l.length ? x : l; }).join('\n');
    return { a, off, s };
  }
  function scan(blocks, q, key, fn) {
    for (const b of blocks) {
      const s = b[key]; let p = s.indexOf(q);
      while (p >= 0) {
        let lo = 0, hi = b.off.length - 2; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (b.off[m] <= p) lo = m; else hi = m - 1; }
        fn(b.a + lo, s.slice(b.off[lo], b.off[lo + 1] - 1), b, lo); p = s.indexOf(q, b.off[lo + 1]);
      }
    }
  }
  async function buildEn() { if (enPrep || !D.E) return; enPrep = true; const out = []; for (let a = 0; a < D.E.length; a += BLOCK) { out.push(block(D.E, a)); await (urgent ? tick() : idle()); } D.enB = out; if (D.onEn) D.onEn(); }
  async function build() {
    const py = new Map(), hv = new Map(), hvc = new Map(), out = []; let t0 = now();
    const pause = async () => { if (now() - t0 > (urgent ? 30 : 7)) { await (urgent ? tick() : idle()); t0 = now(); } };
    const one = (c, p) => { const k = c + p; let x = hvc.get(k); if (x === undefined) hvc.set(k, x = noTone(/[\u3400-\u9fff]/.test(c) ? (D.hvChar(c, p).split(',')[0] || '_') : c)); return x; };
    const N = D.T.length; // từ điển có thể còn đang tải thêm: chỉ dựng cho phần đã có, tải xong thì dựng lại
    for (let i = 0; i < N; i++) {
      const p = D.P[i].toLowerCase(), ss = p.split(' '), key = p.replace(/[^a-zv]/g, ''); push(py, key, i); const tn = twNum(i); if (tn) { const k2 = keyOf(tn.replace(/u:/g, 'v')); if (k2 !== key) push(py, k2, i); D.twN.set(i, numKey(tn.replace(/u:/g, 'v'))); }
      for (const s of ss) { const k = s.replace(/[1-5]/, ''); if (!D.sylls.has(k) && /^[a-zv]+$/.test(k)) D.sylls.add(k); }
      if (D.T[i].length <= 4) { let h = ''; const w = D.T[i]; let k = 0; if (w.includes('畫')) h = noTone(D.hvWord(w, p)); else for (const c of w) { h += (k ? ' ' : '') + one(c, ss[k] || ''); k++; } push(hv, h.replace(/\s+/g, ' '), i); }
      if (!(i & 127)) await pause();
    }
    for (let a = 0; a < N; a += BLOCK) { const b = block(a + BLOCK > N ? D.M.slice(0, N) : D.M, a); await pause(); b.f = flatten(b.s); out.push(b); await pause(); }
    D.pyIdx = py; D.hvIdx = hv; D.viB = out; D.idx = true; buildEn();
  }
  D.prepare = now1 => { if (now1) urgent = true; return prep || (prep = build()); };
  function isPinyin(q) {
    const s = q.toLowerCase().replace(/ü/g, 'v').replace(/[\s'1-5]/g, '');
    if (!s || !/^[a-zv]+$/.test(s)) return false;
    // tách âm tiết tham lam có quay lui
    const memo = {};
    const ok = i => { if (i === s.length) return true; if (i in memo) return memo[i]; for (let L = Math.min(6, s.length - i); L >= 1; L--) if (D.sylls.has(s.slice(i, i + L)) && ok(i + L)) return (memo[i] = true); return (memo[i] = false); };
    return ok(0);
  }
  const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
  const uniq = a => Array.from(new Set(a));
  const byRank = (a, b) => (D.R[a] || 1e9) - (D.R[b] || 1e9) || a - b;

  /* ---------- Tìm kiếm ---------- */
  D.isHanQuery = q => /[\u3400-\u9fff\uf900-\ufaff]/.test(q);
  D.search = raw => {
    const q = raw.trim(); const out = { q, sections: [], sentence: null };
    if (!q || !D.ready || (!D.idx && !D.isHanQuery(q))) return out;
    if (D.isHanQuery(q)) {
      const h = q.replace(/[\s，。！？、；：,.!?]/g, '');
      const exact = uniq((D.byW.get(h) || []).concat(D.byS.get(h) || []));
      const pre = [], inc = [];
      if (Array.from(h).length <= 6) {
        for (let i = 0; i < D.T.length && (pre.length < 60 || inc.length < 40); i++) {
          const t = D.T[i]; if (t === h) continue;
          if (t.startsWith(h) || D.S[i].startsWith(h)) { if (pre.length < 60) pre.push(i); }
          else if (t.includes(h) || D.S[i].includes(h)) { if (inc.length < 40) inc.push(i); }
        }
      }
      if (exact.length) out.sections.push({ title: 'Khớp chính xác', items: exact });
      if (Array.from(h).length > 1 && (!exact.length || Array.from(h).length >= 5)) out.sentence = D.segment(h);
      if (pre.length) out.sections.push({ title: 'Từ bắt đầu bằng ' + h, items: pre });
      if (inc.length) out.sections.push({ title: 'Từ có chứa ' + h, items: inc });
      return out;
    }
    const ql = q.toLowerCase();
    const secs = [];
    if (isPinyin(q)) {
      const hasNum = /[1-5]/.test(q); const k = hasNum ? numKey(q.replace(/ü/g, 'v')) : keyOf(q.replace(/ü/g, 'v'));
      const ex = [], pre = [];
      if (hasNum) { for (let i = 0; i < D.T.length; i++) { const nk = numKey(D.P[i]); if (nk === k || D.twN.get(i) === k) ex.push(i); else if (pre.length < 40 && nk.startsWith(k)) pre.push(i); } }
      else { (D.pyIdx.get(k) || []).forEach(i => ex.push(i)); if (k.length >= 2) for (const [kk, arr] of D.pyIdx) { if (kk !== k && kk.startsWith(k)) arr.forEach(i => pre.push(i)); if (pre.length > 400) break; } }
      ex.sort(byRank); pre.sort(byRank);
      if (ex.length || pre.length) secs.push({ title: 'Theo pinyin', items: ex.slice(0, 80).concat(pre.slice(0, 40)), kind: 'py' });
    }
    // Hán Việt
    const hk = noTone(q).replace(/\s+/g, ' ');
    const hvRes = (D.hvIdx.get(hk) || []).slice().sort(byRank).filter(i => !VI.test(q) || D.hvWord(D.T[i], D.P[i]).toLowerCase() === ql || true);
    if (VI.test(q)) hvRes.sort((a, b) => (D.hvWord(D.T[b], D.P[b]).toLowerCase() === ql) - (D.hvWord(D.T[a], D.P[a]).toLowerCase() === ql) || byRank(a, b));
    if (hvRes.length) secs.push({ title: 'Theo âm Hán Việt', items: hvRes.slice(0, 60), kind: 'hv' });
    // Nghĩa tiếng Việt
    const wordRe = x => new RegExp('(^|[\\s/;,(])' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[\\s/;,)])');
    if (ql.length >= 2) {
      const sc = [], tone = VI.test(q), k = tone ? ql : flatten(ql), re = wordRe(k); // gõ không dấu vẫn tìm được
      scan(D.viB, k, tone ? 's' : 'f', (i, ml, b, lo) => {
        let s = 0; if (ml.length > 600) ml = ml.slice(0, 600);
        for (const part of ml.split(/[/;]/)) { const p = part.trim().replace(/^\([^)]*\)\s*/, ''); if (p === k) { s = 3; break; } if (p.startsWith(k + ' ') || p.startsWith(k + ',')) s = 2; }
        if (!s) { if (!re.test(ml)) return; s = 1; }
        if (!tone && b.s.slice(b.off[lo], b.off[lo + 1] - 1).includes(ql)) s += .5;
        sc.push([i, s]);
      });
      sc.sort((a, b) => b[1] - a[1] || byRank(a[0], b[0]));
      if (sc.length) secs.push({ title: tone ? 'Theo nghĩa tiếng Việt' : 'Theo nghĩa tiếng Việt (gõ không dấu)', items: sc.slice(0, 80).map(x => x[0]), kind: 'vi' });
    }
    // Nghĩa tiếng Anh (chỉ khi gõ chữ Latin không dấu)
    if (D.enB && ql.length >= 2 && /^[a-z][a-z '\-]*$/.test(ql)) {
      const sc = [], re = wordRe(ql);
      scan(D.enB, ql, 's', (i, ml) => {
        if (!re.test(ml)) return;
        let s = 1; for (const part of ml.split('/')) { const p = part.trim().replace(/^\([^)]*\)\s*/, '').replace(/^to /, ''); if (p === ql || p === 'to ' + ql) { s = 3; break; } if (p.startsWith(ql + ' ')) s = Math.max(s, 2); }
        sc.push([i, s]);
      });
      sc.sort((a, b) => b[1] - a[1] || byRank(a[0], b[0]));
      if (sc.length) secs.push({ title: 'Theo nghĩa tiếng Anh', items: sc.slice(0, 60).map(x => x[0]), kind: 'en' });
    }
    if (VI.test(q)) secs.sort((a, b) => ['vi', 'hv', 'py'].indexOf(a.kind) - ['vi', 'hv', 'py'].indexOf(b.kind));
    out.sections = secs;
    return out;
  };

  // Tách câu bằng từ điển (khớp dài nhất)
  D.segment = text => {
    const ch = Array.from(text); const out = []; let i = 0;
    while (i < ch.length) {
      if (!/[\u3400-\u9fff\uf900-\ufaff]/.test(ch[i])) { out.push({ w: ch[i], idx: [] }); i++; continue; }
      let found = null;
      for (let L = Math.min(8, ch.length - i); L >= 1; L--) { const w = ch.slice(i, i + L).join(''); if (D.byW.has(w) || C.LEX.has(w) || D.byS.has(w)) { found = w; break; } }
      if (!found) found = ch[i];
      out.push({ w: found, idx: uniq((D.byW.get(found) || []).concat(D.byS.get(found) || [])) });
      i += Array.from(found).length;
    }
    return out;
  };

  /* ---------- Thông tin mục từ ---------- */
  D.entries = w => uniq((D.byW.get(w) || []).concat(D.byS.get(w) || []));
  const MEAS = /[\s;]*[(（]?\s*(?:LT|CL|lượng từ)\s*:\s*((?:[\u3400-\u9fff]+(?:\|[\u3400-\u9fff]+)?(?:\[[^\]]*\])?\s*[,，、]?\s*)+)[)）]?/i;
  // Mục chỉ ghi cách đọc khác (“cũng đọc là [zhei4]”), không phải nghĩa
  const READ = /^\(?[^[(]{0,30}(?:phát âm|phiên âm|đọc)[^[]{0,12}\[[a-zü:]+[1-5](?: [a-zü:]+[1-5])*\][^/]{0,45}$/i;
  // “漢字|汉字[han4 zi4]” -> “漢字 (hàn zì)”, “[zhei4]” -> “zhèi”, dùng cho chữ thường không có liên kết
  D.marks = p => p.replace(/u:/g, 'v').replace(/[A-Za-zü]+[1-5]/g, x => D.mark(x));
  D.trad = s => s.replace(/([\u3400-\u9fff\uf900-\ufaff·…]+)\|[\u3400-\u9fff\uf900-\ufaff·…]+/g, '$1');
  D.plain = s => D.trad(s).replace(/([\u3400-\u9fff\uf900-\ufaff])\s*\[([^\]]*[1-5])\]/g, (m, c, p) => c + ' (' + D.marks(p) + ')').replace(/\[([^\]]*[1-5])\]/g, (m, p) => D.marks(p));
  D.parseMeaning = i => {
    const senses = [], measure = [], variants = [], notes = []; let twOnly = false;
    D.M[i].split('/').forEach(s => {
      s = s.trim(); if (!s) return;
      let m;
      if ((m = MEAS.exec(s))) { m[1].split(/[,，、]/).forEach(x => { const c = x.trim().split('[')[0].split('|')[0]; if (c) measure.push(c); }); s = s.replace(m[0], '').trim(); if (!s) return; }
      if (TWN.test(s) || READ.test(s)) { notes.push(D.plain(s)); return; }
      if ((m = s.match(/^(?:biến thể của|dạng cũ của|dạng cổ của|cũng viết là)\s+([^\s[|]+)/i))) variants.push(m[1]);
      if (/^\(Đài Loan\)/.test(s)) twOnly = true;
      senses.push(s);
    });
    return { senses, measure, variants, notes, twOnly };
  };
  D.short = i => { const p = D.parseMeaning(i); return D.plain(p.senses.slice(0, 3).join('; ') || p.notes[0] || ''); };
  // Từ ghép chứa chữ/từ
  D.compounds = (w, limit) => {
    const res = []; for (let i = 0; i < D.T.length && res.length < (limit || 40); i++) { if (D.T[i] !== w && D.T[i].includes(w) && D.T[i].length <= w.length + 3) res.push(i); }
    return res;
  };
  D.charInfo = ch => {
    const c = D.chars && D.chars[ch]; const o = D.hv[ch] || {};
    const hvAll = uniq(Object.values(o).join(',').split(',').filter(Boolean));
    return { radical: c ? c[0] : '', decomp: c ? c[1] : '', strokes: c ? c[2] : 0, etym: c ? c[3] : '', sem: c ? c[4] : '', phon: c ? c[5] : '', hv: hvAll };
  };

  /* ---------- Nhận dạng chữ viết tay ----------
     Hai cách so khớp, lấy kết quả tốt hơn: (1) từng nét, chấp nhận sai thứ tự; (2) cả đường bút, kể cả đoạn nhấc bút,
     nên viết dính nhiều nét thành một vẫn nhận ra. */
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const K = 40, sqrt = Math.sqrt, abs = Math.abs, min = Math.min, max = Math.max; // K: số điểm trên đường bút của cả chữ
  D.loadHW = () => {
    if (D.hwData) return Promise.resolve(D.hwData);
    return D.hwLoading = D.hwLoading || getText('hw.txt').then(async t => {
      const lines = t.split('\n').filter(Boolean), out = []; let t0 = performance.now();
      for (const l of lines) {
        const [ch, s] = l.split('\t');
        const strokes = normalize(s.split(' ').map(st => { const p = []; for (let k = 0; k < st.length; k += 2) p.push([A.indexOf(st[k]), A.indexOf(st[k + 1])]); return p; }));
        out.push({ ch, n: strokes.length, s: flat(strokes), p: flat([resample([].concat(...strokes), K)]) });
        if (performance.now() - t0 > 12) { await new Promise(r => setTimeout(r)); t0 = performance.now(); } // chia nhỏ để không khựng lúc đang viết
      }
      return D.hwData = out;
    }).catch(e => { D.hwLoading = null; throw e; });
  };
  const flat = strokes => Float32Array.from([].concat(...[].concat(...strokes)));
  function normalize(strokes) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    strokes.forEach(s => s.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }));
    const sc = 100 / Math.max(x1 - x0, y1 - y0, 1); const ox = (100 - (x1 - x0) * sc) / 2, oy = (100 - (y1 - y0) * sc) / 2;
    return strokes.map(s => s.map(([x, y]) => [(x - x0) * sc + ox, (y - y0) * sc + oy]));
  }
  function resample(pts, n) {
    if (pts.length === 1) return Array.from({ length: n }, () => pts[0].slice());
    const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = d[d.length - 1] || 1; const out = []; let j = 1;
    for (let k = 0; k < n; k++) { const t = L * k / (n - 1); while (j < d.length - 1 && d[j] < t) j++; const a = pts[j - 1], b = pts[j]; const seg = (d[j] - d[j - 1]) || 1; const u = Math.max(0, Math.min(1, (t - d[j - 1]) / seg)); out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
    return out;
  }
  // khoảng cách trung bình giữa nét i của a và nét j của b (mỗi nét 5 điểm)
  function sDist(a, i, b, j) { let s = 0; i *= 10; j *= 10; for (let k = 0; k < 10; k += 2) { const x = a[i + k] - b[j + k], y = a[i + k + 1] - b[j + k + 1]; s += sqrt(x * x + y * y); } return s / 5; }
  // so hai đường bút, cho phép nhanh chậm khác nhau một chút
  let row0 = new Float32Array(K + 1), row1 = new Float32Array(K + 1);
  function warp(a, b) {
    const W = 5; row0.fill(1e9); row0[0] = 0;
    for (let i = 1; i <= K; i++) {
      row1.fill(1e9);
      for (let j = max(1, i - W), e = min(K, i + W); j <= e; j++) { const x = a[2 * i - 2] - b[2 * j - 2], y = a[2 * i - 1] - b[2 * j - 1]; row1[j] = sqrt(x * x + y * y) + min(row0[j - 1], row0[j] + 1.5, row1[j - 1] + 1.5); }
      const t = row0; row0 = row1; row1 = t;
    }
    return row0[K] / K;
  }
  // ghép lần lượt từng nét người viết với 1–4 nét liền nhau của mẫu (viết dính)
  const G = 9, seg = new Float32Array(G * 2);
  function mergedDist(u, i, s, j, m) { // u: nét người viết, G điểm; mẫu: nét j..j+m-1, mỗi nét 5 điểm, nối bằng đoạn thẳng
    const a = j * 10, n = m * 5; let L = 0;
    for (let k = 1; k < n; k++) { const x = s[a + 2 * k] - s[a + 2 * k - 2], y = s[a + 2 * k + 1] - s[a + 2 * k - 1]; L += sqrt(x * x + y * y); }
    let k = 1, acc = 0, len = 0, x0 = s[a], y0 = s[a + 1], d = 0; const o = i * G * 2;
    const next = () => { x0 = s[a + 2 * k - 2]; y0 = s[a + 2 * k - 1]; const x = s[a + 2 * k] - x0, y = s[a + 2 * k + 1] - y0; len = sqrt(x * x + y * y); };
    next();
    for (let g = 0; g < G; g++) { const t = L * g / (G - 1); while (k < n - 1 && acc + len < t) { acc += len; k++; next(); } const f = len ? min(1, (t - acc) / len) : 0; const x = x0 + (s[a + 2 * k] - x0) * f - u[o + 2 * g], y = y0 + (s[a + 2 * k + 1] - y0) * f - u[o + 2 * g + 1]; d += sqrt(x * x + y * y); }
    return d / G;
  }
  function joined(u, M, c) {
    const N = c.n; let prev = new Float32Array(N + 1).fill(1e9); prev[0] = 0;
    for (let i = 0; i < M; i++) {
      const cur = new Float32Array(N + 1).fill(1e9);
      for (let j = i; j < N; j++) { if (prev[j] > 1e8) continue; for (let m = 1; m <= 4 && j + m <= N; m++) { if (N - j - m < M - i - 1 || N - j - m > (M - i - 1) * 4) continue; const v = prev[j] + mergedDist(u, i, c.s, j, m) * m; if (v < cur[j + m]) cur[j + m] = v; } }
      prev = cur;
    }
    return prev[N] / N;
  }
  D.recognize = (userStrokes, limit) => {
    if (!D.hwData || !userStrokes.length) return [];
    const M = userStrokes.length, norm = normalize(userStrokes);
    const U = flat(normalize(userStrokes.map(s => resample(s, 5)))), P = flat([resample([].concat(...norm.map(s => resample(s, 9))), K)]);
    const cost = new Map(), put = (c, v) => { const o = cost.get(c); if (o === undefined || v < o) cost.set(c, v); };
    const path = [], used = new Uint8Array(64);
    for (const c of D.hwData) {
      const N = c.n, df = abs(N - M);
      // đường bút: số nét của người viết có thể ít hơn hẳn vì viết dính
      if (N >= M - 1 && N <= M * 3 + 2) { let s = 0; const q = c.p; for (let k = 0; k < 2 * K; k += 4) { const x = P[k] - q[k], y = P[k + 1] - q[k + 1]; s += sqrt(x * x + y * y); } path.push([c, s / (K / 2)]); }
      if (df > 2) continue;
      const k = min(N, M); let ord = 0;
      for (let i = 0; i < k; i++) ord += sDist(U, i, c.s, i);
      let v = ord / k;
      if (v > 9) { // không khớp theo thứ tự: ghép mỗi nét với nét gần nhất còn lại
        used.fill(0, 0, N); let gr = 0; const stop = v * k / 1.15;
        for (let i = 0; i < M && gr < stop; i++) { let best = 1e9, bj = -1; for (let j = 0; j < N; j++) { if (used[j]) continue; const d = sDist(U, i, c.s, j); if (d < best) { best = d; bj = j; } } if (bj >= 0) { used[bj] = 1; gr += best; } }
        v = min(v, gr * 1.15 / k);
      }
      put(c, v + df * 9);
    }
    path.sort((a, b) => a[1] - b[1]);
    const V = flat(norm.map(s => resample(s, G)));
    for (let i = 0; i < path.length && i < 220; i++) { const c = path[i][0], w = warp(P, c.p) * 1.25 + 2; put(c, w + min(12, abs(c.n - M) * 1.2)); if (c.n > M) put(c, joined(V, M, c) * 1.05 + min(4, (c.n - M) * .5)); }
    return Array.from(cost).sort((a, b) => a[1] - b[1]).slice(0, limit || 12).map(r => r[0].ch);
  };
})();

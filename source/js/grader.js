/* Chấm bài: ghép câu, gõ pinyin, kiểm tra câu tự viết, sửa bài viết (quy tắc + AI tùy chọn) */
(function () {
  'use strict';
  const C = window.Core;
  const CAT = {
    vocab: 'Từ vựng', order: 'Trật tự từ', struct: 'Cấu trúc', particle: 'Trợ từ', hanzi: 'Chữ Hán', tone: 'Pinyin & thanh điệu', natural: 'Diễn đạt chưa tự nhiên', note: 'Ghi chú'
  };
  const norm = s => C.stripPunct(s).replace(/臺/g, '台').replace(/裏/g, '裡');
  const G = id => window.GRAMMAR.find(g => g.id === id);
  const lex = w => C.lookup(w);
  const pyOf = w => { const e = lex(w); return e ? e.py : ''; };
  const viOf = w => { const e = lex(w); return e ? e.vi : ''; };

  /* ---------- Ghép câu ---------- */
  function parseParts(p) { return p.trim().split(/\s+/).map(x => { const i = x.lastIndexOf('/'); return { t: x.slice(0, i), r: x.slice(i + 1) }; }); }
  function gradeOrder(ex, userSeq) {
    const parts = parseParts(ex.p);
    const target = parts.map(x => x.t);
    const cands = [{ seq: target, note: '' }].concat((ex.alts || []).map(a => ({ seq: a.p.trim().split(/\s+/), note: a.note })));
    const extra = ex.extra ? parseParts(ex.extra)[0] : null;
    const usedExtra = extra && userSeq.includes(extra.t) && userSeq.filter(t => t === extra.t).length > target.filter(t => t === extra.t).length;
    for (const c of cands) if (c.seq.join('|') === userSeq.join('|')) return { ok: true, note: c.note, isAlt: c !== cands[0], target, parts };
    // chọn đáp án gần nhất
    let best = cands[0], bestScore = -1;
    cands.forEach(c => { const s = C.lcs(userSeq, c.seq).length; if (s > bestScore) { bestScore = s; best = c; } });
    const pairs = C.lcs(userSeq, best.seq); const okIdx = new Set(pairs.map(p => p[0]));
    const g = G(ex.s) || {}; const issues = []; const cats = new Set();
    const wrong = [];
    userSeq.forEach((t, i) => {
      if (okIdx.has(i)) return;
      wrong.push(i);
      if (usedExtra && t === extra.t) return;
      const part = parts.find(p => p.t === t) || { r: '' };
      const rule = (g.roleRules || {})[part.r];
      const roleName = (window.ROLES[part.r] || {}).vi || '';
      const correctPos = best.seq.indexOf(t);
      const before = correctPos > 0 ? best.seq[correctPos - 1] : null;
      issues.push({ cat: part.r === 'Pt' ? 'particle' : part.r === 'K' ? 'struct' : 'order', msg: `「${t}」${roleName ? ' (' + roleName.toLowerCase() + ')' : ''} đặt chưa đúng chỗ. ${before ? `Nó nên đứng sau 「${before}」.` : 'Nó nên đứng đầu câu.'}${rule ? ' ' + rule : ''}` });
      cats.add(part.r === 'Pt' ? 'particle' : part.r === 'K' ? 'struct' : 'order');
    });
    if (usedExtra) { issues.unshift({ cat: extra.r === 'Pt' ? 'particle' : 'struct', msg: `Không cần 「${extra.t}」 trong câu này. ${ex.extraNote || ''}` }); cats.add(extra.r === 'Pt' ? 'particle' : 'struct'); }
    if (ex.why) issues.push({ cat: 'note', msg: ex.why });
    return { ok: false, issues, cats: [...cats], wrong, target: best.seq, parts, note: best.note };
  }

  /* ---------- Gõ pinyin ---------- */
  // pinyin từng chữ của một câu (theo tách từ)
  function charReadings(text, commits) {
    const out = [];
    if (commits && commits.length) {
      commits.forEach(c => { const ss = C.sylls(c.py || ''); Array.from(c.chars).forEach((ch, k) => out.push({ ch, py: ss[k] || '', typed: c.typedTones ? c.typedTones[k] : null })); });
      if (out.map(o => o.ch).join('') === text) return out;
      out.length = 0;
    }
    C.segment(text).forEach(t => { const ss = C.sylls(t.py || ''); Array.from(t.w).forEach((ch, k) => out.push({ ch, py: t.han ? (ss[k] || '') : '', typed: null })); });
    return out;
  }
  function gradeTyping(ex, userRaw, commits) {
    const u = norm(userRaw);
    const answers = [{ a: ex.a[0], note: '' }].concat((ex.alts || []).map(x => ({ a: x.a, note: x.note }))).concat(ex.a.slice(1).map(a => ({ a, note: '' })));
    const toneWarn = toneIssues(commits);
    if (!u) return { ok: false, empty: true, issues: [{ cat: 'note', msg: 'Bạn chưa gõ câu nào.' }], cats: [] };
    for (const x of answers) if (norm(x.a) === u) return { ok: true, note: x.note, isAlt: x !== answers[0], answer: x.a, issues: toneWarn, cats: toneWarn.length ? ['tone'] : [] };
    // đáp án gần nhất theo LCS ký tự
    let best = answers[0], bs = -1;
    answers.forEach(x => { const s = C.lcs(Array.from(u), Array.from(norm(x.a))).length / Math.max(u.length, norm(x.a).length); if (s > bs) { bs = s; best = x; } });
    const A = Array.from(norm(best.a)), U = Array.from(u);
    const uRead = charReadings(u, (commits || []).map(c => ({ chars: c.chars.replace(/[\s，。！？、；：,.!?]/g, ''), py: c.py, typedTones: c.typedTones })).filter(c => c.chars));
    const aRead = charReadings(norm(best.a));
    const issues = [], cats = new Set();
    const markU = U.map(() => false), markA = A.map(() => false);
    const pairs = C.lcs(U, A);
    pairs.forEach(([i, j]) => { markU[i] = true; markA[j] = true; });
    const particles = window.CHECKS.PARTICLES; const g = G(ex.s) || {}; const kw = (g.keywords || []).join('');
    // Thứ tự: cùng tập ký tự nhưng khác vị trí
    const sameBag = U.slice().sort().join('') === A.slice().sort().join('');
    if (sameBag) {
      const segU = C.segment(u).map(t => t.w), segA = C.segment(norm(best.a)).map(t => t.w);
      const p2 = C.lcs(segU, segA); const okW = new Set(p2.map(p => p[0]));
      const moved = segU.filter((w, i) => !okW.has(i));
      issues.push({ cat: 'order', msg: `Bạn dùng đúng các từ nhưng sai trật tự${moved.length ? ': vị trí của 「' + moved.join('」「') + '」 chưa đúng' : ''}.${ex.frame ? ' Khung câu: ' + ex.frame + '.' : ''}` });
      cats.add('order');
    } else {
      // Duyệt các khoảng trống giữa các cặp khớp
      const bounds = [[-1, -1]].concat(pairs).concat([[U.length, A.length]]);
      for (let k = 0; k < bounds.length - 1; k++) {
        const [i0, j0] = bounds[k], [i1, j1] = bounds[k + 1];
        const gu = U.slice(i0 + 1, i1), ga = A.slice(j0 + 1, j1);
        if (!gu.length && !ga.length) continue;
        if (gu.length === ga.length) {
          gu.forEach((ch, m) => {
            const ua = uRead[i0 + 1 + m] || { py: pyOf(ch) }, aa = aRead[j0 + 1 + m] || { py: pyOf(ga[m]) };
            const pu = C.parseSyl(ua.py || ''), pa = C.parseSyl(aa.py || '');
            if (particles.includes(ga[m]) && particles.includes(ch)) {
              issues.push({ cat: 'particle', msg: `Trợ từ chưa đúng: cần 「${ga[m]}」 chứ không phải 「${ch}」${pu.base && pu.base === pa.base ? ' (hai chữ đọc giống nhau)' : ''}.${particleTip(ga[m], ch)}` }); cats.add('particle');
            } else if (pu.base && pu.base === pa.base && pu.tone === pa.tone) {
              issues.push({ cat: 'hanzi', msg: `Chọn sai chữ: 「${ch}」 và 「${ga[m]}」 cùng đọc ${aa.py} nhưng khác nghĩa. ${ga[m]} = ${viOf(ga[m]) || '…'}; ${ch} = ${viOf(ch) || '…'}.` }); cats.add('hanzi');
            } else if (pu.base && pu.base === pa.base) {
              issues.push({ cat: 'tone', msg: `Sai thanh điệu: bạn chọn 「${ch}」 (${ua.py}) thay vì 「${ga[m]}」 (${aa.py}). Thanh điệu khác thì nghĩa khác: ${ch} = ${viOf(ch) || '…'}, ${ga[m]} = ${viOf(ga[m]) || '…'}.` }); cats.add('tone');
            } else if (particles.includes(ga[m]) || particles.includes(ch)) {
              issues.push({ cat: 'particle', msg: `Trợ từ chưa đúng: dùng 「${ga[m]}」 thay cho 「${ch}」.${particleTip(ga[m], ch)}` }); cats.add('particle');
            } else if (kw.includes(ga[m])) {
              issues.push({ cat: 'struct', msg: `Từ khóa cấu trúc phải là 「${ga[m]}」 (bạn gõ 「${ch}」). Xem lại cấu trúc ${g.zh || ''}.` }); cats.add('struct');
            } else {
              issues.push({ cat: 'vocab', msg: `Từ chưa đúng: 「${ch}」 (${ua.py || '?'}) → 「${ga[m]}」 (${aa.py || '?'}, ${viOf(ga[m]) || ''}).` }); cats.add('vocab');
            }
          });
        } else {
          const miss = ga.join(''), ext = gu.join('');
          if (miss) {
            const isPt = Array.from(miss).every(c => particles.includes(c));
            const isKw = Array.from(miss).some(c => kw.includes(c));
            const cat = isPt ? 'particle' : isKw ? 'struct' : 'vocab';
            issues.push({ cat, msg: `${ext ? `Phần 「${ext}」 nên là` : 'Thiếu'} 「${miss}」${pyOf(miss) ? ' (' + pyOf(miss) + ')' : ''}.${isPt ? particleTip(miss) : isKw ? ' Đây là phần bắt buộc của cấu trúc ' + (g.zh || '') + '.' : ''}` }); cats.add(cat);
          } else if (ext) {
            const isPt = Array.from(ext).every(c => particles.includes(c));
            issues.push({ cat: isPt ? 'particle' : 'struct', msg: `Thừa 「${ext}」.${isPt ? particleTip('', ext) : ' Câu đúng không cần phần này.'}` }); cats.add(isPt ? 'particle' : 'struct');
          }
        }
      }
      // Sau khi bỏ khác biệt, xem còn lệch trật tự không
      const segU = C.segment(u).map(t => t.w), segA = C.segment(norm(best.a)).map(t => t.w);
      const common = segU.filter(w => segA.includes(w));
      const commonA = segA.filter(w => segU.includes(w));
      if (common.length > 2 && common.join('|') !== commonA.join('|')) { issues.push({ cat: 'order', msg: 'Ngoài ra, trật tự một số thành phần chưa đúng.' + (ex.frame ? ' Khung câu: ' + ex.frame + '.' : '') }); cats.add('order'); }
    }
    // Quy tắc phát hiện lỗi thường gặp
    check(userRaw).forEach(x => { if (!issues.some(i => i.msg === x.msg)) { issues.push(x); if (x.cat !== 'note') cats.add(x.cat); } });
    toneWarn.forEach(x => { issues.push(x); cats.add('tone'); });
    if (ex.why) issues.push({ cat: 'note', msg: ex.why });
    return { ok: false, issues, cats: [...cats], answer: best.a, note: best.note, markU, markA, U, A };
  }
  function particleTip(should, was) {
    const t = { '了': ' 了 đứng ngay sau động từ (hoặc cuối câu) để báo hành động đã xong; phủ định với 沒 thì bỏ 了.', '過': ' 過 sau động từ = đã từng.', '得': ' 得 nối động từ với lời đánh giá (跑得很快).', '的': ' 的 nối định ngữ với danh từ (我的書).', '嗎': ' 嗎 đặt cuối câu hỏi có/không; không dùng cùng từ để hỏi.', '吧': ' 吧 cuối câu: đề nghị hoặc phỏng đoán.', '呢': ' 呢 hỏi lại “còn… thì sao?”.' };
    return (t[should] || t[was] || '');
  }
  function toneIssues(commits) {
    const out = [];
    (commits || []).forEach(c => {
      if (!c.typedTones || !c.py) return;
      const real = C.tonesOf(c.py);
      c.typedTones.forEach((t, k) => {
        if (t === null || t === undefined) return;
        const ch = Array.from(c.chars)[k];
        // chấp nhận thanh đã biến điệu của 不 (bú) và 一 (yí, yì)
        if (ch === '不' && (t === 2 || t === 4)) return;
        if (ch === '一' && [1, 2, 4].includes(t)) return;
        if (t !== real[k]) {
          const syl = C.sylls(c.py)[k];
          out.push({ cat: 'tone', msg: `Bạn gõ thanh ${t === 0 ? 'nhẹ' : t} cho 「${Array.from(c.chars)[k]}」, nhưng chữ này đọc ${syl} (thanh ${real[k] === 0 ? 'nhẹ' : real[k]}).` });
        }
      });
    });
    return out;
  }

  /* ---------- Quy tắc phát hiện lỗi thường gặp của người Việt ---------- */
  function check(text) {
    const issues = []; if (!text) return issues;
    const CK = window.CHECKS;
    const add = (cat, idx, len, msg, fix) => issues.push({ cat, start: idx, end: idx + len, msg, fix });
    // 1. Chữ giản thể
    const chars = Array.from(text); let pos = 0; const seen = new Set();
    chars.forEach(ch => { if (CK.SIMP[ch] && !seen.has(ch)) { seen.add(ch); add('hanzi', text.indexOf(ch), ch.length, `「${ch}」 là chữ giản thể. Chữ phồn thể là 「${CK.SIMP[ch]}」.`, CK.SIMP[ch]); } pos += ch.length; });
    const T = chars.map(ch => CK.SIMP[ch] || ch).join('');
    // 2. Từ đại lục
    CK.MAINLAND.forEach(([cn, tw, vi, soft]) => { let i = T.indexOf(cn); if (i >= 0) add(soft ? 'note' : 'natural', i, cn.length, `「${cn}」 là cách nói phổ biến ở đại lục. Ở Đài Loan thường dùng 「${tw}」 (${vi}).`, tw); });
    // tách mệnh đề
    const clauses = []; const re = /[^，。！？；,.!?;\n]+/g; let m;
    while ((m = re.exec(T))) clauses.push({ s: m[0], i: m.index });
    const adj = CK.ADJ.slice().sort((a, b) => b.length - a.length).join('|');
    clauses.forEach(({ s, i }) => {
      let r;
      // 3. 是 + (很) + tính từ
      if ((r = new RegExp(`(^|[^但可還就要於或只總倒凡也都不])是(很|非常|太|真|比較|有點)?(${adj})$`).exec(s)) && !/是不是/.test(s)) add('struct', i + r.index + r[1].length, r[0].length - r[1].length, 'Tính từ làm vị ngữ không cần 是. Ví dụ: ✗ 我是很忙 → ✓ 我很忙.', r[0].slice(r[1].length + 1));
      // 4. Thời gian đứng cuối câu
      for (const t of CK.TIME) {
        if (t === '以前' || t === '以後') continue;
        if (s.length > t.length + 1 && s.endsWith(t)) {
          const pre = s[s.length - t.length - 1];
          if (!'是到從至在的等於了到個半幾整'.includes(pre)) /* 兩個晚上, 整個早上: khoảng thời gian thì đứng sau động từ là đúng */ add('order', i + s.length - t.length, t.length, `Từ chỉ thời gian 「${t}」 nên đứng trước động từ, không để cuối câu như tiếng Việt. Ví dụ: ✗ 我去學校明天 → ✓ 我明天去學校.`);
          break;
        }
      }
      // 5. Động từ + 在 + nơi chốn ở cuối
      if ((r = /(工作|學習|學中文|讀書|吃飯|見面|開會|上班|上課|喝咖啡|唸書)在([^\s]{1,8})$/.exec(s))) add('order', i + r.index, r[0].length, `“在 + nơi chốn” đứng trước động từ: ✓ 在${r[2]}${r[1]} (không nói ${r[1]}在${r[2]}). Ngoại lệ: 住在、放在、坐在.`, `在${r[2]}${r[1]}`);
      // 6. 沒 … 了
      if ((r = /沒有?(去|來|吃|看|買|做|說|寫|到|聽|喝|學|寄|回|走|用|找|拿|帶|打)(過)?(了)/.exec(s))) add('particle', i + r.index, r[0].length, 'Phủ định với 沒 / 沒有 thì không dùng 了 sau động từ: ✗ 我沒去了 → ✓ 我沒去.', r[0].replace(/了$/, ''));
      // 7. Hai phó từ mức độ chồng nhau
      if ((r = /很非常|非常很|很太(?!太)|(^|[^太])太很|很最|非常太/.exec(s))) add('natural', i + r.index + (r[1] || '').length, r[0].length - (r[1] || '').length, 'Không dùng hai phó từ mức độ liền nhau (很 / 非常 / 太). Chỉ giữ một.');
      // 8. V的 + mức độ (nên dùng 得)
      if ((r = /(說|寫|跑|做|唸|讀|走|來|吃|睡|開|學|唱|講|打|考|準備|處理|設計|跳|游)的(很|非常|太|不|真|比較|特別|相當|好)/.exec(s))) add('particle', i + r.index + r[1].length, 1, `Bổ ngữ trình độ dùng 得, không dùng 的: ${r[1]}得${r[2]}…`, '得');
      // 9. Từ để hỏi + 嗎
      if ((r = /(哪裡|哪兒|誰|為什麼|怎麼樣|幾點|多少錢|哪一|哪個)/.exec(s)) && /嗎$/.test(s)) add('particle', i + s.length - 1, 1, `Câu đã có từ để hỏi 「${r[1]}」 thì không thêm 嗎 ở cuối.`);
      // 10. 二 + lượng từ
      if ((r = /(^|[^十百千萬第\d])二(個|本|張|位|台|件|次|天|年|杯|條|支|種|輛|間|塊|份|顆|部)/.exec(s))) add('vocab', i + r.index + r[1].length, 1, `Trước lượng từ dùng 兩, không dùng 二: 兩${r[2]}.`, '兩');
      // 11. Phó từ đứng trước chủ ngữ
      if ((r = /^(也|都|就|才|常常|已經)(我們|你們|他們|她們|我|你|他|她)/.exec(s))) add('order', i, r[0].length, `Phó từ 「${r[1]}」 đứng sau chủ ngữ: ✓ ${r[2]}${r[1]}…`, r[2] + r[1]);
      // 12. Định ngữ đặt sau danh từ kiểu tiếng Việt: 書我的
      if ((r = /(書|電腦|手機|公司|家|朋友|老師|同事|主管|報告|名字)(我|你|他|她|我們)的/.exec(s))) add('order', i + r.index, r[0].length, `Định ngữ đứng TRƯỚC danh từ: ✓ ${r[2]}的${r[1]} (“${r[1]} của ${r[2]}”).`, `${r[2]}的${r[1]}`);
      // 13. Thiếu lượng từ
      const nouns = Object.keys(CK.MEASURE_OF).sort((a, b) => b.length - a.length).join('|');
      if ((r = new RegExp(`(一|兩|三|四|五|六|七|八|九|十|幾|這|那|每)(${nouns})`).exec(s)) && !/(這個|那個|這家|這位)/.test(r[0])) add('vocab', i + r.index, r[0].length, `Giữa số từ / chỉ thị từ và danh từ cần lượng từ: ${r[1]}${CK.MEASURE_OF[r[2]]}${r[2]}.`, r[1] + CK.MEASURE_OF[r[2]] + r[2]);
      // 14. 很 + tính từ + danh từ thiếu 的
      if ((r = /很(漂亮|好|大|小|貴|便宜|重要|有名|新|高|好吃)(人|東西|地方|女孩|公司|電腦|問題|書|工程師|老師|餐廳|元件)/.exec(s)) && !/很好(吃|看|聽|玩|用|喝)/.test(r[0].slice(0, 3))) add('struct', i + r.index, r[0].length, `Khi “很 + tính từ” bổ nghĩa cho danh từ thì cần 的: 很${r[1]}的${r[2]}.`, `很${r[1]}的${r[2]}`);
      // 15. 把 + động từ không dùng với 把
      if ((r = /把(?:[^，。]{0,8}?(知道|喜歡|覺得|認識)|有|[^，。]{0,7}?[^現所具擁持沒還，。]有)/.exec(s))) add('struct', i + r.index, r[0].length, `「${r[1] || '有'}」 không dùng trong câu 把 (động từ không có tác động lên đối tượng).`);
      // 16. 有 + động từ (khẩu ngữ Đài Loan)
      if ((r = /(^|[^沒])有(去|吃|看|做|買|說|寫|聽|來|到)/.exec(s)) && !/有(去過|看過|吃過)/.test(s) && !/有(說|看)法/.test(s)) add('note', i + r.index + r[1].length, 2, 'Khẩu ngữ Đài Loan hay nói 有 + động từ (我有去 = tôi có đi). Trong văn viết trang trọng hoặc bài thi, nên dùng 了 / 過: 我去了 / 我去過.');
    });
    // 17. Cặp liên từ thiếu vế
    if (/雖然/.test(T) && !/(但是|可是|不過|但|卻|還是|仍然)/.test(T)) add('struct', T.indexOf('雖然'), 2, '雖然 thường đi với 但是 / 可是 / 不過 (hoặc 還是, 卻) ở vế sau.');
    if (/不但/.test(T) && !/(而且|也|還|更)/.test(T)) add('struct', T.indexOf('不但'), 2, '不但 cần đi với 而且 / 也 / 還 ở vế sau.');
    if (/與其/.test(T) && !/(不如|寧可)/.test(T)) add('struct', T.indexOf('與其'), 2, '與其 phải đi với 不如 (hoặc 寧可).');
    if (/一旦/.test(T) && !/就/.test(T)) add('struct', T.indexOf('一旦'), 2, '一旦 thường đi với 就 ở vế sau (đặt sau chủ ngữ).');
    // 18. Dấu câu nửa khổ giữa chữ Hán
    if ((m = /[一-鿿][,.?!;:](?=[一-鿿]|$)/.exec(text))) add('natural', m.index + 1, 1, 'Văn bản tiếng Hoa dùng dấu câu toàn khổ: ，。？！；：');
    return issues;
  }

  /* ---------- Kiểm tra câu tự tạo ---------- */
  function checkFree(sentence, structureIds, models) {
    const s = sentence.trim(); const out = { issues: [], passed: [], unknown: [], miss: [] }; // miss: chỗ còn thiếu so với cấu trúc gần đúng nhất
    if (Array.from(norm(s)).length < 4) { out.issues.push({ cat: 'struct', msg: 'Câu quá ngắn. Hãy viết một câu hoàn chỉnh có chủ ngữ và vị ngữ.' }); return out; }
    if (!/[一-鿿]/.test(s)) { out.issues.push({ cat: 'hanzi', msg: 'Hãy viết bằng chữ Hán phồn thể (dùng bộ gõ pinyin bên dưới hoặc bộ gõ của máy).' }); return out; }
    structureIds.forEach(id => {
      const g = G(id); if (!g) return;
      const t = norm(s.replace(/[，,]/g, '，'));
      const raw = s;
      const lack = (g.check || []).filter(c => !(new RegExp(c.re).test(raw) || new RegExp(c.re).test(t))).map(c => ({ cat: 'struct', msg: c.msg }));
      if (!lack.length) out.passed.push(g); else if (!out.miss.length || lack.length / g.check.length < out.near) { out.miss = lack; out.near = lack.length / g.check.length; }
    });
    if (out.passed.length) out.miss = []; // bài có hai cấu trúc: một câu chỉ cần dùng đúng một cấu trúc
    check(s).forEach(x => out.issues.push(x));
    if ((models || []).some(m => norm(m) === norm(s))) out.issues.push({ cat: 'note', msg: 'Câu này giống hệt câu mẫu. Hãy thay chủ ngữ, tân ngữ hoặc tình huống để tự tạo câu mới.' });
    const exs = structureIds.flatMap(id => (G(id) || {}).examples || []);
    if (exs.some(e => norm(e.zh) === norm(s))) out.issues.push({ cat: 'note', msg: 'Câu này trùng với ví dụ trong bài. Hãy thử đổi nội dung để kiểm tra khả năng vận dụng.' });
    C.segment(norm(s)).forEach(t => { if (t.han && !t.known && !out.unknown.includes(t.w)) out.unknown.push(t.w); });
    return out;
  }

  /* ---------- AI (tùy chọn) ---------- */
  const AI = {
    sample: null, ready: false,
    init() {
      if (window.claude && window.claude.use) window.claude.use('sample').then(s => { this.sample = s; this.ready = true; if (window.App) App.onAIChange(); }).catch(() => { this.ready = true; });
      else this.ready = true;
    },
    key() { try { return window.Core.local.get('tocfl-tw-apikey') || ''; } catch (e) { return ''; } },
    setKey(k) { try { if (k) window.Core.local.set('tocfl-tw-apikey', k); else window.Core.local.del('tocfl-tw-apikey'); } catch (e) { /* bỏ qua */ } },
    mode() { if (!C.Store.state.settings.ai) return null; if (this.sample) return 'sample'; if (this.key()) return 'key'; return null; },
    label() { const m = this.mode(); return m === 'sample' ? 'Claude trên claude.ai' : m === 'key' ? 'Claude API (khóa của bạn)' : ''; },
    prompt(o) {
      return `Bạn là giáo viên tiếng Hoa phồn thể theo chuẩn Đài Loan, dạy một kỹ sư điện tử công suất người Việt, trình độ mục tiêu TOCFL ${o.level || 'B1'}.
Nhiệm vụ: chữa bài viết dưới đây. Giữ nguyên ý của người học, chỉ sửa những gì cần thiết. Ưu tiên cách diễn đạt tự nhiên ở Đài Loan (chữ phồn thể, từ vựng Đài Loan như 軟體, 品質, 量測, 漣波). Nếu người học dùng từ hoặc chữ của đại lục, hãy sửa và nói rõ.
Loại bài: ${o.kind || 'câu'}. Đề bài: ${o.task || ''}
${o.structures ? 'Cấu trúc cần dùng: ' + o.structures + '\n' : ''}Bài của người học:
"""${o.text}"""

Trả về DUY NHẤT một đối tượng JSON (không có chữ nào khác) theo dạng:
{"corrected":"toàn bộ bài đã sửa","overall":"nhận xét chung ngắn bằng tiếng Việt","scores":{"grammar":0-5,"word":0-5,"order":0-5,"natural":0-5,"register":0-5},"edits":[{"original":"đoạn nguyên văn trong bài gốc (chép chính xác)","corrected":"đoạn đã sửa","category":"vocab|order|struct|particle|hanzi|natural","explain":"giải thích ngắn bằng tiếng Việt vì sao sai","tip":"mẹo ghi nhớ ngắn, có thể so sánh với tiếng Việt"}]}
Nếu bài không có lỗi, trả "edits": []. Giải thích phù hợp trình độ người học, không gán quy tắc máy móc khi cách dùng thực tế phức tạp hơn.`;
    },
    async review(o) {
      const mode = this.mode(); if (!mode) throw new Error('no-ai');
      const p = this.prompt(o);
      if (mode === 'sample') {
        const r = await this.sample.json(p, { modelTier: 'default' });
        return this.clean(r);
      }
      const schema = { type: 'object', additionalProperties: false, required: ['corrected', 'overall', 'scores', 'edits'], properties: { corrected: { type: 'string' }, overall: { type: 'string' }, scores: { type: 'object', additionalProperties: false, required: ['grammar', 'word', 'order', 'natural', 'register'], properties: { grammar: { type: 'integer' }, word: { type: 'integer' }, order: { type: 'integer' }, natural: { type: 'integer' }, register: { type: 'integer' } } }, edits: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['original', 'corrected', 'category', 'explain', 'tip'], properties: { original: { type: 'string' }, corrected: { type: 'string' }, category: { type: 'string', enum: ['vocab', 'order', 'struct', 'particle', 'hanzi', 'natural'] }, explain: { type: 'string' }, tip: { type: 'string' } } } } } };
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': this.key(), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: 'claude-opus-5-5', max_tokens: 16000, output_config: { effort: 'low', format: { type: 'json_schema', schema } }, messages: [{ role: 'user', content: p }] })
      });
      if (!res.ok) { const t = await res.text(); throw new Error('API ' + res.status + ': ' + t.slice(0, 200)); }
      const data = await res.json();
      if (data.stop_reason === 'refusal') throw new Error('Claude từ chối yêu cầu này.');
      const txt = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
      return this.clean(JSON.parse(txt));
    },
    // Gọi Claude và nhận JSON theo mô tả (dùng cho dịch câu, đặt câu ví dụ)
    async json(prompt, schema) {
      const mode = this.mode(); if (!mode) throw new Error('no-ai');
      if (mode === 'sample') return this.sample.json(prompt, { modelTier: 'default' });
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': this.key(), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: 'claude-opus-5-5', max_tokens: 8000, output_config: { effort: 'low', format: { type: 'json_schema', schema } }, messages: [{ role: 'user', content: prompt }] })
      });
      if (!res.ok) throw new Error('API ' + res.status);
      const data = await res.json();
      if (data.stop_reason === 'refusal') throw new Error('Claude từ chối yêu cầu này.');
      return JSON.parse((data.content || []).filter(b => b.type === 'text').map(b => b.text).join(''));
    },
    clean(r) {
      r = r || {}; r.edits = Array.isArray(r.edits) ? r.edits.filter(e => e && typeof e.original === 'string') : [];
      r.scores = r.scores || {}; r.corrected = r.corrected || ''; r.overall = r.overall || ''; return r;
    }
  };

  window.Grader = { CAT, gradeOrder, gradeTyping, check, checkFree, parseParts, AI, norm };
})();


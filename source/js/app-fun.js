/* Phần vui: gấu đen Đài Loan 阿熊, tranh đầu trang theo giờ, tem du lịch, giấy màu, tuần học, đầu trang có màu riêng.
   Không có dữ liệu mới nào phải lưu: tem và chuỗi ngày đều tính từ tiến độ học có sẵn. */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App;
  const { $, $$ } = A; const icon = A.icon;
  const pick = l => l[Math.floor(Math.random() * l.length)];
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden;

  /* ---------- Màu của từng mục: tên lớp h-… (màu khai báo trong app.css) ---------- */
  const SAME = { w: 'dict', c: 'dict', lesson: 'path', topic: 'topics', skills: 'more', basic: 'path', check: 'path', facts: 'day' };
  const SAME_EN = { en: 'home', 'en-w': 'dict', 'en-bai': 'path', 'en-topic': 'topics', 'en-canh': 'doi', 'en-mau': 'grammar', 'en-nghe': 'listen', 'en-doc': 'read', 'en-test': 'self' }; // bên tiếng Anh: mục nào ứng với mục nào thì cùng màu
  A.hueOf = base => SAME[base] || SAME_EN[base] || (/^en-/.test(base) ? base.slice(3) : base);
  A.lvl = (id, big) => `<span class="lvl l-${esc(id)}${big ? ' big' : ''}">${esc(id)}</span>`;
  const TOPIC_HUE = { food: '#c24300', transport: '#0a66b5', daily: '#7443c2', weather: '#00788f', office: '#4a4fc9', shopping: '#b92a78', health: '#c0322b', people: '#a0461f', feelings: '#8a5a00', places: '#1d7f3f', parts: '#00766b', power: '#2861d0' };
  A.topicHue = id => TOPIC_HUE[id] || '#00766b';

  /* ---------- Gấu đen Đài Loan 阿熊 (Ā Xióng) ----------
     mood: hi (vẫy tay), tea (cầm trà sữa), yay (mừng), oops (động viên), zzz (ngủ) */
  A.bear = (mood, cls) => {
    const F = 'var(--fur)', L = 'var(--fur-2)', P = '#c99b6d', K = '#15141a';
    const arm = d => `<path d="${d}" stroke="${F}" stroke-width="23" stroke-linecap="round" fill="none"/>`;
    const pad = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${P}"/>`;
    const arms = {
      hi: `${arm('M44 112Q30 128 36 142')}${arm('M116 112Q142 98 143 68')}${pad(143, 66)}`,
      yay: `${arm('M44 112Q16 98 18 66')}${arm('M116 112Q144 98 142 66')}${pad(18, 64)}${pad(142, 64)}`,
      oops: `${arm('M44 112Q30 128 36 142')}${arm('M116 114Q134 106 122 88')}`,
      zzz: `${arm('M44 114Q46 136 68 138')}${arm('M116 114Q114 136 92 138')}`,
      tea: `<g><path d="M92 104h34l-4 41a4 4 0 0 1-4 3.600h-18a4 4 0 0 1-4-3.600z" fill="#e8b27a"/><path d="M109 104h17l-4 41a4 4 0 0 1-4 3.600h-9z" fill="#d49a5e"/><rect x="89" y="99" width="40" height="8" rx="4" fill="#fff"/><path d="M111 99l5-22" stroke="#e8482f" stroke-width="5" stroke-linecap="round"/><g fill="#3a2420"><circle cx="101" cy="141" r="3"/><circle cx="109" cy="143" r="3"/><circle cx="116" cy="140" r="3"/><circle cx="105" cy="134" r="3"/><circle cx="113" cy="133" r="3"/></g></g>${arm('M44 112Q52 134 88 130')}${arm('M118 112Q138 120 128 130')}`
    }[mood] || '';
    const eyes = {
      yay: `<path d="M48 58q8-10 16 0M96 58q8-10 16 0" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>`,
      zzz: `<path d="M48 56q8 8 16 0M96 56q8 8 16 0" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>`,
      oops: `<circle cx="57" cy="58" r="7" fill="#fff"/><circle cx="103" cy="58" r="7" fill="#fff"/><circle cx="58" cy="60" r="4.500" fill="${K}"/><circle cx="102" cy="60" r="4.500" fill="${K}"/><path d="M46 46l14-4M114 46l-14-4" stroke="${L}" stroke-width="4" stroke-linecap="round"/>`
    }[mood] || `<circle cx="57" cy="57" r="7.500" fill="#fff"/><circle cx="103" cy="57" r="7.500" fill="#fff"/><circle cx="58.500" cy="57" r="5" fill="${K}"/><circle cx="101.500" cy="57" r="5" fill="${K}"/><circle cx="60" cy="55" r="1.700" fill="#fff"/><circle cx="103" cy="55" r="1.700" fill="#fff"/>`;
    const mouth = mood === 'yay' ? '<path d="M70 80q10 15 20 0z" fill="#8e1f2b"/><path d="M75 85q5 4 10 0-2 5-5 5t-5-5z" fill="#ff8d80"/>' : mood === 'oops' ? `<path d="M73 86q7-6 14 0" stroke="${K}" stroke-width="3" stroke-linecap="round" fill="none"/>` : `<path d="M71 80q4.500 6 9 1 4.500 5 9-1" stroke="${K}" stroke-width="3" stroke-linecap="round" fill="none"/>`;
    return `<svg class="bear${cls ? ' ' + cls : ''}" viewBox="0 0 160 176" aria-hidden="true"><circle cx="40" cy="27" r="16" fill="${F}"/><circle cx="120" cy="27" r="16" fill="${F}"/><circle cx="40" cy="28" r="8" fill="#7b5a58"/><circle cx="120" cy="28" r="8" fill="#7b5a58"/>
      <path d="M80 92c34 0 50 22 50 46 0 22-20 33-50 33s-50-11-50-33c0-24 16-46 50-46z" fill="${F}"/>
      <ellipse cx="52" cy="164" rx="19" ry="11" fill="${L}"/><ellipse cx="108" cy="164" rx="19" ry="11" fill="${L}"/><ellipse cx="50" cy="165" rx="9" ry="5" fill="${P}"/><ellipse cx="110" cy="165" rx="9" ry="5" fill="${P}"/>
      <path d="M44 103q36 40 72 0l4 8q-40 45-80 0z" fill="#fff3d6"/>
      <path d="M80 14c36 0 56 20 56 44 0 26-22 42-56 42S24 84 24 58c0-24 20-44 56-44z" fill="${F}"/><path d="M34 44C40 28 56 20 74 19" stroke="${L}" stroke-width="5" stroke-linecap="round" fill="none"/>
      <ellipse cx="80" cy="77" rx="25" ry="17" fill="${P}"/><path d="M70 67q10-6 20 0-1 9-10 9t-10-9z" fill="${K}"/>${mouth}${eyes}
      <ellipse cx="42" cy="73" rx="8" ry="5" fill="#ef6b58"/><ellipse cx="118" cy="73" rx="8" ry="5" fill="#ef6b58"/>${arms}
      ${mood === 'zzz' ? '<g fill="currentColor" font-family="Inter,sans-serif" font-weight="700"><text x="128" y="34" font-size="20">z</text><text x="141" y="18" font-size="15">z</text></g>' : ''}</svg>`;
  };

  /* ---------- Lời khen, lời động viên: mỗi lần một câu tiếng Hoa để học luôn ---------- */
  const YES = [['太棒了！', 'Tài bàng le!', 'Tuyệt quá!'], ['答對了！', 'Dá duì le!', 'Đúng rồi!'], ['好厲害！', 'Hǎo lìhài!', 'Giỏi thật!'], ['真不錯！', 'Zhēn búcuò!', 'Khá lắm!'], ['你好強！', 'Nǐ hǎo qiáng!', 'Bạn giỏi quá!'], ['讚！', 'Zàn!', 'Quá hay!']];
  const NO = [['加油！', 'Jiāyóu!', 'Cố lên!'], ['慢慢來！', 'Mànmàn lái!', 'Cứ từ từ!']], AGAIN = NO.concat([['再試一次！', 'Zài shì yí cì!', 'Thử lại lần nữa nhé!'], ['再想一想！', 'Zài xiǎng yì xiǎng!', 'Nghĩ lại một chút nhé!']]);
  const DONE = [['辛苦了！', 'Xīnkǔ le!', 'Bạn vất vả rồi!'], ['太棒了！', 'Tài bàng le!', 'Tuyệt quá!'], ['進步很多！', 'Jìnbù hěn duō!', 'Tiến bộ nhiều lắm!']];
  // Đang ở bên tiếng Anh thì gấu khen bằng tiếng Anh
  const YES_E = [['Nice!', '', 'Hay lắm!'], ['You got it!', '', 'Đúng rồi!'], ['Well done!', '', 'Làm tốt lắm!'], ['Exactly!', '', 'Chính xác!'], ['Good job!', '', 'Giỏi lắm!'], ['Spot on!', '', 'Trúng phóc!']], NO_E = [['Almost!', '', 'Gần đúng rồi!'], ['Keep going!', '', 'Cứ tiếp tục nhé!'], ['No worries!', '', 'Không sao đâu!']], AGAIN_E = NO_E.concat([['Try again!', '', 'Thử lại lần nữa nhé!']]), DONE_E = [['Great work!', '', 'Làm tốt lắm!'], ['You did it!', '', 'Bạn làm được rồi!'], ['You\'re getting better!', '', 'Bạn tiến bộ rồi đấy!']];
  const line = x => `<p class="cheer"><b lang="${x[1] ? 'zh-Hant-TW' : 'en'}">${x[0]}</b> ${x[1] ? `<span class="d-py">${x[1]}</span> ` : ''}<span class="ch-vi">${x[2]}</span></p>`, en = () => A.lang === 'en';
  A.cheer = (ok, again) => line(pick(en() ? (ok ? YES_E : again ? AGAIN_E : NO_E) : ok ? YES : again ? AGAIN : NO)); // again: câu này còn được làm lại
  // Khung kết thúc một buổi học: gấu + lời khen
  A.finish = (ok, title, sub) => `<div class="finish${ok ? '' : ' soft'}">${A.bear(ok ? 'yay' : 'hi')}<div>${line(pick(en() ? (ok ? DONE_E : NO_E) : ok ? DONE : NO))}${title ? `<h2>${title}</h2>` : ''}${sub ? `<p>${sub}</p>` : ''}</div></div>`;

  /* ---------- Giấy màu: chỉ dịch chuyển và xoay (không vẽ lại trang), tự dọn sau 1,6 giây ---------- */
  A.party = () => {
    if (calm() || !document.body.animate || $('.party')) return;
    const box = document.createElement('div'); box.className = 'party'; box.setAttribute('aria-hidden', 'true');
    const col = ['#ffc02e', '#e8482f', '#00a08f', '#2f7df0', '#c93a8a', '#5bbf4a'], n = innerWidth < 600 ? 26 : 40; let h = '';
    for (let i = 0; i < n; i++) h += `<i style="background:${col[i % 6]};left:${(i + .5) / n * 100}%${i % 3 ? '' : ';border-radius:50%'}"></i>`;
    box.innerHTML = h; document.body.appendChild(box);
    [].forEach.call(box.children, el => {
      const x = (Math.random() - .5) * 160, y = innerHeight * (.55 + Math.random() * .5), r = (Math.random() - .5) * 900;
      el.animate([{ transform: 'translate3d(0,-20px,0)', opacity: 1 }, { opacity: 1, offset: .75 }, { transform: `translate3d(${x}px,${y}px,0) rotate(${r}deg)`, opacity: 0 }], { duration: 1000 + Math.random() * 550, delay: Math.random() * 160, easing: 'cubic-bezier(.3,.35,.6,1)', fill: 'both' });
    });
    setTimeout(() => box.remove(), 1750);
  };

  /* ---------- Tranh đầu trang: buổi sáng, trưa, chiều, tối ---------- */
  function phase() {
    const h = new Date().getHours();
    return h >= 5 && h < 11 ? ['am', '早安！', 'Zǎo’ān!', 'Chào buổi sáng'] : h >= 11 && h < 17 ? ['noon', '午安！', 'Wǔ’ān!', h < 13 ? 'Chào buổi trưa' : 'Chào buổi chiều'] : h >= 17 && h < 19 ? ['pm'].concat(h < 18 ? ['午安！', 'Wǔ’ān!', 'Chào buổi chiều'] : ['晚安！', 'Wǎn’ān!', 'Chào buổi tối']) : h >= 19 && h < 23 ? ['night', '晚安！', 'Wǎn’ān!', 'Chào buổi tối'] : ['night', '早點休息！', 'Zǎodiǎn xiūxí!', 'Nghỉ sớm nhé'];
  }
  const lantern = (x, y, k, fill, ch, i) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="fly f${i}"><path d="M7 6Q22-4 37 6L43 45Q22 56 1 45Z" fill="${fill}"/><path d="M29 2Q34 3 37 6L43 45Q38 48 32 50Z" fill="#000" opacity=".12"/><ellipse cx="22" cy="47" rx="17" ry="4.500" fill="#ffe9a3"/><text x="22" y="33" text-anchor="middle" font-size="19" fill="#fff" font-family="Huninn,'Noto Sans TC',sans-serif">${ch}</text></g></g>`;
  const T101 = (() => { let s = ''; for (let i = 0; i < 8; i++) { const y = 206 - i * 14; s += `<path d="M349 ${y + 14}L345 ${y}H379L375 ${y + 14}Z" fill="var(--t1)"/><path d="M362 ${y + 14}V${y}H379L375 ${y + 14}Z" fill="var(--t2)"/>`; } return `<path d="M362 108V58" stroke="var(--t1)" stroke-width="3" stroke-linecap="round"/><path d="M356 108V92h12v16z" fill="var(--t1)"/><path d="M362 108V92h6v16z" fill="var(--t2)"/>${s}<path d="M336 268v-34l7-14h38l7 14v34z" fill="var(--t1)"/><path d="M362 268v-48h19l7 14v34z" fill="var(--t2)"/>`; })();
  const win = (x, y, c, r) => { let s = ''; for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) if ((i * 3 + j * 5 + x) % 4) s += `<rect x="${x + j * 8}" y="${y + i * 11}" width="4" height="5" rx="1" fill="var(--wn)"/>`; return s; };
  // gr: lời chào riêng [chữ, dòng nhỏ, nghĩa] cho bên tiếng Anh
  A.hero = (title, lead, btns, gr) => {
    const [ph, zh, py, vi] = phase(), late = zh[0] === '早' && ph === 'night';
    return `<section class="hero sky-${ph}"><svg class="scene" viewBox="-400 0 1000 300" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <g fill="#fff" class="sk-star"><circle cx="40" cy="40" r="1.800"/><circle cx="92" cy="22" r="1.200"/><circle cx="150" cy="58" r="1.500"/><circle cx="228" cy="24" r="1.800"/><circle cx="330" cy="36" r="1.300"/><circle cx="404" cy="70" r="1.800"/><circle cx="452" cy="24" r="1.300"/><circle cx="560" cy="44" r="1.800"/><circle cx="24" cy="120" r="1.300"/><circle cx="-60" cy="30" r="1.500"/><circle cx="-150" cy="18" r="1.200"/><circle cx="-230" cy="40" r="1.500"/><circle cx="-330" cy="22" r="1.300"/><circle cx="300" cy="96" r="1.200"/></g>
      <circle cx="296" cy="94" r="46" fill="var(--sun)" opacity=".22"/><circle cx="296" cy="94" r="31" fill="var(--sun)"/>
      <g fill="#fff" class="sk-cloud"><path d="M478 34a15 15 0 0 1 29-5 12 12 0 0 1 19 9 10 10 0 0 1-2 19h-47a12 12 0 0 1 1-23z"/><path d="M226 146a12 12 0 0 1 23-4 10 10 0 0 1 16 7 8 8 0 0 1-2 15H225a9 9 0 0 1 1-18z" opacity=".8"/></g>
      <path d="M-400 300V262C-300 244 -190 266 -80 260C30 254 96 238 150 202C196 172 212 121 260 112C312 104 336 166 386 160C432 155 470 118 522 134C560 146 586 170 600 166V300Z" fill="var(--m1)"/>
      <path d="M-400 300V282C-290 262 -170 284 -50 272C50 262 108 244 170 240C226 236 264 203 320 206C380 211 420 246 480 226C530 209 570 216 600 226V300Z" fill="var(--m2)"/>
      <g fill="var(--b1)"><path d="M276 204a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v66h-28z"/><path d="M308 184h22v86h-22z"/><path d="M394 192a4 4 0 0 1 4-4h22v82h-26z"/><path d="M424 210h22v60h-22z"/></g>${win(281, 208, 3, 5)}${win(312, 192, 2, 7)}${win(399, 196, 2, 6)}${win(428, 216, 2, 4)}${T101}
      ${lantern(262, 14, .6, '#ffb01f', '安', 1)}${lantern(203, 52, .95, '#e8482f', '福', 2)}${lantern(414, 58, .74, '#ff7a3c', '學', 3)}${lantern(396, 10, .5, '#ffb01f', '樂', 4)}
      <path d="M-400 300V288C-260 268 -130 290 0 280C84 262 168 262 250 268C338 276 396 240 478 235C530 232 574 244 600 254V300Z" fill="var(--h1)"/>
      <g fill="none" stroke="var(--h2)" stroke-width="7" stroke-linecap="round"><path d="M-6 290C84 266 170 274 252 283"/><path d="M296 287C352 283 400 268 440 260"/><path d="M330 302C400 296 470 282 610 288"/><path d="M-6 306C80 288 180 292 260 300"/></g>
      <ellipse cx="512" cy="272" rx="62" ry="9" fill="#000" opacity=".16"/></svg>
      <div class="hero-b">${A.bear(late ? 'zzz' : 'tea')}${gr ? `<button type="button" class="greet" data-l="en" data-say="${esc(gr[0])}" aria-label="Nghe ${esc(gr[0])}"><b lang="en">${esc(gr[0])}</b><small>${gr[1]}</small></button>` : `<button type="button" class="greet" data-say="${zh}" aria-label="Nghe ${zh}"><b lang="zh-Hant-TW">${zh}</b><span>${py}</span><small>${vi}</small></button>`}</div>
      <div class="hero-t"><h1>${title}</h1><p class="lead">${lead}</p><div class="row gap wrap">${btns}</div></div></section>`;
  };

  /* ---------- Tuần này: chuỗi ngày, bảy ngày trong tuần, điểm hôm nay ---------- */
  const GOAL = 50;
  A.weekStrip = () => {
    const t = A.xpToday(), n = A.streak(), dow = (new Date().getDay() + 6) % 7, days = S.state.days || {}, L = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], p = Math.min(1, t / GOAL);
    return `<div class="wk-fire${n ? ' on' : ''}">${A.picHTML('c:flame')}<span><b>${n}</b> ngày liên tiếp</span></div>
      <ol class="wk-days" aria-label="Các ngày đã học trong tuần">${L.map((l, i) => { const on = i <= dow && days[C.day(dow - i)]; return `<li class="${on ? 'on' : ''}${i === dow ? ' now' : ''}"><i>${on ? icon('check') : ''}</i><span>${l}</span></li>`; }).join('')}</ol>
      <div class="wk-goal"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18" class="r0"/>${p ? `<circle cx="22" cy="22" r="18" class="r1" stroke-dasharray="${(p * 113.1).toFixed(1)} 114"/>` : ''}</svg><span><b>${t}</b>/${GOAL} XP<small>${p >= 1 ? 'Đạt mục tiêu hôm nay!' : 'mục tiêu hôm nay'}</small></span></div>`;
  };

  /* ---------- Tem du lịch: mỗi mốc học mở một nơi ở Đài Loan ---------- */
  const longest = () => { // chuỗi ngày dài nhất từng có, để tem không mất khi nghỉ một hôm
    const d = Object.keys(S.state.days || {}).filter(k => S.state.days[k]).sort(); let best = 0, run = 0, prev = 0;
    d.forEach(k => { const t = Math.round(new Date(k + 'T12:00:00').getTime() / 864e5); run = prev && t - prev === 1 ? run + 1 : 1; prev = t; best = Math.max(best, run); }); return Math.max(best, A.streak());
  };
  const PLACES = [
    ['台北', 'Táiběi', 'Đài Bắc', '🏙️', '#0a66b5', 'Thành phố có tòa nhà Taipei 101 cao 508 mét.', 'Xong bài học đầu tiên', 1, s => s.lessons],
    ['淡水', 'Dànshuǐ', 'Đạm Thủy', '🚲', '#00788f', 'Bến sông ở cuối tuyến MRT màu đỏ, nổi tiếng với hoàng hôn.', 'Học 3 ngày liên tiếp', 3, s => s.run],
    ['九份', 'Jiǔfèn', 'Cửu Phần', '🏮', '#c0322b', 'Phố núi nhiều bậc thang và đèn lồng đỏ, nhìn ra biển.', 'Có 50 từ trong thẻ ôn', 50, s => s.words],
    ['平溪', 'Píngxī', 'Bình Khê', 'c:skylantern', '#b34d00', 'Nơi thả đèn trời (天燈 tiāndēng) dịp Tết Nguyên Tiêu.', 'Đúng 10/10 trong một trò chơi', 10, s => s.quiz],
    ['花蓮', 'Huālián', 'Hoa Liên', '⛰️', '#1d7f3f', 'Cửa ngõ vào hẻm núi đá Thái Lỗ Các (太魯閣 Tàilǔgé).', 'Chơi ghép cặp ở 3 chủ đề', 3, s => s.match],
    ['台東', 'Táidōng', 'Đài Đông', '🌅', '#c24300', 'Bờ biển đón nắng sớm, mùa hè có lễ hội khinh khí cầu.', 'Học 7 ngày liên tiếp', 7, s => s.run],
    ['日月潭', 'Rìyuètán', 'Nhật Nguyệt Đàm', '🏞️', '#00766b', 'Hồ lớn giữa núi ở huyện Nam Đầu, có đường đạp xe quanh hồ.', 'Đạt 500 XP', 500, s => s.xp],
    ['阿里山', 'Ālǐshān', 'A Lý Sơn', '🚆', '#8a5a00', 'Có đường sắt rừng, biển mây và cảnh mặt trời mọc.', 'Viết tay 20 chữ Hán', 20, s => s.hanzi],
    ['台南', 'Táinán', 'Đài Nam', '🍜', '#a0461f', 'Thành phố cổ, nổi tiếng với nhiều món ăn vặt.', 'Xem hết từ của 3 chủ đề', 3, s => s.topics],
    ['高雄', 'Gāoxióng', 'Cao Hùng', '🌇', '#7443c2', 'Thành phố cảng lớn ở miền nam.', 'Làm 3 lượt đề TOCFL', 3, s => s.exams],
    ['墾丁', 'Kěndīng', 'Khẩn Đinh', '🏖️', '#2861d0', 'Bãi biển ở gần cực nam của đảo.', 'Xong mọi bài cấp A1 và A2', 0, s => s.bandA],
    ['澎湖', 'Pénghú', 'Bành Hồ', '🌊', '#4a4fc9', 'Quần đảo có những vách đá bazan hình cột.', 'Nhớ hoặc thuộc 100 từ', 100, s => s.known]
  ];
  const facts = () => {
    const st = S.state, bandA = window.LESSONS.filter(l => /^A/.test(l.level) && !l.pro), isDone = l => (st.lessons[l.id] || {}).done, tb = Object.values(st.topicBest || {}), vs = Object.keys(st.vocab);
    PLACES[10][7] = bandA.length;
    return { lessons: window.LESSONS.filter(isDone).length, run: longest(), words: vs.length, quiz: Math.max(0, ...tb.map(b => b.quiz || 0)), match: tb.filter(b => b.match).length, xp: (st.xp || {}).total || 0, hanzi: Object.keys(st.hanzi || {}).length,
      topics: (window.TOPICS || []).filter(t => t.words.every(x => st.vocab[x[0]])).length, exams: Object.values(st.exams || {}).reduce((n, e) => n + ((e.attempts || []).length), 0), bandA: bandA.filter(isDone).length, known: vs.filter(w => ['known', 'mastered'].includes(C.SRS.status(w))).length };
  };
  A.stamps = () => { const f = facts(); return PLACES.map(p => { const n = Math.min(p[7], p[8](f)); return { zh: p[0], py: p[1], vi: p[2], pic: p[3], c: p[4], note: p[5], how: p[6], n, goal: p[7], on: n >= p[7] }; }); };
  const stampHTML = (x, i, tag) => `<${tag || 'button type="button"'} class="stamp${x.on ? ' on' : ''}" style="--c:${x.c}" data-stamp="${i}"${x.on ? '' : ` title="${esc(x.how)}"`}><span class="sp-c">${A.picHTML(x.pic)}</span><b lang="zh-Hant-TW">${x.zh}</b><small>${x.on ? esc(x.py) : `${x.n}/${x.goal}`}</small></${tag ? tag.split(' ')[0] : 'button'}>`;
  A.stampBook = () => { const l = A.stamps(), n = l.filter(x => x.on).length, nx = l.map((x, i) => [x, i]).filter(x => !x[0].on).sort((a, b) => b[0].n / b[0].goal - a[0].n / a[0].goal)[0];
    return `<section class="panel stamps-p"><div class="row gap wrap between"><h2>Tem du lịch Đài Loan</h2><span class="tag ok">${n}/${l.length} tem</span></div><p class="muted small">Mỗi mốc học mở một nơi trên đảo.${nx ? ` Gần nhất: <b lang="zh-Hant-TW">${nx[0].zh}</b>, ${nx[0].how.charAt(0).toLowerCase() + nx[0].how.slice(1)} (${nx[0].n}/${nx[0].goal}).` : ' Bạn đã đi hết một vòng đảo!'}</p><div class="stamps">${l.map((x, i) => stampHTML(x, i)).join('')}</div></section>`; };
  document.addEventListener('click', ev => {
    const b = ev.target.closest('button[data-stamp]'); if (!b) return; const x = A.stamps()[+b.dataset.stamp];
    A.modal(`<div class="stamp-big">${stampHTML(x, 0, 'span')}<div><p class="cheer"><b lang="zh-Hant-TW">${x.zh}</b> <span class="d-py">${esc(x.py)}</span> ${A.say(x.zh)}</p><p><b>${esc(x.vi)}.</b> ${esc(x.note)}</p><p class="${x.on ? 'ok-t' : 'muted'}">${x.on ? 'Đã có tem' : 'Cách mở'}: ${esc(x.how)}${x.on ? '.' : ` (${x.n}/${x.goal}).`}</p></div></div>`, { title: x.on ? 'Tem du lịch' : 'Tem chưa mở' });
  });
  // Vừa đủ điều kiện một tem: báo bằng vé nhỏ ở trên, không che nút đang bấm, tự biến mất
  const SEEN = 'hn-tem'; let chk = 0;
  const seen = () => { try { return JSON.parse(C.local.get(SEEN)); } catch (e) { return []; } };
  function checkStamps() {
    const on = A.stamps().filter(x => x.on), old = seen(); try { C.local.set(SEEN, JSON.stringify(on.map(x => x.zh))); } catch (e) { return; }
    if (!old) return; const nw = on.filter(x => !old.includes(x.zh)); if (!nw.length) return;
    $$('.ticket').forEach(x => x.remove()); const t = document.createElement('div'), x = nw[0]; t.className = 'ticket'; t.setAttribute('role', 'status'); t.style.setProperty('--c', x.c);
    t.innerHTML = `${stampHTML(x, 0, 'span')}<div><b>Tem mới: <span lang="zh-Hant-TW">${x.zh}</span> ${esc(x.py)}</b><small>${esc(x.vi)} · ${esc(x.how)}${nw.length > 1 ? ` · và ${nw.length - 1} tem nữa` : ''}</small></div>`;
    document.body.appendChild(t); A.party(); setTimeout(() => t.classList.add('out'), 4200); setTimeout(() => t.remove(), 4600);
  }
  A.checkStamps = ms => { clearTimeout(chk); chk = setTimeout(checkStamps, ms || 500); };
  // Có điểm: xem đạt mục tiêu ngày chưa, có tem mới chưa
  const addXP = A.addXP;
  A.addXP = (n, el) => { const a = A.xpToday(); addXP(n, el); const b = $('#xpBadge.week'); if (b) b.innerHTML = A.weekStrip(); if (a < GOAL && A.xpToday() >= GOAL) { A.toast('Đạt mục tiêu hôm nay! ' + (en() ? 'Great job today!' : '今天很棒！')); A.party(); } A.checkStamps(); };

  /* ---------- Đầu trang có màu và hình riêng ----------
     Trang nào bắt đầu bằng <h1> thì tự được gói vào khung màu, kể cả khi trang tự vẽ lại. */
  const HEAD = { dict: '📖', notes: '📝', path: '🚇', topics: '🧋', review: '', grammar: '🧩', vocab: '🗃️', listen: '🎧', noi: '🗣️', rec: 'c:wave', read: '📚', viet: '✍️', write: '🖊️', pro: '⚡', exam: '🏆', plan: '📅', errors: '🛠️', sync: '📱', offline: '📥', prefs: '🖥️', more: '', trip: '', day: '🧩', lop: '👥', me: '', self: '🎯', doi: '🏪' };
  A.watchHead = v => {
    const dress = () => {
      const h = v.firstElementChild; if (!h || !(h.tagName === 'H1' || h.className === 'dict-head')) return;
      const box = document.createElement('header'), n = h.nextElementSibling, r = v.dataset.h, k = HEAD[r]; box.className = 'ph'; v.insertBefore(box, h); box.appendChild(h); if (h.tagName === 'H1' && n && n.classList.contains('lead')) box.appendChild(n);
      box.insertAdjacentHTML('beforeend', `<span class="ph-pic">${k ? A.picHTML(k) : A.bear(r === 'review' ? 'yay' : 'hi')}</span>`);
    };
    new MutationObserver(dress).observe(v, { childList: true }); dress();
  };
})();

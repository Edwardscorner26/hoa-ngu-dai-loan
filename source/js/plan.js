/* Kế hoạch học, việc hôm nay, nhắc học (lịch điện thoại, Google Calendar, nhắc trong trang) */
(function () {
  'use strict';
  const C = window.Core, S = C.Store, esc = C.esc, A = window.App;
  const { $, $$ } = A; const view = () => $('#view'); const icon = A.icon;
  const DAYS = [[1, 'T2', 'MO'], [2, 'T3', 'TU'], [3, 'T4', 'WE'], [4, 'T5', 'TH'], [5, 'T6', 'FR'], [6, 'T7', 'SA'], [7, 'CN', 'SU']];
  const TZ = { 'Asia/Ho_Chi_Minh': 'Giờ Việt Nam (GMT+7)', 'Asia/Taipei': 'Giờ Đài Loan (GMT+8)' };
  const LV = { A: ['A1', 'A2'], B: ['A1', 'A2', 'B1', 'B2'], C: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] };
  const plan = () => S.state.plan || null;
  const fits = l => l.level >= (A.levelOf() > '0' ? A.levelOf() : 'A1') && (!l.pro || A.showPro()); // đã qua kiểm tra trình độ thì bỏ các cấp dễ hơn
  const localDate = (d) => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const isoDow = d => ((d || new Date()).getDay() + 6) % 7 + 1; // T2 = 1 … CN = 7

  /* ---------- Đánh dấu việc đã làm trong ngày ---------- */
  A.markDaily = kind => {
    const d = S.state.daily = S.state.daily || {}; const k = localDate();
    d[k] = d[k] || {}; if (d[k][kind]) return; d[k][kind] = Date.now();
    const keys = Object.keys(d).sort(); while (keys.length > 60) delete d[keys.shift()];
    S.save();
  };
  const today = () => ((S.state.daily || {})[localDate()]) || {};
  const studiedToday = () => Object.keys(today()).length > 0;

  /* ---------- Lập lộ trình ---------- */
  function build(p) {
    const lv = LV[p.target] || LV.A;
    const lessons = window.LESSONS.filter(l => lv.includes(l.level) && fits(l)).map((l, i) => [l, i]).sort((a, b) => lv.indexOf(a[0].level) - lv.indexOf(b[0].level) || a[1] - b[1]).map(x => x[0]);
    const left = lessons.filter(l => !(S.state.lessons[l.id] || {}).done);
    const topics = window.TOPICS.filter(t => lv.includes(t.level));
    const bandOf = lvl => ({ A1: 'A', A2: 'A', B1: 'B', B2: 'B' })[lvl] || 'C';
    const pick = {}; const nextExam = band => { const list = window.EXAMS.filter(e => e.band === band); if (!list.length) return null; pick[band] = (pick[band] || 0) + 1; return list[(pick[band] - 1) % list.length]; };
    const daysLeft = A.examDaysLeft();
    const weeks = daysLeft !== null && daysLeft > 0 ? Math.max(1, Math.ceil(daysLeft / 7)) : 8;
    const studyWeeks = weeks >= 4 ? weeks - 1 : weeks;
    const perWeek = Math.ceil(left.length / Math.max(1, studyWeeks));
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const out = []; let li = 0, ti = 0;
    for (let w = 0; w < weeks; w++) {
      const from = new Date(start.getTime() + w * 7 * C.DAY), to = new Date(from.getTime() + 6 * C.DAY);
      const final = weeks >= 4 && w === weeks - 1;
      const wl = final ? [] : left.slice(li, li += perWeek);
      const wt = final ? [] : topics.slice(ti, ti += (p.minutes >= 30 ? 2 : 1));
      const nEx = final ? 2 : (weeks - w <= 3 ? 2 : 1);
      const wb = final || weeks - w <= 4 || !wl.length ? p.target : wl.map(l => bandOf(l.level)).sort().pop();
      const we = []; for (let k = 0; k < nEx; k++) { const e = nextExam(wb); if (e) we.push(e); }
      out.push({ from, to, final, lessons: wl, topics: wt, exams: we });
    }
    return { weeks: out, lessonsLeft: left.length, lessonsAll: lessons.length, daysLeft };
  }
  function todayTasks(p) {
    if (!p) return [];
    const dueCards = C.SRS.due().length;
    const dueErr = S.state.errors.filter(e => !e.resolved && e.due <= Date.now() && A.EX[e.ref]).length;
    const lv = LV[p.target] || LV.A;
    const next = window.LESSONS.filter(l => lv.includes(l.level) && fits(l) && !(S.state.lessons[l.id] || {}).done).sort((a, b) => lv.indexOf(a.level) - lv.indexOf(b.level))[0];
    const topic = window.TOPICS.filter(t => lv.includes(t.level)).map(t => [t, t.words.filter(x => S.state.vocab[x[0]]).length / t.words.length]).sort((a, b) => a[1] - b[1])[0];
    const t = today(); const list = [];
    list.push({ k: 'review', text: dueCards + dueErr ? `Ôn tập: ${dueCards} thẻ từ, ${dueErr} câu sai đến hạn` : 'Ôn tập nhanh (không có mục đến hạn, ôn thẻ từ bất kỳ)', href: '#review', done: !!t.review });
    if (next) list.push({ k: 'lesson', text: `Học bài: ${next.level} · ${next.title}`, href: '#lesson-' + next.id, done: !!t.lesson });
    if (p.minutes >= 30 && topic) list.push({ k: 'game', text: `Trò chơi từ vựng: ${topic[0].title}`, href: '#topic-' + topic[0].id, done: !!t.game });
    const examDay = isoDow() === Math.max(...(p.days.length ? p.days : [6])) || (A.examDaysLeft() !== null && A.examDaysLeft() <= 21 && p.minutes >= 45);
    if (p.minutes >= 45 || examDay) { const ex = window.EXAMS.filter(e => e.band === p.target); const r = S.state.exams || {}; const pick = ex.find(e => !(r[e.id] || {}).attempts || !(r[e.id].attempts || []).length) || ex[0]; if (pick) list.push({ k: 'exam', text: `Làm một đề luyện (gợi ý: ${pick.title})`, href: '#exam-' + pick.id, done: !!t.exam }); }
    return list;
  }
  A.todayTasks = todayTasks;

  /* ---------- Thẻ “Hôm nay” trên trang Tổng quan ---------- */
  const origHome = A.routes.home;
  A.routes.home = () => {
    origHome();
    const p = plan(); const hero = $('#xpBadge'); if (!hero) return;
    const card = document.createElement('section'); card.className = 'panel today';
    if (!p) { card.innerHTML = `<h2>Đặt mục tiêu học</h2><p class="muted">Chọn band TOCFL mục tiêu, ngày thi, thời gian mỗi ngày và giờ nhắc. Trang sẽ chia bài theo tuần và nhắc bạn học mỗi ngày.</p><a class="btn primary" href="#plan">Lập kế hoạch học</a>`; hero.after(card); return; }
    const studyDay = p.days.includes(isoDow());
    const tasks = todayTasks(p); const done = tasks.filter(x => x.done).length;
    const left = A.examDaysLeft();
    const [hh, mm] = (p.time || '20:00').split(':').map(Number); const now = new Date();
    const late = studyDay && !studiedToday() && (now.getHours() * 60 + now.getMinutes()) >= hh * 60 + mm;
    card.innerHTML = `${late ? `<div class="notice warn"><b>Đã đến giờ học (${esc(p.time)}) mà hôm nay bạn chưa học.</b> Chỉ cần ${p.minutes} phút, bắt đầu từ việc đầu tiên bên dưới.</div>` : ''}
      <div class="row gap wrap between"><h2>Hôm nay ${studyDay ? `<span class="muted small">${done}/${tasks.length} việc</span>` : ''}</h2><span class="small muted">Mục tiêu Band ${esc(p.target)}${left !== null && left >= 0 ? ` · còn ${left} ngày đến kỳ thi` : ''} · <a href="#plan">Kế hoạch</a></span></div>
      ${studyDay ? `<ul class="tasks">${tasks.map(x => `<li class="h-${{ lesson: 'path', game: 'topics' }[x.k] || x.k}${x.done ? ' done' : ''}"><a href="${x.href}">${icon(x.done ? 'check' : { review: 'review', lesson: 'path', game: 'image', exam: 'flag' }[x.k])}<span>${esc(x.text)}</span>${icon('next')}</a></li>`).join('')}</ul>${done === tasks.length ? A.finish(true, '', 'Bạn đã xong hết việc hôm nay.') : ''}` : '<p class="muted">Hôm nay là ngày nghỉ theo kế hoạch. Nếu rảnh, ôn 5 phút thẻ từ để giữ chuỗi ngày học.</p>'}`;
    hero.after(card);
  };

  /* ---------- Lịch nhắc cho điện thoại ---------- */
  // Buổi đầu phải rơi đúng ngày học (lịch luôn tính ngày bắt đầu là một buổi)
  const firstDay = p => { const d = new Date(); for (let i = 0; i < 7 && p.days.length && !p.days.includes(isoDow(d)); i++) d.setDate(d.getDate() + 1); return d; };
  function ics(p) {
    const [hh, mm] = (p.time || '20:00').split(':');
    const ymd = localDate(firstDay(p)).replace(/-/g, '');
    const by = DAYS.filter(x => p.days.includes(x[0])).map(x => x[2]).join(',') || 'MO,TU,WE,TH,FR';
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Hoa Ngu Dai Loan//VI', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:nhac-hoc@hoa-ngu-dai-loan', 'SEQUENCE:' + Math.floor(Date.now() / 60000 - 29e6), 'DTSTAMP:' + stamp, `DTSTART;TZID=${p.tz}:${ymd}T${hh}${mm}00`, `DURATION:PT${p.minutes}M`, `RRULE:FREQ=WEEKLY;BYDAY=${by}`,
      'SUMMARY:Học tiếng Hoa ' + p.minutes + ' phút (Hoa Ngữ Đài Loan)', 'DESCRIPTION:Mở trang Hoa Ngữ Đài Loan và làm các việc trong mục Hôm nay.',
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Đến giờ học tiếng Hoa', 'TRIGGER:-PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }
  function gcalLink(p) {
    const [hh, mm] = (p.time || '20:00').split(':').map(Number);
    const d0 = firstDay(p), d = localDate(d0).replace(/-/g, ''), endM = hh * 60 + mm + p.minutes; if (endM >= 1440) d0.setDate(d0.getDate() + 1); const dEnd = localDate(d0).replace(/-/g, ''); // học qua nửa đêm: kết thúc vào hôm sau
    const t1 = `${d}T${String(hh).padStart(2, '0')}${String(mm).padStart(2, '0')}00`, t2 = `${dEnd}T${String(Math.floor(endM / 60) % 24).padStart(2, '0')}${String(endM % 60).padStart(2, '0')}00`;
    const by = DAYS.filter(x => p.days.includes(x[0])).map(x => x[2]).join(',');
    const q = new URLSearchParams({ action: 'TEMPLATE', text: 'Học tiếng Hoa ' + p.minutes + ' phút', details: 'Mở trang Hoa Ngữ Đài Loan và làm các việc trong mục Hôm nay.', dates: t1 + '/' + t2, ctz: p.tz, recur: 'RRULE:FREQ=WEEKLY;BYDAY=' + by });
    return 'https://calendar.google.com/calendar/render?' + q.toString();
  }

  /* ---------- Trang Kế hoạch ---------- */
  A.routes.plan = () => {
    const p = Object.assign({ target: 'A', examDate: '', minutes: 30, days: [1, 2, 3, 4, 5, 6], time: '20:00', tz: 'Asia/Ho_Chi_Minh' }, plan() || {});
    view().innerHTML = `<h1>Kế hoạch học và nhắc học</h1>
      <p class="lead">Đặt mục tiêu một lần, trang sẽ chia bài theo tuần, tạo danh sách việc mỗi ngày và nhắc bạn đúng giờ qua lịch điện thoại.</p>
      <form id="pf" class="panel" novalidate>
        <h2>Mục tiêu</h2>
        <div class="form-grid">
          <label class="field">Band TOCFL mục tiêu<select id="pTarget"><option value="A">Band A (cấp 1–2, A1–A2)</option><option value="B">Band B (cấp 3–4, B1–B2)</option><option value="C">Band C (cấp 5–6, C1–C2)</option></select></label>
          <label class="field">Ngày thi dự kiến (có thể để trống)<input id="pDate" type="date" value="${esc(p.examDate)}"></label>
          <label class="field">Thời gian mỗi ngày<select id="pMin"><option value="15">15 phút</option><option value="30">30 phút</option><option value="45">45 phút</option><option value="60">60 phút</option></select></label>
        </div>
        <h2>Ngày học và giờ nhắc</h2>
        <div class="daypick" role="group" aria-label="Ngày học trong tuần">${DAYS.map(([n, l]) => `<label class="day"><input type="checkbox" value="${n}" ${p.days.includes(n) ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>
        <div class="form-grid"><label class="field">Giờ nhắc<input id="pTime" type="time" value="${esc(p.time)}"></label>
          <label class="field">Múi giờ<select id="pTz">${Object.entries(TZ).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label></div>
        <p class="small muted">Sau khi lưu, bấm <b>Tải tệp lịch</b> hoặc <b>Thêm vào Google Calendar</b> bên dưới: điện thoại sẽ báo đúng giờ học, miễn phí, không cần Claude. Khi quá giờ mà bạn chưa học, trang Tổng quan cũng hiện lời nhắc.</p>
        <div class="row gap wrap"><button class="btn primary" type="submit">Lưu kế hoạch</button><span id="pMsg" class="small" aria-live="polite"></span></div>
      </form>
      <div id="planOut"></div>`;
    $('#pTarget').value = p.target; $('#pMin').value = String(p.minutes); $('#pTz').value = p.tz;
    if (plan()) out(plan());
    $('#pf').onsubmit = async ev => {
      ev.preventDefault();
      const days = $$('.daypick input:checked').map(x => +x.value);
      if (!days.length) { $('#pMsg').innerHTML = '<span class="bad-t">Hãy chọn ít nhất một ngày học.</span>'; return; }
      S.state.plan = { target: $('#pTarget').value, examDate: $('#pDate').value, minutes: +$('#pMin').value, days, time: $('#pTime').value || '20:00', tz: $('#pTz').value, savedAt: Date.now() };
      S.save();
      $('#pMsg').innerHTML = '<span class="ok-t">Đã lưu kế hoạch.</span> Lộ trình và nút thêm lịch nhắc ở bên dưới.';
      out(S.state.plan);
    };
  };
  function out(p) {
    const b = build(p);
    const fmt = d => d.getDate() + '/' + (d.getMonth() + 1); const seen = new Set();
    $('#planOut').innerHTML = `
      <section class="panel"><h2>Nhắc học trên điện thoại</h2>
        <p class="small">Cách chắc chắn nhất, ai dùng trang cũng làm được: thêm lịch học lặp lại vào ứng dụng lịch, điện thoại sẽ báo đúng giờ (${esc(p.time)}, ${DAYS.filter(x => p.days.includes(x[0])).map(x => x[1]).join(', ')}).</p>
        <div class="row gap wrap"><button class="btn primary" id="icsBtn">Tải tệp lịch (.ics) cho điện thoại</button><a class="btn" href="${esc(gcalLink(p))}" target="_blank" rel="noopener">Thêm vào Google Calendar</a></div>
        <p class="small muted">iPhone: mở tệp .ics vừa tải rồi bấm “Thêm tất cả”. Android: mở bằng Google Lịch, hoặc dùng nút Google Calendar. Khi đổi giờ học, tải lại tệp lịch để cập nhật; nếu đã thêm bằng nút Google Calendar thì xóa lịch cũ trước. Ngoài ra, khi đến giờ mà bạn chưa học, trang Tổng quan sẽ hiện lời nhắc.</p>
        <p id="icsMsg" class="small" aria-live="polite"></p></section>
      <section class="panel"><h2>Lộ trình ${b.weeks.length} tuần ${b.daysLeft !== null && b.daysLeft > 0 ? `(còn ${b.daysLeft} ngày đến kỳ thi)` : '(chưa có ngày thi: lộ trình mặc định 8 tuần)'}</h2>
        <p class="small muted">Còn ${b.lessonsLeft}/${b.lessonsAll} bài cho Band ${esc(p.target)}. ${p.minutes} phút mỗi ngày, ${p.days.length} ngày mỗi tuần. ${b.weeks.length >= 4 ? 'Tuần cuối dành để ôn tổng hợp và làm đề.' : ''} Lộ trình tự cập nhật theo tiến độ mỗi lần bạn mở trang.</p>
        <ol class="weeks">${b.weeks.map((w, i) => `<li class="${w.final ? 'final' : ''}"><b>Tuần ${i + 1}</b> <span class="muted small">${fmt(w.from)}–${fmt(w.to)}</span>
          <div class="wk">${w.final ? '<span class="tag pro">Ôn tổng hợp</span> Làm lại câu sai trong Sổ lỗi, ôn thẻ từ đến hạn. ' : ''}${w.lessons.map(l => `<a class="chip-btn" href="#lesson-${l.id}">${esc(l.level + ' · ' + l.title)}</a>`).join('')}${w.topics.map(t => `<a class="chip-btn" href="#topic-${t.id}">Từ vựng: ${esc(t.title)}</a>`).join('')}${w.exams.map(e => { const again = seen.has(e.id); seen.add(e.id); return `<a class="chip-btn" href="#exam-${e.id}">Đề: ${esc(e.title)}${again ? ' (làm lại)' : ''}</a>`; }).join('')}${!w.final && !w.lessons.length && !w.topics.length ? '<span class="small muted">Đã học hết bài của band: ôn tập và làm đề.</span>' : ''}</div></li>`).join('')}</ol>
      </section>`;
    $('#icsBtn').onclick = async () => {
      const data = ics(p); const name = 'lich-hoc-tieng-hoa.ics'; const msg = $('#icsMsg');
      try { const dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; if (dl) { await dl.save({ filename: name, data: new Blob([data], { type: 'text/calendar' }) }); msg.textContent = 'Đã lưu tệp lịch. Mở tệp để thêm vào lịch điện thoại.'; return; } } catch (e) { if (e && e.code && e.code !== 'unavailable') { msg.textContent = 'Bạn đã hủy lưu tệp.'; return; } }
      try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'text/calendar' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); msg.textContent = 'Đã tải tệp lịch.'; } catch (e) { msg.textContent = 'Không tải được tệp; hãy dùng nút Google Calendar.'; }
    };
  }
})();

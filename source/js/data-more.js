/* Bài học bổ sung cấp A1, A2 (cùng khuôn với data-grammar.js và data-lessons.js), và mẩu chuyện mở đầu cho mọi bài. */
window.GRAMMAR.push(
  {
    id: 'liang', level: 'A1', name: 'Số + lượng từ + danh từ', zh: '兩 + 杯 + 咖啡',
    purpose: 'Số đếm không đứng sát danh từ: ở giữa phải có lượng từ, như “hai LY cà phê”, “ba QUYỂN sách”. Tiếng Việt cũng vậy, nên bạn chỉ cần nhớ chữ nào đi với đồ vật nào. 個 dùng được cho nhiều thứ nhất.',
    when: ['Mua đồ, gọi món', 'Đếm người, đếm đồ vật', 'Chỉ vào một món: 這個, 那杯'],
    formulas: [
      { name: 'Đếm', parts: [['M', 'Số + lượng từ'], ['N', 'Danh từ']] },
      { name: 'Này, kia', parts: [['M', '這 / 那 + lượng từ'], ['N', 'Danh từ']] },
      { name: 'Hỏi giá', parts: [['S', 'Món đồ'], ['K', '多少錢'], ['Pt', '？']] }
    ],
    breakdown: { zh: '我要兩杯熱咖啡。', vi: 'Tôi muốn hai ly cà phê nóng.', parts: [['我', 'S', 'Người mua.'], ['要', 'V', '“Muốn, lấy”.'], ['兩杯', 'M', '“Hai ly”. Trước lượng từ, số 2 đọc là 兩 (liǎng), không phải 二.'], ['熱咖啡', 'O', '“Cà phê nóng”: 熱 (nóng) đứng TRƯỚC 咖啡.']] },
    examples: [
      { zh: '我要一杯紅茶。', vi: 'Tôi muốn một ly hồng trà.', lv: 1 }, { zh: '這個多少錢？', vi: 'Cái này bao nhiêu tiền?', lv: 1 },
      { zh: '我家有四個人。', vi: 'Nhà tôi có bốn người.', lv: 2 }, { zh: '那兩張票一共五百塊。', vi: 'Hai tấm vé kia tổng cộng năm trăm đồng.', lv: 2 },
      { zh: '我想買三本書和一支筆。', vi: 'Tôi muốn mua ba quyển sách và một cây bút.', lv: 3 }
    ],
    compareVi: 'Giống tiếng Việt: số + loại từ + danh từ (hai ly cà phê = 兩杯咖啡). Khác hai điểm: “này, kia” đứng ĐẦU (這杯咖啡 = ly cà phê này), và số 2 trước lượng từ là 兩.',
    pitfalls: ['✗ 二杯咖啡 → ✓ 兩杯咖啡', '✗ 三咖啡 → ✓ 三杯咖啡', '✗ 咖啡這杯 → ✓ 這杯咖啡'],
    taiwan: 'Tiền ở Đài Loan: nói là 塊 (kuài), viết là 元 (yuán). 一百五 là 150, còn 105 phải nói 一百零五.',
    roleRules: { S: 'Người làm hành động đứng đầu câu.', V: 'Động từ đứng sau chủ ngữ.', M: 'Số và lượng từ đi liền nhau, đứng TRƯỚC danh từ. “Này, kia” đứng trước cả số.', O: 'Danh từ đứng sau lượng từ.', N: 'Danh từ đứng sau lượng từ.', K: '多少錢 đứng cuối câu hỏi.', A: '一共 đứng trước số tiền.' },
    keywords: ['個', '杯', '兩'], check: [{ re: '[一二兩三四五六七八九十百幾這那每半][個杯張本支塊份碗家位台件間條隻次天瓶包]', msg: 'Câu cần có số (hoặc 這, 那) + lượng từ, ví dụ 兩杯, 這個.' }],
    memo: 'Số + lượng từ + đồ vật. Hai là 兩.'
  },
  {
    id: 'you', level: 'A1', name: 'Có và không có: 有 / 沒有', zh: 'S 有 O',
    purpose: '有 nghĩa là “có”: ai có cái gì, hoặc ở đâu có cái gì. Phủ định LUÔN là 沒有, không bao giờ nói 不有.',
    when: ['Nói mình có gì, không có gì', 'Nói ở đâu có gì', 'Hỏi cửa hàng có món nào đó không'],
    formulas: [
      { name: 'Có', parts: [['S', 'Ai / Ở đâu'], ['V', '有'], ['O', 'Cái gì']] },
      { name: 'Không có', parts: [['S', 'Ai / Ở đâu'], ['V', '沒有'], ['O', 'Cái gì']] },
      { name: 'Hỏi', parts: [['S', 'Ai / Ở đâu'], ['V', '有沒有'], ['O', 'Cái gì'], ['Pt', '？']] }
    ],
    breakdown: { zh: '這附近有便利商店。', vi: 'Gần đây có cửa hàng tiện lợi.', parts: [['這附近', 'S', '“Gần đây”: nơi chốn đứng ĐẦU câu, không cần 在.'], ['有', 'V', '“Có”.'], ['便利商店', 'O', 'Cái có ở đó.']] },
    examples: [
      { zh: '我有一個妹妹。', vi: 'Tôi có một em gái.', lv: 1 }, { zh: '我沒有錢。', vi: 'Tôi không có tiền.', lv: 1 },
      { zh: '你有沒有雨傘？', vi: 'Bạn có ô không?', lv: 2 }, { zh: '這附近有沒有捷運站？', vi: 'Gần đây có ga tàu điện ngầm không?', lv: 2 },
      { zh: '我們公司有兩百個人，可是沒有餐廳。', vi: 'Công ty chúng tôi có hai trăm người nhưng không có nhà ăn.', lv: 3 }
    ],
    compareVi: 'Giống tiếng Việt: “Tôi có…”, “Ở đây có…”. Khác: “không có” là 沒有, và câu hỏi hay dùng khuôn 有沒有…, đặt có và không có cạnh nhau.',
    pitfalls: ['✗ 我不有車 → ✓ 我沒有車', '✗ 在這附近有便利商店 → ✓ 這附近有便利商店', '✗ 你有沒有雨傘嗎？ → ✓ 你有沒有雨傘？ (đã có 有沒有 thì bỏ 嗎)'],
    taiwan: 'Vào cửa hàng ở Đài Loan, hỏi 請問有…嗎？ là vừa lịch sự vừa đủ ý: 請問有大一點的嗎？ (có cái to hơn một chút không ạ?).',
    roleRules: { S: 'Người có hoặc nơi có đứng đầu câu.', V: '有 / 沒有 đứng sau chủ ngữ, trước đồ vật.', O: 'Cái có được đứng sau 有.', M: 'Số và lượng từ đứng trước danh từ.', Pt: '嗎 ở cuối câu; đã có 有沒有 thì không dùng 嗎.', T: 'Thời gian đứng trước 有.', P: 'Nơi chốn đứng đầu câu, không cần 在.' },
    keywords: ['有', '沒'], check: [{ re: '有', msg: 'Câu cần có 有 hoặc 沒有.' }],
    memo: 'Không có = 沒有, đừng nói 不有.'
  },
  {
    id: 'xiang', level: 'A1', name: 'Muốn, biết, được phép: 想 / 會 / 可以', zh: 'S 想 / 會 / 可以 V',
    purpose: 'Đặt các chữ này ngay trước động từ: 想 (muốn), 要 (muốn chắc, sẽ), 會 (biết làm, sẽ), 可以 (được phép, có thể). Phủ định thêm 不 ở trước: 不想, 不會, 不可以.',
    when: ['Nói mong muốn, dự định', 'Nói mình biết làm gì', 'Xin phép: 我可以…嗎？'],
    formulas: [
      { name: 'Khẳng định', parts: [['S', 'Ai'], ['A', '想 / 會 / 可以'], ['V', 'Động từ'], ['O', 'Tân ngữ']] },
      { name: 'Phủ định', parts: [['S', 'Ai'], ['A', '不想 / 不會 / 不可以'], ['V', 'Động từ']] },
      { name: 'Xin phép', parts: [['S', '我'], ['A', '可以'], ['V', 'Động từ'], ['Pt', '嗎？']] }
    ],
    breakdown: { zh: '我想學中文。', vi: 'Tôi muốn học tiếng Hoa.', parts: [['我', 'S', 'Ai.'], ['想', 'A', '“Muốn”: đứng ngay trước động từ.'], ['學', 'V', '“Học”.'], ['中文', 'O', '“Tiếng Hoa”.']] },
    examples: [
      { zh: '我想喝水。', vi: 'Tôi muốn uống nước.', lv: 1 }, { zh: '他會說中文。', vi: 'Anh ấy biết nói tiếng Hoa.', lv: 1 },
      { zh: '這裡可以拍照嗎？', vi: 'Ở đây chụp ảnh được không?', lv: 2 }, { zh: '我不想去，我想在家睡覺。', vi: 'Tôi không muốn đi, tôi muốn ở nhà ngủ.', lv: 2 },
      { zh: '我明天要早起，所以不可以太晚睡。', vi: 'Mai tôi phải dậy sớm nên không được ngủ quá muộn.', lv: 3 }
    ],
    compareVi: 'Giống tiếng Việt: “muốn / biết / được” + động từ. Cẩn thận với 會: vừa là “biết làm” (我會開車), vừa là “sẽ” (明天會下雨). Xin phép thì dùng 可以, không dùng 會.',
    pitfalls: ['✗ 我想不去 → ✓ 我不想去', '✗ 我會坐這裡嗎？ (xin phép) → ✓ 我可以坐這裡嗎？', '✗ 我會游泳不 → ✓ 我不會游泳'],
    taiwan: 'Người Đài Loan nói 可以 suốt ngày: 可以啊！ (được chứ!), 這樣可以嗎？ (thế này được chưa?). Từ chối nhẹ nhàng thì nói 不太方便 (không tiện lắm).',
    roleRules: { S: 'Ai: đứng đầu câu.', A: '想 / 會 / 可以 đứng ngay trước động từ; 不 đứng trước chúng.', V: 'Động từ đứng sau 想 / 會 / 可以.', O: 'Tân ngữ đứng sau động từ.', Pt: '嗎 ở cuối câu hỏi.', T: 'Thời gian đứng trước 想 / 會 / 可以.', P: 'Nơi chốn đứng trước động từ.' },
    keywords: ['想', '要', '會', '可以'], check: [{ re: '(想|要|會|可以)', msg: 'Câu cần có 想, 要, 會 hoặc 可以 trước động từ.' }],
    memo: 'Muốn 想, biết 會, được phép 可以: đều đứng ngay trước động từ.'
  },
  {
    id: 'wen', level: 'A1', name: 'Từ để hỏi: 什麼 / 誰 / 哪裡 / 怎麼 / 幾', zh: 'S + V + 什麼？',
    purpose: 'Muốn hỏi chỗ nào thì thay đúng chỗ đó bằng từ để hỏi, giữ nguyên trật tự câu: 你喝咖啡 → 你喝什麼？ Không thêm 嗎 ở cuối.',
    when: ['Hỏi cái gì 什麼, ai 誰, ở đâu 哪裡', 'Hỏi mấy 幾, mấy giờ 幾點', 'Hỏi cách làm, cách đi 怎麼'],
    formulas: [
      { name: 'Cái gì, ở đâu, ai', parts: [['S', 'Ai'], ['V', 'Động từ'], ['K', '什麼 / 哪裡 / 誰']] },
      { name: 'Bằng cách nào', parts: [['S', 'Ai'], ['K', '怎麼'], ['V', 'Động từ']] },
      { name: 'Khi nào', parts: [['S', 'Ai'], ['K', '幾點 / 什麼時候'], ['V', 'Động từ']] }
    ],
    breakdown: { zh: '你要去哪裡？', vi: 'Bạn muốn đi đâu?', parts: [['你', 'S', 'Ai.'], ['要去', 'V', '“Muốn đi”.'], ['哪裡', 'K', '“Đâu”: đứng đúng chỗ của câu trả lời (我要去台北).']] },
    examples: [
      { zh: '這是什麼？', vi: 'Đây là cái gì?', lv: 1 }, { zh: '他是誰？', vi: 'Anh ấy là ai?', lv: 1 },
      { zh: '你幾點下班？', vi: 'Bạn tan làm lúc mấy giờ?', lv: 2 }, { zh: '請問，捷運站怎麼走？', vi: 'Xin hỏi, ga tàu điện ngầm đi thế nào?', lv: 2 },
      { zh: '你為什麼想學中文？', vi: 'Vì sao bạn muốn học tiếng Hoa?', lv: 3 }
    ],
    compareVi: 'Giống hệt tiếng Việt: “Bạn uống gì?” = 你喝什麼？, không đảo trật tự như tiếng Anh. Chỉ khác với “mấy giờ, khi nào”: tiếng Hoa đặt trước động từ (你幾點下班？).',
    pitfalls: ['✗ 你喝什麼嗎？ → ✓ 你喝什麼？', '✗ 你下班幾點？ → ✓ 你幾點下班？', '✗ 怎麼你來？ → ✓ 你怎麼來？ (đến bằng cách nào)'],
    taiwan: '“Ở đâu” ở Đài Loan là 哪裡 (nǎ lǐ), hầu như không ai nói 哪兒. Hỏi đường cứ mở đầu bằng 請問 hoặc 不好意思.',
    roleRules: { S: 'Chủ ngữ giữ nguyên đầu câu.', V: 'Động từ giữ nguyên vị trí.', K: 'Từ để hỏi đứng đúng chỗ của câu trả lời: 什麼 / 哪裡 / 誰 sau động từ; 怎麼 / 幾點 trước động từ.', O: 'Danh từ đứng sau 什麼 (什麼名字).', Pt: 'Đã có từ để hỏi thì không dùng 嗎.', A: '請問 đứng đầu câu.' },
    keywords: ['什麼', '誰', '哪裡', '怎麼', '幾'], check: [{ re: '(什麼|誰|哪|怎麼|幾|多少)', msg: 'Câu cần có một từ để hỏi: 什麼, 誰, 哪裡, 怎麼, 幾…' }],
    memo: 'Hỏi chỗ nào, thay chỗ đó. Không thêm 嗎.'
  },
  {
    id: 'riqi', level: 'A1', name: 'Ngày giờ: từ lớn đến nhỏ', zh: '月 → 號 → 星期 → 點',
    purpose: 'Tiếng Hoa nói thời gian từ lớn đến nhỏ: tháng, ngày, thứ, buổi, giờ, phút. Ngược hẳn với tiếng Việt. Cả cụm thời gian đứng trước động từ.',
    when: ['Hẹn giờ, đặt lịch', 'Nói ngày sinh, ngày thi', 'Hỏi hôm nay thứ mấy, ngày mấy'],
    formulas: [
      { name: 'Ngày tháng', parts: [['T', '五月'], ['T', '三號'], ['T', '星期一']] },
      { name: 'Giờ', parts: [['T', '早上 / 下午'], ['T', '九點'], ['T', '半 / 十分']] },
      { name: 'Trong câu', parts: [['S', 'Ai'], ['T', 'Khi nào'], ['V', 'Làm gì']] }
    ],
    breakdown: { zh: '我們星期五晚上七點見面。', vi: 'Bảy giờ tối thứ Sáu chúng ta gặp nhau.', parts: [['我們', 'S', 'Ai.'], ['星期五', 'T', 'Lớn nhất trước: thứ Sáu.'], ['晚上', 'T', 'Rồi đến buổi: tối.'], ['七點', 'T', 'Nhỏ nhất sau cùng: bảy giờ.'], ['見面', 'V', 'Việc làm đứng sau thời gian.']] },
    examples: [
      { zh: '今天星期幾？', vi: 'Hôm nay thứ mấy?', lv: 1 }, { zh: '現在九點半。', vi: 'Bây giờ chín rưỡi.', lv: 1 },
      { zh: '我的生日是五月三號。', vi: 'Sinh nhật tôi là ngày 3 tháng 5.', lv: 2 }, { zh: '我明天早上八點上班。', vi: 'Tám giờ sáng mai tôi đi làm.', lv: 2 },
      { zh: '考試是五月十五號星期六下午兩點。', vi: 'Kỳ thi vào hai giờ chiều thứ Bảy, ngày 15 tháng 5.', lv: 3 }
    ],
    compareVi: 'Tiếng Việt: “7 giờ tối thứ Sáu”. Tiếng Hoa lật ngược lại: 星期五晚上七點 (thứ Sáu, tối, 7 giờ). Tháng và ngày cũng vậy: 五月三號 là ngày 3 tháng 5.',
    pitfalls: ['✗ 七點晚上 → ✓ 晚上七點', '✗ 三號五月 → ✓ 五月三號', '✗ 二點 → ✓ 兩點 (hai giờ)'],
    taiwan: 'Nói chuyện dùng 號 cho ngày, giấy tờ viết 日. Chủ nhật là 星期日 hoặc 星期天, khẩu ngữ hay nói 禮拜天. Chữ 期 ở Đài Loan đọc qí.',
    roleRules: { S: 'Ai: đứng đầu câu.', T: 'Thời gian xếp từ LỚN đến NHỎ: tháng, ngày, thứ, buổi, giờ; cả cụm đứng trước động từ.', V: 'Động từ đứng sau thời gian (hoặc 是 đứng trước ngày giờ).', K: '幾 đứng đúng chỗ của con số.' },
    keywords: ['點', '月', '號', '星期'], check: [{ re: '(點|月|號|日|星期|禮拜|年)', msg: 'Câu cần có ngày, thứ hoặc giờ, xếp từ lớn đến nhỏ.' }],
    memo: 'Lớn trước, nhỏ sau: tháng, ngày, thứ, buổi, giờ.'
  },
  {
    id: 'zhengzai', level: 'A1', name: 'Đang làm gì: 在 / 正在 + động từ', zh: 'S 在 V',
    purpose: '在 đứng ngay trước động từ để nói việc đang diễn ra. 正在 nhấn mạnh “đúng lúc này”. Phủ định dùng 沒有: 我沒有在睡覺.',
    when: ['Trả lời điện thoại: đang làm gì', 'Tả việc đang xảy ra', 'Xin đợi: 我在開會'],
    formulas: [
      { name: 'Đang', parts: [['S', 'Ai'], ['A', '在 / 正在'], ['V', 'Động từ'], ['O', 'Tân ngữ']] },
      { name: 'Đang ở đâu làm gì', parts: [['S', 'Ai'], ['P', '在 + nơi chốn'], ['V', 'Động từ'], ['O', 'Tân ngữ']] },
      { name: 'Không phải đang', parts: [['S', 'Ai'], ['A', '沒有在'], ['V', 'Động từ']] }
    ],
    breakdown: { zh: '我在吃飯，等一下打給你。', vi: 'Tôi đang ăn cơm, lát nữa gọi cho bạn.', parts: [['我', 'S', 'Ai.'], ['在', 'A', '“Đang”: đứng sát trước động từ.'], ['吃飯', 'V', 'Việc đang làm.'], ['等一下', 'T', '“Lát nữa”.'], ['打給你', 'V', '“Gọi cho bạn”: cách nói rất hay gặp ở Đài Loan.']] },
    examples: [
      { zh: '我在看書。', vi: 'Tôi đang đọc sách.', lv: 1 }, { zh: '你在做什麼？', vi: 'Bạn đang làm gì?', lv: 1 },
      { zh: '他正在開會，請等一下。', vi: 'Anh ấy đang họp, xin đợi một chút.', lv: 2 }, { zh: '外面在下雨。', vi: 'Bên ngoài đang mưa.', lv: 2 },
      { zh: '媽媽在廚房煮飯，爸爸在客廳看電視。', vi: 'Mẹ đang nấu cơm trong bếp, bố đang xem tivi ở phòng khách.', lv: 3 }
    ],
    compareVi: '“Đang” = 在, đúng vị trí như tiếng Việt: tôi ĐANG ăn = 我在吃. Cùng chữ 在 nhưng theo sau là nơi chốn thì nghĩa là “ở”: 我在家 (tôi ở nhà).',
    pitfalls: ['✗ 我吃飯在 → ✓ 我在吃飯', '✗ 我不在睡覺 → ✓ 我沒有在睡覺', '✗ 我在吃飯了 → ✓ 我在吃飯'],
    taiwan: 'Người Đài Loan hay nói 我在忙 (tôi đang bận) khi chưa nghe máy được, và nhắn 等一下打給你 (lát nữa gọi lại).',
    roleRules: { S: 'Ai: đứng đầu câu.', A: '在 / 正在 đứng ngay trước động từ.', P: '“在 + nơi chốn” đứng trước động từ, lúc đó không cần thêm 在 “đang”.', V: 'Động từ đứng sau 在.', O: 'Tân ngữ đứng sau động từ.', K: 'Từ để hỏi đứng sau động từ.' },
    keywords: ['在'], check: [{ re: '在', msg: 'Câu cần có 在 (hoặc 正在) trước động từ.' }],
    memo: '在 + động từ = đang. 在 + nơi chốn = ở.'
  },
  {
    id: 'yiqi', level: 'A1', name: 'Rủ rê: 一起…吧 / 好不好？', zh: '我們 一起 V 吧',
    purpose: 'Muốn rủ ai làm gì, thêm 一起 (cùng nhau) trước động từ và 吧 ở cuối câu. Muốn hỏi ý thì thay 吧 bằng 好不好？',
    when: ['Rủ bạn đi ăn, đi chơi', 'Đề nghị nhẹ nhàng', 'Nhận lời, từ chối lịch sự'],
    formulas: [
      { name: 'Rủ', parts: [['S', '我們'], ['A', '一起'], ['V', 'Động từ'], ['Pt', '吧']] },
      { name: 'Hỏi ý', parts: [['S', '我們'], ['A', '一起'], ['V', 'Động từ'], ['Pt', '，好不好？']] },
      { name: 'Cùng với ai', parts: [['S', 'Ai'], ['P', '跟 + người'], ['A', '一起'], ['V', 'Động từ']] }
    ],
    breakdown: { zh: '我們一起去吃飯吧！', vi: 'Chúng mình cùng đi ăn cơm đi!', parts: [['我們', 'S', '“Chúng mình”.'], ['一起', 'A', '“Cùng nhau”: trước động từ.'], ['去吃飯', 'V', '“Đi ăn cơm”: 去 + việc sẽ làm.'], ['吧', 'Pt', 'Cuối câu: “đi, nhé”, nghe mềm và thân.']] },
    examples: [
      { zh: '我們走吧！', vi: 'Chúng ta đi thôi!', lv: 1 }, { zh: '我們一起喝咖啡，好不好？', vi: 'Mình cùng uống cà phê nhé?', lv: 1 },
      { zh: '你要不要跟我一起去？', vi: 'Bạn có muốn đi cùng tôi không?', lv: 2 }, { zh: '好啊，我們幾點見面？', vi: 'Được chứ, mấy giờ mình gặp nhau?', lv: 2 },
      { zh: '不好意思，我今天有事，下次吧。', vi: 'Xin lỗi, hôm nay tôi có việc, để lần sau nhé.', lv: 3 }
    ],
    compareVi: '一起 = “cùng”, 吧 = “đi, nhé”, đúng chỗ như tiếng Việt: mình CÙNG đi ăn ĐI = 我們一起去吃飯吧. “Cùng với ai” là 跟 + người + 一起.',
    pitfalls: ['✗ 我們去吃飯一起 → ✓ 我們一起去吃飯', '✗ 我一起跟你去 → ✓ 我跟你一起去', '✗ 吧我們走 → ✓ 我們走吧'],
    taiwan: 'Từ chối thẳng 不要 nghe hơi cụt. Người Đài Loan thường nói 不好意思，我有事 (xin lỗi, tôi có việc) hoặc 下次吧 (để lần sau nhé).',
    roleRules: { S: 'Ai: đứng đầu câu.', A: '一起 đứng ngay trước động từ.', V: 'Động từ đứng sau 一起.', O: 'Tân ngữ đứng sau động từ.', P: '“跟 + người” đứng trước 一起.', Pt: '吧 đứng cuối câu.', T: 'Thời gian đứng trước 一起.' },
    keywords: ['一起', '吧'], check: [{ re: '(一起|吧|好不好|要不要)', msg: 'Câu rủ rê cần có 一起, 吧, 好不好 hoặc 要不要.' }],
    memo: '一起 trước động từ, 吧 cuối câu.'
  },
  {
    id: 'bi', level: 'A2', name: 'So sánh: A 比 B + tính từ', zh: 'A 比 B + Adj',
    purpose: '比 nghĩa là “so với”. A 比 B + tính từ = A hơn B. Hơn bao nhiêu thì đặt SAU tính từ: 一點, 很多. “Không bằng” là A 沒有 B + tính từ. “Bằng nhau” là A 跟 B 一樣.',
    when: ['So giá, so kích thước', 'Chọn món, chọn đường đi', 'So thời tiết, so công việc'],
    formulas: [
      { name: 'Hơn', parts: [['S', 'A'], ['K', '比'], ['N', 'B'], ['Adj', 'Tính từ'], ['C', '(一點 / 很多)']] },
      { name: 'Không bằng', parts: [['S', 'A'], ['K', '沒有'], ['N', 'B'], ['Adj', 'Tính từ']] },
      { name: 'Bằng nhau', parts: [['S', 'A'], ['K', '跟'], ['N', 'B'], ['K', '一樣'], ['Adj', 'Tính từ']] }
    ],
    breakdown: { zh: '高鐵比火車快很多。', vi: 'Tàu cao tốc nhanh hơn tàu hỏa nhiều.', parts: [['高鐵', 'S', 'A: cái đang nói tới.'], ['比', 'K', '“So với”.'], ['火車', 'N', 'B: cái đem ra so.'], ['快', 'Adj', 'Tính từ trần, KHÔNG thêm 很.'], ['很多', 'C', 'Hơn bao nhiêu: đứng sau tính từ.']] },
    examples: [
      { zh: '今天比昨天冷。', vi: 'Hôm nay lạnh hơn hôm qua.', lv: 1 }, { zh: '我比弟弟高。', vi: 'Tôi cao hơn em trai.', lv: 1 },
      { zh: '這家比那家便宜一點。', vi: 'Quán này rẻ hơn quán kia một chút.', lv: 2 }, { zh: '騎機車沒有坐捷運安全。', vi: 'Đi xe máy không an toàn bằng đi tàu điện ngầm.', lv: 2 },
      { zh: '台北的房租比台南貴很多，可是工作機會也比較多。', vi: 'Tiền nhà ở Đài Bắc đắt hơn Đài Nam nhiều, nhưng cơ hội việc làm cũng nhiều hơn.', lv: 3 }
    ],
    compareVi: 'Tiếng Việt: “A đắt HƠN B”, tính từ đứng trước. Tiếng Hoa: A 比 B 貴, kéo B lên trước tính từ. Trong câu 比 không dùng 很.',
    pitfalls: ['✗ 今天比昨天很冷 → ✓ 今天比昨天冷很多', '✗ 我高比他 → ✓ 我比他高', '✗ 我比他不高 → ✓ 我沒有他高'],
    taiwan: 'Không nhắc tới B thì dùng 比較: 這個比較便宜 (cái này rẻ hơn). Nghe rất tự nhiên khi chọn đồ.',
    roleRules: { S: 'A, cái đang nói tới, đứng đầu.', K: '比 / 沒有 / 跟 đứng ngay sau A; 一樣 đứng sau B.', N: 'B đứng sau 比, trước tính từ.', Adj: 'Tính từ đứng sau B, không thêm 很.', C: 'Mức chênh (一點, 很多) đứng sau tính từ.', A: 'Trong câu 比 không dùng 很.' },
    keywords: ['比', '沒有', '一樣'], check: [{ re: '(比|沒有|一樣)', msg: 'Câu so sánh cần có 比, 沒有 hoặc 一樣.' }],
    memo: 'A 比 B + tính từ. Không có 很.'
  },
  {
    id: 'cong', level: 'A2', name: 'Từ… đến…, cách bao xa: 從…到… / 離', zh: '從 A 到 B / A 離 B',
    purpose: '從 A 到 B nghĩa là “từ A đến B”, dùng cho cả nơi chốn lẫn thời gian, đứng trước động từ. Nói xa gần thì dùng 離: A 離 B 很遠 / 很近.',
    when: ['Chỉ đường, nói tuyến xe', 'Nói giờ làm: từ mấy giờ đến mấy giờ', 'Nói xa gần, mất bao lâu'],
    formulas: [
      { name: 'Từ… đến…', parts: [['K', '從'], ['P', 'A'], ['K', '到'], ['P', 'B'], ['V', '要'], ['M', 'Bao lâu']] },
      { name: 'Xa gần', parts: [['S', 'A'], ['K', '離'], ['P', 'B'], ['Adj', '很遠 / 很近']] }
    ],
    breakdown: { zh: '從我家到公司要三十分鐘。', vi: 'Từ nhà tôi đến công ty mất ba mươi phút.', parts: [['從', 'K', '“Từ”.'], ['我家', 'P', 'Điểm đi.'], ['到', 'K', '“Đến”.'], ['公司', 'P', 'Điểm đến.'], ['要', 'V', '“Mất, cần” (thời gian).'], ['三十分鐘', 'M', 'Bao lâu.']] },
    examples: [
      { zh: '我從越南來。', vi: 'Tôi từ Việt Nam đến.', lv: 1 }, { zh: '我家離公司很近。', vi: 'Nhà tôi gần công ty.', lv: 1 },
      { zh: '我從早上九點工作到下午六點。', vi: 'Tôi làm việc từ chín giờ sáng đến sáu giờ chiều.', lv: 2 }, { zh: '從台北到高雄坐高鐵要多久？', vi: 'Từ Đài Bắc đến Cao Hùng đi tàu cao tốc mất bao lâu?', lv: 2 },
      { zh: '從捷運站走到我家大概十分鐘，離便利商店也不遠。', vi: 'Đi bộ từ ga tàu điện ngầm tới nhà tôi khoảng mười phút, cũng không xa cửa hàng tiện lợi.', lv: 3 }
    ],
    compareVi: '從…到… đúng trật tự “từ… đến…”. Khác ở chỗ cả cụm phải đứng TRƯỚC động từ. Còn “nhà tôi xa công ty” là 我家離公司很遠: đưa 離 + nơi chốn lên trước 遠.',
    pitfalls: ['✗ 我來從越南 → ✓ 我從越南來', '✗ 我家很遠離公司 → ✓ 我家離公司很遠', '✗ 從我家公司要半小時 → ✓ 從我家到公司要半小時'],
    taiwan: 'Hỏi đi bao lâu: 要多久？ Hỏi xa không: 離這裡遠嗎？ Người Đài Loan hay tính đường bằng thời gian đi, ít nói bao nhiêu cây số.',
    roleRules: { S: 'Chủ ngữ đứng đầu câu.', K: '從 đứng trước điểm đi, 到 đứng trước điểm đến, 離 đứng giữa hai nơi.', P: 'Nơi chốn đứng ngay sau 從, 到 hoặc 離.', V: 'Động từ đứng sau cụm 從…到….', M: 'Khoảng thời gian đứng cuối câu.', Adj: '遠 / 近 đứng cuối, sau 離 + nơi chốn.', T: 'Mốc thời gian đi liền sau 從 / 到.' },
    keywords: ['從', '到', '離'], check: [{ re: '(從|離)', msg: 'Câu cần có 從…到… hoặc 離.' }],
    memo: 'Từ… đến… = 從…到…, đứng trước động từ. Xa gần = 離.'
  },
  {
    id: 'kuaiyao', level: 'A2', name: 'Sắp… rồi: 快要…了', zh: '快要 V 了',
    purpose: '快要…了 báo việc sắp xảy ra. Có giờ cụ thể thì dùng 就要…了. Riêng 了 ở cuối câu báo tình hình đã đổi: 下雨了 (mưa rồi), 我不去了 (tôi không đi nữa).',
    when: ['Giục bạn: sắp muộn, sắp hết giờ', 'Báo tình hình mới: mưa rồi, đói rồi', 'Đổi ý: thôi không… nữa'],
    formulas: [
      { name: 'Sắp', parts: [['S', 'Ai / Cái gì'], ['A', '快要 / 快'], ['V', 'Động từ'], ['Pt', '了']] },
      { name: 'Có giờ cụ thể', parts: [['S', 'Ai'], ['T', '明天'], ['A', '就要'], ['V', 'Động từ'], ['Pt', '了']] },
      { name: 'Không… nữa', parts: [['S', 'Ai'], ['A', '不'], ['V', 'Động từ'], ['Pt', '了']] }
    ],
    breakdown: { zh: '電影快要開始了。', vi: 'Phim sắp bắt đầu rồi.', parts: [['電影', 'S', 'Phim.'], ['快要', 'A', '“Sắp”: đứng trước động từ.'], ['開始', 'V', '“Bắt đầu”.'], ['了', 'Pt', 'Bắt buộc có 了 ở cuối: “rồi”.']] },
    examples: [
      { zh: '快要下雨了。', vi: 'Sắp mưa rồi.', lv: 1 }, { zh: '我餓了。', vi: 'Tôi đói rồi.', lv: 1 },
      { zh: '公車快來了，快一點！', vi: 'Xe buýt sắp đến rồi, nhanh lên!', lv: 2 }, { zh: '我明天就要回越南了。', vi: 'Mai là tôi về Việt Nam rồi.', lv: 2 },
      { zh: '我快要遲到了，我們下次再聊吧。', vi: 'Tôi sắp muộn rồi, lần sau mình nói chuyện tiếp nhé.', lv: 3 }
    ],
    compareVi: '“Sắp… rồi” = 快要…了, hai đầu ôm lấy động từ giống hệt tiếng Việt. “Không… nữa” = 不…了: 我不喝了 = tôi không uống nữa.',
    pitfalls: ['✗ 電影快要開始 → ✓ 電影快要開始了', '✗ 明天快要考試了 → ✓ 明天就要考試了 (có giờ cụ thể thì dùng 就要)', '✗ 我沒去了 (đổi ý) → ✓ 我不去了'],
    taiwan: 'Giục nhau ở Đài Loan: 快一點！ (nhanh lên!), 來不及了！ (không kịp nữa rồi!).',
    roleRules: { S: 'Chủ ngữ đứng đầu câu.', A: '快要 / 就要 / 不 đứng trước động từ.', V: 'Động từ đứng giữa 快要 và 了.', Pt: '了 đứng cuối câu.', T: 'Thời gian cụ thể đứng trước 就要.', O: 'Tân ngữ đứng sau động từ, trước 了.' },
    keywords: ['快', '要', '了'], check: [{ re: '了', msg: 'Câu cần có 了 ở cuối: 快要…了, hoặc 不…了.' }],
    memo: '快要…了: thiếu 了 là thiếu “rồi”.'
  },
  {
    id: 'jieguo', level: 'A2', name: 'Làm xong, nghe hiểu: 完 / 到 / 懂 / 好', zh: 'V完 / V到 / V懂 / V好',
    purpose: 'Gắn một chữ ngay sau động từ để nói KẾT QUẢ: 吃完 (ăn xong), 找到 (tìm thấy), 聽懂 (nghe hiểu), 做好 (làm xong). “Không được” thì chen 不 vào giữa: 聽不懂 (nghe không hiểu), 找不到 (tìm không thấy).',
    when: ['Báo đã xong việc', 'Nói nghe hiểu hay không', 'Nói tìm thấy, mua được, không thấy'],
    formulas: [
      { name: 'Có kết quả', parts: [['S', 'Ai'], ['V', 'Động từ'], ['C', '完 / 到 / 懂'], ['Pt', '了']] },
      { name: 'Chưa có kết quả', parts: [['S', 'Ai'], ['A', '還沒'], ['V', 'Động từ'], ['C', '完 / 到 / 懂']] },
      { name: 'Không thể', parts: [['S', 'Ai'], ['V', 'Động từ'], ['A', '不'], ['C', '到 / 懂 / 完'], ['O', 'Tân ngữ']] }
    ],
    breakdown: { zh: '我找不到我的鑰匙。', vi: 'Tôi không tìm thấy chìa khóa của tôi.', parts: [['我', 'S', 'Ai.'], ['找', 'V', 'Hành động: tìm.'], ['不', 'A', 'Chen vào giữa: không đạt kết quả.'], ['到', 'C', 'Kết quả: “thấy, được”.'], ['我的鑰匙', 'O', 'Cái cần tìm.']] },
    examples: [
      { zh: '我吃完了。', vi: 'Tôi ăn xong rồi.', lv: 1 }, { zh: '你聽懂了嗎？', vi: 'Bạn nghe hiểu chưa?', lv: 1 },
      { zh: '對不起，我聽不懂。', vi: 'Xin lỗi, tôi nghe không hiểu.', lv: 2 }, { zh: '我買到票了！', vi: 'Tôi mua được vé rồi!', lv: 2 },
      { zh: '報告還沒寫完，今天大概做不完了。', vi: 'Báo cáo vẫn chưa viết xong, hôm nay chắc làm không xong rồi.', lv: 3 }
    ],
    compareVi: 'Tiếng Việt cũng có: ăn XONG, nghe HIỂU, tìm THẤY. Câu phủ định cũng y hệt: “nghe KHÔNG hiểu” = 聽不懂. Đừng nói 不聽懂.',
    pitfalls: ['✗ 我不聽懂 → ✓ 我聽不懂', '✗ 我沒聽懂了 → ✓ 我沒聽懂', '✗ 我找了到 → ✓ 我找到了'],
    taiwan: 'Câu cửa miệng: 聽懂了嗎？ (nghe hiểu chưa?), 找不到 (không thấy đâu), 準備好了嗎？ (chuẩn bị xong chưa?).',
    roleRules: { S: 'Ai: đứng đầu câu.', V: 'Động từ đứng trước bổ ngữ kết quả.', C: '完 / 到 / 懂 / 好 dính liền sau động từ (hoặc sau 不).', A: '不 chen giữa động từ và kết quả; 還沒 đứng trước động từ.', Pt: '了 đứng cuối câu.', O: 'Tân ngữ đứng sau bổ ngữ kết quả.' },
    keywords: ['完', '到', '懂', '好'], check: [{ re: '(完|到|懂|好|見)', msg: 'Câu cần có kết quả ngay sau động từ: 完, 到, 懂, 好…' }],
    memo: 'Động từ + kết quả. Không được thì chen 不 vào giữa.'
  },
  {
    id: 'ruguo', level: 'A2', name: 'Nếu… thì…: 如果…，就…', zh: '如果…，S 就…',
    purpose: 'Vế đầu nêu điều kiện với 如果, vế sau nêu kết quả với 就. 就 đứng SAU chủ ngữ của vế sau. Nói chuyện hay thêm …的話 ở cuối vế đầu.',
    when: ['Lên kế hoạch có điều kiện', 'Đưa lời khuyên', 'Thương lượng, hẹn hò'],
    formulas: [
      { name: 'Đầy đủ', parts: [['K', '如果'], ['Cl', 'Điều kiện'], ['S', 'Ai'], ['K', '就'], ['V', 'Kết quả']] },
      { name: 'Khẩu ngữ', parts: [['Cl', 'Điều kiện'], ['K', '的話'], ['S', 'Ai'], ['K', '就'], ['V', 'Kết quả']] }
    ],
    breakdown: { zh: '如果明天下雨，我就不去了。', vi: 'Nếu mai mưa thì tôi không đi nữa.', parts: [['如果', 'K', '“Nếu”.'], ['明天下雨', 'Cl', 'Điều kiện.'], ['我', 'S', 'Chủ ngữ của vế sau.'], ['就', 'K', '“Thì”: đứng SAU chủ ngữ.'], ['不去了', 'V', 'Kết quả.']] },
    examples: [
      { zh: '如果你有問題，就問我。', vi: 'Nếu bạn có câu hỏi thì hỏi tôi.', lv: 1 }, { zh: '太貴的話，我就不買。', vi: 'Nếu đắt quá thì tôi không mua.', lv: 1 },
      { zh: '如果有時間，我就跟你去。', vi: 'Nếu có thời gian thì tôi đi với bạn.', lv: 2 }, { zh: '如果你不舒服，就早點回家休息吧。', vi: 'Nếu bạn không khỏe thì về nhà nghỉ sớm đi.', lv: 2 },
      { zh: '如果這個週末天氣好的話，我們就去陽明山走走，好不好？', vi: 'Nếu cuối tuần này trời đẹp thì mình lên núi Dương Minh dạo chơi nhé?', lv: 3 }
    ],
    compareVi: '如果…就… = “nếu… thì…”. Bẫy duy nhất: “thì TÔI” là 我就, chủ ngữ đứng trước 就, không nói 就我.',
    pitfalls: ['✗ 如果下雨，就我不去 → ✓ 如果下雨，我就不去', '✗ 我不去，如果下雨 → ✓ 如果下雨，我就不去 (vế “nếu” đứng trước)', '✗ 如果下雨，但是我不去 → ✓ 如果下雨，我就不去'],
    taiwan: 'Người Đài Loan rất thích …的話: 可以的話 (nếu được), 方便的話 (nếu tiện), nghe lịch sự hơn.',
    roleRules: { K: '如果 đứng đầu vế điều kiện; 就 đứng sau chủ ngữ của vế kết quả, trước động từ.', Cl: 'Điều kiện đứng ngay sau 如果, trước 的話.', S: 'Chủ ngữ của vế sau đứng TRƯỚC 就.', V: 'Kết quả đứng sau 就.' },
    keywords: ['如果', '就', '的話'], check: [{ re: '(如果|要是|的話)', msg: 'Câu cần có 如果 (hoặc 的話) để nêu điều kiện.' }, { re: '就', msg: 'Vế sau nên có 就.' }],
    memo: 'Nếu 如果, thì 就. Chủ ngữ đứng trước 就.'
  },
  {
    id: 'yibian', level: 'A2', name: 'Vừa… vừa…: 一邊…一邊… / 又…又…', zh: '一邊 V 一邊 V',
    purpose: 'Hai HÀNH ĐỘNG cùng lúc: 一邊…一邊…. Hai TÍNH CHẤT cùng có: 又…又…. Tiếng Việt dùng chung “vừa… vừa…”, tiếng Hoa thì tách riêng.',
    when: ['Kể việc làm cùng lúc', 'Khen chê một món, một nơi', 'Tả thói quen'],
    formulas: [
      { name: 'Hai việc cùng lúc', parts: [['S', 'Ai'], ['K', '一邊'], ['V', 'Việc 1'], ['K', '一邊'], ['V', 'Việc 2']] },
      { name: 'Hai tính chất', parts: [['S', 'Cái gì'], ['K', '又'], ['Adj', 'Tính chất 1'], ['K', '又'], ['Adj', 'Tính chất 2']] }
    ],
    breakdown: { zh: '我一邊聽音樂一邊寫功課。', vi: 'Tôi vừa nghe nhạc vừa làm bài tập.', parts: [['我', 'S', 'Ai.'], ['一邊', 'K', '“Vừa” thứ nhất.'], ['聽音樂', 'V', 'Việc 1.'], ['一邊', 'K', '“Vừa” thứ hai.'], ['寫功課', 'V', 'Việc 2.']] },
    examples: [
      { zh: '她一邊走一邊唱歌。', vi: 'Cô ấy vừa đi vừa hát.', lv: 1 }, { zh: '這家店又便宜又好吃。', vi: 'Quán này vừa rẻ vừa ngon.', lv: 1 },
      { zh: '不要一邊開車一邊看手機。', vi: 'Đừng vừa lái xe vừa xem điện thoại.', lv: 2 }, { zh: '今天又濕又冷。', vi: 'Hôm nay vừa ẩm vừa lạnh.', lv: 2 },
      { zh: '我喜歡一邊喝咖啡一邊看書，又安靜又舒服。', vi: 'Tôi thích vừa uống cà phê vừa đọc sách, vừa yên tĩnh vừa dễ chịu.', lv: 3 }
    ],
    compareVi: 'Quán vừa rẻ vừa ngon là hai tính chất: 又便宜又好吃, không nói 一邊便宜. Vừa đi vừa hát là hai việc: 一邊走一邊唱歌.',
    pitfalls: ['✗ 一邊便宜一邊好吃 → ✓ 又便宜又好吃', '✗ 又很便宜又很好吃 → ✓ 又便宜又好吃 (bỏ 很)', '✗ 我一邊聽音樂和寫功課 → ✓ 我一邊聽音樂一邊寫功課'],
    taiwan: 'Nói nhanh thì rút thành 邊…邊…: 邊走邊吃 (vừa đi vừa ăn), đúng kiểu đi chợ đêm Đài Loan.',
    roleRules: { S: 'Chủ ngữ đứng đầu câu.', K: 'Mỗi việc cần một 一邊; mỗi tính chất cần một 又.', V: 'Động từ đứng ngay sau 一邊.', Adj: 'Tính từ đứng ngay sau 又, không thêm 很.', A: '不要 đứng đầu lời khuyên.' },
    keywords: ['一邊', '又'], check: [{ re: '(邊.+邊|又.+又)', msg: 'Câu cần đủ cặp 一邊…一邊… hoặc 又…又….' }],
    memo: 'Việc: 一邊…一邊…. Tính chất: 又…又….'
  }
);

(function () {
  const put = (after, list) => { const i = window.LESSONS.findIndex(l => l.id === after); window.LESSONS.splice(i + 1, 0, ...list); };
  put('a1-3', [
    { id: 'a1-4', level: 'A1', title: 'Bao nhiêu tiền?', goal: 'Đếm, gọi món, hỏi giá với 個, 杯, 張.', structures: ['liang'],
      vocab: [['個', '一個人', 'một người', 'Lượng từ dùng được cho nhiều thứ nhất.'], ['杯', '一杯咖啡', 'một ly cà phê'], ['張', '兩張票', 'hai tấm vé', 'Cho vật phẳng: vé, giấy, bàn.'], ['本', '三本書', 'ba quyển sách'], ['兩', '兩個人', 'hai người', 'Số 2 khi đứng trước lượng từ.'], ['塊', '一百塊', 'một trăm đồng'], ['多少錢', '這個多少錢？', 'Cái này bao nhiêu tiền?'], ['這個'], ['那個'], ['要', '我要這個。', 'Tôi lấy cái này.'], ['一共', '一共兩百塊。', 'Tổng cộng hai trăm đồng.'], ['票'], ['紅茶']],
      order: [
        { s: 'liang', vi: 'Tôi muốn một ly hồng trà.', p: '我/S 要/V 一杯/M 紅茶/O' },
        { s: 'liang', vi: 'Ly cà phê này bao nhiêu tiền?', p: '這杯/M 咖啡/N 多少錢/K' },
        { s: 'liang', vi: 'Tôi muốn mua hai tấm vé.', p: '我/S 想買/V 兩張/M 票/O', extra: '二張/M', extraNote: 'Trước lượng từ dùng 兩, không dùng 二.' },
        { s: 'liang', vi: 'Nhà tôi có bốn người.', p: '我家/S 有/V 四個/M 人/O' },
        { s: 'liang', vi: 'Ba ly cà phê này tổng cộng hai trăm đồng.', p: '這三杯/M 咖啡/N 一共/A 兩百塊/O', why: '這 đứng đầu: 這三杯咖啡 = ba ly cà phê này.' }
      ],
      type: [
        { s: 'liang', vi: 'Tôi muốn hai ly cà phê.', a: ['我要兩杯咖啡。'], frame: 'S + 要 + số + 杯 + N' },
        { s: 'liang', vi: 'Cái này bao nhiêu tiền?', a: ['這個多少錢？'], frame: '這個 + 多少錢？' },
        { s: 'liang', vi: 'Nhà tôi có ba người.', a: ['我家有三個人。'], alts: [{ a: '我們家有三個人。', note: '我們家 cũng rất tự nhiên.' }], frame: 'S + 有 + số + 個 + 人' },
        { s: 'liang', vi: 'Tổng cộng một trăm năm mươi đồng.', a: ['一共一百五十塊。'], alts: [{ a: '一共一百五。', note: 'Nói nhanh, người Đài Loan hay bỏ 十塊.' }, { a: '一共一百五十元。', note: '元 dùng nhiều trong văn viết.' }], frame: '一共 + số + 塊' }
      ],
      create: { prompt: 'Bạn đang ở quán trà sữa. Viết 2 câu: gọi món (có số lượng) và hỏi giá.', models: ['我要兩杯紅茶。', '這個多少錢？'] } },
    { id: 'a1-5', level: 'A1', title: 'Có hay không có?', goal: 'Nói mình có gì, hỏi ở đâu có gì với 有 / 沒有.', structures: ['you'],
      vocab: [['有'], ['沒有', '我沒有雨傘。', 'Tôi không có ô.'], ['附近', '這附近', 'gần đây'], ['便利商店'], ['捷運站'], ['雨傘'], ['錢'], ['時間', '我今天沒有時間。', 'Hôm nay tôi không có thời gian.'], ['哥哥'], ['妹妹'], ['餐廳'], ['車'], ['問題', '我有一個問題。', 'Tôi có một câu hỏi.']],
      order: [
        { s: 'you', vi: 'Tôi có một em gái.', p: '我/S 有/V 一個/M 妹妹/O' },
        { s: 'you', vi: 'Hôm nay tôi không có thời gian.', p: '我/S 今天/T 沒有/V 時間/O', alts: [{ p: '今天 我 沒有 時間', note: 'Thời gian đầu câu: cũng đúng.' }] },
        { s: 'you', vi: 'Gần đây có cửa hàng tiện lợi.', p: '這附近/S 有/V 便利商店/O', extra: '在/P', extraNote: 'Nơi chốn đứng đầu câu 有 thì không cần 在.' },
        { s: 'you', vi: 'Bạn có ô không?', p: '你/S 有沒有/V 雨傘/O', extra: '嗎/Pt', extraNote: 'Đã có 有沒有 thì không thêm 嗎.' },
        { s: 'you', vi: 'Gần đây có ga tàu điện ngầm không?', p: '這附近/S 有/V 捷運站/O 嗎/Pt' },
        { s: 'you', vi: 'Công ty chúng tôi không có nhà ăn.', p: '我們公司/S 沒有/V 餐廳/O' }
      ],
      type: [
        { s: 'you', vi: 'Tôi không có tiền.', a: ['我沒有錢。'], alts: [{ a: '我沒錢。', note: 'Nói gọn, rất hay dùng.' }], frame: 'S + 沒有 + N' },
        { s: 'you', vi: 'Bạn có thời gian không?', a: ['你有沒有時間？'], alts: [{ a: '你有時間嗎？', note: 'Cũng đúng, hỏi thẳng với 嗎.' }, { a: '你有空嗎？', note: '有空 = rảnh, rất tự nhiên khi rủ bạn.' }], frame: 'S + 有沒有 + N？' },
        { s: 'you', vi: 'Gần đây có nhà hàng không?', a: ['這附近有沒有餐廳？'], alts: [{ a: '這附近有餐廳嗎？', note: 'Cũng đúng.' }, { a: '附近有餐廳嗎？', note: 'Bỏ 這 cũng tự nhiên.' }], frame: '這附近 + 有沒有 + N？' },
        { s: 'you', vi: 'Tôi có hai anh trai.', a: ['我有兩個哥哥。'], frame: 'S + 有 + số + 個 + N' }
      ],
      create: { prompt: 'Viết 2 câu: phòng hoặc túi của bạn có gì, không có gì.', models: ['我的房間有一張桌子。', '我沒有車，可是有一台腳踏車。'] } },
    { id: 'a1-6', level: 'A1', title: 'Tôi muốn, tôi biết, tôi được', goal: 'Nói mong muốn, khả năng, xin phép với 想, 會, 可以.', structures: ['xiang'],
      vocab: [['想', '我想喝水。', 'Tôi muốn uống nước.'], ['會', '我會開車。', 'Tôi biết lái xe.', 'Cũng nghĩa là “sẽ”: 明天會下雨.'], ['可以', '可以啊！', 'Được chứ!'], ['說'], ['學'], ['中文'], ['喝'], ['水'], ['睡覺'], ['休息'], ['拍照'], ['這裡'], ['坐', '我可以坐這裡嗎？', 'Tôi ngồi đây được không?']],
      order: [
        { s: 'xiang', vi: 'Tôi muốn uống nước.', p: '我/S 想/A 喝/V 水/O' },
        { s: 'xiang', vi: 'Cô ấy biết nói tiếng Hoa.', p: '她/S 會/A 說/V 中文/O' },
        { s: 'xiang', vi: 'Tôi ngồi đây được không?', p: '我/S 可以/A 坐/V 這裡/O 嗎/Pt' },
        { s: 'xiang', vi: 'Hôm nay tôi không muốn đi làm.', p: '我/S 今天/T 不想/A 上班/V', alts: [{ p: '今天 我 不想 上班', note: 'Thời gian đầu câu: cũng đúng.' }] },
        { s: 'xiang', vi: 'Ở đây không được chụp ảnh.', p: '這裡/S 不可以/A 拍照/V' },
        { s: 'xiang', vi: 'Bạn biết lái xe không?', p: '你/S 會/A 開車/V 嗎/Pt', extra: '是/V', extraNote: 'Không cần 是 trước 會.' }
      ],
      type: [
        { s: 'xiang', vi: 'Tôi muốn học tiếng Hoa.', a: ['我想學中文。'], alts: [{ a: '我要學中文。', note: '要 nghe chắc chắn hơn 想.' }], frame: 'S + 想 + V + O' },
        { s: 'xiang', vi: 'Tôi không biết lái xe.', a: ['我不會開車。'], frame: 'S + 不會 + V' },
        { s: 'xiang', vi: 'Tôi chụp ảnh ở đây được không?', a: ['我可以在這裡拍照嗎？'], alts: [{ a: '這裡可以拍照嗎？', note: 'Hỏi chung “ở đây có được chụp không”, cũng rất tự nhiên.' }, { a: '可以在這裡拍照嗎？', note: 'Bỏ 我 cũng đúng.' }], frame: 'S + 可以 + 在 + nơi chốn + V + 嗎？' },
        { s: 'xiang', vi: 'Cô ấy muốn nghỉ ngơi.', a: ['她想休息。'], alts: [{ a: '她要休息。', note: 'Cũng đúng.' }], frame: 'S + 想 + V' }
      ],
      create: { prompt: 'Viết 2 câu: một việc bạn muốn làm cuối tuần, một việc bạn biết hoặc không biết làm.', models: ['這個週末我想去看電影。', '我會開車，可是不會游泳。'] } },
    { id: 'a1-7', level: 'A1', title: 'Hỏi đường, hỏi người', goal: 'Đặt câu hỏi với 什麼, 誰, 哪裡, 怎麼, 幾.', structures: ['wen'],
      vocab: [['什麼', '這是什麼？', 'Đây là cái gì?'], ['誰'], ['哪裡', '你在哪裡？', 'Bạn ở đâu?'], ['怎麼', '怎麼走？', 'Đi thế nào?'], ['幾', '幾個人？', 'Mấy người?'], ['幾點', '現在幾點？', 'Bây giờ mấy giờ?'], ['為什麼'], ['請問'], ['走', '往前走', 'đi thẳng'], ['左轉'], ['右轉'], ['車站'], ['名字', '你叫什麼名字？', 'Bạn tên là gì?']],
      order: [
        { s: 'wen', vi: 'Bạn tên là gì?', p: '你/S 叫/V 什麼/K 名字/O' },
        { s: 'wen', vi: 'Bạn muốn đi đâu?', p: '你/S 要去/V 哪裡/K', extra: '嗎/Pt', extraNote: 'Đã có từ để hỏi 哪裡 thì không thêm 嗎.' },
        { s: 'wen', vi: 'Xin hỏi, nhà ga đi thế nào?', p: '請問/A 車站/S 怎麼/K 走/V' },
        { s: 'wen', vi: 'Bạn tan làm lúc mấy giờ?', p: '你/S 幾點/K 下班/V' },
        { s: 'wen', vi: 'Người kia là ai?', p: '那個人/S 是/V 誰/K' },
        { s: 'wen', vi: 'Nhà vệ sinh ở đâu?', p: '廁所/S 在/V 哪裡/K' }
      ],
      type: [
        { s: 'wen', vi: 'Đây là cái gì?', a: ['這是什麼？'], frame: '這 + 是 + 什麼？' },
        { s: 'wen', vi: 'Bạn ở đâu?', a: ['你在哪裡？'], frame: 'S + 在 + 哪裡？' },
        { s: 'wen', vi: 'Bây giờ mấy giờ rồi?', a: ['現在幾點了？'], alts: [{ a: '現在幾點？', note: 'Bỏ 了 cũng đúng.' }], frame: '現在 + 幾點 + 了？' },
        { s: 'wen', vi: 'Xin hỏi, ga tàu điện ngầm đi thế nào?', a: ['請問，捷運站怎麼走？'], alts: [{ a: '請問，怎麼去捷運站？', note: '怎麼去 hỏi đi bằng gì, 怎麼走 hỏi đường đi.' }], frame: '請問 + nơi chốn + 怎麼 + 走？' }
      ],
      create: { prompt: 'Bạn lạc đường ở Đài Bắc. Viết 2 câu hỏi người qua đường.', models: ['請問，台北車站怎麼走？', '請問，廁所在哪裡？'] } },
    { id: 'a1-8', level: 'A1', title: 'Mấy giờ? Ngày mấy?', goal: 'Nói ngày giờ từ lớn đến nhỏ, hẹn lịch.', structures: ['riqi'],
      vocab: [['現在'], ['點', '三點', 'ba giờ'], ['半', '九點半', 'chín giờ rưỡi'], ['月', '五月', 'tháng Năm'], ['號', '三號', 'ngày mùng ba'], ['星期', '星期一', 'thứ Hai', 'Chữ 期 ở Đài Loan đọc qí.'], ['生日'], ['見面'], ['昨天'], ['今天'], ['明天'], ['考試'], ['電影']],
      order: [
        { s: 'riqi', vi: 'Hôm nay là thứ mấy?', p: '今天/S 是/V 星期幾/K' },
        { s: 'riqi', vi: 'Bây giờ là ba giờ chiều.', p: '現在/S 是/V 下午/T 三點/T' },
        { s: 'riqi', vi: 'Bảy giờ tối thứ Sáu chúng ta gặp nhau.', p: '我們/S 星期五/T 晚上/T 七點/T 見面/V', alts: [{ p: '星期五 晚上 七點 我們 見面', note: 'Đưa cả cụm thời gian lên đầu câu: cũng đúng.' }] },
        { s: 'riqi', vi: 'Sinh nhật tôi là ngày 3 tháng 5.', p: '我的生日/S 是/V 五月/T 三號/T' },
        { s: 'riqi', vi: 'Tám giờ sáng mai tôi đi làm.', p: '我/S 明天/T 早上/T 八點/T 上班/V', alts: [{ p: '明天 早上 八點 我 上班', note: 'Đúng, nhấn mạnh thời gian.' }] }
      ],
      type: [
        { s: 'riqi', vi: 'Bây giờ chín rưỡi.', a: ['現在九點半。'], alts: [{ a: '現在是九點半。', note: 'Thêm 是 cũng đúng.' }], frame: '現在 + giờ' },
        { s: 'riqi', vi: 'Hôm nay thứ mấy?', a: ['今天星期幾？'], alts: [{ a: '今天是星期幾？', note: 'Cũng đúng.' }, { a: '今天禮拜幾？', note: '禮拜 rất hay dùng khi nói chuyện ở Đài Loan.' }], frame: '今天 + 星期幾？' },
        { s: 'riqi', vi: 'Sinh nhật tôi là ngày 10 tháng 8.', a: ['我的生日是八月十號。'], alts: [{ a: '我的生日是八月十日。', note: '日 dùng trong giấy tờ, nói chuyện dùng 號.' }], frame: 'S + 是 + tháng + ngày' },
        { s: 'riqi', vi: 'Hai giờ chiều mai chúng tôi họp.', a: ['我們明天下午兩點開會。'], alts: [{ a: '明天下午兩點我們開會。', note: 'Đúng.' }], frame: 'S + ngày + buổi + giờ + V' }
      ],
      create: { prompt: 'Viết 2 câu hẹn bạn: ngày nào, mấy giờ, làm gì.', models: ['我們星期六下午三點去看電影。', '我明天早上七點半要去車站。'] } },
    { id: 'a1-9', level: 'A1', title: 'Bạn đang làm gì đấy?', goal: 'Tả việc đang diễn ra với 在 / 正在.', structures: ['zhengzai'],
      vocab: [['正在', '他正在開會。', 'Anh ấy đang họp.'], ['做', '你在做什麼？', 'Bạn đang làm gì?'], ['看書'], ['看電視'], ['吃飯'], ['洗澡'], ['下雨'], ['等一下', '請等一下。', 'Xin đợi một chút.'], ['打電話'], ['房間'], ['客廳'], ['廚房'], ['外面']],
      order: [
        { s: 'zhengzai', vi: 'Bạn đang làm gì?', p: '你/S 在/A 做/V 什麼/K' },
        { s: 'zhengzai', vi: 'Tôi đang đọc sách.', p: '我/S 在/A 看/V 書/O' },
        { s: 'zhengzai', vi: 'Bên ngoài đang mưa.', p: '外面/S 在/A 下雨/V' },
        { s: 'zhengzai', vi: 'Mẹ đang nấu cơm trong bếp.', p: '媽媽/S 在廚房/P 煮飯/V' },
        { s: 'zhengzai', vi: 'Tôi không phải đang ngủ.', p: '我/S 沒有/A 在/A 睡覺/V', extra: '不/A', extraNote: 'Phủ định việc đang làm dùng 沒有, không dùng 不.' }
      ],
      type: [
        { s: 'zhengzai', vi: 'Tôi đang ăn cơm.', a: ['我在吃飯。'], alts: [{ a: '我正在吃飯。', note: '正在 nhấn mạnh đúng lúc này.' }], frame: 'S + 在 + V' },
        { s: 'zhengzai', vi: 'Anh ấy đang gọi điện thoại.', a: ['他在打電話。'], alts: [{ a: '他正在打電話。', note: 'Cũng đúng.' }], frame: 'S + 在 + V' },
        { s: 'zhengzai', vi: 'Bạn đang xem gì?', a: ['你在看什麼？'], frame: 'S + 在 + V + 什麼？' },
        { s: 'zhengzai', vi: 'Em gái tôi đang xem tivi ở phòng khách.', a: ['我妹妹在客廳看電視。'], alts: [{ a: '我的妹妹在客廳看電視。', note: 'Thêm 的 cũng đúng; với người nhà thường bỏ 的.' }], frame: 'S + 在 + nơi chốn + V + O' }
      ],
      create: { prompt: 'Nhìn quanh bạn lúc này: ai đang làm gì? Viết 2 câu.', models: ['我在房間學中文。', '我的室友正在洗澡。'] } },
    { id: 'a1-10', level: 'A1', title: 'Đi ăn cùng nhau nhé!', goal: 'Rủ bạn, nhận lời, từ chối khéo với 一起…吧.', structures: ['yiqi'],
      vocab: [['一起', '我們一起走。', 'Chúng ta cùng đi.'], ['吧', '走吧！', 'Đi thôi!'], ['跟', '跟我來。', 'Đi theo tôi.'], ['好不好'], ['要不要', '要不要喝茶？', 'Uống trà không?'], ['朋友'], ['電影'], ['晚餐'], ['週末'], ['下次', '下次吧。', 'Để lần sau nhé.'], ['有事', '我今天有事。', 'Hôm nay tôi có việc.'], ['爬山'], ['火鍋']],
      order: [
        { s: 'yiqi', vi: 'Chúng mình cùng đi ăn cơm đi!', p: '我們/S 一起/A 去吃飯/V 吧/Pt' },
        { s: 'yiqi', vi: 'Tôi xem phim cùng bạn bè.', p: '我/S 跟朋友/P 一起/A 看/V 電影/O' },
        { s: 'yiqi', vi: 'Bạn có muốn đi cùng tôi không?', p: '你/S 要不要/A 跟我/P 一起/A 去/V', extra: '嗎/Pt', extraNote: '要不要 đã là câu hỏi, không thêm 嗎.' },
        { s: 'yiqi', vi: 'Cuối tuần mình cùng đi leo núi nhé!', p: '我們/S 週末/T 一起/A 去爬山/V 吧/Pt', alts: [{ p: '週末 我們 一起 去爬山 吧', note: 'Thời gian đầu câu: cũng đúng.' }] },
        { s: 'yiqi', vi: 'Xin lỗi, hôm nay tôi có việc.', p: '不好意思/A 我/S 今天/T 有事/V', alts: [{ p: '不好意思 今天 我 有事', note: 'Cũng đúng.' }] }
      ],
      type: [
        { s: 'yiqi', vi: 'Chúng ta đi thôi!', a: ['我們走吧！'], alts: [{ a: '走吧！', note: 'Nói gọn, rất hay dùng.' }], frame: 'S + V + 吧' },
        { s: 'yiqi', vi: 'Chúng mình cùng uống cà phê đi.', a: ['我們一起喝咖啡吧。'], alts: [{ a: '我們一起去喝咖啡吧。', note: 'Thêm 去 = đi uống cà phê.' }, { a: '一起喝咖啡吧。', note: 'Bỏ 我們 cũng tự nhiên.' }], frame: 'S + 一起 + V + O + 吧' },
        { s: 'yiqi', vi: 'Tôi ăn tối cùng đồng nghiệp.', a: ['我跟同事一起吃晚餐。'], alts: [{ a: '我和同事一起吃晚餐。', note: '和 cũng đúng; nói chuyện ở Đài Loan hay dùng 跟.' }, { a: '我跟同事一起吃晚飯。', note: '晚餐 phổ biến hơn 晚飯 ở Đài Loan.' }], frame: 'S + 跟 + người + 一起 + V' }
      ],
      create: { prompt: 'Rủ một người bạn làm gì đó cuối tuần (2 câu: lời rủ và giờ hẹn).', models: ['週末我們一起去夜市吧！', '星期六晚上六點，好不好？'] } }
  ]);
  put('a2-2', [
    { id: 'a2-3', level: 'A2', title: 'Cái nào rẻ hơn?', goal: 'So sánh hơn, kém, bằng với 比, 沒有, 一樣.', structures: ['bi'],
      vocab: [['比', '今天比昨天冷。', 'Hôm nay lạnh hơn hôm qua.'], ['比較', '這個比較便宜。', 'Cái này rẻ hơn.'], ['一點', '便宜一點', 'rẻ hơn một chút'], ['一樣', '一樣貴', 'đắt như nhau'], ['高'], ['快'], ['便宜'], ['安全'], ['房租'], ['機車'], ['高鐵'], ['火車'], ['弟弟'], ['公車']],
      order: [
        { s: 'bi', vi: 'Hôm nay lạnh hơn hôm qua.', p: '今天/S 比/K 昨天/N 冷/Adj' },
        { s: 'bi', vi: 'Quán này rẻ hơn quán kia một chút.', p: '這家/S 比/K 那家/N 便宜/Adj 一點/C' },
        { s: 'bi', vi: 'Tàu cao tốc nhanh hơn tàu hỏa nhiều.', p: '高鐵/S 比/K 火車/N 快/Adj 很多/C', extra: '很/A', extraNote: 'Trong câu 比 không dùng 很 trước tính từ.' },
        { s: 'bi', vi: 'Tôi không cao bằng anh trai.', p: '我/S 沒有/K 哥哥/N 高/Adj' },
        { s: 'bi', vi: 'Cái này đắt bằng cái kia.', p: '這個/S 跟/K 那個/N 一樣/K 貴/Adj' }
      ],
      type: [
        { s: 'bi', vi: 'Anh ấy cao hơn tôi.', a: ['他比我高。'], frame: 'A + 比 + B + Adj' },
        { s: 'bi', vi: 'Hôm nay nóng hơn hôm qua một chút.', a: ['今天比昨天熱一點。'], alts: [{ a: '今天比昨天熱一點點。', note: '一點點 = một chút xíu.' }], frame: 'A + 比 + B + Adj + 一點' },
        { s: 'bi', vi: 'Cái này không đắt bằng cái kia.', a: ['這個沒有那個貴。'], alts: [{ a: '這個沒那個貴。', note: 'Bỏ 有 khi nói nhanh.' }], frame: 'A + 沒有 + B + Adj' },
        { s: 'bi', vi: 'Đi tàu điện ngầm nhanh hơn đi xe buýt nhiều.', a: ['坐捷運比坐公車快很多。'], alts: [{ a: '搭捷運比搭公車快很多。', note: '搭 rất hay dùng ở Đài Loan cho tàu xe.' }], frame: 'A + 比 + B + Adj + 很多' }
      ],
      create: { prompt: 'So sánh hai quán ăn, hai thành phố hoặc hai cách đi làm (2 câu).', models: ['台南比台北熱。', '坐公車沒有騎機車快。'] } },
    { id: 'a2-4', level: 'A2', title: 'Từ nhà đến công ty', goal: 'Nói đường đi, giờ làm, xa gần với 從…到… và 離.', structures: ['cong'],
      vocab: [['從', '我從越南來。', 'Tôi từ Việt Nam đến.'], ['到', '到台北', 'đến Đài Bắc'], ['離', '離這裡很近', 'gần chỗ này'], ['遠'], ['近'], ['多久', '要多久？', 'Mất bao lâu?'], ['分鐘'], ['小時', '一個小時', 'một tiếng'], ['走路', '走路十分鐘', 'đi bộ mười phút'], ['公車'], ['大概'], ['學校'], ['車站']],
      order: [
        { s: 'cong', vi: 'Tôi từ Việt Nam đến.', p: '我/S 從越南/P 來/V' },
        { s: 'cong', vi: 'Từ nhà tôi đến công ty mất ba mươi phút.', p: '從/K 我家/P 到/K 公司/P 要/V 三十分鐘/M', alts: [{ p: '從 公司 到 我家 要 三十分鐘', note: 'Đi chiều ngược lại, thời gian như nhau.' }] },
        { s: 'cong', vi: 'Nhà tôi gần ga tàu điện ngầm.', p: '我家/S 離/K 捷運站/P 很近/Adj', alts: [{ p: '捷運站 離 我家 很近', note: 'Đảo hai nơi, nghĩa không đổi.' }] },
        { s: 'cong', vi: 'Tôi làm việc từ chín giờ sáng đến sáu giờ chiều.', p: '我/S 從早上九點/T 工作/V 到下午六點/T', alts: [{ p: '我 從早上九點 到下午六點 工作', note: 'Cũng đúng.' }] },
        { s: 'cong', vi: 'Từ Đài Bắc đến Cao Hùng mất bao lâu?', p: '從/K 台北/P 到/K 高雄/P 要/V 多久/M' }
      ],
      type: [
        { s: 'cong', vi: 'Công ty cách nhà tôi rất xa.', a: ['公司離我家很遠。'], alts: [{ a: '我家離公司很遠。', note: 'Đảo hai nơi, nghĩa không đổi.' }], frame: 'A + 離 + B + 很遠' },
        { s: 'cong', vi: 'Từ đây đến ga mất mười phút.', a: ['從這裡到車站要十分鐘。'], alts: [{ a: '從這裡到車站十分鐘。', note: 'Bỏ 要 khi nói nhanh.' }], frame: '從 + A + 到 + B + 要 + thời gian' },
        { s: 'cong', vi: 'Tôi làm việc từ thứ Hai đến thứ Sáu.', a: ['我從星期一工作到星期五。'], alts: [{ a: '我從星期一到星期五工作。', note: 'Cũng đúng.' }, { a: '我星期一到星期五上班。', note: 'Rất tự nhiên khi nói chuyện.' }, { a: '我從星期一到星期五上班。', note: 'Cũng đúng.' }], frame: 'S + 從 + thời gian + V + 到 + thời gian' },
        { s: 'cong', vi: 'Đi bộ mất bao lâu?', a: ['走路要多久？'], frame: 'Cách đi + 要多久？' }
      ],
      create: { prompt: 'Tả đường đi làm hoặc đi học của bạn: từ đâu đến đâu, đi gì, mất bao lâu.', models: ['從我家到學校坐公車要二十分鐘。', '我家離便利商店很近。'] } },
    { id: 'a2-5', level: 'A2', title: 'Sắp muộn rồi!', goal: 'Báo việc sắp xảy ra, đổi ý với 快要…了, 不…了.', structures: ['kuaiyao'],
      vocab: [['快要', '快要下雨了。', 'Sắp mưa rồi.'], ['就要', '明天就要考試了。', 'Mai là thi rồi.'], ['遲到'], ['來不及', '來不及了！', 'Không kịp nữa rồi!'], ['開始'], ['結束'], ['回家'], ['畢業'], ['餓'], ['快一點', '快一點！', 'Nhanh lên!'], ['火車'], ['聊天'], ['運動']],
      order: [
        { s: 'kuaiyao', vi: 'Phim sắp bắt đầu rồi.', p: '電影/S 快要/A 開始/V 了/Pt' },
        { s: 'kuaiyao', vi: 'Tàu sắp đến rồi.', p: '火車/S 快/A 來/V 了/Pt' },
        { s: 'kuaiyao', vi: 'Mai là tôi về Việt Nam rồi.', p: '我/S 明天/T 就要/A 回越南/V 了/Pt', alts: [{ p: '明天 我 就要 回越南 了', note: 'Thời gian đầu câu: cũng đúng.' }], extra: '快要/A', extraNote: 'Có 明天 (thời gian cụ thể) thì dùng 就要, không dùng 快要.' },
        { s: 'kuaiyao', vi: 'Chúng ta sắp muộn rồi.', p: '我們/S 快要/A 遲到/V 了/Pt' },
        { s: 'kuaiyao', vi: 'Tôi không uống nữa.', p: '我/S 不/A 喝/V 了/Pt' }
      ],
      type: [
        { s: 'kuaiyao', vi: 'Sắp mưa rồi.', a: ['快要下雨了。'], alts: [{ a: '快下雨了。', note: '快…了 cũng đúng.' }, { a: '要下雨了。', note: 'Cũng rất tự nhiên.' }], frame: '快要 + V + 了' },
        { s: 'kuaiyao', vi: 'Tôi sắp tốt nghiệp rồi.', a: ['我快要畢業了。'], alts: [{ a: '我快畢業了。', note: 'Cũng đúng.' }], frame: 'S + 快要 + V + 了' },
        { s: 'kuaiyao', vi: 'Tôi đói rồi.', a: ['我餓了。'], alts: [{ a: '我肚子餓了。', note: 'Rất tự nhiên.' }], frame: 'S + Adj + 了' },
        { s: 'kuaiyao', vi: 'Tôi không đi nữa.', a: ['我不去了。'], frame: 'S + 不 + V + 了' }
      ],
      create: { prompt: 'Viết 2 câu: một việc sắp xảy ra, một việc bạn đổi ý không làm nữa.', models: ['我的朋友快要來台灣了。', '今天太累了，我不去運動了。'] } },
    { id: 'a2-6', level: 'A2', title: 'Nghe hiểu chưa?', goal: 'Nói kết quả: làm xong, tìm thấy, nghe không hiểu.', structures: ['jieguo'],
      vocab: [['完', '吃完', 'ăn xong'], ['懂', '聽懂', 'nghe hiểu'], ['找到', '找到了！', 'Tìm thấy rồi!'], ['聽不懂', '我聽不懂。', 'Tôi nghe không hiểu.'], ['找不到'], ['看到'], ['買到'], ['鑰匙'], ['功課'], ['報告'], ['準備好', '準備好了嗎？', 'Chuẩn bị xong chưa?'], ['再說一次', '請再說一次。', 'Xin nói lại lần nữa.']],
      order: [
        { s: 'jieguo', vi: 'Tôi ăn xong rồi.', p: '我/S 吃/V 完/C 了/Pt' },
        { s: 'jieguo', vi: 'Xin lỗi, tôi nghe không hiểu.', p: '對不起/A 我/S 聽/V 不/A 懂/C' },
        { s: 'jieguo', vi: 'Tôi mua được vé rồi.', p: '我/S 買/V 到/C 票/O 了/Pt', alts: [{ p: '我 買 到 了 票', note: 'Cũng đúng, hay gặp trong văn viết.' }] },
        { s: 'jieguo', vi: 'Anh ấy không tìm thấy chìa khóa.', p: '他/S 找/V 不/A 到/C 鑰匙/O' },
        { s: 'jieguo', vi: 'Báo cáo vẫn chưa viết xong.', p: '報告/S 還沒/A 寫/V 完/C', extra: '了/Pt', extraNote: 'Đã có 還沒 thì bỏ 了.' }
      ],
      type: [
        { s: 'jieguo', vi: 'Tôi nghe hiểu rồi.', a: ['我聽懂了。'], frame: 'S + V + 懂 + 了' },
        { s: 'jieguo', vi: 'Tôi không tìm thấy điện thoại.', a: ['我找不到手機。'], alts: [{ a: '我找不到我的手機。', note: 'Thêm 我的 cũng đúng.' }, { a: '我沒找到手機。', note: '沒找到 = chưa tìm thấy; 找不到 = tìm mãi không ra.' }], frame: 'S + V + 不到 + O' },
        { s: 'jieguo', vi: 'Bạn ăn xong chưa?', a: ['你吃完了嗎？'], alts: [{ a: '你吃完了沒？', note: 'Khẩu ngữ Đài Loan rất hay nói …了沒？' }, { a: '你吃完了沒有？', note: 'Cũng đúng.' }], frame: 'S + V + 完 + 了嗎？' },
        { s: 'jieguo', vi: 'Tôi vẫn chưa làm xong bài tập.', a: ['我還沒做完功課。'], alts: [{ a: '我還沒寫完功課。', note: '寫功課 rất hay dùng ở Đài Loan.' }, { a: '我功課還沒做完。', note: 'Đưa 功課 lên trước cũng tự nhiên.' }, { a: '我功課還沒寫完。', note: 'Cũng đúng.' }], frame: 'S + 還沒 + V + 完 + O' }
      ],
      create: { prompt: 'Viết 2 câu: việc bạn đã làm xong hôm nay, và một thứ bạn tìm không thấy hoặc nghe không hiểu.', models: ['我今天的工作做完了。', '老師說得太快，我聽不懂。'] } },
    { id: 'a2-7', level: 'A2', title: 'Nếu mai mưa thì sao?', goal: 'Đặt điều kiện, lên kế hoạch với 如果…就….', structures: ['ruguo'],
      vocab: [['如果', '如果下雨', 'nếu trời mưa'], ['就', '我就不去。', 'thì tôi không đi.'], ['的話', '可以的話', 'nếu được'], ['天氣'], ['帶', '帶雨傘', 'mang ô'], ['有空', '你有空嗎？', 'Bạn rảnh không?'], ['問題'], ['問'], ['早點', '早點睡', 'ngủ sớm một chút'], ['爬山'], ['生病'], ['醫生'], ['海邊']],
      order: [
        { s: 'ruguo', vi: 'Nếu trời mưa thì tôi không đi.', p: '如果/K 下雨/Cl 我/S 就/K 不去/V' },
        { s: 'ruguo', vi: 'Nếu bạn có câu hỏi thì hỏi tôi.', p: '如果/K 你有問題/Cl 就/K 問我/V' },
        { s: 'ruguo', vi: 'Nếu có thời gian thì tôi đi với bạn.', p: '如果/K 有時間/Cl 我/S 就/K 跟你去/V' },
        { s: 'ruguo', vi: 'Nếu đắt quá thì tôi không mua.', p: '太貴/Cl 的話/K 我/S 就/K 不買/V', why: '的話 đứng ở CUỐI vế điều kiện.' },
        { s: 'ruguo', vi: 'Nếu bạn ốm thì đi khám bác sĩ.', p: '如果/K 你生病了/Cl 就/K 去看醫生/V' }
      ],
      type: [
        { s: 'ruguo', vi: 'Nếu mai mưa thì tôi ở nhà.', a: ['如果明天下雨，我就在家。'], alts: [{ a: '明天下雨的話，我就在家。', note: 'Dùng 的話 cũng rất tự nhiên.' }, { a: '如果明天下雨，我就待在家。', note: '待在家 = ở yên trong nhà.' }], frame: '如果 + điều kiện，S + 就 + V' },
        { s: 'ruguo', vi: 'Nếu bạn rảnh thì chúng ta đi leo núi.', a: ['如果你有空，我們就去爬山。'], alts: [{ a: '你有空的話，我們就去爬山。', note: 'Cũng đúng.' }, { a: '如果你有時間，我們就去爬山。', note: '有時間 = có thời gian.' }], frame: '如果 + S + V，S + 就 + V' },
        { s: 'ruguo', vi: 'Nếu không đắt thì tôi mua.', a: ['如果不貴，我就買。'], alts: [{ a: '不貴的話，我就買。', note: 'Cũng đúng.' }], frame: '如果 + điều kiện，S + 就 + V' }
      ],
      create: { prompt: 'Viết 2 câu “nếu… thì…” về cuối tuần này của bạn.', models: ['如果天氣好，我就去海邊。', '如果很累的話，我就在家睡覺。'] } },
    { id: 'a2-8', level: 'A2', title: 'Vừa rẻ vừa ngon', goal: 'Nối hai việc, hai tính chất với 一邊…一邊…, 又…又….', structures: ['yibian'],
      vocab: [['一邊', '一邊走一邊說', 'vừa đi vừa nói'], ['又', '又便宜又好吃', 'vừa rẻ vừa ngon'], ['聽'], ['音樂'], ['唱歌'], ['走路'], ['開車'], ['手機'], ['功課'], ['舒服'], ['方便'], ['安靜'], ['聊天']],
      order: [
        { s: 'yibian', vi: 'Tôi vừa nghe nhạc vừa làm bài tập.', p: '我/S 一邊/K 聽音樂/V 一邊/K 寫功課/V', alts: [{ p: '我 一邊 寫功課 一邊 聽音樂', note: 'Đảo hai việc cũng đúng.' }] },
        { s: 'yibian', vi: 'Quán này vừa rẻ vừa ngon.', p: '這家店/S 又/K 便宜/Adj 又/K 好吃/Adj', alts: [{ p: '這家店 又 好吃 又 便宜', note: 'Đảo hai tính chất cũng đúng.' }] },
        { s: 'yibian', vi: 'Đừng vừa lái xe vừa xem điện thoại.', p: '不要/A 一邊/K 開車/V 一邊/K 看手機/V', alts: [{ p: '不要 一邊 看手機 一邊 開車', note: 'Cũng đúng.' }] },
        { s: 'yibian', vi: 'Hôm nay vừa ẩm vừa lạnh.', p: '今天/S 又/K 濕/Adj 又/K 冷/Adj', alts: [{ p: '今天 又 冷 又 濕', note: 'Cũng đúng.' }] },
        { s: 'yibian', vi: 'Chúng tôi vừa ăn vừa nói chuyện.', p: '我們/S 一邊/K 吃飯/V 一邊/K 聊天/V', alts: [{ p: '我們 一邊 聊天 一邊 吃飯', note: 'Cũng đúng.' }] }
      ],
      type: [
        { s: 'yibian', vi: 'Cô ấy vừa đi vừa hát.', a: ['她一邊走一邊唱歌。'], alts: [{ a: '她邊走邊唱歌。', note: 'Cách nói rút gọn.' }, { a: '她一邊走路一邊唱歌。', note: 'Cũng đúng.' }], frame: 'S + 一邊 + V + 一邊 + V' },
        { s: 'yibian', vi: 'Cái này vừa đẹp vừa rẻ.', a: ['這個又漂亮又便宜。'], alts: [{ a: '這個又便宜又漂亮。', note: 'Đảo lại cũng đúng.' }], frame: 'S + 又 + Adj + 又 + Adj' },
        { s: 'yibian', vi: 'Tôi vừa uống cà phê vừa đọc sách.', a: ['我一邊喝咖啡一邊看書。'], alts: [{ a: '我一邊看書一邊喝咖啡。', note: 'Đảo lại cũng đúng.' }], frame: 'S + 一邊 + V + 一邊 + V' }
      ],
      create: { prompt: 'Viết 1 câu về hai việc bạn hay làm cùng lúc và 1 câu khen một quán ăn.', models: ['我一邊坐捷運一邊學中文。', '那家餐廳又近又便宜。'] } }
  ]);
})();

/* Mẩu chuyện mở đầu mỗi bài: nghe cấu trúc trong một tình huống vui trước khi học công thức.
   l: [ai nói (n: nhân vật, b: 阿熊), chữ, nghĩa]; q: [câu hỏi, đúng, sai, sai] */
window.HOOKS = {
  'a1-1': { scene: 'taipei', npc: 'mei', l: [['n', '你好！我是小美。你是學生嗎？', 'Xin chào! Mình là Tiểu Mỹ. Bạn là học sinh à?'], ['b', '不是，我是熊。', 'Không, tớ là gấu.'], ['n', '我知道啦！你是台灣的熊嗎？', 'Mình biết rồi mà! Bạn là gấu Đài Loan à?'], ['b', '對，我是台灣黑熊！', 'Đúng, tớ là gấu đen Đài Loan!']], q: ['阿熊 là ai?', 'Gấu đen Đài Loan', 'Học sinh', 'Thầy giáo'] },
  'a1-2': { scene: 'kenting', npc: 'mei', l: [['n', '阿熊，你累不累？', 'A Hùng, cậu có mệt không?'], ['b', '我不累，可是太熱了！', 'Tớ không mệt, nhưng nóng quá!'], ['n', '你的毛很多，當然很熱！', 'Lông cậu nhiều thế, đương nhiên nóng rồi!'], ['b', '冰咖啡貴不貴？', 'Cà phê đá có đắt không?'], ['n', '不貴，我請你。', 'Không đắt, mình mời.']], q: ['阿熊 thấy thế nào?', 'Nóng quá', 'Mệt quá', 'Lạnh quá'] },
  'a1-3': { scene: 'tainan', npc: 'mei', l: [['n', '阿熊，你每天做什麼？', 'A Hùng, ngày nào cậu cũng làm gì?'], ['b', '我早上在家睡覺，下午在公園睡覺。', 'Buổi sáng tớ ngủ ở nhà, buổi chiều tớ ngủ ở công viên.'], ['n', '那晚上呢？', 'Thế buổi tối?'], ['b', '晚上我在夜市吃東西！', 'Buổi tối tớ ăn ở chợ đêm!']], q: ['Buổi chiều 阿熊 ngủ ở đâu?', 'Ở công viên', 'Ở nhà', 'Ở chợ đêm'] },
  'a1-4': { scene: 'boba', npc: 'clerk', l: [['b', '我要兩杯珍珠奶茶。', 'Tớ muốn hai ly trà sữa trân châu.'], ['n', '好，一共一百二十塊。', 'Vâng, tổng cộng một trăm hai mươi đồng.'], ['b', '那……一杯多少錢？', 'Thế… một ly bao nhiêu tiền?'], ['n', '一杯六十塊。', 'Một ly sáu mươi đồng.'], ['b', '我只有六十塊。', 'Tớ chỉ có sáu mươi đồng.']], q: ['阿熊 mua được mấy ly?', 'Một ly', 'Hai ly', 'Sáu ly'] },
  'a1-5': { scene: 'jiufen', npc: 'mei', l: [['n', '下雨了！你有沒有雨傘？', 'Mưa rồi! Cậu có ô không?'], ['b', '沒有，可是我有一片大葉子。', 'Không có, nhưng tớ có một chiếc lá to.'], ['n', '哈哈，這附近有便利商店。', 'Ha ha, gần đây có cửa hàng tiện lợi.'], ['b', '便利商店有雨傘嗎？', 'Cửa hàng tiện lợi có ô không?'], ['n', '有，也有茶葉蛋。', 'Có, cũng có cả trứng luộc nước trà.'], ['b', '那我們快去！', 'Thế mình đi nhanh lên!']], q: ['阿熊 có gì để che mưa?', 'Một chiếc lá to', 'Một cái ô', 'Một cái áo mưa'] },
  'a1-6': { scene: 'sunmoon', npc: 'captain', l: [['b', '我可以游泳嗎？', 'Cháu bơi được không ạ?'], ['n', '這裡不可以游泳。你會游泳嗎？', 'Ở đây không được bơi. Cháu biết bơi không?'], ['b', '不會。', 'Không ạ.'], ['n', '那你為什麼想游泳？', 'Thế sao cháu lại muốn bơi?'], ['b', '因為我想吃魚。', 'Vì cháu muốn ăn cá.']], q: ['Vì sao 阿熊 muốn bơi?', 'Vì muốn ăn cá', 'Vì trời nóng', 'Vì bơi rất giỏi'] },
  'a1-7': { scene: 'tamsui', npc: 'uncle', l: [['b', '請問，捷運站怎麼走？', 'Xin hỏi, ga tàu điện ngầm đi thế nào ạ?'], ['n', '往前走，然後左轉。', 'Đi thẳng, sau đó rẽ trái.'], ['b', '哪邊是左邊？', 'Bên nào là bên trái ạ?'], ['n', '你拿奶茶的手是右手。', 'Tay cháu cầm trà sữa là tay phải.'], ['b', '我兩隻手都拿奶茶。', 'Cả hai tay cháu đều cầm trà sữa.']], q: ['Phải rẽ bên nào?', 'Rẽ trái', 'Rẽ phải', 'Quay lại'] },
  'a1-8': { scene: 'alishan', npc: 'mei', l: [['n', '我們星期六早上五點見面，好不好？', 'Năm giờ sáng thứ Bảy mình gặp nhau nhé?'], ['b', '早上五點？！', 'Năm giờ sáng á?!'], ['n', '對，我們要看日出。', 'Ừ, mình đi ngắm bình minh.'], ['b', '下午五點可以嗎？', 'Năm giờ chiều được không?'], ['n', '下午五點只能看夕陽！', 'Năm giờ chiều thì chỉ ngắm được hoàng hôn!']], q: ['Muốn ngắm bình minh thì gặp lúc nào?', '5 giờ sáng thứ Bảy', '5 giờ chiều thứ Bảy', '5 giờ sáng Chủ nhật'] },
  'a1-9': { scene: 'tainan', npc: 'mei', l: [['n', '喂，阿熊，你在做什麼？', 'A lô, A Hùng, cậu đang làm gì đấy?'], ['b', '我在運動。', 'Tớ đang tập thể dục.'], ['n', '真的嗎？我聽到吃東西的聲音。', 'Thật không? Mình nghe thấy tiếng nhai.'], ['b', '我的嘴巴正在運動。', 'Miệng tớ đang tập thể dục.']], q: ['阿熊 thật ra đang làm gì?', 'Đang ăn', 'Đang chạy bộ', 'Đang ngủ'] },
  'a1-10': { scene: 'tainan', npc: 'mei', l: [['n', '我們一起去吃火鍋吧！', 'Mình cùng đi ăn lẩu đi!'], ['b', '好啊！幾點？', 'Được chứ! Mấy giờ?'], ['n', '今天晚上七點，好不好？', 'Bảy giờ tối nay nhé?'], ['b', '現在去，好不好？', 'Đi luôn bây giờ nhé?'], ['n', '現在才三點！', 'Bây giờ mới ba giờ!']], q: ['Hai bạn rủ nhau đi đâu?', 'Đi ăn lẩu', 'Đi xem phim', 'Đi leo núi'] },
  'a2-1': { scene: 'jiufen', npc: 'granny', l: [['n', '你吃過臭豆腐嗎？', 'Cháu ăn đậu phụ thối bao giờ chưa?'], ['b', '沒吃過，可是我聞過。', 'Chưa ăn, nhưng cháu ngửi rồi.'], ['n', '那你覺得怎麼樣？', 'Thế cháu thấy thế nào?'], ['b', '我以為有人沒洗腳。', 'Cháu tưởng có ai chưa rửa chân.'], ['n', '哈哈，吃了就會喜歡！', 'Ha ha, ăn rồi là thích ngay!']], q: ['阿熊 đã ăn đậu phụ thối chưa?', 'Chưa, mới ngửi thôi', 'Ăn rồi, rất ngon', 'Ăn rồi, không ngon'] },
  'a2-2': { scene: 'penghu', npc: 'mei', l: [['n', '阿熊，你歌唱得怎麼樣？', 'A Hùng, cậu hát thế nào?'], ['b', '我唱得很好！啦啦啦！', 'Tớ hát rất hay! La la la!'], ['n', '嗯……你跳舞跳得很好。', 'Ừm… cậu nhảy rất giỏi.'], ['b', '我還沒跳舞啊。', 'Tớ đã nhảy đâu.']], q: ['Vì sao 小美 khen 阿熊 nhảy giỏi?', 'Vì cậu ấy hát dở quá', 'Vì cậu ấy vừa nhảy xong', 'Vì cậu ấy nhờ khen'] },
  'a2-3': { scene: 'taitung', npc: 'pilot', l: [['b', '熱氣球比飛機快嗎？', 'Khinh khí cầu có nhanh hơn máy bay không ạ?'], ['n', '沒有，熱氣球比飛機慢很多。', 'Không, khinh khí cầu chậm hơn máy bay nhiều.'], ['b', '那比走路快嗎？', 'Thế có nhanh hơn đi bộ không ạ?'], ['n', '看風。有時候跟走路一樣慢。', 'Tùy gió. Có lúc chậm như đi bộ.'], ['b', '太好了，我最喜歡慢慢來。', 'Tuyệt, tớ thích nhất là cứ từ từ.']], q: ['Khinh khí cầu so với máy bay thế nào?', 'Chậm hơn nhiều', 'Nhanh hơn một chút', 'Nhanh bằng nhau'] },
  'a2-4': { scene: 'taipei', npc: 'staff', l: [['b', '請問，從這裡到淡水要多久？', 'Xin hỏi, từ đây tới Đạm Thủy mất bao lâu ạ?'], ['n', '坐捷運大概四十分鐘。', 'Đi tàu điện ngầm khoảng bốn mươi phút.'], ['b', '捷運站離夜市遠嗎？', 'Ga có xa chợ đêm không ạ?'], ['n', '不遠，走路五分鐘。', 'Không xa, đi bộ năm phút.'], ['b', '熊走路也是五分鐘嗎？', 'Gấu đi bộ cũng năm phút ạ?']], q: ['Đi tàu tới Đạm Thủy mất bao lâu?', 'Khoảng 40 phút', 'Khoảng 14 phút', '5 phút'] },
  'a2-5': { scene: 'alishan', npc: 'guide', l: [['n', '火車快要開了，請快一點！', 'Tàu sắp chạy rồi, xin nhanh lên!'], ['b', '等一下，我快要吃完了！', 'Đợi chút, tớ sắp ăn xong rồi!'], ['n', '車門要關了！', 'Cửa tàu sắp đóng rồi!'], ['b', '我不吃了，我不吃了！', 'Tớ không ăn nữa, không ăn nữa!']], q: ['Cuối cùng 阿熊 làm gì?', 'Thôi không ăn nữa', 'Ăn nốt rồi mới đi', 'Đợi chuyến sau'] },
  'a2-6': { scene: 'kaohsiung', npc: 'police', l: [['n', '你找到手機了嗎？', 'Cậu tìm thấy điện thoại chưa?'], ['b', '找到了！在我的包包裡。', 'Thấy rồi ạ! Trong túi của tớ.'], ['n', '那你剛剛為什麼找不到？', 'Thế sao vừa nãy tìm không thấy?'], ['b', '因為包包裡有太多零食。', 'Vì trong túi nhiều đồ ăn vặt quá.']], q: ['Điện thoại ở đâu?', 'Trong túi của 阿熊', 'Ở trên thuyền', 'Ở đồn cảnh sát'] },
  'a2-7': { scene: 'pingxi', npc: 'seller', l: [['n', '如果明天下雨，就不能放天燈了。', 'Nếu mai mưa thì không thả đèn trời được nữa.'], ['b', '如果我把雲吹走，就可以放嗎？', 'Nếu cháu thổi mây đi thì thả được ạ?'], ['n', '你吹得走的話，我就請你喝奶茶。', 'Cháu thổi đi được thì cô mời trà sữa.'], ['b', '呼……呼……', 'Phù… phù…']], q: ['Khi nào không thả được đèn trời?', 'Khi trời mưa', 'Khi trời tối', 'Khi hết đèn'] },
  'a2-8': { scene: 'tamsui', npc: 'uncle', l: [['n', '不要一邊騎車一邊喝奶茶！', 'Đừng vừa đạp xe vừa uống trà sữa!'], ['b', '可是奶茶又甜又冰……', 'Nhưng trà sữa vừa ngọt vừa mát…'], ['n', '那你一邊走一邊喝吧。', 'Thế thì vừa đi bộ vừa uống đi.'], ['b', '好，這樣又安全又好喝！', 'Vâng, thế này vừa an toàn vừa ngon!']], q: ['Bác khuyên 阿熊 làm gì?', 'Vừa đi bộ vừa uống', 'Vừa đạp xe vừa uống', 'Đừng uống trà sữa nữa'] },
  'b1-1': { scene: 'taipei', npc: 'minh', l: [['n', '阿熊，請把檔案寄給我。', 'A Hùng, gửi tệp cho mình nhé.'], ['b', '我把檔案放在桌上了。', 'Tớ để tệp trên bàn rồi.'], ['n', '桌上只有一張紙。', 'Trên bàn chỉ có một tờ giấy.'], ['b', '對，我把檔案畫在紙上了。', 'Đúng rồi, tớ vẽ tệp lên giấy rồi.']], q: ['阿熊 đã làm gì với tệp?', 'Vẽ ra giấy', 'Gửi qua email', 'Xóa mất rồi'] },
  'b1-2': { scene: 'taitung', npc: 'mei', l: [['n', '你為什麼沒來上課？', 'Sao cậu không tới lớp?'], ['b', '因為下雨，所以我沒去。', 'Vì trời mưa nên tớ không đi.'], ['n', '可是今天天氣很好啊。', 'Nhưng hôm nay trời rất đẹp mà.'], ['b', '雖然外面沒下雨，但是我的心裡在下雨。', 'Tuy ngoài trời không mưa, nhưng trong lòng tớ đang mưa.']], q: ['Hôm nay thời tiết thật ra thế nào?', 'Trời đẹp', 'Trời mưa', 'Có bão'] },
  'b2-1': { scene: 'boba', npc: 'mei', l: [['n', '冰箱裡的蛋糕呢？', 'Bánh kem trong tủ lạnh đâu rồi?'], ['b', '被吃掉了。', 'Bị ăn mất rồi.'], ['n', '被誰吃掉了？', 'Bị ai ăn mất?'], ['b', '被一隻熊吃掉了，不過不是我。', 'Bị một con gấu ăn mất, nhưng không phải tớ.']], q: ['Bánh kem bị ai ăn?', 'Một con gấu', '小美', 'Không ai cả'] },
  'b2-2': { scene: 'tainan', npc: 'minh', l: [['n', '隨著天氣變冷，火鍋店的生意越來越好。', 'Trời lạnh dần, quán lẩu ngày càng đông khách.'], ['b', '隨著火鍋店變多，我也越來越胖。', 'Quán lẩu nhiều lên, tớ cũng ngày càng béo.'], ['n', '這是趨勢，不是藉口。', 'Đó là xu hướng, không phải cái cớ.']], q: ['Vì sao 阿熊 béo lên?', 'Vì ăn lẩu nhiều', 'Vì trời lạnh lười đi', 'Vì mở quán lẩu'] },
  'c1-1': { scene: 'taipei', npc: 'minh', l: [['n', '由於預算有限，公司決定取消聚餐。', 'Do ngân sách có hạn, công ty quyết định hủy liên hoan.'], ['b', '在沒有聚餐的情況下，我無法工作。', 'Trong tình hình không có liên hoan, tôi không thể làm việc.'], ['n', '因此，你明天不用來了。', 'Vì vậy, mai bạn không cần đến nữa.'], ['b', '我是開玩笑的！', 'Tôi nói đùa thôi mà!']], q: ['Vì sao hủy liên hoan?', 'Ngân sách có hạn', 'Không ai muốn đi', 'Trời có bão'] },
  'c2-1': { scene: 'sunmoon', npc: 'mei', l: [['n', '運動固然辛苦，但對身體很好。', 'Tập thể dục cố nhiên vất vả, nhưng tốt cho sức khỏe.'], ['b', '與其去跑步，不如先吃一碗牛肉麵。', 'Thay vì đi chạy, chi bằng ăn một bát mì bò trước đã.'], ['n', '與其說你愛運動，不如說你愛吃。', 'Nói cậu yêu thể thao, chi bằng nói cậu yêu ăn thì đúng hơn.']], q: ['小美 nhận xét gì về 阿熊?', 'Thích ăn hơn thích tập', 'Tập rất chăm', 'Nấu mì bò ngon'] },
  'pe-1': { scene: 'taipei', npc: 'minh', l: [['n', '這個電路把交流電轉換成直流電。', 'Mạch này đổi điện xoay chiều thành điện một chiều.'], ['b', '我把便當轉換成體力。', 'Tớ đổi cơm hộp thành thể lực.'], ['n', '你的轉換效率很低。', 'Hiệu suất chuyển đổi của cậu thấp lắm.']], q: ['Mạch này làm gì?', 'Đổi xoay chiều thành một chiều', 'Đổi một chiều thành xoay chiều', 'Tăng điện áp'] },
  'pe-2': { scene: 'taipei', npc: 'minh', l: [['n', '溫度越高，效率越低。', 'Nhiệt độ càng cao, hiệu suất càng thấp.'], ['b', '我也是，天氣越熱，我越不想動。', 'Tớ cũng thế, trời càng nóng tớ càng lười động.'], ['n', '所以要加散熱片。', 'Vì thế phải lắp tản nhiệt.'], ['b', '給我一台冷氣就好。', 'Cho tớ một cái điều hòa là được.']], q: ['Nhiệt độ càng cao thì sao?', 'Hiệu suất càng thấp', 'Hiệu suất càng cao', 'Không ảnh hưởng gì'] },
  'pe-3': { scene: 'taipei', npc: 'minh', l: [['n', '一旦溫度過高，系統就會自動關機。', 'Một khi nhiệt độ quá cao, hệ thống sẽ tự tắt.'], ['b', '一旦肚子餓，我就會自動關機。', 'Một khi đói bụng, tớ cũng tự tắt.'], ['n', '機器上的乖乖不能吃喔！', 'Gói Kuai Kuai đặt trên máy không được ăn đâu nhé!'], ['b', '……太晚了。', '…Muộn rồi.']], q: ['阿熊 đã làm gì?', 'Ăn mất gói bim bim trên máy', 'Tắt máy', 'Làm máy nóng lên'] },
  'pe-4': { scene: 'taipei', npc: 'minh', l: [['n', '根據規格書，最高溫度是一百二十五度。', 'Theo datasheet, nhiệt độ cao nhất là một trăm hai mươi lăm độ.'], ['b', '為了安全，建議先休息一下。', 'Vì an toàn, đề nghị nghỉ một lát đã.'], ['n', '是機器要休息，還是你要休息？', 'Máy cần nghỉ hay cậu cần nghỉ?'], ['b', '根據我的經驗，都要。', 'Theo kinh nghiệm của tớ, cả hai.']], q: ['Nhiệt độ cao nhất là bao nhiêu?', '125 độ', '120 độ', '152 độ'] }
};

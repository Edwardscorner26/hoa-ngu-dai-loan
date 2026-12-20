/* Thư viện cấu trúc câu. Mỗi cấu trúc được dạy đầy đủ trước khi luyện. */
window.ROLES = {
  S: { vi: 'Chủ ngữ', c: 's' }, V: { vi: 'Động từ', c: 'v' }, O: { vi: 'Tân ngữ', c: 'o' }, T: { vi: 'Thời gian', c: 't' },
  P: { vi: 'Nơi chốn', c: 'p' }, A: { vi: 'Phó từ', c: 'a' }, Adj: { vi: 'Tính từ', c: 'adj' }, Pt: { vi: 'Trợ từ', c: 'pt' },
  M: { vi: 'Số lượng', c: 'm' }, C: { vi: 'Bổ ngữ', c: 'c' }, K: { vi: 'Từ khóa cấu trúc', c: 'k' }, Cl: { vi: 'Mệnh đề', c: 'cl' },
  D: { vi: 'Định ngữ', c: 'd' }, N: { vi: 'Danh từ', c: 'o' }, Ag: { vi: 'Tác nhân', c: 'ag' }
};

window.GRAMMAR = [
  {
    id: 'shi', level: 'A1', name: 'Câu “A là B” với 是', zh: 'A 是 B',
    purpose: 'Dùng để nói ai/cái gì LÀ gì: giới thiệu tên, nghề nghiệp, quốc tịch, vai trò. Phủ định bằng 不是, hỏi bằng cách thêm 嗎 ở cuối câu.',
    when: ['Giới thiệu bản thân, đồng nghiệp', 'Nói nghề nghiệp, quốc tịch', 'Xác nhận thông tin (Anh là kỹ sư à?)'],
    formulas: [
      { name: 'Khẳng định', parts: [['S', 'Chủ ngữ'], ['V', '是'], ['O', 'Danh từ']] },
      { name: 'Phủ định', parts: [['S', 'Chủ ngữ'], ['A', '不'], ['V', '是'], ['O', 'Danh từ']] },
      { name: 'Câu hỏi', parts: [['S', 'Chủ ngữ'], ['V', '是'], ['O', 'Danh từ'], ['Pt', '嗎？']] }
    ],
    breakdown: {
      zh: '我是越南工程師。', vi: 'Tôi là kỹ sư người Việt Nam.',
      parts: [['我', 'S', 'Chủ ngữ: “tôi”. Luôn đứng đầu câu.'], ['是', 'V', 'Động từ “là”, nối chủ ngữ với danh từ phía sau.'], ['越南工程師', 'O', 'Danh từ “kỹ sư Việt Nam”. Chú ý: 越南 (Việt Nam) đứng TRƯỚC 工程師 (kỹ sư), ngược với tiếng Việt.']]
    },
    examples: [
      { zh: '我是學生。', vi: 'Tôi là sinh viên.', lv: 1 },
      { zh: '他不是老師。', vi: 'Anh ấy không phải giáo viên.', lv: 1 },
      { zh: '你是台灣人嗎？', vi: 'Bạn là người Đài Loan à?', lv: 2 },
      { zh: '我叫阮明，我是越南人。', vi: 'Tôi tên là Nguyễn Minh, tôi là người Việt Nam.', lv: 2 },
      { zh: '林小姐是我們公司的工程師，她不是業務。', vi: 'Cô Lâm là kỹ sư của công ty chúng tôi, cô ấy không phải nhân viên kinh doanh.', lv: 3 }
    ],
    compareVi: 'Giống tiếng Việt “A là B”. Khác ở chỗ: phần bổ nghĩa đứng TRƯỚC danh từ (越南工程師 = kỹ sư Việt Nam; 我們公司的工程師 = kỹ sư của công ty chúng tôi). Câu hỏi chỉ cần thêm 嗎 cuối câu, không đổi trật tự.',
    pitfalls: ['✗ 我是很忙 → ✓ 我很忙 (trước tính từ không dùng 是; xem bài 很 + tính từ)', '✗ 我是不越南人 → ✓ 我不是越南人 (不 đứng trước 是)', '✗ 你是越南人嗎不是 → ✓ 你是不是越南人？ (câu hỏi chính phản)'],
    taiwan: 'Ở Đài Loan khi giới thiệu thường nói 我叫… (tôi tên là…) hoặc 我姓… (tôi họ…). Gọi lịch sự: 林小姐, 陳先生. Người Đài Loan thường đọc 先生 là xiānshēng, giữ thanh 1 rõ ở 生, ít khi đọc nhẹ như ở đại lục.',
    roleRules: { S: 'Chủ ngữ luôn đứng đầu câu, trước 是.', V: '是 đứng giữa chủ ngữ và danh từ.', O: 'Danh từ đứng sau 是.', A: 'Phó từ (不, 也, 都) đứng ngay trước 是.', Pt: '嗎 luôn ở cuối câu hỏi.', D: 'Định ngữ (…的) đứng trước danh từ nó bổ nghĩa.' },
    keywords: ['是'], check: [{ re: '是', msg: 'Câu cần có 是 để nối chủ ngữ với danh từ.' }],
    memo: '是 = “là”, nhưng CHỈ đứng trước danh từ. Trước tính từ thì dùng 很.'
  },
  {
    id: 'hen', level: 'A1', name: 'Tính từ làm vị ngữ: 很 + tính từ', zh: 'S 很 Adj',
    purpose: 'Dùng để mô tả tính chất, trạng thái: bận, mệt, đắt, nóng, ngon. Trong tiếng Hoa, tính từ tự làm vị ngữ, KHÔNG cần 是. Câu khẳng định đơn giản thường thêm 很; lúc này 很 chỉ mang nghĩa “rất” rất nhẹ.',
    when: ['Nói về cảm giác: mệt, vui, bận', 'Mô tả đồ vật, giá cả, thời tiết', 'Hỏi thăm: 你忙不忙？'],
    formulas: [
      { name: 'Khẳng định', parts: [['S', 'Chủ ngữ'], ['A', '很'], ['Adj', 'Tính từ']] },
      { name: 'Phủ định', parts: [['S', 'Chủ ngữ'], ['A', '不'], ['Adj', 'Tính từ']] },
      { name: 'Câu hỏi', parts: [['S', 'Chủ ngữ'], ['Adj', 'Tính từ'], ['A', '不'], ['Adj', 'Tính từ'], ['Pt', '？']] },
      { name: 'Cảm thán “quá”', parts: [['S', 'Chủ ngữ'], ['A', '太'], ['Adj', 'Tính từ'], ['Pt', '了']] }
    ],
    breakdown: {
      zh: '今天的天氣很熱。', vi: 'Thời tiết hôm nay nóng.',
      parts: [['今天的天氣', 'S', 'Chủ ngữ “thời tiết hôm nay”. 今天的 bổ nghĩa nên đứng trước 天氣.'], ['很', 'A', 'Phó từ chỉ mức độ. Trong câu khẳng định đơn giản gần như bắt buộc.'], ['熱', 'Adj', 'Tính từ “nóng” trực tiếp làm vị ngữ, không cần 是.']]
    },
    examples: [
      { zh: '我很忙。', vi: 'Tôi bận.', lv: 1 },
      { zh: '這杯咖啡不貴。', vi: 'Ly cà phê này không đắt.', lv: 1 },
      { zh: '你累不累？', vi: 'Bạn có mệt không?', lv: 2 },
      { zh: '台北的夏天太熱了！', vi: 'Mùa hè ở Đài Bắc nóng quá!', lv: 2 },
      { zh: '這家店的牛肉麵很好吃，而且不太貴。', vi: 'Mì bò của quán này rất ngon, mà lại không đắt lắm.', lv: 3 }
    ],
    compareVi: 'Tiếng Việt cũng nói “Tôi bận”, không cần “là”, nên phần này giống. Nhưng nếu chỉ nói 我忙, câu nghe như đang so sánh (tôi thì bận, người khác thì không), vì vậy nên thêm 很. Khi phủ định bằng 不 thì bỏ 很.',
    pitfalls: ['✗ 我是很忙 → ✓ 我很忙', '✗ 我很不忙 (nghe lạ) → ✓ 我不忙', '✗ 很漂亮女孩 → ✓ 很漂亮的女孩 (khi tính từ có 很 đứng trước danh từ thì cần 的)'],
    taiwan: 'Khẩu ngữ Đài Loan hay dùng 超 (chāo) = “siêu”: 超熱, và 好 + tính từ: 好累喔 (mệt quá đi). Người Đài Loan hay thêm 喔、耶、啦 ở cuối câu cho mềm. Khi viết bài thi thì dùng 很/非常.',
    roleRules: { S: 'Chủ ngữ đứng đầu câu.', A: '很 / 不 / 太 đứng ngay trước tính từ.', Adj: 'Tính từ đứng sau phó từ mức độ, ở cuối câu (làm vị ngữ).', Pt: 'Trong 太…了, 了 đứng sau tính từ; 嗎 đứng cuối câu.' },
    keywords: ['很', '太', '不'], check: [{ re: '(很|太|不|非常|真|好|超)', msg: 'Câu nên có phó từ mức độ (很/不/太…了) trước tính từ.' }, { re: '^(?!.*是(很|太|非常)).*$', msg: 'Không dùng 是 trước 很 + tính từ.' }],
    memo: 'Trong tiếng Hoa, tính từ hoạt động như động từ: không “là”, chỉ cần 很.'
  },
  {
    id: 'timeplace', level: 'A1', name: 'Thời gian và nơi chốn đứng trước động từ', zh: 'S + 時間 + 在 + 地點 + V',
    purpose: 'Dùng để nói khi nào, ở đâu, làm gì. Thứ tự gần như cố định: thời gian và “在 + nơi chốn” đứng TRƯỚC động từ. Đây là chỗ ngược với tiếng Việt và hay sai nhất.',
    when: ['Kể lịch làm việc, sinh hoạt', 'Hẹn gặp, sắp xếp họp', 'Mô tả thói quen hằng ngày'],
    formulas: [
      { name: 'Trật tự chuẩn', parts: [['S', 'Ai'], ['T', 'Khi nào'], ['P', '在 + Ở đâu'], ['V', 'Làm gì'], ['O', 'Cái gì']] },
      { name: 'Nhấn mạnh thời gian', parts: [['T', 'Khi nào'], ['S', 'Ai'], ['P', '在 + Ở đâu'], ['V', 'Làm gì']] }
    ],
    breakdown: {
      zh: '我每天早上在咖啡店喝咖啡。', vi: 'Sáng nào tôi cũng uống cà phê ở quán cà phê.',
      parts: [['我', 'S', 'Ai: chủ ngữ.'], ['每天早上', 'T', 'Khi nào: thời gian đứng sau chủ ngữ, trước động từ.'], ['在咖啡店', 'P', 'Ở đâu: 在 + nơi chốn, cũng đứng trước động từ.'], ['喝', 'V', 'Làm gì: động từ.'], ['咖啡', 'O', 'Cái gì: tân ngữ, đứng sau động từ.']]
    },
    examples: [
      { zh: '我在公司工作。', vi: 'Tôi làm việc ở công ty.', lv: 1 },
      { zh: '他明天去台中。', vi: 'Ngày mai anh ấy đi Đài Trung.', lv: 1 },
      { zh: '我們晚上在家吃飯。', vi: 'Buổi tối chúng tôi ăn cơm ở nhà.', lv: 2 },
      { zh: '下午三點我在會議室開會。', vi: 'Ba giờ chiều tôi họp ở phòng họp.', lv: 2 },
      { zh: '林經理每個星期一早上都在新竹的工廠開會。', vi: 'Sáng thứ Hai hằng tuần giám đốc Lâm đều họp ở nhà máy tại Tân Trúc.', lv: 3 }
    ],
    compareVi: 'Tiếng Việt có thể nói “Tôi làm việc ở công ty vào buổi sáng”, tức thời gian và nơi chốn đứng cuối câu. Tiếng Hoa KHÔNG làm vậy. Hãy nhớ khung: Ai → Khi nào → Ở đâu → Làm gì.',
    pitfalls: ['✗ 我工作在公司 → ✓ 我在公司工作', '✗ 我去學校明天 → ✓ 我明天去學校', 'Ngoại lệ: một số động từ như 住、放、坐 có 在 phía sau: 我住在台北 (tôi sống ở Đài Bắc), 放在桌上 (đặt trên bàn).'],
    taiwan: 'Ở Đài Loan, 星期 đọc là xīngqí (thanh 2), còn ở đại lục đọc xīngqī. Người Đài Loan cũng hay nói 禮拜一 (lǐbài yī) để chỉ thứ Hai.',
    roleRules: { S: 'Chủ ngữ đứng đầu câu (hoặc ngay sau thời gian nếu thời gian được đưa lên đầu).', T: 'Thời gian đứng TRƯỚC động từ: sau chủ ngữ hoặc ở đầu câu, không để cuối câu như tiếng Việt.', P: '“在 + nơi chốn” đứng trước động từ.', V: 'Động từ đứng sau cụm thời gian và nơi chốn.', O: 'Tân ngữ đứng sau động từ.', A: 'Phó từ như 都/也 đứng sau thời gian, trước cụm 在 + nơi chốn.' },
    keywords: ['在'], check: [{ re: '在', msg: 'Hãy dùng 在 + nơi chốn trước động từ.' }],
    memo: 'Ai → Khi nào → Ở đâu → Làm gì.'
  },
  {
    id: 'leguo', level: 'A2', name: 'Đã làm: 了 (hoàn thành) và 過 (từng trải)', zh: 'V了 / V過 / 沒V',
    purpose: '了 sau động từ báo hành động đã hoàn thành, thường đi kèm số lượng hoặc chi tiết. 過 sau động từ nghĩa là đã từng trải qua. Phủ định cả hai bằng 沒(有) + động từ: bỏ 了, nhưng giữ 過.',
    when: ['Kể việc đã làm (đã mua, đã gửi)', 'Nói kinh nghiệm (đã từng đến, từng ăn)', 'Nói việc chưa làm (還沒…)'],
    formulas: [
      { name: 'Hoàn thành', parts: [['S', 'Chủ ngữ'], ['V', 'Động từ'], ['Pt', '了'], ['M', 'Số lượng'], ['O', 'Tân ngữ']] },
      { name: 'Từng trải', parts: [['S', 'Chủ ngữ'], ['V', 'Động từ'], ['Pt', '過'], ['O', 'Tân ngữ']] },
      { name: 'Phủ định', parts: [['S', 'Chủ ngữ'], ['A', '沒(有) / 還沒'], ['V', 'Động từ'], ['Pt', '(過)'], ['O', 'Tân ngữ']] }
    ],
    breakdown: {
      zh: '我昨天買了一台新電腦。', vi: 'Hôm qua tôi đã mua một chiếc máy tính mới.',
      parts: [['我', 'S', 'Chủ ngữ.'], ['昨天', 'T', 'Thời gian, đứng trước động từ.'], ['買', 'V', 'Động từ “mua”.'], ['了', 'Pt', 'Đứng NGAY SAU động từ: hành động đã hoàn thành.'], ['一台', 'M', 'Số lượng + lượng từ 台 (dùng cho máy móc).'], ['新電腦', 'O', 'Tân ngữ “máy tính mới”.']]
    },
    examples: [
      { zh: '我喝了兩杯咖啡。', vi: 'Tôi đã uống hai ly cà phê.', lv: 1 },
      { zh: '我去過台南。', vi: 'Tôi đã từng đi Đài Nam.', lv: 1 },
      { zh: '他還沒到公司。', vi: 'Anh ấy vẫn chưa đến công ty.', lv: 2 },
      { zh: '你吃過臭豆腐嗎？', vi: 'Bạn đã từng ăn đậu phụ thối chưa?', lv: 2 },
      { zh: '上個月我們去了一趟墾丁，那是我第一次在台灣看海。', vi: 'Tháng trước chúng tôi đi Khẩn Đinh một chuyến, đó là lần đầu tôi ngắm biển ở Đài Loan.', lv: 3 },
      { zh: '我沒看過這種電路，可以請你解釋一下嗎？', vi: 'Tôi chưa từng thấy loại mạch này, bạn giải thích giúp tôi một chút được không?', lv: 3 }
    ],
    compareVi: '了 gần với “đã / rồi”, 過 gần với “đã từng”. Nhưng 了 không phải dấu hiệu thì quá khứ: thói quen trong quá khứ không dùng 了 (以前我常常去 = trước đây tôi hay đi). “Chưa” là 沒(有)…, không nói 不…了.',
    pitfalls: ['✗ 我沒去了 → ✓ 我沒去', '✗ 我昨天買電腦了一台 → ✓ 我昨天買了一台電腦', '✗ 我不去過 → ✓ 我沒去過'],
    taiwan: 'Khẩu ngữ Đài Loan rất hay dùng 有 + động từ để nói “đã làm”: 我有去 (tôi có đi), 你有吃飯嗎？ (bạn ăn cơm chưa?). Văn viết và bài thi TOCFL nên dùng 了/過 chuẩn.',
    roleRules: { Pt: '了 / 過 đứng NGAY SAU động từ, trước số lượng và tân ngữ. 嗎 ở cuối câu.', M: 'Số lượng + lượng từ đứng sau 了, trước danh từ.', T: 'Thời gian đứng trước động từ.', A: '沒 / 還沒 đứng trước động từ.', O: 'Tân ngữ đứng cuối.', S: 'Chủ ngữ đứng đầu câu.', V: 'Động từ đứng trước 了/過.' },
    keywords: ['了', '過', '沒'], check: [{ re: '(了|過)', msg: 'Câu cần có 了 hoặc 過 ngay sau động từ (hoặc 沒 nếu phủ định).' }],
    memo: '了 = xong rồi, 過 = từng trải. Phủ định: 沒 + động từ (了 biến mất, 過 ở lại).'
  },
  {
    id: 'decomp', level: 'A2', name: 'Bổ ngữ trình độ với 得', zh: 'V得 + Adj',
    purpose: 'Dùng để đánh giá một hành động được làm như thế nào: nói lưu loát, viết đẹp, chạy nhanh, giải thích rõ ràng.',
    when: ['Khen hoặc nhận xét kỹ năng', 'Đánh giá chất lượng công việc', 'Tự nhận xét bản thân'],
    formulas: [
      { name: 'Cơ bản', parts: [['S', 'Chủ ngữ'], ['V', 'Động từ'], ['Pt', '得'], ['C', '(很) + Tính từ']] },
      { name: 'Có tân ngữ (lặp động từ)', parts: [['S', 'Chủ ngữ'], ['V', 'V + Tân ngữ'], ['V', 'V'], ['Pt', '得'], ['C', 'Tính từ']] },
      { name: 'Có tân ngữ (đưa lên trước)', parts: [['S', 'Chủ ngữ'], ['O', 'Tân ngữ'], ['V', 'V'], ['Pt', '得'], ['C', 'Tính từ']] }
    ],
    breakdown: {
      zh: '她說中文說得很流利。', vi: 'Cô ấy nói tiếng Trung rất lưu loát.',
      parts: [['她', 'S', 'Chủ ngữ.'], ['說中文', 'V', 'Động từ + tân ngữ “nói tiếng Trung”.'], ['說', 'V', 'Lặp lại động từ, vì sau 得 không được có tân ngữ.'], ['得', 'Pt', 'Nối động từ với phần đánh giá. Viết là 得, không phải 的.'], ['很流利', 'C', 'Bổ ngữ trình độ: “rất lưu loát”.']]
    },
    examples: [
      { zh: '你說得很好。', vi: 'Bạn nói rất hay.', lv: 1 },
      { zh: '他跑得很快。', vi: 'Anh ấy chạy rất nhanh.', lv: 1 },
      { zh: '我寫中文字寫得不太漂亮。', vi: 'Tôi viết chữ Hán không đẹp lắm.', lv: 2 },
      { zh: '你中文說得真流利！', vi: 'Bạn nói tiếng Trung thật lưu loát!', lv: 2 },
      { zh: '這份報告寫得很清楚，連新同事都看得懂。', vi: 'Bản báo cáo này viết rất rõ ràng, ngay cả đồng nghiệp mới cũng đọc hiểu được.', lv: 3 }
    ],
    compareVi: 'Tiếng Việt nói “Anh ấy nói tiếng Trung rất lưu loát”: tân ngữ và lời đánh giá đứng liền nhau. Tiếng Hoa không cho tân ngữ đứng sau 得, nên phải lặp động từ (說中文說得…) hoặc đưa tân ngữ lên trước (中文說得…).',
    pitfalls: ['✗ 他說得中文很好 → ✓ 他中文說得很好 / 他說中文說得很好', '✗ 他跑的很快 → ✓ 他跑得很快 (bổ ngữ trình độ dùng 得)', 'Phủ định: 不 đặt sau 得: ✓ 跑得不快, ✗ 不跑得快'],
    taiwan: 'Người Đài Loan hay dùng 講 (jiǎng) với nghĩa “nói”: 你中文講得很好耶！ Trên mạng nhiều người viết lẫn 的/得, nhưng văn viết chuẩn và bài thi phải dùng 得.',
    roleRules: { Pt: '得 đứng ngay sau động từ (động từ lặp lại), trước bổ ngữ.', C: 'Bổ ngữ (很 + tính từ) đứng sau 得, ở cuối câu.', O: 'Tân ngữ không đứng sau 得: đưa lên trước động từ hoặc lặp động từ.', V: 'Động từ đứng ngay trước 得.', S: 'Chủ ngữ đứng đầu câu.' },
    keywords: ['得'], check: [{ re: '得', msg: 'Câu cần có 得 nối động từ với lời đánh giá.' }],
    memo: 'Động từ + 得 + đánh giá. Có tân ngữ thì lặp động từ: 說中文說得好.'
  },
  {
    id: 'ba', level: 'B1', name: 'Câu chữ 把: xử lý một đối tượng', zh: 'S 把 O V + kết quả',
    purpose: 'Nhấn mạnh việc tác động lên một đối tượng xác định và kết quả của việc đó (gửi file đi, tắt nguồn, đặt đồ vào đâu). Rất phổ biến trong chỉ dẫn công việc và hướng dẫn kỹ thuật.',
    when: ['Hướng dẫn thao tác: tắt máy, nối dây', 'Báo cáo việc đã xử lý: đã gửi file', 'Nhờ ai làm gì với một vật cụ thể'],
    formulas: [
      { name: 'Cơ bản', parts: [['S', 'Chủ ngữ'], ['K', '把'], ['O', 'Đối tượng'], ['V', 'Động từ'], ['C', 'Kết quả / hướng / nơi chốn']] },
      { name: 'Phủ định', parts: [['S', 'Chủ ngữ'], ['A', '沒 / 不要 / 別'], ['K', '把'], ['O', 'Đối tượng'], ['V', 'Động từ'], ['C', 'Kết quả']] }
    ],
    breakdown: {
      zh: '請你把電源關掉。', vi: 'Xin bạn tắt nguồn đi.',
      parts: [['請你', 'S', '“Xin bạn”. 請 làm câu lịch sự.'], ['把', 'K', 'Đưa đối tượng lên trước động từ, gần với “đem” trong tiếng Việt.'], ['電源', 'O', 'Đối tượng xác định: nguồn điện (cái đang nói tới).'], ['關', 'V', 'Động từ “tắt”.'], ['掉', 'C', 'Bổ ngữ kết quả: tắt hẳn. Động từ sau 把 không được đứng một mình.']]
    },
    examples: [
      { zh: '我把檔案寄給你了。', vi: 'Tôi đã gửi file cho bạn rồi.', lv: 1 },
      { zh: '請把門關上。', vi: 'Xin đóng cửa lại.', lv: 1 },
      { zh: '他把報告放在桌上。', vi: 'Anh ấy đặt báo cáo lên bàn.', lv: 2 },
      { zh: '別把水放在電腦旁邊。', vi: 'Đừng để nước cạnh máy tính.', lv: 2 },
      { zh: '量測以前，請先把電容放電，再把探棒接到測試點上。', vi: 'Trước khi đo, hãy xả điện tụ trước, rồi nối đầu dò vào điểm đo.', lv: 3 }
    ],
    compareVi: 'Tiếng Việt có lối nói “đem/lấy … làm gì”: “Đem file gửi cho bạn”. 把 gần với “đem”. Khác biệt: động từ sau 把 phải có kết quả, hướng hoặc nơi chốn đi kèm (關掉, 寄給你, 放在桌上).',
    pitfalls: ['✗ 我把檔案寄 → ✓ 我把檔案寄給你 (thiếu kết quả)', '✗ 我把這個問題知道 → 知道/喜歡/有/是 không dùng với 把', '✗ 我把檔案沒寄 → ✓ 我沒把檔案寄出去 (沒 đứng trước 把)', 'Đối tượng sau 把 thường xác định: 那個檔案, 這份報告, không phải “một file nào đó”.'],
    taiwan: 'Văn phòng Đài Loan dùng 檔案 (file; đại lục dùng 文件), 寄 email. Gửi file qua LINE: 用LINE傳給你 (傳 chuán = truyền, gửi).',
    roleRules: { K: '把 đứng sau chủ ngữ, ngay trước đối tượng.', O: 'Đối tượng nằm giữa 把 và động từ.', V: 'Động từ đứng sau đối tượng.', C: 'Kết quả / hướng / nơi chốn (掉、給你、在桌上、好) đứng sau động từ.', A: 'Phó từ phủ định hoặc thời gian (沒、還沒、先、已經) đứng trước 把.', S: 'Chủ ngữ đứng đầu câu.', Pt: '了 đứng cuối câu.' },
    keywords: ['把'], check: [{ re: '把.+', msg: 'Câu cần có 把 + đối tượng + động từ + kết quả.' }, { re: '^(?!.*把[^，。]{0,8}(知道|喜歡|有|是)).*$', msg: '知道 / 喜歡 / 有 / 是 không dùng với 把.' }],
    memo: '把 = “đem”: đem CÁI GÌ → LÀM GÌ → RA SAO.'
  },
  {
    id: 'suiran', level: 'B1', name: 'Nhượng bộ: 雖然…，但是…', zh: '雖然…，但是/可是…',
    purpose: 'Thừa nhận một sự thật, rồi nêu điều ngược lại ở vế sau, giống “tuy… nhưng…”.',
    when: ['So sánh ưu nhược điểm', 'Nói về khó khăn mà vẫn làm', 'Đưa nhận xét cân bằng'],
    formulas: [
      { name: 'Cơ bản', parts: [['K', '雖然'], ['Cl', 'Sự thật'], ['K', '但是 / 可是 / 不過'], ['Cl', 'Điều ngược lại']] },
      { name: 'Cùng chủ ngữ', parts: [['S', 'Chủ ngữ'], ['K', '雖然'], ['Cl', '…'], ['K', '但是'], ['Cl', '…']] }
    ],
    breakdown: {
      zh: '雖然這台電腦很貴，但是速度很快。', vi: 'Tuy máy tính này đắt nhưng tốc độ nhanh.',
      parts: [['雖然', 'K', '“Tuy”: mở đầu vế nhượng bộ.'], ['這台電腦很貴', 'Cl', 'Vế 1: sự thật được thừa nhận.'], ['但是', 'K', '“Nhưng”: đứng ĐẦU vế 2.'], ['速度很快', 'Cl', 'Vế 2: ý chính, ngược với vế 1.']]
    },
    examples: [
      { zh: '雖然很累，但是我很開心。', vi: 'Tuy mệt nhưng tôi rất vui.', lv: 1 },
      { zh: '他雖然是越南人，可是台語說得很好。', vi: 'Anh ấy tuy là người Việt nhưng nói tiếng Đài rất giỏi.', lv: 2 },
      { zh: '雖然下雨，我們還是去了夜市。', vi: 'Tuy trời mưa, chúng tôi vẫn đi chợ đêm.', lv: 2 },
      { zh: '這個方案雖然成本比較高，不過可靠度好很多，長期來看比較划算。', vi: 'Phương án này tuy chi phí cao hơn nhưng độ tin cậy tốt hơn nhiều, về lâu dài thì có lợi hơn.', lv: 3 }
    ],
    compareVi: 'Giống “tuy… nhưng…”, và tiếng Hoa thường dùng CẢ HAI từ nối. Khi hai vế cùng chủ ngữ, 雖然 thường đứng sau chủ ngữ (他雖然…).',
    pitfalls: ['✗ 雖然很累，所以… (lẫn với 因為…所以)', '✗ 我但是很開心 → 但是 phải đứng đầu vế 2', 'Có thể dùng 卻 sau chủ ngữ vế 2: 他雖然很忙，卻常常幫我.'],
    taiwan: 'Khẩu ngữ Đài Loan dùng 可是 và 不過 nhiều hơn 但是.',
    roleRules: { K: '雖然 mở đầu vế 1 (ở đầu câu hoặc sau chủ ngữ); 但是 / 可是 đứng ĐẦU vế 2.', Cl: 'Vế nhượng bộ đứng trước, vế chính đứng sau.', S: 'Nếu hai vế cùng chủ ngữ, chủ ngữ đứng trước 雖然.' },
    keywords: ['雖然', '但是', '可是', '不過'], check: [{ re: '雖然', msg: 'Câu cần có 雖然.' }, { re: '(但是|可是|不過|但|卻|還是)', msg: '雖然 cần đi với 但是 / 可是 / 不過 (hoặc 還是, 卻) ở vế sau.' }],
    memo: 'Tuy… nhưng…: tiếng Hoa nói đủ cả cặp.'
  },
  {
    id: 'yinwei', level: 'B1', name: 'Nguyên nhân – kết quả: 因為…，所以…', zh: '因為…，所以…',
    purpose: 'Nêu nguyên nhân và kết quả, giống “vì… nên…”.',
    when: ['Giải thích lý do (đến muộn, xin nghỉ)', 'Trình bày nguyên nhân sự cố', 'Lập luận đơn giản'],
    formulas: [
      { name: 'Cơ bản', parts: [['K', '因為'], ['Cl', 'Nguyên nhân'], ['K', '所以'], ['Cl', 'Kết quả']] },
      { name: 'Giải thích sau', parts: [['Cl', 'Kết quả'], ['V', '是'], ['K', '因為'], ['Cl', 'Nguyên nhân']] }
    ],
    breakdown: {
      zh: '因為塞車，所以我遲到了。', vi: 'Vì kẹt xe nên tôi đến muộn.',
      parts: [['因為', 'K', '“Vì”: mở đầu nguyên nhân.'], ['塞車', 'Cl', 'Nguyên nhân: kẹt xe.'], ['所以', 'K', '“Nên”: đứng đầu vế kết quả.'], ['我遲到了', 'Cl', 'Kết quả: tôi đến muộn.']]
    },
    examples: [
      { zh: '因為下雨，所以我不去了。', vi: 'Vì trời mưa nên tôi không đi nữa.', lv: 1 },
      { zh: '我因為生病，所以今天請假。', vi: 'Tôi vì ốm nên hôm nay xin nghỉ.', lv: 2 },
      { zh: '他今天很累，是因為昨天加班到很晚。', vi: 'Hôm nay anh ấy mệt là vì hôm qua tăng ca đến khuya.', lv: 2 },
      { zh: '因為這批零件的交期延後了，所以生產線下週才能開始量產。', vi: 'Vì thời gian giao lô linh kiện này bị lùi lại nên tuần sau dây chuyền mới bắt đầu sản xuất hàng loạt được.', lv: 3 }
    ],
    compareVi: 'Giống “vì… nên…”. Văn viết thường dùng cả cặp; khẩu ngữ có thể bỏ một trong hai từ.',
    pitfalls: ['✗ 所以…，因為… → dùng “…，是因為…” khi nêu nguyên nhân sau', '✗ 我所以遲到 → 所以 đứng đầu vế kết quả'],
    taiwan: '塞車 (kẹt xe) và 請假 (xin nghỉ) là từ rất thông dụng ở Đài Loan.',
    roleRules: { K: '因為 mở đầu vế nguyên nhân; 所以 đứng ĐẦU vế kết quả.', Cl: 'Nguyên nhân trước, kết quả sau.', V: 'Trong “…是因為…”, 是 đứng ngay trước 因為.', S: 'Nếu chủ ngữ chung, nó đứng trước 因為.' },
    keywords: ['因為', '所以'], check: [{ re: '因為', msg: 'Câu cần có 因為.' }, { re: '(所以|是因為|因此)', msg: 'Nên có 所以 ở vế kết quả (hoặc dùng …是因為…).' }],
    memo: 'Vì… nên…: 因為 mở đầu, 所以 đứng đầu vế sau.'
  },
  {
    id: 'bei', level: 'B2', name: 'Bị động: 被 và 受到…影響', zh: 'S 被 (Ag) V + kết quả',
    purpose: 'Nhấn mạnh người/vật CHỊU tác động, thường là chuyện không mong muốn (bị hỏng, bị hủy, bị phê bình). 受到…(的)影響 nghĩa là “chịu ảnh hưởng của…”, rất hay gặp trong tin tức và báo cáo kỹ thuật.',
    when: ['Báo sự cố: linh kiện bị cháy', 'Thông báo thay đổi: họp bị hủy', 'Nêu tác động: chịu ảnh hưởng của bão'],
    formulas: [
      { name: 'Cơ bản', parts: [['S', 'Đối tượng chịu'], ['K', '被'], ['Ag', '(Tác nhân)'], ['V', 'Động từ'], ['C', 'Kết quả / 了']] },
      { name: 'Phủ định', parts: [['S', 'Đối tượng'], ['A', '沒有'], ['K', '被'], ['V', 'Động từ']] },
      { name: 'Chịu ảnh hưởng', parts: [['S', 'Đối tượng'], ['K', '受到'], ['D', 'N (的)'], ['O', '影響 / 限制']] }
    ],
    breakdown: {
      zh: '這顆電晶體被燒壞了。', vi: 'Con transistor này bị cháy hỏng rồi.',
      parts: [['這顆電晶體', 'S', 'Đối tượng chịu tác động. 顆 là lượng từ cho linh kiện nhỏ.'], ['被', 'K', '“Bị”.'], ['燒', 'V', 'Động từ “đốt, cháy”.'], ['壞了', 'C', 'Kết quả “hỏng rồi”. Sau 被 động từ thường cần kết quả.']]
    },
    examples: [
      { zh: '我的手機被偷了。', vi: 'Điện thoại của tôi bị trộm rồi.', lv: 1 },
      { zh: '會議被取消了。', vi: 'Cuộc họp bị hủy rồi.', lv: 2 },
      { zh: '他被主管罵了一頓。', vi: 'Anh ấy bị sếp mắng một trận.', lv: 2 },
      { zh: '因為颱風，出貨時間受到影響，被延後了三天。', vi: 'Vì bão, thời gian xuất hàng bị ảnh hưởng, bị lùi lại ba ngày.', lv: 3 },
      { zh: '這款產品的散熱設計受到很多客戶的肯定。', vi: 'Thiết kế tản nhiệt của sản phẩm này được nhiều khách hàng đánh giá cao.', lv: 3 }
    ],
    compareVi: '被 gần với “bị”, chủ yếu dùng cho chuyện không tốt. Tiếng Việt nói “được khen”, nhưng tiếng Hoa thường không dùng 被 cho việc tốt; thay vào đó dùng 受到肯定 hoặc 獲得好評.',
    pitfalls: ['✗ 電腦被壞了 → ✓ 電腦壞了 (壞 không có tác nhân)', '✗ 我被他罵 (thiếu kết thúc) → ✓ 我被他罵了', '✗ 被沒… → ✓ 沒有被…'],
    taiwan: 'Văn bản trang trọng ở Đài Loan dùng 遭到 / 受到: 遭到損壞, 受到颱風影響.',
    roleRules: { S: 'Đối tượng CHỊU tác động đứng đầu câu.', K: '被 / 受到 đứng sau chủ ngữ, trước tác nhân (nếu có).', Ag: 'Tác nhân (người gây ra) đứng giữa 被 và động từ.', V: 'Động từ đứng sau 被 (và tác nhân).', C: 'Kết quả (壞了, 了一頓) đứng sau động từ.', Pt: '了 đứng sau động từ, cuối câu.', A: '沒有 đứng trước 被.', D: 'Định ngữ (…的) đứng trước 影響.', O: '影響 đứng cuối, sau 受到 + định ngữ.' },
    keywords: ['被', '受到'], check: [{ re: '(被|受到|遭到)', msg: 'Câu cần có 被 (hoặc 受到 / 遭到).' }],
    memo: 'Đối tượng + 被 + (ai) + làm gì + ra sao. Chuyện xấu thì dùng 被.'
  },
  {
    id: 'suizhe', level: 'B2', name: 'Xu hướng: 隨著…，…', zh: '隨著…，S 也…',
    purpose: '“Cùng với / theo đà…”: diễn tả một thay đổi kéo theo thay đổi khác. Dùng nhiều trong tin tức, báo cáo thị trường và mô tả kỹ thuật.',
    when: ['Mô tả xu hướng thị trường', 'Quan hệ biến đổi theo thời gian', 'Mở đầu đoạn văn nghị luận'],
    formulas: [
      { name: 'Cơ bản', parts: [['K', '隨著'], ['Cl', 'N (的) + thay đổi'], ['S', 'Chủ ngữ'], ['A', '也 / 越來越 / 跟著'], ['V', 'Thay đổi theo']] }
    ],
    breakdown: {
      zh: '隨著溫度升高，元件的損耗也會增加。', vi: 'Khi nhiệt độ tăng, tổn hao của linh kiện cũng sẽ tăng.',
      parts: [['隨著', 'K', '“Cùng với / theo”.'], ['溫度升高', 'Cl', 'Sự thay đổi thứ nhất: nhiệt độ tăng.'], ['元件的損耗', 'S', 'Chủ ngữ vế 2: tổn hao của linh kiện.'], ['也', 'A', '“Cũng”: báo hiệu thay đổi đi kèm.'], ['會增加', 'V', '“Sẽ tăng”.']]
    },
    examples: [
      { zh: '隨著年紀變大，我越來越喜歡安靜的地方。', vi: 'Càng lớn tuổi, tôi càng thích những nơi yên tĩnh.', lv: 1 },
      { zh: '隨著科技的發展，在家工作的人越來越多。', vi: 'Cùng với sự phát triển của công nghệ, người làm việc tại nhà ngày càng nhiều.', lv: 2 },
      { zh: '隨著冬天到來，用電量也跟著改變。', vi: 'Khi mùa đông đến, lượng điện tiêu thụ cũng thay đổi theo.', lv: 2 },
      { zh: '隨著電動車市場快速成長，碳化矽功率元件的需求也大幅增加。', vi: 'Cùng với sự tăng trưởng nhanh của thị trường xe điện, nhu cầu linh kiện công suất SiC cũng tăng mạnh.', lv: 3 }
    ],
    compareVi: 'Tương đương “cùng với / theo đà / khi … thì …”. Vế sau thường có 也, 越來越, 跟著, 逐漸.',
    pitfalls: ['✗ 隨著發展科技 → ✓ 隨著科技的發展 (sau 隨著 là cụm danh từ, định ngữ đứng trước)', 'Không dùng 隨著 cho một sự kiện xảy ra một lần: ✗ 隨著他來了…'],
    taiwan: 'Thuật ngữ Đài Loan: 碳化矽 (SiC), 氮化鎵 (GaN), 電動車 (xe điện).',
    roleRules: { K: '隨著 đứng đầu câu, theo sau là cụm chỉ thay đổi.', Cl: 'Cụm chỉ thay đổi đi ngay sau 隨著.', S: 'Chủ ngữ vế 2 đứng sau dấu phẩy, trước 也 / 越來越.', A: '也 / 越來越 đứng trước động từ của vế 2.', V: 'Động từ chỉ thay đổi đứng cuối.', Adj: 'Tính từ đứng sau 越來越.' },
    keywords: ['隨著'], check: [{ re: '^隨著|，隨著|隨著', msg: 'Câu cần mở đầu bằng 隨著 + thay đổi.' }, { re: '(也|越來越|跟著|逐漸|不斷|更)', msg: 'Vế sau nên có 也 / 越來越 / 跟著 để thể hiện thay đổi đi kèm.' }],
    memo: '隨著 + thay đổi A，B 也 + thay đổi.'
  },
  {
    id: 'youyu', level: 'C1', name: 'Nguyên nhân trang trọng: 由於…，因此…', zh: '由於…，因此…',
    purpose: 'Phiên bản trang trọng của 因為…所以…, dùng trong văn bản, báo cáo, email công việc và thông báo.',
    when: ['Email thông báo chậm trễ', 'Báo cáo nguyên nhân kỹ thuật', 'Thông báo chính thức'],
    formulas: [
      { name: 'Cơ bản', parts: [['K', '由於'], ['Cl', 'Nguyên nhân'], ['K', '(因此 / 因而)'], ['Cl', 'Kết quả']] },
      { name: 'Với danh từ', parts: [['K', '由於'], ['D', 'N + 的'], ['O', '關係 / 影響'], ['Cl', 'Kết quả']] }
    ],
    breakdown: {
      zh: '由於供應商延遲出貨，因此本週無法完成測試。', vi: 'Do nhà cung cấp giao hàng chậm nên tuần này không thể hoàn tất thử nghiệm.',
      parts: [['由於', 'K', '“Do” (trang trọng).'], ['供應商延遲出貨', 'Cl', 'Nguyên nhân: nhà cung cấp chậm xuất hàng.'], ['因此', 'K', '“Vì vậy”: đầu vế kết quả.'], ['本週無法完成測試', 'Cl', 'Kết quả. Chú ý từ văn viết: 本週 (tuần này), 無法 (không thể).']]
    },
    examples: [
      { zh: '由於天氣不好，活動取消了。', vi: 'Do thời tiết xấu, hoạt động bị hủy.', lv: 2 },
      { zh: '由於人手不足，因此專案進度有些落後。', vi: 'Do thiếu nhân lực nên tiến độ dự án hơi chậm.', lv: 2 },
      { zh: '由於輸入電壓波動較大，因此我們在前級加入了濾波電路。', vi: 'Do điện áp đầu vào dao động khá lớn, chúng tôi đã thêm mạch lọc ở tầng trước.', lv: 3 },
      { zh: '由於原物料價格上漲的關係，本公司將自下個月起調整報價。', vi: 'Do giá nguyên vật liệu tăng, công ty chúng tôi sẽ điều chỉnh báo giá từ tháng sau.', lv: 3 }
    ],
    compareVi: '“Do… nên / vì vậy…”. So với 因為, 由於 trang trọng hơn và hay đi với từ văn viết như 無法、本週、將、較.',
    pitfalls: ['✗ 由於…，但是… (sai quan hệ logic)', 'Không lạm dụng trong hội thoại thân mật: nói chuyện với bạn bè dùng 因為.', 'Không đặt 因此 sau chủ ngữ: ✓ 因此我們…, ✗ 我們因此 (có thể dùng nhưng nghĩa khác: “vì thế mà chúng tôi”).'],
    taiwan: 'Email công việc ở Đài Loan hay có câu: 由於…，造成您的不便，敬請見諒。 (Do…, gây bất tiện cho quý vị, kính mong thông cảm.)',
    roleRules: { K: '由於 mở đầu vế nguyên nhân; 因此 đứng đầu vế kết quả.', Cl: 'Nguyên nhân trước, kết quả sau.', S: 'Chủ ngữ vế kết quả đứng sau 因此.', V: 'Động từ vế kết quả đứng sau chủ ngữ.', Adj: 'Tính từ / trạng thái đứng cuối vế kết quả.' },
    keywords: ['由於', '因此'], check: [{ re: '由於', msg: 'Câu cần có 由於.' }],
    memo: '由於 = 因為 mặc vest: dùng khi viết.'
  },
  {
    id: 'qingkuang', level: 'C1', name: 'Điều kiện: 在…的情況下，…', zh: '在…的情況下',
    purpose: 'Nêu điều kiện hoặc bối cảnh: “trong trường hợp / điều kiện…”. Rất phổ biến trong tài liệu kỹ thuật, quy trình và hợp đồng.',
    when: ['Mô tả điều kiện đo: đầy tải, tải nhẹ', 'Nêu ràng buộc khi ra quyết định', 'Quy định trong hợp đồng, quy trình'],
    formulas: [
      { name: 'Cơ bản', parts: [['K', '在'], ['Cl', 'Điều kiện'], ['K', '的情況下'], ['S', 'Chủ ngữ'], ['V', 'Vị ngữ']] },
      { name: 'Phủ định', parts: [['K', '在'], ['Cl', '不 + V'], ['K', '的情況下'], ['Cl', 'Mệnh đề chính']] }
    ],
    breakdown: {
      zh: '在滿載的情況下，效率可以達到百分之九十五。', vi: 'Trong điều kiện đầy tải, hiệu suất có thể đạt 95%.',
      parts: [['在', 'K', '“Ở / trong”: mở khung điều kiện.'], ['滿載', 'Cl', 'Điều kiện: đầy tải.'], ['的情況下', 'K', '“Trường hợp, điều kiện”: đóng khung.'], ['效率', 'S', 'Chủ ngữ: hiệu suất.'], ['可以達到百分之九十五', 'V', '“Có thể đạt 95%”. 百分之九十五 = 95%.']]
    },
    examples: [
      { zh: '在時間不夠的情況下，我們只能先做最重要的部分。', vi: 'Trong trường hợp không đủ thời gian, chúng ta chỉ có thể làm phần quan trọng nhất trước.', lv: 2 },
      { zh: '在不影響效能的情況下，我們希望降低成本。', vi: 'Trong điều kiện không ảnh hưởng hiệu năng, chúng tôi muốn giảm chi phí.', lv: 3 },
      { zh: '在輸入電壓過低的情況下，控制器會自動停止輸出，以保護後端電路。', vi: 'Trong trường hợp điện áp vào quá thấp, bộ điều khiển sẽ tự động ngừng xuất để bảo vệ mạch phía sau.', lv: 3 }
    ],
    compareVi: 'Tiếng Việt nói “trong trường hợp X”: X đứng SAU “trường hợp”. Tiếng Hoa kẹp X ở GIỮA 在 và 的情況下.',
    pitfalls: ['✗ 在情況下滿載 → ✓ 在滿載的情況下', 'Đừng quên 的 và 下: ✗ 在滿載情況，…'],
    taiwan: 'Tài liệu Đài Loan: 滿載 (đầy tải), 輕載 (tải nhẹ), 空載 (không tải).',
    roleRules: { K: '在 … 的情況下 kẹp điều kiện ở giữa.', Cl: 'Điều kiện nằm giữa 在 và 的情況下.', S: 'Chủ ngữ mệnh đề chính đứng sau dấu phẩy.', V: 'Vị ngữ đứng sau chủ ngữ.' },
    keywords: ['情況下'], check: [{ re: '在.+的情況下', msg: 'Hãy kẹp điều kiện giữa 在 và 的情況下.' }],
    memo: '在 [điều kiện] 的情況下: điều kiện nằm trong “bánh mì kẹp”.'
  },
  {
    id: 'guran', level: 'C2', name: 'Nhượng bộ lập luận: 固然…，但…', zh: 'S 固然…，但…',
    purpose: 'Lập luận ở trình độ cao: “X đúng là như vậy, nhưng (điều quan trọng hơn là) Y”. Thừa nhận quan điểm đối lập là hợp lý rồi chuyển sang luận điểm chính.',
    when: ['Viết bài nghị luận', 'Phản biện lịch sự trong họp', 'Cân nhắc phương án kỹ thuật'],
    formulas: [
      { name: 'Cơ bản', parts: [['S', 'Điều được thừa nhận'], ['K', '固然'], ['Adj', 'Đánh giá'], ['K', '但(是) / 然而'], ['Cl', 'Luận điểm chính']] },
      { name: 'Mẫu cố định', parts: [['S', 'X'], ['K', '固然重要'], ['K', '但更重要的是'], ['Cl', 'Y']] }
    ],
    breakdown: {
      zh: '價格固然重要，但可靠度更值得考慮。', vi: 'Giá cả đúng là quan trọng, nhưng độ tin cậy càng đáng cân nhắc hơn.',
      parts: [['價格', 'S', 'Chủ ngữ: điều được thừa nhận.'], ['固然', 'K', '“Đành rằng / đúng là”: đứng SAU chủ ngữ.'], ['重要', 'Adj', 'Đánh giá: quan trọng.'], ['但', 'K', '“Nhưng”: chuyển sang luận điểm chính.'], ['可靠度更值得考慮', 'Cl', 'Luận điểm chính: độ tin cậy đáng cân nhắc hơn.']]
    },
    examples: [
      { zh: '遠距工作固然方便，但也容易讓人感到孤單。', vi: 'Làm việc từ xa đúng là tiện, nhưng cũng dễ khiến người ta cô đơn.', lv: 2 },
      { zh: '降低成本固然是目標之一，然而產品安全絕不能妥協。', vi: 'Giảm chi phí đúng là một trong các mục tiêu, nhưng an toàn sản phẩm tuyệt đối không thể thỏa hiệp.', lv: 3 },
      { zh: '模擬結果固然可以作為參考，但最終仍須以實測數據為準。', vi: 'Kết quả mô phỏng đúng là có thể làm tham khảo, nhưng cuối cùng vẫn phải lấy số liệu đo thực tế làm chuẩn.', lv: 3 }
    ],
    compareVi: 'Giống “đành rằng / dĩ nhiên… nhưng…”. Khác 雖然: 固然 thừa nhận điều đó ĐÚNG và hợp lý rồi chuyển trọng tâm; 雖然 chỉ nêu một sự thật trái ngược. 固然 đứng SAU chủ ngữ, không đứng đầu câu.',
    pitfalls: ['✗ 固然價格重要 → ✓ 價格固然重要 (固然 sau chủ ngữ)', '固然 là văn viết, không dùng khi nói chuyện thường ngày.'],
    taiwan: 'Hay gặp trong xã luận báo chí Đài Loan (社論) và đề viết TOCFL cấp C.',
    roleRules: { S: 'Chủ ngữ (điều được thừa nhận) đứng trước 固然.', K: '固然 đứng ngay sau chủ ngữ; 但 / 然而 đứng đầu vế sau.', Adj: 'Lời đánh giá đứng sau 固然.', V: 'Vị ngữ đứng sau 固然.', Cl: 'Luận điểm chính đứng sau 但.' },
    keywords: ['固然'], check: [{ re: '固然', msg: 'Câu cần có 固然 (đứng sau chủ ngữ).' }, { re: '^(?!固然)', msg: '固然 không đứng đầu câu: đặt sau chủ ngữ.' }, { re: '(但|然而|可是|不過)', msg: 'Vế sau cần 但 / 然而.' }],
    memo: 'X 固然好，但… = thừa nhận X, rồi lật sang ý chính.'
  },
  {
    id: 'yuqi', level: 'C2', name: 'Chọn lựa: 與其 A，不如 B', zh: '與其 A，不如 B',
    purpose: 'So sánh hai lựa chọn: “thay vì A, chi bằng B”. Người nói chọn B.',
    when: ['Đề xuất phương án tốt hơn', 'Khuyên ai đó', 'Kết luận bài nghị luận'],
    formulas: [
      { name: 'Cơ bản', parts: [['K', '與其'], ['Cl', 'A (bị loại)'], ['K', '不如'], ['Cl', 'B (được chọn)']] }
    ],
    breakdown: {
      zh: '與其等供應商回覆，不如我們自己先做測試。', vi: 'Thay vì chờ nhà cung cấp trả lời, chi bằng chúng ta tự làm thử nghiệm trước.',
      parts: [['與其', 'K', '“Thay vì”: mở đầu lựa chọn bị loại.'], ['等供應商回覆', 'Cl', 'A: chờ nhà cung cấp trả lời.'], ['不如', 'K', '“Chi bằng”: mở đầu lựa chọn được chọn.'], ['我們自己先做測試', 'Cl', 'B: chúng ta tự thử nghiệm trước.']]
    },
    examples: [
      { zh: '與其在家睡覺，不如出去走走。', vi: 'Thay vì ngủ ở nhà, chi bằng ra ngoài đi dạo.', lv: 1 },
      { zh: '與其花大錢買新設備，不如先把現有的設備維護好。', vi: 'Thay vì tốn nhiều tiền mua thiết bị mới, chi bằng bảo trì tốt thiết bị hiện có trước.', lv: 2 },
      { zh: '與其一味追求高效率，不如在效率和成本之間找到平衡。', vi: 'Thay vì chỉ chăm chăm theo đuổi hiệu suất cao, chi bằng tìm điểm cân bằng giữa hiệu suất và chi phí.', lv: 3 }
    ],
    compareVi: '“Thay vì A, chi bằng B” hoặc “thà B còn hơn A”. Lựa chọn ĐƯỢC CHỌN luôn đứng sau 不如, đừng đảo.',
    pitfalls: ['Đảo nhầm A và B làm ngược ý người nói.', '✗ 與其…，但是… → phải dùng 不如.', 'Hai vế nên cùng loại (cùng là hành động).'],
    taiwan: 'Rất tự nhiên trong cả nói lẫn viết ở Đài Loan: 與其抱怨，不如想辦法。 (Thay vì than phiền, chi bằng nghĩ cách.)',
    roleRules: { K: '與其 mở đầu lựa chọn bị loại; 不如 mở đầu lựa chọn được chọn.', Cl: 'Lựa chọn bị loại đứng sau 與其, lựa chọn được chọn đứng sau 不如.' },
    keywords: ['與其', '不如'], check: [{ re: '與其.+不如', msg: 'Cần đủ cặp 與其 A，不如 B.' }],
    memo: '與其 (bỏ) … 不如 (chọn) …'
  },
  {
    id: 'zhuanhuan', level: 'A2', name: 'Mô tả chức năng: A 把 B 轉換成 C', zh: '把 B 轉換成 C', pro: true,
    purpose: 'Mô tả chức năng thiết bị: biến đổi dạng năng lượng hoặc mức điện áp. Đây là khung câu kỹ thuật cố định: thiết bị + 把 + đầu vào + 轉換成 + đầu ra.',
    when: ['Giải thích chức năng bộ biến đổi', 'Mô tả sơ đồ khối', 'Giới thiệu sản phẩm cho khách'],
    formulas: [
      { name: 'Cơ bản', parts: [['S', 'Thiết bị'], ['A', '(可以 / 會)'], ['K', '把'], ['O', 'Đầu vào'], ['V', '轉換成'], ['C', 'Đầu ra']] },
      { name: 'Nêu chức năng', parts: [['S', 'Thiết bị + 的功能'], ['V', '是'], ['K', '把'], ['O', 'Đầu vào'], ['V', '轉換成'], ['C', 'Đầu ra']] }
    ],
    breakdown: {
      zh: '逆變器可以把直流電轉換成交流電。', vi: 'Bộ nghịch lưu (inverter) có thể chuyển điện một chiều thành điện xoay chiều.',
      parts: [['逆變器', 'S', 'Thiết bị: bộ nghịch lưu (inverter).'], ['可以', 'A', '“Có thể”, đứng trước 把.'], ['把', 'K', '“Đem”: đưa đầu vào lên trước động từ.'], ['直流電', 'O', 'Đầu vào: điện một chiều (DC).'], ['轉換成', 'V', '“Chuyển đổi thành”: 轉換 (chuyển đổi) + 成 (thành).'], ['交流電', 'C', 'Đầu ra: điện xoay chiều (AC).']]
    },
    examples: [
      { zh: '變壓器可以把高電壓變成低電壓。', vi: 'Máy biến áp có thể biến điện áp cao thành điện áp thấp.', lv: 1 },
      { zh: '降壓轉換器把十二伏特轉換成五伏特。', vi: 'Bộ chuyển đổi hạ áp biến 12 V thành 5 V.', lv: 2 },
      { zh: '太陽能板把光能轉換成電能。', vi: 'Tấm pin mặt trời chuyển quang năng thành điện năng.', lv: 2 },
      { zh: '這台充電器的功能是把交流電轉換成穩定的直流電，再提供給電池。', vi: 'Chức năng của bộ sạc này là chuyển AC thành DC ổn định rồi cấp cho pin.', lv: 3 }
    ],
    compareVi: 'Tiếng Việt: “Bộ nghịch lưu chuyển DC thành AC”. Khi dùng 把, trật tự giống tiếng Việt: 把 ≈ “đem/chuyển”, 成 ≈ “thành”. Vì vậy cấu trúc này dễ nhớ với người Việt.',
    pitfalls: ['✗ 逆變器轉換直流電成交流電 → ✓ 逆變器把直流電轉換成交流電', '✗ 轉換到交流電 → ✓ 轉換成交流電 (văn viết: 轉換為)'],
    taiwan: 'Thuật ngữ Đài Loan: 逆變器 (inverter), 轉換器 (converter), 電源供應器 (bộ nguồn), 伏特 (volt), 交換式電源 (nguồn xung SMPS; đại lục: 开关电源).',
    roleRules: { S: 'Thiết bị đứng đầu câu.', A: '可以 / 會 đứng trước 把.', K: '把 đứng trước đầu vào.', O: 'Đầu vào nằm giữa 把 và 轉換成.', V: '轉換成 đứng sau đầu vào.', C: 'Đầu ra đứng cuối câu.' },
    keywords: ['把', '轉換成', '變成'], check: [{ re: '把.+(轉換成|變成|轉成|轉換為)', msg: 'Dùng khung 把 + đầu vào + 轉換成 + đầu ra.' }],
    memo: 'Thiết bị 把 [vào] 轉換成 [ra]: đọc như tiếng Việt “đem … chuyển thành …”.'
  },
  {
    id: 'yue', level: 'B1', name: 'Càng… càng…: 越…越… / 越來越', zh: 'X 越 A，Y 就越 B', pro: true,
    purpose: 'Diễn tả quan hệ tỉ lệ “càng… càng…”. Rất hữu ích để mô tả quan hệ giữa các đại lượng: tần số, tổn hao, nhiệt độ, hiệu suất.',
    when: ['Mô tả quan hệ giữa thông số mạch', 'Giải thích kết quả đo', 'Nói về xu hướng (越來越)'],
    formulas: [
      { name: 'Một chủ ngữ', parts: [['S', 'Chủ ngữ'], ['A', '越'], ['V', 'V'], ['A', '越'], ['Adj', 'Adj']] },
      { name: 'Hai đại lượng', parts: [['S', 'X'], ['Adj', '越 + A'], ['S', 'Y'], ['Adj', '就越 + B']] },
      { name: 'Ngày càng', parts: [['S', 'Chủ ngữ'], ['A', '越來越'], ['Adj', 'Tính từ']] }
    ],
    breakdown: {
      zh: '切換頻率越高，切換損耗就越大。', vi: 'Tần số chuyển mạch càng cao thì tổn hao chuyển mạch càng lớn.',
      parts: [['切換頻率', 'S', 'Đại lượng X: tần số chuyển mạch (switching frequency).'], ['越高', 'Adj', '“Càng cao”: 越 đứng SAU chủ ngữ.'], ['切換損耗', 'S', 'Đại lượng Y: tổn hao chuyển mạch.'], ['就越大', 'Adj', '“Thì càng lớn”: 就 nối kết quả.']]
    },
    examples: [
      { zh: '他越說越快。', vi: 'Anh ấy càng nói càng nhanh.', lv: 1 },
      { zh: '天氣越來越冷了。', vi: 'Thời tiết ngày càng lạnh.', lv: 1 },
      { zh: '溫度越高，電阻值就越大。', vi: 'Nhiệt độ càng cao, giá trị điện trở càng lớn.', lv: 2 },
      { zh: '負載電流越大，導通損耗就越大，散熱設計也就越重要。', vi: 'Dòng tải càng lớn thì tổn hao dẫn càng lớn, thiết kế tản nhiệt cũng càng quan trọng.', lv: 3 }
    ],
    compareVi: 'Giống “càng… càng…”. Khi có hai chủ ngữ khác nhau, vế 2 thường dùng 就越. 越 đứng SAU chủ ngữ, không đứng trước như “càng” có thể đứng trong tiếng Việt.',
    pitfalls: ['✗ 越切換頻率高 → ✓ 切換頻率越高', '✗ 越來越很冷 → ✓ 越來越冷 (không thêm 很 sau 越)'],
    taiwan: 'Thuật ngữ Đài Loan: 切換頻率 / 切換損耗 (switching frequency / loss); đại lục dùng 开关频率 / 开关损耗. 導通損耗 = tổn hao dẫn.',
    roleRules: { S: 'Mỗi vế: chủ ngữ đứng trước 越.', Adj: '越 + tính từ đứng sau chủ ngữ của vế đó.', A: '越 đứng trước động từ / tính từ.', V: 'Động từ đứng giữa hai chữ 越.' },
    keywords: ['越'], check: [{ re: '越.+越|越來越', msg: 'Câu cần có 越…越… hoặc 越來越.' }, { re: '^(?!.*越來越很)', msg: 'Không dùng 很 sau 越來越.' }],
    memo: 'X 越 A，Y 就越 B. 越 luôn đứng sau chủ ngữ.'
  },
  {
    id: 'yidan', level: 'B2', name: 'Một khi… thì…: 一旦…，就…', zh: '一旦…，S 就…', pro: true,
    purpose: '“Một khi (điều thường là xấu hoặc quan trọng) xảy ra thì…”. Dùng trong cảnh báo an toàn và mô tả cơ chế bảo vệ.',
    when: ['Cảnh báo an toàn điện', 'Mô tả mạch bảo vệ', 'Nói về hậu quả'],
    formulas: [
      { name: 'Cơ bản', parts: [['K', '一旦'], ['Cl', 'Điều kiện'], ['S', 'Chủ ngữ'], ['K', '就'], ['V', 'Kết quả']] },
      { name: 'Cùng chủ ngữ', parts: [['S', 'Chủ ngữ'], ['K', '一旦'], ['Cl', 'Điều kiện'], ['K', '就'], ['V', 'Kết quả']] }
    ],
    breakdown: {
      zh: '一旦發生短路，保護電路就會立刻切斷電源。', vi: 'Một khi xảy ra ngắn mạch, mạch bảo vệ sẽ lập tức ngắt nguồn.',
      parts: [['一旦', 'K', '“Một khi”.'], ['發生短路', 'Cl', 'Điều kiện: xảy ra ngắn mạch.'], ['保護電路', 'S', 'Chủ ngữ vế 2: mạch bảo vệ.'], ['就會', 'K', '“Thì sẽ”: 就 đứng SAU chủ ngữ vế 2.'], ['立刻切斷電源', 'V', '“Lập tức ngắt nguồn”.']]
    },
    examples: [
      { zh: '一旦決定了，就不要後悔。', vi: 'Một khi đã quyết định thì đừng hối hận.', lv: 1 },
      { zh: '這種習慣一旦養成，就很難改。', vi: 'Thói quen này một khi đã hình thành thì rất khó sửa.', lv: 2 },
      { zh: '一旦溫度超過一百二十五度，元件就可能永久損壞。', vi: 'Một khi nhiệt độ vượt 125 độ, linh kiện có thể hỏng vĩnh viễn.', lv: 3 },
      { zh: '電容一旦沒有完全放電，就可能造成觸電危險。', vi: 'Tụ điện một khi chưa xả hết điện thì có thể gây nguy hiểm điện giật.', lv: 3 }
    ],
    compareVi: '“Một khi… thì…”. Khác biệt quan trọng: 就 đứng SAU chủ ngữ vế 2 (保護電路就…), trong khi “thì” của tiếng Việt đứng TRƯỚC chủ ngữ.',
    pitfalls: ['✗ 一旦發生短路，就保護電路會… → ✓ …，保護電路就會…', '一旦 dùng cho điều giả định hoặc chưa xảy ra, không dùng cho một sự kiện cụ thể đã xong.'],
    taiwan: 'Tài liệu an toàn Đài Loan: 觸電 (điện giật), 短路 (ngắn mạch), 過電流保護 (bảo vệ quá dòng). Người Đài Loan đọc 危險 là wéixiǎn (đại lục: wēixiǎn).',
    roleRules: { K: '一旦 mở đầu điều kiện; 就 đứng sau chủ ngữ vế 2, trước động từ.', S: 'Chủ ngữ vế 2 đứng trước 就.', Cl: 'Điều kiện đi ngay sau 一旦.', V: 'Kết quả đứng sau 就.', Adj: 'Tính từ mô tả điều kiện đi ngay sau 一旦.' },
    keywords: ['一旦', '就'], check: [{ re: '一旦', msg: 'Câu cần có 一旦.' }, { re: '就', msg: 'Vế sau cần 就 (đứng sau chủ ngữ).' }],
    memo: '一旦 + điều kiện，[ai/cái gì] 就 + hậu quả.'
  },
  {
    id: 'genju', level: 'C1', name: 'Dẫn nguồn: 根據…，…', zh: '根據…，…', pro: true,
    purpose: '“Căn cứ vào / theo…”: dẫn nguồn số liệu, tài liệu, quy định. Gần như bắt buộc trong báo cáo kỹ thuật.',
    when: ['Dẫn số liệu từ datasheet', 'Trình bày kết quả thử nghiệm', 'Làm theo yêu cầu khách hàng'],
    formulas: [
      { name: 'Đầu câu', parts: [['K', '根據'], ['N', 'Nguồn'], ['S', 'Chủ ngữ'], ['V', 'Vị ngữ']] },
      { name: 'Sau chủ ngữ', parts: [['S', 'Chủ ngữ'], ['K', '根據'], ['N', 'Nguồn'], ['V', 'Động từ…']] }
    ],
    breakdown: {
      zh: '根據規格書，這顆MOSFET的最大耐壓是六百五十伏特。', vi: 'Theo datasheet, điện áp chịu đựng tối đa của MOSFET này là 650 V.',
      parts: [['根據', 'K', '“Căn cứ theo”.'], ['規格書', 'N', 'Nguồn: datasheet (ở Đài Loan gọi là 規格書).'], ['這顆MOSFET的最大耐壓', 'S', 'Chủ ngữ: điện áp chịu đựng tối đa của MOSFET này.'], ['是六百五十伏特', 'V', '“Là 650 V”.']]
    },
    examples: [
      { zh: '根據天氣預報，明天會下雨。', vi: 'Theo dự báo thời tiết, ngày mai sẽ mưa.', lv: 1 },
      { zh: '根據測試結果，滿載效率比上一版提高了百分之一點五。', vi: 'Theo kết quả thử nghiệm, hiệu suất đầy tải cao hơn phiên bản trước 1,5%.', lv: 2 },
      { zh: '我們根據客戶的要求修改了電路設計。', vi: 'Chúng tôi đã sửa thiết kế mạch theo yêu cầu của khách hàng.', lv: 3 }
    ],
    compareVi: '“Theo / căn cứ vào…”. Khác: không dùng 根據 với người. ✗ 根據我 → ✓ 我認為 / 依我看. Với lời ai đó nói, dùng 據…說 (據他說 = theo lời anh ấy).',
    pitfalls: ['✗ 根據我，… → ✓ 我認為…', '✗ 根據規格書說… → ✓ 根據規格書，… hoặc 規格書上寫…'],
    taiwan: 'Đài Loan dùng 規格書 (datasheet / spec), 承認書 (bản phê duyệt linh kiện), 測試報告. Văn bản quy định hay dùng 依據.',
    roleRules: { K: '根據 đứng đầu câu (hoặc sau chủ ngữ), ngay trước nguồn.', N: 'Nguồn đi liền sau 根據.', S: 'Chủ ngữ đứng sau phần dẫn nguồn (hoặc ở đầu câu).', V: 'Vị ngữ đứng sau chủ ngữ / sau nguồn.' },
    keywords: ['根據'], check: [{ re: '根據', msg: 'Câu cần có 根據 + nguồn.' }, { re: '^(?!.*根據(我|你|他|她)[，,])', msg: 'Không dùng 根據 với người: dùng 我認為 / 據他說.' }],
    memo: '根據 + tài liệu / số liệu, không + người.'
  },
  {
    id: 'weile', level: 'C1', name: 'Mục đích – đề xuất: 為了…，建議…', zh: '為了…，建議…', pro: true,
    purpose: 'Đưa ra đề xuất kèm mục đích trong báo cáo hoặc cuộc họp: “Để…, đề nghị…”. Văn viết có thể đảo: 建議…，以… (以 = để).',
    when: ['Phần “Đề xuất cải thiện” của báo cáo', 'Góp ý trong họp kỹ thuật', 'Email gửi nhà cung cấp'],
    formulas: [
      { name: 'Mục đích trước', parts: [['K', '為了'], ['Cl', 'Mục đích'], ['K', '建議'], ['Cl', 'Hành động đề xuất']] },
      { name: 'Văn viết', parts: [['K', '建議'], ['Cl', 'Hành động'], ['K', '以'], ['Cl', 'Mục đích']] }
    ],
    breakdown: {
      zh: '為了降低溫度，建議加大散熱片。', vi: 'Để giảm nhiệt độ, đề nghị tăng kích thước tản nhiệt.',
      parts: [['為了', 'K', '“Để”: nêu mục đích ở đầu câu.'], ['降低溫度', 'Cl', 'Mục đích: giảm nhiệt độ.'], ['建議', 'K', '“Đề nghị”. Trong báo cáo thường lược chủ ngữ.'], ['加大散熱片', 'Cl', 'Hành động đề xuất: làm tản nhiệt lớn hơn.']]
    },
    examples: [
      { zh: '為了準時到，我們早一點出發吧。', vi: 'Để đến đúng giờ, chúng ta xuất phát sớm một chút nhé.', lv: 1 },
      { zh: '為了避免誤判，建議在量測前先校正探棒。', vi: 'Để tránh đánh giá sai, đề nghị hiệu chuẩn đầu dò trước khi đo.', lv: 2 },
      { zh: '建議改用低導通電阻的元件，以提升輕載效率。', vi: 'Đề nghị đổi sang linh kiện có điện trở dẫn thấp để nâng hiệu suất tải nhẹ.', lv: 3 }
    ],
    compareVi: '“Để… thì đề nghị…”. 為了 + mục đích đứng đầu câu. 為了 dùng cho MỤC ĐÍCH (điều muốn đạt), không dùng cho nguyên nhân.',
    pitfalls: ['✗ 為了下雨，… → ✓ 因為下雨，… (為了 không chỉ nguyên nhân)', '✗ 建議為了降低溫度… → đặt 為了 lên đầu câu'],
    taiwan: 'Báo cáo ở Đài Loan hay dùng: 建議…、評估…、改善對策 (biện pháp cải thiện).',
    roleRules: { K: '為了 mở đầu mục đích; 建議 mở đầu đề xuất; 以 nối mục đích ở cuối (văn viết).', Cl: 'Mục đích và hành động là hai cụm riêng.' },
    keywords: ['為了', '建議'], check: [{ re: '(為了|以)', msg: 'Nêu mục đích bằng 為了 (đầu câu) hoặc 以 (cuối câu).' }, { re: '建議', msg: 'Câu cần có 建議.' }],
    memo: '為了 [mục đích]，建議 [hành động].'
  }
];


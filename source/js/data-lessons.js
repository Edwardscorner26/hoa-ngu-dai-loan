/* Lộ trình bài học. Ký hiệu bài ghép câu: "chữ/VAI chữ/VAI ..." (thứ tự đúng). */
window.LEVELS = [
  { id: 'A1', band: 'Band A', name: 'Cấp 1 · 入門級', vocab: '≈ 500 từ', desc: 'Câu đơn: giới thiệu, mô tả, lịch sinh hoạt.' },
  { id: 'A2', band: 'Band A', name: 'Cấp 2 · 基礎級', vocab: '≈ 1.000 từ', desc: 'Kể việc đã làm, nhận xét kỹ năng, đoạn văn ngắn.' },
  { id: 'B1', band: 'Band B', name: 'Cấp 3 · 進階級', vocab: '≈ 2.500 từ', desc: 'Câu phức, hướng dẫn thao tác, email công việc.' },
  { id: 'B2', band: 'Band B', name: 'Cấp 4 · 高階級', vocab: '≈ 5.000 từ', desc: 'Tin tức, bị động, xu hướng, giải thích quy trình.' },
  { id: 'C1', band: 'Band C', name: 'Cấp 5 · 流利級', vocab: '≈ 8.000 từ', desc: 'Văn viết trang trọng, báo cáo, điều kiện kỹ thuật.' },
  { id: 'C2', band: 'Band C', name: 'Cấp 6 · 精通級', vocab: 'trên 8.000 từ', desc: 'Lập luận nhiều tầng, sắc thái, văn bản dài.' }
];

window.LESSONS = [
  /* ---------------- A1 ---------------- */
  {
    id: 'a1-1', level: 'A1', title: 'Giới thiệu bản thân', goal: 'Nói tên, quốc tịch, nghề nghiệp với 是 / 不是 / 嗎.', structures: ['shi'],
    vocab: [['我', '我是阮明。', 'Tôi là Nguyễn Minh.'], ['你'], ['他', '', '', 'Ngôi thứ ba nam. Nữ viết 她, đọc giống hệt: tā.'], ['她'], ['是'], ['不', '', '', 'Đọc bù; trước thanh 4 đọc thành bú: 不是 bú shì.'], ['嗎', '你是工程師嗎？', 'Bạn là kỹ sư à?'], ['叫', '我叫阮明。', 'Tôi tên là Nguyễn Minh.'], ['越南人'], ['台灣人', '', '', 'Văn bản chính thức ở Đài Loan viết 臺灣; 台灣 cũng rất phổ biến.'], ['工程師'], ['學生'], ['老師'], ['同事']],
    order: [
      { s: 'shi', vi: 'Tôi là người Việt Nam.', p: '我/S 是/V 越南人/O' },
      { s: 'shi', vi: 'Anh ấy không phải giáo viên.', p: '他/S 不/A 是/V 老師/O', why: '不 đứng ngay trước 是.' },
      { s: 'shi', vi: 'Bạn là người Đài Loan à?', p: '你/S 是/V 台灣人/O 嗎/Pt', why: 'Câu hỏi có 嗎: giữ nguyên trật tự câu kể, thêm 嗎 cuối câu.' },
      { s: 'shi', vi: 'Cô ấy cũng là người Việt Nam.', p: '她/S 也/A 是/V 越南人/O', why: '也 (cũng) đứng sau chủ ngữ, trước 是.' },
      { s: 'shi', vi: 'Cô Lâm là kỹ sư của công ty chúng tôi.', p: '林小姐/S 是/V 我們公司的/D 工程師/O', why: 'Định ngữ 我們公司的 đứng TRƯỚC 工程師, ngược với tiếng Việt “kỹ sư của công ty chúng tôi”.' }
    ],
    type: [
      { s: 'shi', vi: 'Tôi là sinh viên.', a: ['我是學生。'], frame: 'S + 是 + N' },
      { s: 'shi', vi: 'Anh ấy không phải người Đài Loan.', a: ['他不是台灣人。'], frame: 'S + 不是 + N' },
      { s: 'shi', vi: 'Bạn là kỹ sư à?', a: ['你是工程師嗎？'], frame: 'S + 是 + N + 嗎？' },
      { s: 'shi', vi: 'Cô ấy cũng là đồng nghiệp của tôi.', a: ['她也是我的同事。'], alts: [{ a: '她也是我同事。', note: 'Bỏ 的 giữa đại từ và danh từ chỉ quan hệ thân (同事, 朋友, 媽媽) cũng tự nhiên.' }], frame: 'S + 也 + 是 + 我的 + N' }
    ],
    create: { prompt: 'Viết 2 câu giới thiệu bạn hoặc một đồng nghiệp: quốc tịch, nghề nghiệp. Dùng 是 hoặc 不是.', models: ['我是越南人，我是工程師。', '陳先生不是業務，他是工程師。'] }
  },
  {
    id: 'a1-2', level: 'A1', title: 'Bận không? Nóng không?', goal: 'Mô tả trạng thái, đồ vật, thời tiết với 很 / 不 / 太…了.', structures: ['hen'],
    vocab: [['很'], ['忙', '我今天很忙。', 'Hôm nay tôi bận.'], ['累'], ['熱'], ['冷'], ['貴'], ['便宜', '這個很便宜。', 'Cái này rẻ.', 'Ở Đài Loan đọc piányí, chữ 宜 giữ thanh 2.'], ['好吃'], ['天氣'], ['今天'], ['太', '太貴了！', 'Đắt quá!', 'Thường đi thành khung 太 + tính từ + 了.'], ['咖啡']],
    order: [
      { s: 'hen', vi: 'Tôi bận.', p: '我/S 很/A 忙/Adj' },
      { s: 'hen', vi: 'Thời tiết hôm nay nóng.', p: '今天的天氣/S 很/A 熱/Adj' },
      { s: 'hen', vi: 'Ly cà phê này không đắt.', p: '這杯咖啡/S 不/A 貴/Adj', why: 'Khi phủ định, 不 thay chỗ của 很.' },
      { s: 'hen', vi: 'Bạn có mệt không?', p: '你/S 累/Adj 不/A 累/Adj', why: 'Câu hỏi chính phản: tính từ + 不 + tính từ, không cần 嗎.' },
      { s: 'hen', vi: 'Mùa hè ở Đài Bắc nóng quá!', p: '台北的夏天/S 太/A 熱/Adj 了/Pt' },
      { s: 'hen', vi: 'Mì bò của quán này rất ngon.', p: '這家店的牛肉麵/S 很/A 好吃/Adj', extra: '是/V', extraNote: 'Không dùng 是 trước tính từ: tính từ tự làm vị ngữ.' }
    ],
    type: [
      { s: 'hen', vi: 'Hôm nay tôi rất mệt.', a: ['我今天很累。'], alts: [{ a: '今天我很累。', note: 'Đưa 今天 lên đầu câu cũng đúng, nhấn mạnh thời gian.' }], frame: 'S + 今天 + 很 + Adj' },
      { s: 'hen', vi: 'Cái này không đắt.', a: ['這個不貴。'], frame: 'S + 不 + Adj' },
      { s: 'hen', vi: 'Thời tiết Đài Bắc nóng quá!', a: ['台北的天氣太熱了！'], alts: [{ a: '台北天氣太熱了！', note: 'Bỏ 的 sau tên địa danh cũng tự nhiên trong khẩu ngữ.' }], frame: 'S + 太 + Adj + 了' },
      { s: 'hen', vi: 'Bạn có bận không?', a: ['你忙不忙？'], alts: [{ a: '你忙嗎？', note: 'Cũng đúng. 你忙不忙？ trung tính hơn, 你忙嗎？ ngắn gọn hơn.' }], frame: 'S + Adj + 不 + Adj？' }
    ],
    create: { prompt: 'Mô tả hôm nay của bạn: thời tiết, công việc hoặc đồ ăn (2 câu, dùng 很 / 不 / 太…了).', models: ['今天很冷，可是我不累。', '這家店的咖啡太貴了！'] }
  },
  {
    id: 'a1-3', level: 'A1', title: 'Một ngày làm việc', goal: 'Sắp xếp thời gian và nơi chốn trước động từ.', structures: ['timeplace'],
    vocab: [['每天'], ['早上'], ['晚上'], ['下午'], ['明天'], ['在', '我在公司。', 'Tôi ở công ty.', 'Vừa là động từ “ở”, vừa là giới từ: 在 + nơi chốn + động từ.'], ['公司'], ['家'], ['咖啡店'], ['工作'], ['吃飯'], ['喝'], ['開會', '我們下午開會。', 'Chiều nay chúng ta họp.'], ['上班', '我九點上班。', 'Tôi vào làm lúc 9 giờ.']],
    order: [
      { s: 'timeplace', vi: 'Tôi làm việc ở công ty.', p: '我/S 在公司/P 工作/V', why: '“在 + nơi chốn” đứng TRƯỚC động từ.' },
      { s: 'timeplace', vi: 'Ngày mai anh ấy đi Đài Trung.', p: '他/S 明天/T 去/V 台中/O', alts: [{ p: '明天 他 去 台中', note: 'Đưa thời gian lên đầu câu cũng đúng, nhấn mạnh “ngày mai”.' }] },
      { s: 'timeplace', vi: 'Buổi tối chúng tôi ăn cơm ở nhà.', p: '我們/S 晚上/T 在/K 家/P 吃飯/V', alts: [{ p: '晚上 我們 在 家 吃飯', note: 'Thời gian đầu câu: cũng tự nhiên.' }] },
      { s: 'timeplace', vi: 'Sáng nào tôi cũng uống cà phê ở quán cà phê.', p: '我/S 每天早上/T 在咖啡店/P 喝/V 咖啡/O', alts: [{ p: '每天早上 我 在咖啡店 喝 咖啡', note: 'Đúng, nhấn mạnh thói quen buổi sáng.' }] },
      { s: 'timeplace', vi: 'Ba giờ chiều tôi họp ở phòng họp.', p: '我/S 下午三點/T 在會議室/P 開會/V', alts: [{ p: '下午三點 我 在會議室 開會', note: 'Đúng: thời gian đầu câu.' }] },
      { s: 'timeplace', vi: 'Thứ Hai nào giám đốc Lâm cũng họp ở Tân Trúc.', p: '林經理/S 每個星期一/T 都/A 在新竹/P 開會/V', why: '都 đứng sau cụm thời gian, trước “在 + nơi chốn”.' }
    ],
    type: [
      { s: 'timeplace', vi: 'Tôi làm việc ở Đài Bắc.', a: ['我在台北工作。'], frame: 'S + 在 + nơi chốn + V' },
      { s: 'timeplace', vi: 'Ngày mai tôi đến công ty.', a: ['我明天去公司。'], alts: [{ a: '明天我去公司。', note: 'Thời gian đầu câu: cũng đúng.' }, { a: '我明天到公司。', note: '到 nhấn mạnh việc “đến nơi”; 去 là “đi đến”. Cả hai đều tự nhiên.' }], frame: 'S + thời gian + 去 + nơi chốn' },
      { s: 'timeplace', vi: 'Buổi sáng tôi uống cà phê ở nhà.', a: ['我早上在家喝咖啡。'], alts: [{ a: '早上我在家喝咖啡。', note: 'Đúng.' }], frame: 'S + thời gian + 在 + nơi chốn + V + O' },
      { s: 'timeplace', vi: 'Chiều nay chúng tôi họp ở công ty.', a: ['我們今天下午在公司開會。'], alts: [{ a: '今天下午我們在公司開會。', note: 'Đúng.' }], frame: 'S + thời gian + 在 + nơi chốn + V' }
    ],
    create: { prompt: 'Viết 2 câu về lịch làm việc của bạn: khi nào, ở đâu, làm gì.', models: ['我每天早上八點在公司上班。', '星期五下午我們在會議室開會。'] }
  },
  /* ---------------- A2 ---------------- */
  {
    id: 'a2-1', level: 'A2', title: 'Cuối tuần bạn đã làm gì?', goal: 'Kể việc đã làm với 了, kinh nghiệm với 過, việc chưa làm với 沒.', structures: ['leguo'],
    vocab: [['了'], ['過'], ['沒有', '我沒有去。', 'Tôi không đi / chưa đi.'], ['還沒', '我還沒吃飯。', 'Tôi vẫn chưa ăn cơm.'], ['已經', '我已經到了。', 'Tôi đến rồi.'], ['買'], ['去'], ['看'], ['電影'], ['夜市', '我們晚上去夜市吧！', 'Tối nay mình đi chợ đêm nhé!'], ['電腦'], ['台', '一台電腦', 'một chiếc máy tính', 'Lượng từ cho máy móc: 一台電腦, 一台機器.'], ['次'], ['手機', '', '', 'Lượng từ ở Đài Loan thường là 支: 一支手機.']],
    order: [
      { s: 'leguo', vi: 'Tôi đã uống hai ly cà phê.', p: '我/S 喝/V 了/Pt 兩杯/M 咖啡/O' },
      { s: 'leguo', vi: 'Tôi đã từng đi Đài Nam.', p: '我/S 去/V 過/Pt 台南/O' },
      { s: 'leguo', vi: 'Anh ấy vẫn chưa đến công ty.', p: '他/S 還沒/A 到/V 公司/O', extra: '了/Pt', extraNote: 'Phủ định bằng 沒 / 還沒 thì bỏ 了.' },
      { s: 'leguo', vi: 'Bạn đã từng ăn đậu phụ thối chưa?', p: '你/S 吃/V 過/Pt 臭豆腐/O 嗎/Pt' },
      { s: 'leguo', vi: 'Hôm qua tôi đã mua một chiếc máy tính mới.', p: '我/S 昨天/T 買/V 了/Pt 一台/M 新電腦/O', alts: [{ p: '昨天 我 買 了 一台 新電腦', note: 'Thời gian đầu câu: cũng đúng.' }] },
      { s: 'leguo', vi: 'Tôi chưa từng thấy loại mạch này.', p: '我/S 沒/A 看/V 過/Pt 這種電路/O', why: 'Phủ định kinh nghiệm: 沒 + V + 過 (過 vẫn giữ).' }
    ],
    type: [
      { s: 'leguo', vi: 'Tôi đã mua một chiếc điện thoại.', a: ['我買了一支手機。'], alts: [{ a: '我買了一個手機。', note: 'Hiểu được, nhưng ở Đài Loan lượng từ tự nhiên hơn cho 手機 là 支.' }], frame: 'S + V + 了 + số lượng + N' },
      { s: 'leguo', vi: 'Tôi đã từng đi chợ đêm Sĩ Lâm.', a: ['我去過士林夜市。'], frame: 'S + V + 過 + N' },
      { s: 'leguo', vi: 'Tôi chưa từng xem bộ phim này.', a: ['我沒看過這部電影。'], alts: [{ a: '我沒有看過這部電影。', note: '沒 và 沒有 đều đúng.' }], frame: 'S + 沒 + V + 過 + N' },
      { s: 'leguo', vi: 'Hôm qua chúng tôi đã xem một bộ phim.', a: ['我們昨天看了一部電影。'], alts: [{ a: '昨天我們看了一部電影。', note: 'Đúng.' }], frame: 'S + thời gian + V + 了 + 一部 + N' }
    ],
    create: { prompt: 'Kể 2 việc bạn đã làm cuối tuần trước (dùng 了) hoặc một nơi bạn từng đến (dùng 過).', models: ['上個週末我看了一部電影。', '我去過台南，可是還沒去過花蓮。'] }
  },
  {
    id: 'a2-2', level: 'A2', title: 'Bạn nói tiếng Hoa giỏi quá!', goal: 'Nhận xét kỹ năng bằng bổ ngữ trình độ 得.', structures: ['decomp'],
    vocab: [['得', '', '', 'Trong bổ ngữ trình độ đọc nhẹ de. Khác 的 (của) và 地 (trạng từ).'], ['說'], ['寫'], ['中文'], ['字'], ['開車'], ['跑'], ['快'], ['慢'], ['流利'], ['清楚'], ['漂亮', '', '', 'Người Đài Loan thường đọc piàoliàng, giữ thanh 4 ở 亮.'], ['講', '他講得很清楚。', 'Anh ấy nói rất rõ.', 'Rất phổ biến ở Đài Loan với nghĩa “nói”.']],
    order: [
      { s: 'decomp', vi: 'Anh ấy chạy rất nhanh.', p: '他/S 跑/V 得/Pt 很快/C' },
      { s: 'decomp', vi: 'Cô ấy nói tiếng Trung rất lưu loát.', p: '她/S 說中文/V 說/V 得/Pt 很流利/C', why: 'Có tân ngữ thì lặp động từ: 說中文說得…' },
      { s: 'decomp', vi: 'Bạn nói tiếng Trung thật giỏi.', p: '你/S 中文/O 說/V 得/Pt 真好/C', why: 'Đưa tân ngữ 中文 lên trước động từ, sau đó V + 得 + đánh giá.' },
      { s: 'decomp', vi: 'Tôi viết chữ không đẹp lắm.', p: '我/S 寫字/V 寫/V 得/Pt 不太漂亮/C', extra: '的/Pt', extraNote: 'Bổ ngữ trình độ dùng 得, không dùng 的.' },
      { s: 'decomp', vi: 'Bản báo cáo này viết rất rõ ràng.', p: '這份報告/S 寫/V 得/Pt 很清楚/C' }
    ],
    type: [
      { s: 'decomp', vi: 'Anh ấy lái xe rất chậm.', a: ['他開車開得很慢。'], alts: [{ a: '他車開得很慢。', note: 'Đưa tân ngữ 車 lên trước cũng đúng.' }], frame: 'S + 開車 + 開 + 得 + 很 + Adj' },
      { s: 'decomp', vi: 'Bạn nói tiếng Trung rất lưu loát.', a: ['你中文說得很流利。'], alts: [{ a: '你說中文說得很流利。', note: 'Lặp động từ: cũng đúng.' }, { a: '你的中文說得很流利。', note: 'Biến 中文 thành chủ đề: cũng tự nhiên.' }, { a: '你中文講得很流利。', note: '講 rất phổ biến ở Đài Loan.' }], frame: 'S + 中文 + 說 + 得 + 很 + Adj' },
      { s: 'decomp', vi: 'Cô ấy viết chữ rất đẹp.', a: ['她寫字寫得很漂亮。'], alts: [{ a: '她字寫得很漂亮。', note: 'Đúng.' }, { a: '她的字寫得很漂亮。', note: 'Đúng.' }], frame: 'S + 寫字 + 寫 + 得 + 很 + Adj' },
      { s: 'decomp', vi: 'Tôi chạy không nhanh.', a: ['我跑得不快。'], frame: 'S + V + 得 + 不 + Adj', why: 'Phủ định đặt 不 sau 得.' }
    ],
    create: { prompt: 'Nhận xét 2 kỹ năng của bạn hoặc đồng nghiệp (nói, viết, lái xe, nấu ăn…) bằng V + 得.', models: ['我同事寫報告寫得很快。', '我中文說得還不太流利。'] }
  },
  /* ---------------- B1 ---------------- */
  {
    id: 'b1-1', level: 'B1', title: 'Xử lý file và thiết bị', goal: 'Dùng câu chữ 把 trong hướng dẫn và báo cáo công việc.', structures: ['ba'],
    vocab: [['把'], ['檔案', '我把檔案寄給你。', 'Tôi gửi file cho bạn.', 'Đài Loan: 檔案 = file máy tính. Đại lục: 文件.'], ['寄'], ['給'], ['放'], ['關', '請把燈關掉。', 'Xin tắt đèn.'], ['打開'], ['電源'], ['整理'], ['報告'], ['資料', '', '', 'Tài liệu, dữ liệu. Đài Loan cũng dùng 資料 cho “data”.'], ['傳', '我用LINE傳給你。', 'Tôi gửi qua LINE cho bạn.'], ['探棒', '', '', 'Đầu dò (probe) của máy hiện sóng; đại lục: 探头.']],
    order: [
      { s: 'ba', vi: 'Tôi gửi file cho bạn.', p: '我/S 把/K 檔案/O 寄/V 給你/C' },
      { s: 'ba', vi: 'Xin bạn tắt nguồn đi.', p: '請你/S 把/K 電源/O 關/V 掉/C' },
      { s: 'ba', vi: 'Anh ấy đặt báo cáo lên bàn.', p: '他/S 把/K 報告/O 放/V 在桌上/C' },
      { s: 'ba', vi: 'Tôi vẫn chưa sắp xếp xong tài liệu.', p: '我/S 還沒/A 把/K 資料/O 整理/V 好/C', why: '沒 / 還沒 đứng TRƯỚC 把, không đứng trước động từ.' },
      { s: 'ba', vi: 'Hãy nối đầu dò vào điểm đo trước.', p: '請/A 先/A 把/K 探棒/O 接/V 到測試點上/C' }
    ],
    type: [
      { s: 'ba', vi: 'Tôi đã gửi báo cáo cho giám đốc rồi.', a: ['我把報告寄給經理了。'], alts: [{ a: '我已經把報告寄給經理了。', note: 'Thêm 已經 nhấn mạnh “đã… rồi”.' }], frame: 'S + 把 + N + 寄給 + người + 了' },
      { s: 'ba', vi: 'Xin hãy mở máy tính lên.', a: ['請把電腦打開。'], alts: [{ a: '請你把電腦打開。', note: 'Đúng.' }], frame: '請 + 把 + N + 打開' },
      { s: 'ba', vi: 'Đừng để nước cạnh máy tính.', a: ['別把水放在電腦旁邊。'], alts: [{ a: '不要把水放在電腦旁邊。', note: '不要 và 別 đều được, 別 ngắn gọn hơn.' }], frame: '別 + 把 + N + 放在 + nơi chốn' },
      { s: 'ba', vi: 'Tôi vẫn chưa tắt nguồn.', a: ['我還沒把電源關掉。'], alts: [{ a: '我還沒有把電源關掉。', note: 'Đúng.' }, { a: '我沒把電源關掉。', note: 'Đúng (bỏ 還 thì mất nghĩa “vẫn”).' }], frame: 'S + 還沒 + 把 + N + 關掉' }
    ],
    create: { prompt: 'Viết 2 câu hướng dẫn đồng nghiệp xử lý tài liệu hoặc thiết bị (dùng 把 + động từ + kết quả).', models: ['請你把測試報告寄給林經理。', '下班以前，記得把電源關掉。'] }
  },
  {
    id: 'b1-2', level: 'B1', title: 'Tuy… nhưng… / Vì… nên…', goal: 'Nối hai ý bằng 雖然…但是… và 因為…所以….', structures: ['suiran', 'yinwei'],
    vocab: [['雖然'], ['但是'], ['可是'], ['因為'], ['所以'], ['塞車', '早上很塞車。', 'Buổi sáng kẹt xe lắm.', 'Từ rất Đài Loan; đại lục hay nói 堵车.'], ['遲到'], ['請假'], ['生病'], ['加班'], ['開心'], ['速度'], ['還是', '雖然下雨，我還是去了。', 'Tuy mưa, tôi vẫn đi.']],
    order: [
      { s: 'suiran', vi: 'Tuy mệt nhưng tôi rất vui.', p: '雖然/K 很累/Cl 但是/K 我很開心/Cl' },
      { s: 'suiran', vi: 'Anh ấy tuy là người Việt nhưng nói tiếng Đài rất giỏi.', p: '他/S 雖然/K 是越南人/Cl 可是/K 台語說得很好/Cl', why: 'Hai vế cùng chủ ngữ: chủ ngữ đứng trước 雖然.' },
      { s: 'suiran', vi: 'Tuy máy tính này đắt nhưng tốc độ nhanh.', p: '雖然/K 這台電腦很貴/Cl 但是/K 速度很快/Cl' },
      { s: 'yinwei', vi: 'Vì kẹt xe nên tôi đến muộn.', p: '因為/K 塞車/Cl 所以/K 我遲到了/Cl' },
      { s: 'yinwei', vi: 'Tôi vì ốm nên hôm nay xin nghỉ.', p: '我/S 因為/K 生病/Cl 所以/K 今天請假/Cl' },
      { s: 'yinwei', vi: 'Hôm nay anh ấy mệt là vì hôm qua tăng ca.', p: '他今天很累/Cl 是/V 因為/K 昨天加班/Cl', why: 'Nêu kết quả trước, nguyên nhân sau: …，是因為….' }
    ],
    type: [
      { s: 'suiran', vi: 'Tuy trời mưa nhưng chúng tôi vẫn đi.', a: ['雖然下雨，但是我們還是去了。'], alts: [{ a: '雖然下雨，可是我們還是去了。', note: '可是 thân mật hơn 但是.' }, { a: '雖然下雨，我們還是去了。', note: 'Bỏ 但是, giữ 還是: rất tự nhiên.' }], frame: '雖然 + vế 1，但是 + S + 還是 + V + 了' },
      { s: 'suiran', vi: 'Cái máy này tuy đắt nhưng rất tốt.', a: ['這台機器雖然很貴，但是很好。'], alts: [{ a: '這台機器雖然很貴，可是很好。', note: 'Đúng.' }, { a: '雖然這台機器很貴，但是很好。', note: 'Đặt 雖然 đầu câu cũng đúng.' }], frame: 'S + 雖然 + 很貴，但是 + 很好' },
      { s: 'yinwei', vi: 'Vì kẹt xe nên tôi đến muộn.', a: ['因為塞車，所以我遲到了。'], frame: '因為 + nguyên nhân，所以 + kết quả' },
      { s: 'yinwei', vi: 'Vì bị ốm nên hôm nay tôi xin nghỉ.', a: ['因為生病，所以我今天請假。'], alts: [{ a: '因為我生病了，所以今天請假。', note: 'Đúng.' }, { a: '我因為生病，所以今天請假。', note: 'Đúng.' }, { a: '因為生病，所以今天我請假。', note: 'Đúng.' }], frame: '因為 + 生病，所以 + S + 今天 + 請假' }
    ],
    create: { prompt: 'Viết 1 câu 雖然…但是… và 1 câu 因為…所以… về công việc của bạn.', models: ['雖然這個專案很難，但是我學到很多。', '因為客戶改了規格，所以我們要重新設計。'] }
  },
  /* ---------------- B2 ---------------- */
  {
    id: 'b2-1', level: 'B2', title: 'Sự cố và thay đổi', goal: 'Báo sự cố bằng câu bị động 被 và 受到…影響.', structures: ['bei'],
    vocab: [['被'], ['受到'], ['影響'], ['取消'], ['延後', '會議延後到明天。', 'Cuộc họp lùi đến ngày mai.'], ['偷'], ['罵'], ['燒壞'], ['損壞'], ['颱風', '', '', 'Bão ở Đài Loan: 颱風 táifēng.'], ['出貨', '', '', 'Xuất hàng. Từ rất thông dụng trong doanh nghiệp Đài Loan.'], ['主管', '', '', 'Sếp trực tiếp; ở Đài Loan dùng phổ biến hơn 領導.'], ['弄壞']],
    order: [
      { s: 'bei', vi: 'Điện thoại của tôi bị trộm rồi.', p: '我的手機/S 被/K 偷/V 了/Pt' },
      { s: 'bei', vi: 'Cuộc họp bị hủy rồi.', p: '會議/S 被/K 取消/V 了/Pt' },
      { s: 'bei', vi: 'Anh ấy bị sếp mắng một trận.', p: '他/S 被/K 主管/Ag 罵/V 了一頓/C', why: 'Tác nhân (主管) đứng giữa 被 và động từ.' },
      { s: 'bei', vi: 'Con transistor này bị cháy hỏng rồi.', p: '這顆電晶體/S 被/K 燒/V 壞了/C' },
      { s: 'bei', vi: 'Thời gian xuất hàng chịu ảnh hưởng của bão.', p: '出貨時間/S 受到/K 颱風的/D 影響/O' },
      { s: 'bei', vi: 'Lô linh kiện này không bị hư hại.', p: '這批零件/S 沒有/A 被/K 損壞/V', why: '沒有 đứng TRƯỚC 被.' }
    ],
    type: [
      { s: 'bei', vi: 'Cuộc họp ngày mai bị hủy rồi.', a: ['明天的會議被取消了。'], alts: [{ a: '明天的會被取消了。', note: '會 = cuộc họp (khẩu ngữ).' }], frame: 'S + 被 + 取消 + 了' },
      { s: 'bei', vi: 'Máy tính của tôi bị đồng nghiệp làm hỏng rồi.', a: ['我的電腦被同事弄壞了。'], frame: 'S + 被 + tác nhân + 弄壞 + 了' },
      { s: 'bei', vi: 'Thời gian xuất hàng bị lùi lại hai ngày.', a: ['出貨時間被延後了兩天。'], alts: [{ a: '交貨時間被延後了兩天。', note: '交貨 = giao hàng (góc nhìn bên bán giao cho bên mua).' }], frame: 'S + 被 + 延後 + 了 + thời lượng' },
      { s: 'bei', vi: 'Chúng tôi chịu ảnh hưởng của bão.', a: ['我們受到颱風的影響。'], alts: [{ a: '我們受到了颱風的影響。', note: 'Đúng.' }, { a: '我們受到颱風影響。', note: 'Bỏ 的: rất phổ biến trong tin tức.' }], frame: 'S + 受到 + N + 的 + 影響' }
    ],
    create: { prompt: 'Viết 2 câu kể một sự cố trong công việc, dùng 被 hoặc 受到…影響.', models: ['測試板上的電晶體被燒壞了。', '這個月的出貨受到颱風的影響。'] }
  },
  {
    id: 'b2-2', level: 'B2', title: 'Xu hướng thị trường', goal: 'Mô tả thay đổi kéo theo thay đổi với 隨著….', structures: ['suizhe'],
    vocab: [['隨著'], ['發展'], ['科技'], ['越來越'], ['增加'], ['減少'], ['需求'], ['市場'], ['成長', '', '', 'Đài Loan hay dùng 成長 cho “tăng trưởng” (đại lục hay dùng 增长).'], ['升高'], ['跟著'], ['電動車'], ['方便']],
    order: [
      { s: 'suizhe', vi: 'Cùng với sự phát triển của công nghệ, người làm việc ở nhà ngày càng nhiều.', p: '隨著/K 科技的發展/Cl 在家工作的人/S 越來越多/Adj' },
      { s: 'suizhe', vi: 'Khi nhiệt độ tăng, tổn hao của linh kiện cũng sẽ tăng.', p: '隨著/K 溫度升高/Cl 元件的損耗/S 也/A 會增加/V' },
      { s: 'suizhe', vi: 'Theo đà tăng trưởng của thị trường xe điện, nhu cầu linh kiện công suất cũng tăng theo.', p: '隨著/K 電動車市場的成長/Cl 功率元件的需求/S 也/A 跟著增加/V' },
      { s: 'suizhe', vi: 'Khi mùa đông đến, lượng điện tiêu thụ cũng thay đổi theo.', p: '隨著/K 冬天到來/Cl 用電量/S 也/A 跟著改變/V' }
    ],
    type: [
      { s: 'suizhe', vi: 'Cùng với sự phát triển của công nghệ, cuộc sống ngày càng tiện lợi.', a: ['隨著科技的發展，生活越來越方便。'], alts: [{ a: '隨著科技發展，生活越來越方便。', note: 'Bỏ 的: cũng tự nhiên.' }], frame: '隨著 + N + 的 + 發展，S + 越來越 + Adj' },
      { s: 'suizhe', vi: 'Khi nhiệt độ tăng, điện trở cũng sẽ tăng.', a: ['隨著溫度升高，電阻也會增加。'], alts: [{ a: '隨著溫度升高，電阻也增加。', note: 'Đúng.' }, { a: '隨著溫度的升高，電阻也會增加。', note: 'Đúng, trang trọng hơn.' }, { a: '隨著溫度升高，電阻也會跟著增加。', note: 'Thêm 跟著 (theo đó): rất tự nhiên.' }], frame: '隨著 + 溫度升高，S + 也會 + 增加' },
      { s: 'suizhe', vi: 'Cùng với sự tăng trưởng của thị trường, nhu cầu ngày càng nhiều.', a: ['隨著市場的成長，需求越來越多。'], alts: [{ a: '隨著市場成長，需求越來越多。', note: 'Đúng.' }, { a: '隨著市場的成長，需求越來越大。', note: 'Với 需求, 大 cũng rất tự nhiên.' }], frame: '隨著 + 市場的成長，S + 越來越 + Adj' }
    ],
    create: { prompt: 'Viết 2 câu mô tả xu hướng trong ngành của bạn bằng 隨著….', models: ['隨著太陽能的發展，逆變器的需求越來越大。', '隨著切換頻率提高，被動元件也越來越小。'] }
  },
  /* ---------------- C1 ---------------- */
  {
    id: 'c1-1', level: 'C1', title: 'Văn viết công việc', goal: 'Viết câu trang trọng với 由於…因此… và 在…的情況下.', structures: ['youyu', 'qingkuang'],
    vocab: [['由於'], ['因此'], ['無法'], ['本週'], ['供應商'], ['延遲'], ['情況'], ['滿載'], ['效率', '', '', 'Ở Đài Loan đọc xiàolǜ.'], ['達到'], ['降低'], ['成本'], ['輸入電壓'], ['不足']],
    order: [
      { s: 'youyu', vi: 'Do nhà cung cấp giao hàng chậm nên tuần này không thể hoàn tất thử nghiệm.', p: '由於/K 供應商延遲出貨/Cl 因此/K 本週無法完成測試/Cl' },
      { s: 'youyu', vi: 'Do thiếu nhân lực, tiến độ dự án hơi chậm.', p: '由於/K 人手不足/Cl 專案進度/S 有些落後/Adj' },
      { s: 'youyu', vi: 'Do điện áp đầu vào dao động khá lớn, chúng tôi đã thêm mạch lọc.', p: '由於/K 輸入電壓波動較大/Cl 因此/K 我們/S 加入了濾波電路/V' },
      { s: 'qingkuang', vi: 'Trong điều kiện đầy tải, hiệu suất có thể đạt 95%.', p: '在/K 滿載/Cl 的情況下/K 效率/S 可以達到百分之九十五/V' },
      { s: 'qingkuang', vi: 'Trong điều kiện không ảnh hưởng hiệu năng, chúng tôi muốn giảm chi phí.', p: '在/K 不影響效能/Cl 的情況下/K 我們/S 希望降低成本/V' },
      { s: 'qingkuang', vi: 'Khi điện áp vào quá thấp, bộ điều khiển sẽ tự ngừng xuất.', p: '在/K 輸入電壓過低/Cl 的情況下/K 控制器/S 會自動停止輸出/V' }
    ],
    type: [
      { s: 'youyu', vi: 'Do thời tiết xấu, hoạt động bị hủy.', a: ['由於天氣不好，活動被取消了。'], alts: [{ a: '由於天氣不好，因此活動取消了。', note: 'Đúng, trang trọng hơn.' }, { a: '由於天氣不好，活動取消了。', note: 'Đúng.' }, { a: '由於天氣不佳，活動取消了。', note: '不佳 là văn viết của 不好: rất hợp với 由於.' }], frame: '由於 + nguyên nhân，S + 被 + 取消 + 了' },
      { s: 'youyu', vi: 'Do thiếu linh kiện, tuần này không thể sản xuất.', a: ['由於零件不足，本週無法生產。'], alts: [{ a: '由於零件不足，因此本週無法生產。', note: 'Đúng.' }, { a: '由於缺少零件，本週無法生產。', note: 'Đúng.' }, { a: '由於零件不足，這週無法生產。', note: 'Đúng, 這週 ít trang trọng hơn 本週.' }], frame: '由於 + N + 不足，本週 + 無法 + V' },
      { s: 'qingkuang', vi: 'Trong điều kiện đầy tải, nhiệt độ sẽ tăng.', a: ['在滿載的情況下，溫度會升高。'], alts: [{ a: '在滿載的情況下，溫度會變高。', note: 'Đúng, 升高 trang trọng hơn.' }], frame: '在 + 滿載 + 的情況下，S + 會 + V' },
      { s: 'qingkuang', vi: 'Trong trường hợp không đủ thời gian, chúng ta làm phần quan trọng trước.', a: ['在時間不夠的情況下，我們先做重要的部分。'], alts: [{ a: '在時間不足的情況下，我們先做重要的部分。', note: '不足 trang trọng hơn 不夠.' }], frame: '在 + 時間不夠 + 的情況下，S + 先 + V' }
    ],
    create: { prompt: 'Viết 1 câu 由於…因此… và 1 câu 在…的情況下… như trong email hoặc báo cáo công việc.', models: ['由於原物料價格上漲，因此本公司將調整報價。', '在輕載的情況下，效率會明顯下降。'] }
  },
  /* ---------------- C2 ---------------- */
  {
    id: 'c2-1', level: 'C2', title: 'Lập luận nhiều tầng', goal: 'Nhượng bộ và chọn lựa trong văn nghị luận: 固然…但… / 與其…不如….', structures: ['guran', 'yuqi'],
    vocab: [['固然'], ['然而'], ['與其'], ['不如'], ['可靠度'], ['值得'], ['考慮', '', '', 'Đài Loan đọc kǎolǜ.'], ['妥協'], ['追求'], ['平衡'], ['實測'], ['一味'], ['維護'], ['抱怨']],
    order: [
      { s: 'guran', vi: 'Giá cả đúng là quan trọng, nhưng độ tin cậy càng đáng cân nhắc hơn.', p: '價格/S 固然/K 重要/Adj 但/K 可靠度更值得考慮/Cl' },
      { s: 'guran', vi: 'Làm việc từ xa đúng là tiện, nhưng cũng dễ khiến người ta cô đơn.', p: '遠距工作/S 固然/K 方便/Adj 但/K 也容易讓人感到孤單/Cl' },
      { s: 'guran', vi: 'Kết quả mô phỏng đúng là có thể tham khảo, nhưng cuối cùng phải lấy số liệu đo làm chuẩn.', p: '模擬結果/S 固然/K 可以作為參考/V 但/K 最終仍須以實測數據為準/Cl' },
      { s: 'yuqi', vi: 'Thay vì ngủ ở nhà, chi bằng ra ngoài đi dạo.', p: '與其/K 在家睡覺/Cl 不如/K 出去走走/Cl' },
      { s: 'yuqi', vi: 'Thay vì tốn tiền mua thiết bị mới, chi bằng bảo trì tốt thiết bị hiện có.', p: '與其/K 花大錢買新設備/Cl 不如/K 先把現有的設備維護好/Cl' },
      { s: 'yuqi', vi: 'Thay vì chỉ theo đuổi hiệu suất cao, chi bằng cân bằng hiệu suất và chi phí.', p: '與其/K 一味追求高效率/Cl 不如/K 在效率和成本之間找到平衡/Cl' }
    ],
    type: [
      { s: 'guran', vi: 'Kinh nghiệm đúng là quan trọng, nhưng thái độ quan trọng hơn.', a: ['經驗固然重要，但態度更重要。'], alts: [{ a: '經驗固然重要，但是態度更重要。', note: 'Đúng.' }, { a: '經驗固然重要，然而態度更重要。', note: '然而 trang trọng hơn.' }], frame: 'S + 固然 + 重要，但 + S + 更 + Adj' },
      { s: 'guran', vi: 'Giá thấp đúng là hấp dẫn, nhưng chất lượng mới là then chốt.', a: ['低價固然吸引人，但品質才是關鍵。'], alts: [{ a: '價格低固然吸引人，但品質才是關鍵。', note: 'Đúng.' }, { a: '低價固然吸引人，但是品質才是關鍵。', note: 'Đúng.' }], frame: 'S + 固然 + 吸引人，但 + 品質 + 才是 + 關鍵' },
      { s: 'yuqi', vi: 'Thay vì than phiền, chi bằng nghĩ cách.', a: ['與其抱怨，不如想辦法。'], frame: '與其 + A，不如 + B' },
      { s: 'yuqi', vi: 'Thay vì đợi khách hàng trả lời, chi bằng chúng ta tự thử trước.', a: ['與其等客戶回覆，不如我們自己先測試。'], alts: [{ a: '與其等客戶回覆，不如我們先自己測試。', note: 'Đúng.' }, { a: '與其等客戶回覆，我們不如自己先測試。', note: 'Đặt chủ ngữ trước 不如 cũng đúng.' }], frame: '與其 + 等…回覆，不如 + S + 自己先 + V' }
    ],
    create: { prompt: 'Viết đoạn ngắn (2 câu) bày tỏ quan điểm về một quyết định kỹ thuật, dùng 固然…但… và 與其…不如….', models: ['氮化鎵元件固然效率高，但成本仍然偏高。', '與其一開始就追求最高規格，不如先確認客戶真正的需求。'] }
  },
  /* ---------------- Chuyên ngành điện tử công suất ---------------- */
  {
    id: 'pe-1', level: 'A2', pro: 'conv', title: 'Linh kiện và bộ biến đổi', goal: 'Gọi tên linh kiện, mô tả chức năng bộ biến đổi bằng 把…轉換成….', structures: ['zhuanhuan'],
    vocab: [['逆變器', '逆變器把直流電轉換成交流電。', 'Inverter chuyển DC thành AC.', 'Đài Loan: 逆變器; bộ biến tần động cơ gọi là 變頻器.'], ['轉換器'], ['變壓器'], ['電源供應器', '', '', 'Bộ nguồn. Nói tắt: 電源.'], ['直流電'], ['交流電'], ['電壓'], ['電流'], ['功率', '', '', 'Đài Loan đọc gōnglǜ.'], ['電容'], ['電感'], ['二極體', '', '', 'Đài Loan: 二極體; đại lục: 二极管.'], ['電晶體', '', '', 'Transistor. Đài Loan: 電晶體; đại lục: 晶体管.'], ['伏特'], ['降壓'], ['升壓']],
    order: [
      { s: 'zhuanhuan', vi: 'Inverter có thể chuyển điện một chiều thành điện xoay chiều.', p: '逆變器/S 可以/A 把/K 直流電/O 轉換成/V 交流電/C' },
      { s: 'zhuanhuan', vi: 'Máy biến áp biến điện áp cao thành điện áp thấp.', p: '變壓器/S 把/K 高電壓/O 變成/V 低電壓/C' },
      { s: 'zhuanhuan', vi: 'Bộ hạ áp biến 12 V thành 5 V.', p: '降壓轉換器/S 把/K 十二伏特/O 轉換成/V 五伏特/C' },
      { s: 'zhuanhuan', vi: 'Tấm pin mặt trời chuyển quang năng thành điện năng.', p: '太陽能板/S 把/K 光能/O 轉換成/V 電能/C' },
      { s: 'zhuanhuan', vi: 'Chức năng của bộ sạc này là chuyển AC thành DC.', p: '這台充電器的功能/S 是/V 把/K 交流電/O 轉換成/V 直流電/C' }
    ],
    type: [
      { s: 'zhuanhuan', vi: 'Bộ tăng áp biến 5 vôn thành 12 vôn (viết số bằng chữ Hán: 五, 十二).', a: ['升壓轉換器把五伏特轉換成十二伏特。'], alts: [{ a: '升壓轉換器可以把五伏特轉換成十二伏特。', note: 'Thêm 可以: nói về khả năng.' }, { a: '升壓轉換器把五伏特升到十二伏特。', note: '升到 (tăng lên đến) cũng tự nhiên với bộ tăng áp.' }], frame: 'S + 把 + đầu vào + 轉換成 + đầu ra' },
      { s: 'zhuanhuan', vi: 'Inverter chuyển điện DC thành AC.', a: ['逆變器把直流電轉換成交流電。'], alts: [{ a: '逆變器可以把直流電轉換成交流電。', note: 'Đúng.' }, { a: '逆變器會把直流電轉換成交流電。', note: 'Đúng.' }], frame: 'S + 把 + 直流電 + 轉換成 + 交流電' },
      { s: 'zhuanhuan', vi: 'Chức năng của bộ nguồn là biến AC thành DC.', a: ['電源供應器的功能是把交流電轉換成直流電。'], frame: 'S + 的功能是 + 把 + B + 轉換成 + C' }
    ],
    create: { prompt: 'Mô tả chức năng của 2 thiết bị bạn dùng trong công việc bằng 把…轉換成….', models: ['車用充電器把交流電轉換成直流電。', '這顆降壓轉換器把四十八伏特轉換成十二伏特。'] }
  },
  {
    id: 'pe-2', level: 'B1', pro: 'measure', title: 'Hiệu suất, tổn hao và nhiệt', goal: 'Mô tả quan hệ giữa các đại lượng bằng 越…越….', structures: ['yue'],
    vocab: [['損耗'], ['切換頻率', '', '', 'Đài Loan: 切換頻率; đại lục: 开关频率.'], ['切換損耗'], ['導通損耗'], ['溫度'], ['散熱片'], ['量測', '', '', 'Đài Loan ưu tiên 量測 (liángcè); đại lục: 测量.'], ['示波器'], ['負載'], ['漣波', '', '', 'Ripple. Đài Loan: 漣波; đại lục: 纹波.'], ['熱阻'], ['電阻']],
    order: [
      { s: 'yue', vi: 'Tần số chuyển mạch càng cao thì tổn hao chuyển mạch càng lớn.', p: '切換頻率/S 越高/Adj 切換損耗/S 就越大/Adj' },
      { s: 'yue', vi: 'Nhiệt độ càng cao, giá trị điện trở càng lớn.', p: '溫度/S 越高/Adj 電阻值/S 就越大/Adj' },
      { s: 'yue', vi: 'Dòng tải càng lớn, tổn hao dẫn càng lớn.', p: '負載電流/S 越大/Adj 導通損耗/S 就越大/Adj' },
      { s: 'yue', vi: 'Tản nhiệt càng lớn, nhiệt trở càng nhỏ.', p: '散熱片/S 越大/Adj 熱阻/S 就越小/Adj' },
      { s: 'yue', vi: 'Anh ấy càng nói càng nhanh.', p: '他/S 越/A 說/V 越/A 快/Adj' }
    ],
    type: [
      { s: 'yue', vi: 'Tần số chuyển mạch càng cao, tổn hao chuyển mạch càng lớn.', a: ['切換頻率越高，切換損耗就越大。'], alts: [{ a: '切換頻率越高，切換損耗越大。', note: 'Bỏ 就 cũng đúng; có 就 thì rõ quan hệ hơn.' }], frame: 'X + 越高，Y + 就越大' },
      { s: 'yue', vi: 'Nhiệt độ càng cao, hiệu suất càng thấp.', a: ['溫度越高，效率就越低。'], alts: [{ a: '溫度越高，效率越低。', note: 'Đúng.' }], frame: 'X + 越高，Y + 就越低' },
      { s: 'yue', vi: 'Gợn sóng (ripple) ngày càng lớn.', a: ['漣波越來越大。'], alts: [{ a: '漣波越來越大了。', note: 'Thêm 了: nhấn mạnh thay đổi đã xảy ra.' }], frame: 'S + 越來越 + Adj' }
    ],
    create: { prompt: 'Viết 2 câu mô tả quan hệ giữa các đại lượng trong mạch của bạn bằng 越…越….', models: ['輸入電壓越高，電感電流的漣波就越大。', '負載越輕，效率就越低。'] }
  },
  {
    id: 'pe-3', level: 'B2', pro: 'safety', title: 'An toàn, EMC và xử lý sự cố', goal: 'Viết cảnh báo và mô tả cơ chế bảo vệ bằng 一旦…就….', structures: ['yidan'],
    vocab: [['一旦'], ['短路'], ['保護電路'], ['切斷'], ['立刻'], ['觸電'], ['危險', '', '', 'Đài Loan đọc wéixiǎn; đại lục: wēixiǎn.'], ['放電'], ['電磁干擾', '', '', 'EMI. 干 trong 干擾 là chữ phồn thể đúng.'], ['電磁相容', '', '', 'EMC. Đài Loan: 電磁相容; đại lục: 电磁兼容.'], ['接地'], ['過電流'], ['故障'], ['超過'], ['絕緣']],
    order: [
      { s: 'yidan', vi: 'Một khi xảy ra ngắn mạch, mạch bảo vệ sẽ lập tức ngắt nguồn.', p: '一旦/K 發生短路/Cl 保護電路/S 就會/K 立刻切斷電源/V', why: '就 đứng SAU chủ ngữ vế 2 (保護電路).' },
      { s: 'yidan', vi: 'Một khi nhiệt độ vượt 125 độ, linh kiện có thể hỏng vĩnh viễn.', p: '一旦/K 溫度超過一百二十五度/Cl 元件/S 就/K 可能永久損壞/V' },
      { s: 'yidan', vi: 'Tụ điện một khi chưa xả hết điện thì có thể gây điện giật.', p: '電容/S 一旦/K 沒有完全放電/Cl 就/K 可能造成觸電危險/V' },
      { s: 'yidan', vi: 'Tiếp đất một khi không tốt thì dễ sinh nhiễu điện từ.', p: '接地/S 一旦/K 不良/Adj 就/K 容易產生電磁干擾/V' }
    ],
    type: [
      { s: 'yidan', vi: 'Một khi quá dòng, mạch bảo vệ sẽ ngắt nguồn.', a: ['一旦過電流，保護電路就會切斷電源。'], alts: [{ a: '一旦發生過電流，保護電路就會切斷電源。', note: 'Thêm 發生 (xảy ra): trang trọng hơn.' }, { a: '一旦過電流，保護電路就會立刻切斷電源。', note: 'Thêm 立刻: nhấn mạnh tốc độ.' }], frame: '一旦 + điều kiện，S + 就會 + V' },
      { s: 'yidan', vi: 'Một khi đã quyết định thì đừng thay đổi.', a: ['一旦決定了，就不要改變。'], alts: [{ a: '一旦決定，就不要改變。', note: 'Đúng.' }, { a: '一旦決定了，就別改變。', note: 'Đúng.' }], frame: '一旦 + V + 了，就 + 不要 + V' },
      { s: 'yidan', vi: 'Một khi tiếp đất không tốt thì dễ sinh nhiễu.', a: ['一旦接地不良，就容易產生干擾。'], alts: [{ a: '一旦接地不好，就容易產生干擾。', note: '不良 mang sắc thái kỹ thuật hơn 不好.' }, { a: '一旦接地不良，就很容易產生干擾。', note: 'Đúng.' }], frame: '一旦 + 接地不良，就 + 容易 + V' }
    ],
    create: { prompt: 'Viết 2 câu cảnh báo an toàn hoặc mô tả cơ chế bảo vệ bằng 一旦…就….', models: ['一旦輸出短路，控制器就會停止切換。', '探棒一旦接錯，示波器就可能損壞。'] }
  },
  {
    id: 'pe-4', level: 'C1', pro: 'biz', title: 'Họp kỹ thuật, datasheet và báo cáo', goal: 'Dẫn nguồn với 根據 và đưa đề xuất với 為了…建議….', structures: ['genju', 'weile'],
    vocab: [['根據'], ['規格書', '', '', 'Datasheet / spec. Đại lục hay nói 规格书 hoặc 数据手册.'], ['測試結果'], ['為了'], ['建議'], ['耐壓'], ['交期', '交期是八週。', 'Thời gian giao hàng là 8 tuần.', 'Lead time. Từ rất phổ biến ở doanh nghiệp Đài Loan.'], ['報價'], ['樣品'], ['承認書', '', '', 'Bản phê duyệt linh kiện (approval sheet), đặc trưng của ngành điện tử Đài Loan.'], ['料號', '', '', 'Mã linh kiện (part number).'], ['替代料'], ['降額'], ['驗證'], ['量產'], ['良率']],
    order: [
      { s: 'genju', vi: 'Theo datasheet, điện áp chịu đựng tối đa của MOSFET này là 650 V.', p: '根據/K 規格書/N 這顆MOSFET的最大耐壓/S 是六百五十伏特/V' },
      { s: 'genju', vi: 'Theo kết quả thử nghiệm, hiệu suất đầy tải tăng 1,5%.', p: '根據/K 測試結果/N 滿載效率/S 提高了百分之一點五/V' },
      { s: 'genju', vi: 'Chúng tôi đã sửa thiết kế mạch theo yêu cầu của khách hàng.', p: '我們/S 根據/K 客戶的要求/N 修改了電路設計/V', why: '根據 có thể đứng sau chủ ngữ, trước động từ.' },
      { s: 'weile', vi: 'Để giảm nhiệt độ, đề nghị tăng kích thước tản nhiệt.', p: '為了/K 降低溫度/Cl 建議/K 加大散熱片/Cl' },
      { s: 'weile', vi: 'Để tránh đánh giá sai, đề nghị hiệu chuẩn đầu dò trước khi đo.', p: '為了/K 避免誤判/Cl 建議/K 在量測前先校正探棒/Cl' },
      { s: 'weile', vi: 'Đề nghị đổi sang linh kiện điện trở dẫn thấp để nâng hiệu suất tải nhẹ.', p: '建議/K 改用低導通電阻的元件/Cl 以/K 提升輕載效率/Cl', why: 'Văn viết: 建議 + hành động，以 + mục đích (以 = để).' }
    ],
    type: [
      { s: 'genju', vi: 'Theo datasheet, nhiệt độ hoạt động tối đa là 150 độ.', a: ['根據規格書，最高工作溫度是一百五十度。'], alts: [{ a: '根據規格書，最高操作溫度是一百五十度。', note: '操作溫度 cũng là thuật ngữ phổ biến ở Đài Loan.' }, { a: '根據規格書，最大工作溫度是一百五十度。', note: 'Đúng.' }], frame: '根據 + 規格書，S + 是 + số' },
      { s: 'genju', vi: 'Theo kết quả thử nghiệm, hiệu suất đạt 96%.', a: ['根據測試結果，效率達到百分之九十六。'], alts: [{ a: '根據測試結果，效率可以達到百分之九十六。', note: 'Đúng.' }], frame: '根據 + 測試結果，效率 + 達到 + 百分之…' },
      { s: 'weile', vi: 'Để rút ngắn thời gian giao hàng, đề nghị dùng linh kiện thay thế.', a: ['為了縮短交期，建議使用替代料。'], alts: [{ a: '為了縮短交期，建議改用替代料。', note: '改用 = đổi sang dùng: rất tự nhiên.' }], frame: '為了 + mục đích，建議 + hành động' },
      { s: 'weile', vi: 'Để nâng cao tỉ lệ đạt (yield), đề nghị kiểm chứng lại mẫu.', a: ['為了提高良率，建議重新驗證樣品。'], alts: [{ a: '為了提升良率，建議重新驗證樣品。', note: '提升 rất hay dùng trong báo cáo Đài Loan.' }], frame: '為了 + 提高良率，建議 + 重新 + V + N' }
    ],
    create: { prompt: 'Viết 2 câu cho báo cáo kỹ thuật: 1 câu dẫn số liệu với 根據, 1 câu đề xuất với 為了…建議….', models: ['根據測試結果，輕載效率只有百分之八十五。', '為了提升可靠度，建議將電容的耐壓降額使用。'] }
  }
];

/* Chủ đề chuyên ngành: điện tử công suất */
window.PRO_TOPICS = [
  {
    id: 'conv', title: 'Bộ biến đổi công suất và nguồn điện', en: 'Converter · Inverter · Power supply', lessons: ['pe-1'], reading: ['r-pe1'], listening: [],
    terms: [['轉換器', 'Bộ chuyển đổi (converter): DC-DC, AC-DC.'], ['逆變器', 'Bộ nghịch lưu (inverter): DC → AC, ví dụ inverter điện mặt trời.'], ['整流器', 'Bộ chỉnh lưu (rectifier): AC → DC.'], ['降壓轉換器', 'Buck converter: hạ áp.'], ['升壓轉換器', 'Boost converter: tăng áp.'], ['交換式電源', 'Nguồn xung (SMPS). Đại lục: 开关电源.'], ['電源供應器', 'Bộ nguồn (power supply).'], ['功率因數校正', 'Hiệu chỉnh hệ số công suất (PFC).'], ['隔離', 'Cách ly (isolated / non-isolated: 隔離型 / 非隔離型).']]
  },
  {
    id: 'semi', title: 'Bán dẫn công suất và linh kiện', en: 'MOSFET · IGBT · SiC · GaN · Passive', lessons: ['pe-1'], reading: ['r-pe2'], listening: [],
    terms: [['電晶體', 'Transistor. Đại lục: 晶体管.'], ['金氧半場效電晶體', 'MOSFET (thường nói thẳng MOSFET).'], ['絕緣閘雙極電晶體', 'IGBT (thường nói IGBT).'], ['碳化矽', 'Silicon carbide (SiC).'], ['氮化鎵', 'Gallium nitride (GaN).'], ['二極體', 'Diode. Đại lục: 二极管.'], ['電容', 'Tụ điện.'], ['電感', 'Cuộn cảm.'], ['導通電阻', 'Điện trở dẫn (R_DS(on)).'], ['閘極', 'Cực cổng (gate). Đại lục: 栅极.']]
  },
  {
    id: 'design', title: 'Thiết kế mạch, điều khiển, mô phỏng, kiểm thử', en: 'Design · Control · Simulation · Test', lessons: ['pe-1', 'pe-2'], reading: ['r-pe3'], listening: [],
    terms: [['電路設計', 'Thiết kế mạch.'], ['回授', 'Hồi tiếp (feedback). Đại lục: 反馈.'], ['控制迴路', 'Vòng điều khiển (control loop).'], ['相位邊限', 'Độ dự trữ pha (phase margin). Đại lục: 相位裕度.'], ['模擬', 'Mô phỏng. Đại lục hay dùng 仿真.'], ['韌體', 'Firmware. Đại lục: 固件.'], ['微控制器', 'Vi điều khiển (MCU); Đài Loan đọc wéikòngzhìqì.'], ['驗證', 'Kiểm chứng, xác minh (verification).'], ['除錯', 'Gỡ lỗi (debug). Đại lục: 调试.']]
  },
  {
    id: 'measure', title: 'Đo lường, hiệu suất, tổn hao, nhiệt, độ tin cậy', en: 'Measurement · Efficiency · Loss · Thermal', lessons: ['pe-2'], reading: ['r-pe3'], listening: ['l-pe1'],
    terms: [['量測', 'Đo đạc. Đại lục: 测量.'], ['效率', 'Hiệu suất.'], ['損耗', 'Tổn hao.'], ['切換損耗', 'Tổn hao chuyển mạch.'], ['導通損耗', 'Tổn hao dẫn.'], ['熱阻', 'Nhiệt trở.'], ['散熱片', 'Tản nhiệt (heatsink).'], ['漣波', 'Gợn sóng (ripple). Đại lục: 纹波.'], ['可靠度', 'Độ tin cậy. Đại lục: 可靠性.'], ['示波器', 'Máy hiện sóng (oscilloscope).']]
  },
  {
    id: 'safety', title: 'An toàn điện, EMC và xử lý sự cố', en: 'Safety · EMC · Troubleshooting', lessons: ['pe-3'], reading: ['r-pe1'], listening: [],
    terms: [['觸電', 'Điện giật.'], ['短路', 'Ngắn mạch.'], ['過電流保護', 'Bảo vệ quá dòng (OCP).'], ['過電壓保護', 'Bảo vệ quá áp (OVP).'], ['接地', 'Nối đất.'], ['絕緣', 'Cách điện.'], ['電磁干擾', 'Nhiễu điện từ (EMI).'], ['電磁相容', 'Tương thích điện từ (EMC). Đại lục: 电磁兼容.'], ['故障排除', 'Xử lý sự cố (troubleshooting).'], ['根本原因', 'Nguyên nhân gốc (root cause).']]
  },
  {
    id: 'biz', title: 'Họp kỹ thuật, nhà cung cấp, datasheet, báo cáo', en: 'Meetings · Suppliers · Datasheet · Report', lessons: ['pe-4'], reading: ['r-pe2', 'r-pe3'], listening: ['l-pe2'],
    terms: [['規格書', 'Datasheet / spec.'], ['承認書', 'Bản phê duyệt linh kiện (approval sheet).'], ['料號', 'Mã linh kiện (part number).'], ['交期', 'Thời gian giao hàng (lead time).'], ['報價', 'Báo giá.'], ['樣品', 'Mẫu (sample).'], ['替代料', 'Linh kiện thay thế (second source).'], ['量產', 'Sản xuất hàng loạt (mass production).'], ['良率', 'Tỉ lệ đạt (yield).'], ['改善對策', 'Biện pháp cải thiện (corrective action).']]
  }
];


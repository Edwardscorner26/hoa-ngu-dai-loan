/* Đề luyện mô phỏng TOCFL (soạn theo cấu trúc chính thức, không phải đề thật).
   Loại câu: pic (nghe câu, chọn hình), dlg (nghe hội thoại + câu hỏi), psg (nghe đoạn văn, nhiều câu),
   rpic (đọc câu, chọn hình), gap (điền từ), read (đọc văn bản, nhiều câu), cloze (đoạn văn điền nhiều chỗ trống). */
window.EXAMS = [
  {
    id: 'a1-l', band: 'A', set: 1, skill: 'listen', title: 'Band A · Nghe · Đề 1', minutes: 15,
    parts: [
      { name: 'Phần 1 · Nghe câu, chọn hình', items: [
        { type: 'pic', audio: '我每天早上騎機車上班。', vi: 'Sáng nào tôi cũng đi xe máy đi làm.', opts: ['🛵', '🚇', '🚲', '🚌'], a: 0, why: '騎機車 = đi xe máy.' },
        { type: 'pic', audio: '今天下雨了，出門記得帶雨傘。', vi: 'Hôm nay trời mưa, ra ngoài nhớ mang ô.', opts: ['☀️', '☂️', '❄️', '🌈'], a: 1, why: '下雨, 雨傘 = mưa, cái ô.' },
        { type: 'pic', audio: '我想喝一杯熱咖啡。', vi: 'Tôi muốn uống một ly cà phê nóng.', opts: ['🧋', '🍵', '☕', '🥤'], a: 2, why: '熱咖啡 = cà phê nóng.' },
        { type: 'pic', audio: '他在醫院工作，他是醫生。', vi: 'Anh ấy làm việc ở bệnh viện, anh ấy là bác sĩ.', opts: ['🧑‍🏫', '🧑‍🍳', '🧑‍⚕️', '🧑‍🔧'], a: 2, why: '醫院, 醫生 = bệnh viện, bác sĩ.' }
      ] },
      { name: 'Phần 2 · Nghe hội thoại ngắn', items: [
        { type: 'dlg', audio: [['男', '你要去哪裡？'], ['女', '我要去郵局寄東西。']], q: '女的要去哪裡？', vi: 'Nam: Bạn đi đâu vậy? Nữ: Tôi đi bưu điện gửi đồ. Hỏi: Người nữ đi đâu?', opts: ['銀行', '郵局', '超市', '學校'], a: 1, why: '郵局 = bưu điện.' },
        { type: 'dlg', audio: [['女', '這件衣服多少錢？'], ['男', '五百塊，現在打八折。']], q: '這件衣服現在多少錢？', vi: 'Nữ: Bộ quần áo này bao nhiêu tiền? Nam: 500 đồng, đang giảm còn 80%. Hỏi: Bây giờ bộ quần áo giá bao nhiêu?', opts: ['五百塊', '四百塊', '一百塊', '八百塊'], a: 1, why: '打八折 = trả 80% giá: 500 × 0,8 = 400. Bẫy hay gặp: nhiều người tưởng là giảm 80%.' },
        { type: 'dlg', audio: [['男', '我們幾點見面？'], ['女', '七點太早了，七點半好不好？'], ['男', '好，那七點半在捷運站見。']], q: '他們幾點見面？', vi: 'Nam: Mấy giờ mình gặp? Nữ: Bảy giờ sớm quá, bảy rưỡi được không? Nam: Được, vậy bảy rưỡi gặp ở ga tàu điện. Hỏi: Họ gặp lúc mấy giờ?', opts: ['七點', '七點半', '八點', '八點半'], a: 1, why: 'Giờ được nhắc đầu tiên (七點) đã bị đổi. Đề TOCFL hay cài bẫy như vậy: hãy nghe đến câu cuối.' },
        { type: 'dlg', audio: [['女', '你怎麼了？看起來很累。'], ['男', '昨天晚上加班到十二點，今天又很早起床。']], q: '男的為什麼很累？', vi: 'Nữ: Anh sao vậy? Trông mệt quá. Nam: Tối qua tăng ca đến 12 giờ, sáng nay lại dậy sớm. Hỏi: Vì sao người nam mệt?', opts: ['他生病了', '他加班到很晚', '他去運動了', '他看電影看到很晚'], a: 1, why: '加班到十二點 = tăng ca đến 12 giờ.' }
      ] },
      { name: 'Phần 3 · Nghe đoạn ngắn', items: [
        { type: 'psg', audio: [['', '各位旅客請注意，開往台中的高鐵因為颱風的關係，延後三十分鐘出發。請大家在第二月台等候，謝謝。']], vi: 'Kính thưa quý hành khách, tàu cao tốc đi Đài Trung do ảnh hưởng của bão sẽ khởi hành muộn 30 phút. Xin mọi người chờ ở sân ga số 2, cảm ơn.', qs: [
          { q: '高鐵為什麼延後？', opts: ['因為下雪', '因為颱風', '因為車子壞了', '因為人太多'], a: 1, why: '因為颱風的關係 = do ảnh hưởng của bão.' },
          { q: '旅客應該在哪裡等？', opts: ['第一月台', '第二月台', '售票處', '機場'], a: 1, why: '第二月台 = sân ga số 2.' }
        ] },
        { type: 'psg', audio: [['', '媽，我是小明。我今天晚上要加班，不回家吃飯了。你們先吃，不用等我。我大概十點到家。']], vi: 'Mẹ ơi, con là Tiểu Minh. Tối nay con phải tăng ca, không về ăn cơm. Mọi người ăn trước, không cần đợi con. Khoảng mười giờ con về đến nhà.', qs: [
          { q: '小明今天晚上要做什麼？', opts: ['回家吃飯', '跟朋友吃飯', '加班', '去看電影'], a: 2, why: '要加班 = phải tăng ca.' },
          { q: '小明大概幾點到家？', opts: ['八點', '九點', '十點', '十二點'], a: 2, why: '大概十點到家 = khoảng mười giờ về đến nhà.' }
        ] }
      ] }
    ]
  },
  {
    id: 'a1-r', band: 'A', set: 1, skill: 'read', title: 'Band A · Đọc · Đề 1', minutes: 15,
    parts: [
      { name: 'Phần 1 · Đọc câu, chọn hình', items: [
        { type: 'rpic', text: '我的筆電沒電了。', vi: 'Laptop của tôi hết pin rồi.', opts: ['💻', '📱', '🖨️'], a: 0, why: '筆電 = laptop.' },
        { type: 'rpic', text: '冬天到了，外面在下雪。', vi: 'Mùa đông đến rồi, bên ngoài đang có tuyết.', opts: ['❄️', '🏖️', '🌸'], a: 0, why: '下雪 = tuyết rơi.' },
        { type: 'rpic', text: '她每天晚上都去公園跑步。', vi: 'Tối nào cô ấy cũng ra công viên chạy bộ.', opts: ['🚲', '🏃', '🛌'], a: 1, why: '跑步 = chạy bộ.' },
        { type: 'rpic', text: '這家店的牛肉麵很好吃。', vi: 'Mì bò của quán này rất ngon.', opts: ['🍜', '🍱', '🧋'], a: 0, why: '牛肉麵 = mì bò.' }
      ] },
      { name: 'Phần 2 · Chọn từ điền vào chỗ trống', items: [
        { type: 'gap', text: '我＿＿台北工作，每天搭捷運上班。', vi: 'Tôi làm việc ở Đài Bắc, mỗi ngày đi tàu điện ngầm đi làm.', opts: ['在', '到', '從'], a: 0, why: '在 + nơi chốn + động từ: 在台北工作.' },
        { type: 'gap', text: '這杯咖啡太＿＿了，我不想買。', vi: 'Ly cà phê này đắt quá, tôi không muốn mua.', opts: ['貴', '高', '長'], a: 0, why: 'Giá đắt dùng 貴; 高 là cao (chiều cao).' },
        { type: 'gap', text: '我昨天買＿＿一支新手機。', vi: 'Hôm qua tôi đã mua một chiếc điện thoại mới.', opts: ['了', '過', '的'], a: 0, why: 'V + 了 + số lượng: hành động đã hoàn thành.' },
        { type: 'gap', text: '他中文說＿＿很流利。', vi: 'Anh ấy nói tiếng Trung rất lưu loát.', opts: ['的', '得', '地'], a: 1, why: 'Bổ ngữ trình độ: V + 得 + đánh giá.' }
      ] },
      { name: 'Phần 3 · Đọc hiểu', items: [
        { type: 'read', text: '【公告】本店星期一休息。星期二到星期日，早上十點開門，晚上九點關門。週末買兩杯飲料，第二杯打五折。', vi: '[Thông báo] Quán nghỉ thứ Hai. Thứ Ba đến Chủ Nhật mở cửa 10 giờ sáng, đóng cửa 9 giờ tối. Cuối tuần mua hai ly đồ uống, ly thứ hai giảm còn 50%.', qs: [
          { q: '星期幾不能去這家店？', opts: ['星期一', '星期二', '星期六', '星期日'], a: 0, why: '本店星期一休息 = quán nghỉ thứ Hai.' },
          { q: '星期六買兩杯飲料，會怎麼樣？', opts: ['兩杯都不用錢', '第二杯打五折', '第一杯打八折', '只能買一杯'], a: 1, why: 'Thứ Bảy là cuối tuần (週末): ly thứ hai 打五折 (nửa giá).' }
        ] },
        { type: 'read', text: '美玲：明天下午的會議改到三點，在七樓的會議室。記得帶筆電。', vi: 'Mỹ Linh: Cuộc họp chiều mai đổi sang 3 giờ, ở phòng họp tầng 7. Nhớ mang laptop.', qs: [
          { q: '會議在幾點？', opts: ['下午兩點', '下午三點', '早上十點', '晚上七點'], a: 1, why: '改到三點 = đổi sang 3 giờ. 七樓 là tầng 7, không phải giờ.' },
          { q: '美玲要他帶什麼？', opts: ['手機', '筆電', '名片', '咖啡'], a: 1, why: '記得帶筆電 = nhớ mang laptop.' }
        ] }
      ] }
    ]
  },
  {
    id: 'a2-l', band: 'A', set: 2, skill: 'listen', title: 'Band A · Nghe · Đề 2', minutes: 15,
    parts: [
      { name: 'Phần 1 · Nghe câu, chọn hình', items: [
        { type: 'pic', audio: '我頭痛，也有一點發燒。', vi: 'Tôi đau đầu, lại hơi sốt.', opts: ['🤒', '🦷', '👂', '🦶'], a: 0, why: '頭痛, 發燒 = đau đầu, sốt.' },
        { type: 'pic', audio: '我們搭高鐵去台南吧，比較快。', vi: 'Mình đi tàu cao tốc xuống Đài Nam nhé, nhanh hơn.', opts: ['✈️', '🚄', '🚕', '🚲'], a: 1, why: '高鐵 = tàu cao tốc.' },
        { type: 'pic', audio: '這個月的薪水已經發了。', vi: 'Lương tháng này đã trả rồi.', opts: ['💰', '🎁', '📅', '🧾'], a: 0, why: '薪水 = tiền lương.' },
        { type: 'pic', audio: '我要寄一個包裹給我媽媽。', vi: 'Tôi muốn gửi một bưu kiện cho mẹ.', opts: ['📦', '📧', '📱', '💳'], a: 0, why: '包裹 = bưu kiện.' }
      ] },
      { name: 'Phần 2 · Nghe hội thoại ngắn', items: [
        { type: 'dlg', audio: [['男', '你週末常常做什麼？'], ['女', '我喜歡去山上走走，有時候也去海邊。']], q: '女的週末常常去哪裡？', vi: 'Nam: Cuối tuần bạn thường làm gì? Nữ: Tôi thích lên núi đi dạo, đôi khi cũng ra biển. Hỏi: Cuối tuần người nữ thường đi đâu?', opts: ['夜市和百貨公司', '山上或海邊', '公司加班', '朋友家'], a: 1, why: '去山上走走…也去海邊.' },
        { type: 'dlg', audio: [['女', '請問，這附近有便利商店嗎？'], ['男', '有，過了紅綠燈右轉就到了。']], q: '便利商店在哪裡？', vi: 'Nữ: Xin hỏi gần đây có cửa hàng tiện lợi không? Nam: Có, qua đèn giao thông rẽ phải là tới. Hỏi: Cửa hàng tiện lợi ở đâu?', opts: ['紅綠燈左邊', '過了紅綠燈右轉', '銀行對面', '車站裡面'], a: 1, why: '過了紅綠燈右轉 = qua đèn giao thông thì rẽ phải.' },
        { type: 'dlg', audio: [['男', '你的中文說得真好，學了多久了？'], ['女', '學了一年多了，我每天都練習。']], q: '女的學中文學了多久？', vi: 'Nam: Bạn nói tiếng Trung giỏi thật, học bao lâu rồi? Nữ: Học hơn một năm rồi, ngày nào tôi cũng luyện. Hỏi: Người nữ học tiếng Trung bao lâu?', opts: ['半年', '一年多', '兩年', '三個月'], a: 1, why: '一年多 = hơn một năm.' },
        { type: 'dlg', audio: [['女', '我想訂明天晚上的位子，四個人。'], ['男', '不好意思，明天晚上已經客滿了，後天可以嗎？']], q: '明天晚上為什麼不能訂位？', vi: 'Nữ: Tôi muốn đặt chỗ tối mai, bốn người. Nam: Xin lỗi, tối mai đã kín chỗ rồi, ngày kia được không? Hỏi: Vì sao tối mai không đặt được chỗ?', opts: ['餐廳休息', '沒有位子了', '人太少', '太晚了'], a: 1, why: '客滿 = kín chỗ, hết chỗ.' }
      ] },
      { name: 'Phần 3 · Nghe đoạn văn', items: [
        { type: 'psg', audio: [['', '我叫阮明，是越南人。去年我來台灣工作，在新竹的一家電子公司當工程師。剛來的時候，我不太會說中文，所以下班以後常常去語言中心上課。現在我已經可以跟同事用中文開會了。週末我喜歡騎腳踏車，也喜歡去夜市吃小吃。我最喜歡的是滷肉飯，又便宜又好吃。']], vi: 'Tôi tên Nguyễn Minh, là người Việt Nam. Năm ngoái tôi sang Đài Loan làm việc, làm kỹ sư ở một công ty điện tử tại Tân Trúc. Lúc mới sang tôi không nói được tiếng Trung lắm, nên tan làm thường đến trung tâm ngôn ngữ học. Bây giờ tôi đã có thể họp với đồng nghiệp bằng tiếng Trung. Cuối tuần tôi thích đạp xe, cũng thích đi chợ đêm ăn quà vặt. Tôi thích nhất là cơm thịt kho băm, vừa rẻ vừa ngon.', qs: [
          { q: '阮明在哪裡工作？', opts: ['台北的銀行', '新竹的電子公司', '台南的學校', '越南的工廠'], a: 1, why: '在新竹的一家電子公司當工程師.' },
          { q: '剛來台灣的時候，他下班以後常常做什麼？', opts: ['去夜市', '去上中文課', '去騎腳踏車', '去開會'], a: 1, why: '去語言中心上課 = đi học ở trung tâm ngôn ngữ.' },
          { q: '現在他的中文怎麼樣？', opts: ['完全不會說', '可以用中文開會', '只會說你好', '說得比台灣人好'], a: 1, why: '可以跟同事用中文開會.' },
          { q: '他最喜歡吃什麼？', opts: ['牛肉麵', '小籠包', '滷肉飯', '臭豆腐'], a: 2, why: '我最喜歡的是滷肉飯.' }
        ] }
      ] }
    ]
  },
  {
    id: 'a2-r', band: 'A', set: 2, skill: 'read', title: 'Band A · Đọc · Đề 2', minutes: 15,
    parts: [
      { name: 'Phần 1 · Đọc câu, chọn hình', items: [
        { type: 'rpic', text: '開車的時候不可以看手機。', vi: 'Khi lái xe không được xem điện thoại.', opts: ['🚗', '🚲', '🚌'], a: 0, why: '開車 = lái xe ô tô.' },
        { type: 'rpic', text: '我把雨傘忘在捷運上了。', vi: 'Tôi để quên ô trên tàu điện ngầm rồi.', opts: ['☂️', '🎁', '👜'], a: 0, why: '雨傘 = cái ô.' },
        { type: 'rpic', text: '醫生說他要多休息。', vi: 'Bác sĩ nói anh ấy cần nghỉ ngơi nhiều.', opts: ['🛌', '🏋️', '🍽️'], a: 0, why: '休息 = nghỉ ngơi.' },
        { type: 'rpic', text: '我想去銀行換錢。', vi: 'Tôi muốn ra ngân hàng đổi tiền.', opts: ['🏦', '🏤', '🏫'], a: 0, why: '銀行 = ngân hàng; 🏤 là bưu điện.' }
      ] },
      { name: 'Phần 2 · Chọn từ điền vào chỗ trống', items: [
        { type: 'gap', text: '雖然下雨，＿＿我們還是去了夜市。', vi: 'Tuy trời mưa nhưng chúng tôi vẫn đi chợ đêm.', opts: ['所以', '但是', '因為'], a: 1, why: '雖然 … 但是 … (tuy … nhưng …).' },
        { type: 'gap', text: '我＿＿去過台南，這是第一次。', vi: 'Tôi chưa từng đến Đài Nam, đây là lần đầu.', opts: ['不', '沒', '別'], a: 1, why: 'Phủ định 過 dùng 沒: 沒去過.' },
        { type: 'gap', text: '請你＿＿門關上。', vi: 'Xin bạn đóng cửa lại.', opts: ['把', '被', '給'], a: 0, why: 'Câu chữ 把: 把 + đối tượng + V + kết quả.' },
        { type: 'gap', text: '他＿＿我高，也比我大兩歲。', vi: 'Anh ấy cao hơn tôi, cũng lớn hơn tôi hai tuổi.', opts: ['比', '跟', '很'], a: 0, why: 'So sánh hơn: A 比 B + tính từ.' }
      ] },
      { name: 'Phần 3 · Đọc hiểu', items: [
        { type: 'read', text: '主旨：歡迎新同事\n各位同事好：\n下星期一有一位新同事要加入我們的部門。她叫陳美玲，以前在台中的工廠工作了三年，對電源設計很有經驗。星期一中午，部門會一起去公司附近的餐廳吃飯，歡迎她。不能參加的人，請在星期五以前告訴我。\n王經理', vi: 'Tiêu đề: Chào mừng đồng nghiệp mới. Chào các bạn: Thứ Hai tuần sau có một đồng nghiệp mới vào phòng. Cô ấy tên Trần Mỹ Linh, trước đây làm ở nhà máy Đài Trung ba năm, rất có kinh nghiệm thiết kế nguồn. Trưa thứ Hai cả phòng sẽ đi ăn ở nhà hàng gần công ty để chào mừng cô ấy. Ai không tham gia được, xin báo tôi trước thứ Sáu. Giám đốc Vương.', qs: [
          { q: '這封信是誰寫的？', opts: ['陳美玲', '王經理', '新同事', '餐廳老闆'], a: 1, why: 'Người ký cuối thư: 王經理.' },
          { q: '陳美玲以前在哪裡工作？', opts: ['台北的公司', '台中的工廠', '新竹的學校', '越南的銀行'], a: 1, why: '以前在台中的工廠工作了三年.' },
          { q: '星期一中午大家要做什麼？', opts: ['開會', '一起去吃飯', '去工廠', '加班'], a: 1, why: '一起去公司附近的餐廳吃飯.' },
          { q: '不能參加的人應該怎麼做？', opts: ['什麼都不用做', '星期五以前告訴王經理', '星期一告訴陳美玲', '打電話給餐廳'], a: 1, why: '請在星期五以前告訴我 (我 = 王經理).' }
        ] }
      ] }
    ]
  },
  {
    id: 'b1-l', band: 'B', set: 1, skill: 'listen', title: 'Band B · Nghe · Đề 1', minutes: 15,
    parts: [
      { name: 'Phần 1 · Hội thoại', items: [
        { type: 'dlg', audio: [['男', '這份報告明天就要交了，你寫完了嗎？'], ['女', '還沒，數據還要再確認一次。不過今天晚上應該可以完成。']], q: '女的為什麼還沒寫完報告？', vi: 'Nam: Báo cáo này mai phải nộp rồi, bạn viết xong chưa? Nữ: Chưa, số liệu còn phải xác nhận lại. Nhưng tối nay chắc sẽ xong. Hỏi: Vì sao người nữ chưa viết xong?', opts: ['她生病了', '數據還要再確認', '電腦壞了', '她忘了'], a: 1, why: '數據還要再確認一次.' },
        { type: 'dlg', audio: [['女', '我們的冷氣好像壞了，一直不冷。'], ['男', '我已經打電話請人來修了，他說下午才能來。']], q: '修冷氣的人什麼時候來？', vi: 'Nữ: Máy lạnh hình như hỏng rồi, mãi không lạnh. Nam: Tôi đã gọi người đến sửa, anh ấy nói chiều mới đến được. Hỏi: Thợ sửa máy lạnh khi nào đến?', opts: ['現在', '今天下午', '明天上午', '下星期'], a: 1, why: '下午才能來 = chiều mới đến được.' },
        { type: 'dlg', audio: [['男', '聽說你要搬家了？'], ['女', '對啊，現在住的地方離公司太遠，每天通勤要一個多小時。']], q: '女的為什麼要搬家？', vi: 'Nam: Nghe nói bạn sắp chuyển nhà? Nữ: Ừ, chỗ ở bây giờ xa công ty quá, mỗi ngày đi làm mất hơn một tiếng. Hỏi: Vì sao người nữ chuyển nhà?', opts: ['房租太貴', '離公司太遠', '房子太小', '鄰居太吵'], a: 1, why: '離公司太遠.' },
        { type: 'dlg', audio: [['女', '你覺得這兩個方案哪一個比較好？'], ['男', '第一個雖然便宜，但是交期太長；第二個貴一點，可是下個月就能出貨。']], q: '第二個方案有什麼好處？', vi: 'Nữ: Anh thấy hai phương án này cái nào tốt hơn? Nam: Cái thứ nhất tuy rẻ nhưng thời gian giao hàng quá dài; cái thứ hai đắt hơn một chút nhưng tháng sau là xuất hàng được. Hỏi: Phương án thứ hai có lợi gì?', opts: ['比較便宜', '出貨比較快', '品質比較差', '不需要測試'], a: 1, why: '下個月就能出貨 = tháng sau đã xuất hàng được.' },
        { type: 'dlg', audio: [['男', '不好意思，我可能會晚到二十分鐘，路上塞車塞得很嚴重。'], ['女', '沒關係，我們先開始，你到了再說。']], q: '男的為什麼會晚到？', vi: 'Nam: Xin lỗi, có lẽ tôi đến muộn 20 phút, đường kẹt xe rất nặng. Nữ: Không sao, chúng tôi bắt đầu trước, anh đến rồi tính. Hỏi: Vì sao người nam đến muộn?', opts: ['他睡過頭了', '路上塞車', '他走錯路了', '會議改時間了'], a: 1, why: '塞車塞得很嚴重.' },
        { type: 'dlg', audio: [['女', '這次的颱風很大，明天要不要上班？'], ['男', '市政府剛剛宣布明天停班停課。']], q: '明天會怎麼樣？', vi: 'Nữ: Cơn bão lần này rất lớn, mai có phải đi làm không? Nam: Thành phố vừa thông báo mai nghỉ làm nghỉ học. Hỏi: Ngày mai thế nào?', opts: ['照常上班', '不用上班上課', '只有學生不用上課', '下午才上班'], a: 1, why: '停班停課 = nghỉ làm và nghỉ học (thường gặp khi có bão ở Đài Loan).' }
      ] },
      { name: 'Phần 2 · Đoạn văn (bản tin)', items: [
        { type: 'psg', audio: [['', '最近天氣越來越熱，電力公司提醒民眾，下午一點到五點是用電最多的時候。為了避免停電，建議大家把冷氣溫度設定在二十六到二十八度，不用的電器記得關掉。另外，電力公司也表示，今年太陽能發電比去年增加了不少，對中午的供電有很大的幫助。']], vi: 'Gần đây trời ngày càng nóng, công ty điện lực nhắc người dân rằng 1 giờ đến 5 giờ chiều là lúc dùng điện nhiều nhất. Để tránh mất điện, đề nghị mọi người đặt máy lạnh ở 26–28 độ, thiết bị không dùng nhớ tắt. Ngoài ra, công ty điện lực cho biết năm nay điện mặt trời tăng khá nhiều so với năm ngoái, giúp ích lớn cho việc cấp điện buổi trưa.', qs: [
          { q: '這則新聞主要在說什麼？', opts: ['怎麼買冷氣', '夏天怎麼節省用電', '太陽能板的價格', '停電以後怎麼辦'], a: 1, why: 'Toàn bài nói về giờ cao điểm và cách tiết kiệm điện.' },
          { q: '什麼時候用電最多？', opts: ['早上八點到十點', '中午十二點', '下午一點到五點', '晚上七點以後'], a: 2, why: '下午一點到五點是用電最多的時候.' },
          { q: '電力公司建議冷氣溫度設定在幾度？', opts: ['二十到二十二度', '二十二到二十四度', '二十六到二十八度', '三十度以上'], a: 2, why: '設定在二十六到二十八度.' },
          { q: '關於太陽能發電，下面哪一個是對的？', opts: ['今年比去年少', '對中午的供電有幫助', '晚上發電最多', '很快就會停止使用'], a: 1, why: '對中午的供電有很大的幫助.' }
        ] }
      ] }
    ]
  },
  {
    id: 'b1-r', band: 'B', set: 1, skill: 'read', title: 'Band B · Đọc · Đề 1', minutes: 15,
    parts: [
      { name: 'Phần 1 · Điền từ vào đoạn văn', items: [
        { type: 'cloze', text: '在台灣，便利商店不只是買東西的地方。人們（1）可以在這裡繳電話費、寄包裹，（2）可以印文件、買高鐵票。很多上班族早上沒時間吃早餐，（3）就在便利商店買一個飯糰和一杯咖啡。（4）便利商店二十四小時都開，晚上下班很晚的人也很方便。有人說，台灣的便利商店（5）一個小型的生活中心。', vi: 'Ở Đài Loan, cửa hàng tiện lợi không chỉ là nơi mua đồ. Mọi người không những có thể đóng tiền điện thoại, gửi bưu kiện ở đây, mà còn có thể in tài liệu, mua vé tàu cao tốc. Nhiều người đi làm buổi sáng không có thời gian ăn sáng nên mua một nắm cơm và một ly cà phê ở cửa hàng tiện lợi. Do cửa hàng tiện lợi mở 24 giờ, người tan làm muộn cũng rất tiện. Có người nói cửa hàng tiện lợi ở Đài Loan giống như một trung tâm sinh hoạt thu nhỏ.', blanks: [
          { opts: ['不但', '雖然', '因為', '一旦'], a: 0, why: '不但 … 還 … (không những … mà còn …).' },
          { opts: ['還', '就', '才', '卻'], a: 0, why: 'Đi cặp với 不但: 不但 … 還 ….' },
          { opts: ['所以', '但是', '而且', '或者'], a: 0, why: 'Nguyên nhân (không có thời gian) → kết quả (mua ở cửa hàng): 所以.' },
          { opts: ['由於', '雖然', '與其', '固然'], a: 0, why: '由於 = do, vì (nêu nguyên nhân).' },
          { opts: ['就像', '比較', '越來越', '一直'], a: 0, why: '就像 = giống như.' }
        ] }
      ] },
      { name: 'Phần 2 · Đọc hiểu', items: [
        { type: 'read', text: '主旨：關於下週停電施工的通知\n各位同仁好：\n因為大樓要更換配電設備，下週六早上八點到下午五點全棟停電。停電期間，請勿進入機房。週五下班以前，請大家把電腦關機，並把重要的檔案存到雲端。實驗室的同仁請特別注意：正在測試的樣機，必須在週五下午四點以前完成關機和斷電。週日早上電力恢復以後，資訊部會先檢查伺服器，確認沒問題再通知大家。\n總務部 敬上', vi: 'Tiêu đề: Thông báo cắt điện thi công tuần sau. Chào các đồng nghiệp: Vì tòa nhà thay thiết bị phân phối điện, thứ Bảy tuần sau từ 8 giờ sáng đến 5 giờ chiều cả tòa nhà mất điện. Trong thời gian mất điện, xin đừng vào phòng máy. Trước khi tan làm thứ Sáu, xin mọi người tắt máy tính và lưu file quan trọng lên đám mây. Đồng nghiệp phòng thí nghiệm lưu ý: mẫu thử đang thử nghiệm phải tắt máy và ngắt điện trước 4 giờ chiều thứ Sáu. Sáng Chủ Nhật sau khi có điện lại, phòng IT sẽ kiểm tra máy chủ trước, xác nhận không có vấn đề rồi mới báo mọi người. Phòng Tổng vụ kính thư.', qs: [
          { q: '為什麼下週六要停電？', opts: ['颱風要來了', '大樓要更換配電設備', '電費太貴', '要測試新的樣機'], a: 1, why: '因為大樓要更換配電設備.' },
          { q: '停電的時間是什麼時候？', opts: ['早上八點到下午五點', '中午十二點到一點', '週五晚上到週日早上', '下午四點到五點'], a: 0, why: '下週六早上八點到下午五點全棟停電.' },
          { q: '實驗室的同仁要在什麼時候以前把樣機關機？', opts: ['週五下午四點', '週五下班以後', '週六早上八點', '週日早上'], a: 0, why: '必須在週五下午四點以前完成關機和斷電.' },
          { q: '週日電力恢復以後，資訊部會先做什麼？', opts: ['通知大家來上班', '檢查伺服器', '更換配電設備', '把檔案存到雲端'], a: 1, why: '資訊部會先檢查伺服器.' },
          { q: '這封信的目的是什麼？', opts: ['邀請同仁參加活動', '通知停電並說明準備事項', '說明新設備的價格', '介紹資訊部的新同事'], a: 1, why: 'Thư thông báo lịch mất điện và việc cần chuẩn bị.' }
        ] }
      ] }
    ]
  },
  {
    id: 'c1-l', band: 'C', set: 1, skill: 'listen', title: 'Band C · Nghe · Đề 1', minutes: 15,
    parts: [
      { name: 'Phần 1 · Hội thoại', items: [
        { type: 'dlg', audio: [['女', '這次客戶抱怨的問題，你查出原因了嗎？'], ['男', '初步看起來是散熱設計不夠，高溫的情況下元件會降額，效率就掉下來了。'], ['女', '那就先別急著換料，把散熱改善以後再測一次。']], q: '女的建議怎麼做？', vi: 'Nữ: Vấn đề khách hàng phàn nàn lần này anh tìm ra nguyên nhân chưa? Nam: Sơ bộ thì là thiết kế tản nhiệt chưa đủ, ở nhiệt độ cao linh kiện bị giảm định mức nên hiệu suất tụt. Nữ: Vậy đừng vội đổi linh kiện, cải thiện tản nhiệt rồi đo lại. Hỏi: Người nữ đề nghị làm gì?', opts: ['馬上更換元件', '先改善散熱再測試', '直接向客戶道歉', '取消這個專案'], a: 1, why: '先別急著換料，把散熱改善以後再測一次.' },
        { type: 'dlg', audio: [['男', '老實說，這個價格我們很難接受。'], ['女', '我理解您的立場。不過考慮到交期和品質，我們已經是業界最低的報價了。如果數量能增加到一萬個，我們可以再談。']], q: '女的意思是什麼？', vi: 'Nam: Thật lòng mà nói, giá này chúng tôi khó chấp nhận. Nữ: Tôi hiểu lập trường của anh. Nhưng xét đến thời gian giao hàng và chất lượng, đây đã là báo giá thấp nhất trong ngành. Nếu số lượng tăng lên 10.000 cái, chúng ta có thể bàn lại. Hỏi: Ý của người nữ là gì?', opts: ['價格完全不能改', '數量增加的話價格可以再談', '品質不好所以便宜', '交期可以縮短一半'], a: 1, why: 'Câu điều kiện 如果…可以再談: tăng số lượng thì có thể thương lượng.' },
        { type: 'dlg', audio: [['女', '聽說你要調職到台北總公司？'], ['男', '還在考慮。薪水固然比較高，但是我家人都在新竹，通勤也是個問題。']], q: '男的為什麼還在考慮？', vi: 'Nữ: Nghe nói anh sắp chuyển lên trụ sở chính ở Đài Bắc? Nam: Vẫn đang cân nhắc. Lương đúng là cao hơn, nhưng gia đình tôi đều ở Tân Trúc, đi lại cũng là vấn đề. Hỏi: Vì sao người nam vẫn đang cân nhắc?', opts: ['薪水比較低', '家人在新竹、通勤不便', '總公司不缺人', '他不喜歡台北'], a: 1, why: '固然 … 但是 …: lương cao là điểm được thừa nhận; lý do chính nằm sau 但是.' },
        { type: 'dlg', audio: [['男', '會議的結論是什麼？'], ['女', '與其現在就決定，不如等下週測試結果出來再說。大家都同意了。']], q: '會議的結論是什麼？', vi: 'Nam: Kết luận cuộc họp là gì? Nữ: Thay vì quyết định ngay bây giờ, chi bằng đợi kết quả thử nghiệm tuần sau rồi hãy tính. Mọi người đều đồng ý. Hỏi: Kết luận cuộc họp là gì?', opts: ['馬上做決定', '等測試結果出來再決定', '取消測試', '下週不開會'], a: 1, why: '與其 A，不如 B: chọn B.' }
      ] },
      { name: 'Phần 2 · Bài nói (diễn giảng)', items: [
        { type: 'psg', audio: [['', '各位好。很多人以為，提高電源效率只能靠更好的元件，例如碳化矽或氮化鎵。這些新材料固然重要，但我認為更值得注意的是系統層面的設計。舉例來說，在輕載的情況下，如果控制策略沒有調整，再好的元件也發揮不了作用。因此，與其一味追求最先進的材料，不如先把控制、散熱和佈局這些基本功做好。只有在成本和可靠度之間找到平衡，產品才能真正在市場上成功。']], vi: 'Chào mọi người. Nhiều người cho rằng nâng hiệu suất nguồn chỉ có thể dựa vào linh kiện tốt hơn như SiC hay GaN. Những vật liệu mới này đành là quan trọng, nhưng tôi cho rằng điều đáng chú ý hơn là thiết kế ở cấp hệ thống. Ví dụ, ở tải nhẹ, nếu chiến lược điều khiển không được điều chỉnh thì linh kiện tốt đến mấy cũng không phát huy được. Vì vậy, thay vì chỉ chăm chăm theo đuổi vật liệu tiên tiến nhất, chi bằng làm tốt những kỹ năng nền tảng như điều khiển, tản nhiệt và bố trí mạch. Chỉ khi tìm được cân bằng giữa chi phí và độ tin cậy, sản phẩm mới thực sự thành công trên thị trường.', qs: [
          { q: '講者的主要觀點是什麼？', opts: ['只要用新材料就能提高效率', '系統設計比只追求新材料更重要', '碳化矽和氮化鎵沒有用', '輕載效率不重要'], a: 1, why: '更值得注意的是系統層面的設計.' },
          { q: '講者舉輕載的例子是為了說明什麼？', opts: ['新元件一定比較貴', '控制策略不調整，好元件也沒用', '輕載時不需要控制', '散熱只在滿載時重要'], a: 1, why: '再好的元件也發揮不了作用.' },
          { q: '講者對碳化矽和氮化鎵的態度是什麼？', opts: ['完全反對', '承認重要，但不是唯一關鍵', '認為是唯一的辦法', '沒有提到'], a: 1, why: '固然重要，但… = thừa nhận quan trọng, nhưng nhấn mạnh điều khác.' },
          { q: '根據講者，產品要在市場上成功需要什麼？', opts: ['價格最低', '在成本和可靠度之間找到平衡', '只使用最先進的材料', '不斷增加功能'], a: 1, why: '只有在成本和可靠度之間找到平衡，產品才能真正在市場上成功.' }
        ] }
      ] }
    ]
  },
  {
    id: 'c1-r', band: 'C', set: 1, skill: 'read', title: 'Band C · Đọc · Đề 1', minutes: 15,
    parts: [
      { name: 'Phần 1 · Điền từ vào đoạn văn', items: [
        { type: 'cloze', text: '隨著遠距工作越來越普遍，許多企業開始重新思考辦公室存在的意義。視訊會議（1）節省了通勤時間，（2）面對面溝通所帶來的信任感，卻很難被螢幕取代。（3），在一些需要密集討論的階段，團隊仍然選擇回到辦公室。（4），混合辦公並不是一個選擇題，而是需要依照工作性質彈性調整的過程。', vi: 'Cùng với việc làm việc từ xa ngày càng phổ biến, nhiều doanh nghiệp bắt đầu suy nghĩ lại ý nghĩa tồn tại của văn phòng. Họp video đành là tiết kiệm thời gian đi lại, tuy nhiên cảm giác tin tưởng do giao tiếp trực tiếp mang lại khó bị màn hình thay thế. Vì vậy, ở những giai đoạn cần thảo luận dày đặc, các nhóm vẫn chọn quay về văn phòng. Nói cách khác, làm việc kết hợp không phải câu hỏi trắc nghiệm mà là quá trình điều chỉnh linh hoạt theo tính chất công việc.', blanks: [
          { opts: ['固然', '與其', '一旦', '隨著'], a: 0, why: 'Chủ ngữ + 固然 + …: thừa nhận một mặt tốt.' },
          { opts: ['然而', '所以', '而且', '因此'], a: 0, why: 'Sau 固然 cần chuyển ý ngược lại: 然而 / 但.' },
          { opts: ['因此', '但是', '雖然', '與其'], a: 0, why: 'Kết quả của ý trước (khó thay thế) → 因此.' },
          { opts: ['換言之', '例如', '首先', '否則'], a: 0, why: '換言之 = nói cách khác, dùng để tóm lại.' }
        ] }
      ] },
      { name: 'Phần 2 · Đọc hiểu (bình luận)', items: [
        { type: 'read', text: '「慢」也是一種競爭力\n在講求效率的時代，企業往往把「快」當成唯一的目標：產品要快上市，問題要快解決，回覆要快送出。然而，過度追求速度，未必能帶來好的結果。以研發為例，若為了趕上市時程而縮短驗證，產品上市後一旦出現可靠度問題，修補的成本往往比當初多花幾週測試還要高。換句話說，「慢」並非拖延，而是把該做的事做完整。真正成熟的團隊，懂得分辨哪些步驟可以加速，哪些步驟必須放慢。', vi: '“Chậm” cũng là một năng lực cạnh tranh. Trong thời đại đề cao hiệu quả, doanh nghiệp thường coi “nhanh” là mục tiêu duy nhất: sản phẩm phải nhanh ra thị trường, vấn đề phải nhanh giải quyết, phản hồi phải nhanh gửi đi. Tuy nhiên, theo đuổi tốc độ quá mức chưa chắc mang lại kết quả tốt. Lấy R&D làm ví dụ, nếu rút ngắn kiểm chứng để kịp tiến độ ra mắt, một khi sản phẩm gặp vấn đề độ tin cậy sau khi ra mắt, chi phí sửa chữa thường cao hơn cả việc ban đầu dành thêm vài tuần thử nghiệm. Nói cách khác, “chậm” không phải trì hoãn, mà là làm trọn vẹn những việc cần làm. Đội ngũ thực sự trưởng thành biết phân biệt bước nào có thể tăng tốc, bước nào phải chậm lại.', qs: [
          { q: '作者的主要論點是什麼？', opts: ['企業應該永遠追求最快', '適當地「慢」能避免更大的成本', '研發部門工作太慢', '驗證工作可以省略'], a: 1, why: 'Luận điểm nằm ở “慢並非拖延…” và ví dụ chi phí sửa chữa.' },
          { q: '作者用研發的例子說明什麼？', opts: ['縮短驗證可能造成更高的修補成本', '研發人員不夠努力', '產品上市越早越好', '測試只需要幾天'], a: 0, why: '修補的成本往往比當初多花幾週測試還要高.' },
          { q: '「『慢』並非拖延」這句話的意思是什麼？', opts: ['慢就是拖延', '慢是指把該做的事做完整', '慢會讓公司失敗', '慢只適合小公司'], a: 1, why: '並非 A，而是 B: không phải A mà là B.' },
          { q: '根據作者，成熟的團隊有什麼特點？', opts: ['所有步驟都加速', '所有步驟都放慢', '知道哪些可以加速、哪些必須放慢', '不做驗證'], a: 2, why: 'Câu cuối của bài.' }
        ] }
      ] }
    ]
  },
  {
    id: 'b2-l', band: 'B', set: 2, skill: 'listen', title: 'Band B · Nghe · Đề 2', minutes: 15,
    parts: [
      { name: 'Phần 1 · Hội thoại', items: [
        { type: 'dlg', audio: [['男', '這個週末要不要一起去陽明山？'], ['女', '我也很想去，可是星期六要加班，星期天又得陪我媽去看醫生。']], q: '女的週末為什麼不能去？', vi: 'Nam: Cuối tuần này đi Dương Minh Sơn cùng không? Nữ: Tôi cũng rất muốn đi, nhưng thứ Bảy phải tăng ca, Chủ nhật lại phải đưa mẹ đi khám. Hỏi: Vì sao cuối tuần người nữ không đi được?', opts: ['天氣不好', '要加班和陪媽媽看醫生', '她不喜歡爬山', '她生病了'], a: 1, why: '星期六要加班，星期天又得陪我媽去看醫生: 又 nối hai lý do.' },
        { type: 'dlg', audio: [['女', '你這支手機用多久了？'], ['男', '快三年了。電池越來越不耐用，可是新的太貴了，我打算先換電池就好。']], q: '男的打算怎麼做？', vi: 'Nữ: Điện thoại này anh dùng bao lâu rồi? Nam: Gần ba năm. Pin ngày càng nhanh hết, nhưng máy mới đắt quá, tôi định thay pin trước là được. Hỏi: Người nam định làm gì?', opts: ['買一支新手機', '換電池', '把手機送給別人', '先不處理'], a: 1, why: '我打算先換電池就好. Bẫy: có nhắc 新的 nhưng chê đắt.' },
        { type: 'dlg', audio: [['男', '請問這件外套有大一號的嗎？'], ['女', '不好意思，大一號的賣完了。不過我們別的分店可能還有，我幫您查一下。']], q: '店員接下來要做什麼？', vi: 'Nam: Áo khoác này có cỡ lớn hơn một số không? Nữ: Xin lỗi, cỡ lớn hơn bán hết rồi. Nhưng chi nhánh khác có thể còn, để tôi kiểm tra giúp anh. Hỏi: Nhân viên sẽ làm gì tiếp?', opts: ['幫客人查別的分店', '給客人打折', '請客人明天再來', '換一件小一號的'], a: 0, why: '我幫您查一下 (別的分店).' },
        { type: 'dlg', audio: [['女', '這次的展覽你覺得怎麼樣？'], ['男', '內容很豐富，只是人太多了，每個攤位都要排很久的隊。']], q: '男的對展覽有什麼不滿？', vi: 'Nữ: Anh thấy triển lãm lần này thế nào? Nam: Nội dung rất phong phú, chỉ là đông người quá, gian nào cũng phải xếp hàng lâu. Hỏi: Người nam không hài lòng điều gì?', opts: ['內容太少', '人太多要排隊', '門票太貴', '地點太遠'], a: 1, why: '只是 … dẫn ra điểm chưa hài lòng: 人太多了.' },
        { type: 'dlg', audio: [['男', '新來的工程師做得怎麼樣？'], ['女', '他雖然經驗不多，但是學得很快，問題也問得很清楚。再給他一兩個月應該就能獨立作業了。']], q: '女的認為新工程師怎麼樣？', vi: 'Nam: Kỹ sư mới làm thế nào? Nữ: Tuy cậu ấy chưa nhiều kinh nghiệm nhưng học rất nhanh, hỏi cũng rõ ràng. Thêm một hai tháng chắc là làm độc lập được. Hỏi: Người nữ đánh giá kỹ sư mới thế nào?', opts: ['經驗很多', '學得快，很快能獨立工作', '常常問問題，很麻煩', '不適合這個工作'], a: 1, why: '雖然經驗不多，但是學得很快 … 就能獨立作業了.' },
        { type: 'dlg', audio: [['女', '你怎麼每天都帶便當？'], ['男', '外面吃又貴又油，自己做比較健康，也可以省下不少錢。']], q: '男的為什麼帶便當？', vi: 'Nữ: Sao ngày nào anh cũng mang cơm hộp? Nam: Ăn ngoài vừa đắt vừa nhiều dầu mỡ, tự nấu lành mạnh hơn, lại tiết kiệm được khá nhiều tiền. Hỏi: Vì sao người nam mang cơm hộp?', opts: ['公司附近沒有餐廳', '健康又省錢', '他是廚師', '太太幫他做'], a: 1, why: '比較健康，也可以省下不少錢.' }
      ] },
      { name: 'Phần 2 · Đoạn văn (giới thiệu)', items: [
        { type: 'psg', audio: [['', '在台灣，垃圾車通常每天晚上固定的時間到社區，大家要拿著垃圾在路邊等。很多外國人第一次聽到垃圾車播放的音樂，都覺得很新奇。台灣的垃圾分成一般垃圾、資源回收和廚餘三類。一般垃圾必須裝在專用的垃圾袋裡，這種袋子要另外購買，所以丟得越多，花的錢就越多。政府希望用這個方法，讓民眾減少垃圾，多做回收。']], vi: 'Ở Đài Loan, xe rác thường đến khu dân cư vào giờ cố định mỗi tối, mọi người cầm rác đứng chờ bên đường. Nhiều người nước ngoài lần đầu nghe nhạc phát từ xe rác đều thấy lạ. Rác ở Đài Loan chia ba loại: rác thường, rác tái chế và rác thức ăn. Rác thường phải đựng trong túi chuyên dụng phải mua riêng, nên vứt càng nhiều càng tốn tiền. Chính phủ muốn dùng cách này để người dân giảm rác, tái chế nhiều hơn.', qs: [
          { q: '這段話主要介紹什麼？', opts: ['台灣的音樂', '台灣處理垃圾的方式', '怎麼買垃圾車', '台灣的社區活動'], a: 1, why: 'Cả đoạn nói về cách đổ và phân loại rác.' },
          { q: '在台灣，大家怎麼丟垃圾？', opts: ['隨時放在路邊', '拿著垃圾等垃圾車來', '送到公司', '放在家門口就好'], a: 1, why: '大家要拿著垃圾在路邊等.' },
          { q: '台灣的垃圾分成哪三類？', opts: ['一般垃圾、資源回收、廚餘', '紙、塑膠、玻璃', '大的、小的、危險的', '家裡的、公司的、學校的'], a: 0, why: '分成一般垃圾、資源回收和廚餘三類.' },
          { q: '為什麼一般垃圾要用專用的垃圾袋？', opts: ['袋子比較漂亮', '讓民眾減少垃圾', '垃圾袋可以回收', '因為比較便宜'], a: 1, why: '丟得越多，花的錢就越多 … 讓民眾減少垃圾.' }
        ] }
      ] }
    ]
  },
  {
    id: 'b2-r', band: 'B', set: 2, skill: 'read', title: 'Band B · Đọc · Đề 2', minutes: 15,
    parts: [
      { name: 'Phần 1 · Điền từ vào đoạn văn', items: [
        { type: 'cloze', text: '我來台灣工作已經兩年了。剛來的時候，我（1）聽不懂台灣人說話的速度，（2）看不懂菜單上的字。為了改善這個情況，我每天下班以後都去語言中心上課。（3）一年的努力，現在我已經可以用中文跟同事開會了。我發現，學語言（4）要有好的方法以外，（5）要每天練習，不能偷懶。', vi: 'Tôi sang Đài Loan làm việc đã hai năm. Lúc mới đến, tôi không những không theo kịp tốc độ nói của người Đài Loan mà cũng không đọc được chữ trên thực đơn. Để cải thiện, ngày nào tan làm tôi cũng đến trung tâm ngôn ngữ học. Sau một năm cố gắng, giờ tôi đã có thể họp với đồng nghiệp bằng tiếng Trung. Tôi nhận ra học ngôn ngữ ngoài cần phương pháp tốt, còn phải luyện mỗi ngày, không được lười.', blanks: [
          { opts: ['不但', '雖然', '因為', '只要'], a: 0, why: '不但 … 也 …: không những … mà còn ….' },
          { opts: ['也', '才', '卻', '就'], a: 0, why: 'Đi cặp với 不但: 不但 … 也 ….' },
          { opts: ['經過', '通過', '經驗', '過去'], a: 0, why: '經過 + thời gian/quá trình + 的努力 = trải qua ….' },
          { opts: ['除了', '不但', '雖然', '既然'], a: 0, why: 'Có 以外 phía sau → 除了 … 以外，還 ….' },
          { opts: ['還', '才', '卻', '都'], a: 0, why: '除了 … 以外，還 … = ngoài … ra còn ….' }
        ] }
      ] },
      { name: 'Phần 2 · Đọc hiểu (tin cho thuê phòng)', items: [
        { type: 'read', text: '【雅房出租】\n地點：新竹市東區，走路到公車站五分鐘\n租金：每月七千元（含水費和網路，電費另計，每度五元）\n押金：兩個月\n房間：約四坪，有床、書桌、衣櫃和冷氣；浴室和廚房與另外兩位房客共用\n注意：不可養寵物，室內禁止抽菸\n最短租期：一年；未滿一年搬走，押金不退還\n有意者請在晚上七點以後來電：林小姐', vi: 'Cho thuê phòng (雅房: phòng không có phòng tắm riêng). Địa điểm: quận Đông, TP Tân Trúc, đi bộ 5 phút đến trạm xe buýt. Giá thuê: 7.000 Đài tệ/tháng (gồm nước và Internet, điện tính riêng, 5 tệ/số). Đặt cọc: hai tháng. Phòng khoảng 4 坪 (khoảng 13 m²), có giường, bàn, tủ áo, máy lạnh; phòng tắm và bếp dùng chung với hai người thuê khác. Lưu ý: không nuôi thú cưng, cấm hút thuốc trong nhà. Thuê tối thiểu một năm; chuyển đi trước một năm sẽ không hoàn cọc. Ai quan tâm xin gọi sau 7 giờ tối: cô Lâm.', qs: [
          { q: '每個月的租金包括什麼？', opts: ['水費和網路', '電費和水費', '網路和電費', '全部的費用'], a: 0, why: '含水費和網路，電費另計.' },
          { q: '搬進去以前，要先付多少押金？', opts: ['七千元', '一萬四千元', '兩萬一千元', '不用付押金'], a: 1, why: 'Cọc hai tháng: 7.000 × 2 = 14.000.' },
          { q: '下面哪一個是對的？', opts: ['房間裡有自己的浴室', '可以在房間裡抽菸', '要跟別人一起用廚房', '可以養一隻小狗'], a: 2, why: '浴室和廚房與另外兩位房客共用.' },
          { q: '如果住了八個月就搬走，會怎麼樣？', opts: ['要多付一個月租金', '拿不回押金', '可以拿回一半押金', '沒有關係'], a: 1, why: '未滿一年搬走，押金不退還.' },
          { q: '想租房子的人應該怎麼做？', opts: ['早上打電話給林小姐', '晚上七點以後打電話', '直接去公車站', '寫電子郵件'], a: 1, why: '請在晚上七點以後來電.' }
        ] }
      ] }
    ]
  },
  {
    id: 'c2-l', band: 'C', set: 2, skill: 'listen', title: 'Band C · Nghe · Đề 2', minutes: 15,
    parts: [
      { name: 'Phần 1 · Hội thoại', items: [
        { type: 'dlg', audio: [['女', '這次的新品發表會，你覺得效果如何？'], ['男', '現場反應是不錯，可是媒體報導不多。說穿了，我們的宣傳預算還是太保守了。']], q: '男的認為問題出在哪裡？', vi: 'Nữ: Anh thấy buổi ra mắt sản phẩm mới lần này hiệu quả thế nào? Nam: Phản ứng tại chỗ thì tốt, nhưng báo chí đưa tin không nhiều. Nói thẳng ra, ngân sách quảng bá của chúng ta vẫn quá dè dặt. Hỏi: Người nam cho rằng vấn đề nằm ở đâu?', opts: ['產品品質不好', '現場氣氛太差', '宣傳預算太少', '發表會時間太長'], a: 2, why: '說穿了 (nói thẳng ra) dẫn tới ý chính: 宣傳預算太保守.' },
        { type: 'dlg', audio: [['男', '你對這份合約有什麼看法？'], ['女', '大致上沒問題，只是違約條款對我們不太有利。我建議簽約前請法務再看一次，免得日後產生糾紛。']], q: '女的建議什麼？', vi: 'Nam: Chị nghĩ sao về hợp đồng này? Nữ: Nhìn chung không có vấn đề, chỉ là điều khoản vi phạm hợp đồng không có lợi cho ta. Tôi đề nghị trước khi ký nhờ bộ phận pháp chế xem lại, để tránh tranh chấp sau này. Hỏi: Người nữ đề nghị gì?', opts: ['馬上簽約', '請法務再審查合約', '取消這次合作', '修改產品價格'], a: 1, why: '簽約前請法務再看一次; 免得 = để khỏi.' },
        { type: 'dlg', audio: [['女', '聽說你們部門今年的離職率特別高？'], ['男', '是啊。表面上大家說是薪水的問題，但深入了解以後才發現，主要是升遷管道不明確，年輕人看不到未來。']], q: '根據男的，離職率高的主要原因是什麼？', vi: 'Nữ: Nghe nói năm nay tỉ lệ nghỉ việc ở phòng anh đặc biệt cao? Nam: Đúng vậy. Bề ngoài mọi người nói là do lương, nhưng tìm hiểu sâu mới thấy chủ yếu là lộ trình thăng tiến không rõ ràng, người trẻ không thấy tương lai. Hỏi: Nguyên nhân chính là gì?', opts: ['薪水太低', '工作太累', '升遷管道不明確', '主管不好'], a: 2, why: '表面上 … 但 … 才發現，主要是 …: bẫy là ý “bề ngoài”.' },
        { type: 'dlg', audio: [['男', '這個專案要是延誤了，責任誰來扛？'], ['女', '與其現在追究責任，倒不如先想辦法把進度補回來。等專案結束再檢討也不遲。']], q: '女的態度是什麼？', vi: 'Nam: Dự án này mà chậm thì ai chịu trách nhiệm? Nữ: Thay vì truy trách nhiệm bây giờ, chi bằng tìm cách kéo tiến độ lại trước. Đợi dự án xong rồi rút kinh nghiệm cũng chưa muộn. Hỏi: Thái độ của người nữ?', opts: ['應該馬上找出負責的人', '先解決進度問題，之後再檢討', '專案應該取消', '延誤不是她的責任'], a: 1, why: '與其 A，倒不如 B: chọn B (補回進度).' }
      ] },
      { name: 'Phần 2 · Bài nói (chuyên đề)', items: [
        { type: 'psg', audio: [['', '台灣的能源大部分仰賴進口，因此能源轉型一直是社會關注的議題。近年來，政府積極推動太陽能和離岸風電，再生能源的比例逐年提高。然而，再生能源有一個先天的限制：發電量會隨著天氣變化，並不穩定。為了解決這個問題，儲能系統的角色就變得越來越重要。白天太陽能發電過多時，可以先把電存起來，到了晚上用電尖峰再釋放出來。換句話說，儲能就像電網的「水庫」。不過，儲能設備的成本仍然偏高，如何在安全、成本和效率之間取得平衡，將是未來幾年的關鍵。']], vi: 'Năng lượng của Đài Loan phần lớn dựa vào nhập khẩu, nên chuyển đổi năng lượng luôn là vấn đề xã hội quan tâm. Những năm gần đây chính phủ tích cực thúc đẩy điện mặt trời và điện gió ngoài khơi, tỉ lệ năng lượng tái tạo tăng dần. Tuy nhiên năng lượng tái tạo có giới hạn bẩm sinh: sản lượng thay đổi theo thời tiết, không ổn định. Để giải quyết, vai trò của hệ thống lưu trữ năng lượng ngày càng quan trọng: ban ngày điện mặt trời dư thì trữ lại, tối cao điểm thì xả ra. Nói cách khác, lưu trữ giống “hồ chứa” của lưới điện. Nhưng chi phí thiết bị lưu trữ còn cao; cân bằng giữa an toàn, chi phí và hiệu suất sẽ là then chốt trong vài năm tới.', qs: [
          { q: '這段話主要在談什麼？', opts: ['台灣的天氣', '再生能源與儲能的重要性', '怎麼節省電費', '電池的價格'], a: 1, why: 'Mở đầu bằng chuyển đổi năng lượng, trọng tâm là vai trò lưu trữ.' },
          { q: '根據這段話，再生能源有什麼限制？', opts: ['成本太低', '發電量不穩定', '只能在晚上發電', '需要大量進口'], a: 1, why: '發電量會隨著天氣變化，並不穩定.' },
          { q: '講者把儲能比喻成什麼？', opts: ['電網的水庫', '電網的大腦', '發電廠', '高速公路'], a: 0, why: '儲能就像電網的「水庫」.' },
          { q: '講者認為未來的關鍵是什麼？', opts: ['完全停止進口能源', '只發展風電', '在安全、成本和效率之間取得平衡', '降低用電量'], a: 2, why: 'Câu cuối: 將是未來幾年的關鍵.' }
        ] }
      ] }
    ]
  },
  {
    id: 'c2-r', band: 'C', set: 2, skill: 'read', title: 'Band C · Đọc · Đề 2', minutes: 15,
    parts: [
      { name: 'Phần 1 · Điền từ vào đoạn văn', items: [
        { type: 'cloze', text: '近年來，生成式人工智慧的發展可說是一日千里。（1）它能大幅提升工作效率，（2）也引發了不少爭議，（3）資料隱私、著作權等問題。專家指出，與其一味地禁止，（4）建立清楚的使用規範，讓科技在可控的範圍內發揮作用。', vi: 'Những năm gần đây AI tạo sinh phát triển rất nhanh. Dù nó có thể nâng cao đáng kể hiệu suất làm việc, nhưng cũng gây ra không ít tranh cãi, ví dụ quyền riêng tư dữ liệu, bản quyền. Chuyên gia chỉ ra rằng thay vì một mực cấm đoán, chi bằng xây dựng quy tắc sử dụng rõ ràng để công nghệ phát huy tác dụng trong phạm vi kiểm soát được.', blanks: [
          { opts: ['儘管', '只要', '既然', '一旦'], a: 0, why: '儘管 A，卻 B: dù A nhưng B (nhượng bộ).' },
          { opts: ['卻', '就', '才', '便'], a: 0, why: 'Đi cặp với 儘管: 儘管 … 卻也 ….' },
          { opts: ['例如', '因此', '然而', '何況'], a: 0, why: 'Liệt kê ví dụ cho 爭議: 例如.' },
          { opts: ['不如', '而且', '甚至', '所以'], a: 0, why: '與其 A，不如 B.' }
        ] }
      ] },
      { name: 'Phần 2 · Đọc hiểu (bình luận)', items: [
        { type: 'read', text: '人口老化對產業的衝擊\n根據國發會的推估，台灣在二〇二五年前後進入「超高齡社會」，也就是六十五歲以上的人口超過總人口的百分之二十。這個變化對產業的影響，遠比多數人想像得深遠。一方面，勞動人口持續減少，製造業普遍面臨缺工；另一方面，高齡者的需求也帶動了醫療照護、智慧家居等新市場。換句話說，老化既是危機，也是轉機。問題在於，企業是否願意調整思維：與其抱怨找不到人，不如投資自動化，並重新設計工作流程，讓資深員工能延後退休、繼續貢獻經驗。唯有把人口結構的改變視為長期趨勢，而非短期困難，才能在下一個十年保持競爭力。', vi: 'Tác động của già hóa dân số tới các ngành. Theo ước tính của Hội đồng Phát triển Quốc gia, Đài Loan bước vào “xã hội siêu già” vào khoảng năm 2025, tức người từ 65 tuổi trở lên chiếm hơn 20% dân số. Ảnh hưởng của thay đổi này sâu rộng hơn nhiều người nghĩ. Một mặt, lực lượng lao động liên tục giảm, ngành sản xuất thiếu người; mặt khác, nhu cầu của người cao tuổi kéo theo thị trường mới như chăm sóc y tế, nhà thông minh. Nói cách khác, già hóa vừa là nguy cơ vừa là cơ hội. Vấn đề là doanh nghiệp có chịu thay đổi tư duy: thay vì than không tuyển được người, chi bằng đầu tư tự động hóa, thiết kế lại quy trình để nhân viên lâu năm có thể hoãn nghỉ hưu, tiếp tục đóng góp kinh nghiệm. Chỉ khi coi thay đổi cơ cấu dân số là xu hướng dài hạn chứ không phải khó khăn ngắn hạn, mới giữ được sức cạnh tranh trong mười năm tới.', qs: [
          { q: '「超高齡社會」指的是什麼？', opts: ['六十五歲以上人口超過百分之二十', '人口開始減少', '退休年齡延後', '老人比小孩多'], a: 0, why: '也就是 … 引出定義.' },
          { q: '作者為什麼說老化「既是危機，也是轉機」？', opts: ['因為政府會提供補助', '因為會缺工，但也出現新市場', '因為老人比較有錢', '因為製造業會消失'], a: 1, why: '一方面 … 缺工；另一方面 … 新市場.' },
          { q: '作者建議企業怎麼做？', opts: ['多招募年輕人', '投資自動化並重新設計工作流程', '提早讓員工退休', '把工廠移到國外'], a: 1, why: '與其抱怨找不到人，不如投資自動化，並重新設計工作流程.' },
          { q: '最後一句的意思是什麼？', opts: ['人口問題很快就會解決', '要把人口變化當作長期趨勢來因應', '短期困難比較重要', '競爭力和人口無關'], a: 1, why: '唯有 … 才能 …: chỉ khi … mới ….' }
        ] }
      ] }
    ]
  }
];

/* Chủ đề và dạng câu hay gặp theo từng band (dự đoán theo đề cương, không phải đề thật) */
window.EXAM_FOCUS = {
  A: { topics: ['Chào hỏi, giới thiệu bản thân, gia đình', 'Mua sắm, giá cả, giảm giá (打八折)', 'Ăn uống, gọi món, đặt chỗ', 'Thời tiết, mùa', 'Giao thông, hỏi đường, giờ tàu xe', 'Hẹn gặp, thời gian, ngày tháng', 'Sức khỏe, đi khám', 'Thông báo ngắn, tin nhắn, biển báo'],
    traps: ['Con số và giờ bị đổi giữa chừng hội thoại: hãy nghe đến câu cuối.', 'Giảm giá: 打八折 là trả 80% giá, không phải giảm 80%.', 'Phân biệt 在/到/從, 了/過, 的/得/地, 不/沒.', 'Câu hỏi về “ai viết thư”, “ở đâu”, “mấy giờ”: tìm đúng chi tiết, đừng chọn từ chỉ nghe được.'],
    links: [['#topics', 'Từ vựng theo chủ đề có hình'], ['#path', 'Bài A1–A2'], ['#listen-l-a1', 'Nghe: Ngày đầu ở công ty'], ['#read-r-a1', 'Đọc: Tin nhắn LINE']] },
  B: { topics: ['Công việc, email, thông báo nơi làm việc', 'Tin tức đời sống, thời tiết, bão, tiết kiệm điện', 'Thuê nhà, chuyển nhà, đi lại', 'Du lịch, văn hóa Đài Loan', 'Bày tỏ ý kiến, so sánh phương án'],
    traps: ['Câu hỏi về nguyên nhân: tìm sau 因為, 由於, 所以 và các câu giải thích.', 'Điền từ thường hỏi cặp liên từ: 不但…還, 雖然…但是, 因為…所以, 一旦…就.', 'Đọc thông báo: chú ý mốc thời gian (以前, 以後) và người phải làm gì.'],
    links: [['#lesson-b1-2', 'Bài: 雖然 / 因為'], ['#lesson-b2-1', 'Bài: câu bị động'], ['#listen-l-b2', 'Nghe: bản tin bão'], ['#read-r-b2', 'Đọc: tin tức điện mặt trời']] },
  C: { topics: ['Xã luận, bình luận xã hội', 'Kinh tế, doanh nghiệp, thị trường', 'Khoa học công nghệ, năng lượng', 'Bài giảng, diễn thuyết học thuật', 'Lập luận nhượng bộ và so sánh lựa chọn'],
    traps: ['Ý chính thường nằm sau 但, 然而, 換言之, 因此.', 'Thái độ của tác giả: phân biệt 固然 (thừa nhận) với luận điểm chính.', 'Phủ định mềm: 未必, 並非, 不見得.'],
    links: [['#lesson-c1-1', 'Bài: văn viết trang trọng'], ['#lesson-c2-1', 'Bài: lập luận nhiều tầng'], ['#read-r-c1', 'Đọc: bình luận làm việc kết hợp'], ['#listen-l-c1', 'Nghe: tọa đàm']] }
};

/* Bài nghe và bài đọc ngắn về đời sống ở Đài Loan (viết riêng cho trang này), cùng hình cho mọi bài nghe, đọc */
(function () {
  'use strict';
  window.LISTENING.push(
    {
      id: 'l-a1-b', level: 'A1', title: 'Mua bữa sáng', kind: 'Hội thoại', speakers: { 老闆娘: 'Bà chủ quán ăn sáng', 客人: 'Khách' },
      lines: [
        ['老闆娘', '早安！要吃什麼？', 'Chào buổi sáng! Ăn gì nào?'],
        ['客人', '我要一份蛋餅，一杯豆漿。', 'Cho tôi một phần bánh trứng cuộn, một ly sữa đậu nành.'],
        ['老闆娘', '豆漿要冰的還是熱的？', 'Sữa đậu lấy đá hay nóng?'],
        ['客人', '熱的，謝謝。', 'Nóng ạ, cảm ơn.'],
        ['老闆娘', '內用還是外帶？', 'Ăn tại đây hay mang đi?'],
        ['客人', '外帶。一共多少錢？', 'Mang đi. Tổng cộng bao nhiêu tiền ạ?'],
        ['老闆娘', '一共六十五塊。', 'Tổng cộng 65 đồng.'],
        ['客人', '給你一百塊。', 'Gửi cô 100 đồng.'],
        ['老闆娘', '找你三十五塊。謝謝，慢走！', 'Thối lại bạn 35 đồng. Cảm ơn, đi cẩn thận nhé!']
      ],
      questions: [
        { t: 'main', q: 'Cuộc nói chuyện diễn ra ở đâu?', o: ['Quán ăn sáng', 'Siêu thị', 'Quán lẩu'], a: 0, why: '早安, 蛋餅 và 豆漿 là món ăn sáng quen thuộc ở Đài Loan.' },
        { t: 'detail', q: 'Khách lấy sữa đậu nành thế nào?', o: ['Nóng, mang đi', 'Có đá, mang đi', 'Nóng, uống tại quán'], a: 0, why: '熱的 (nóng) và 外帶 (mang đi).' },
        { t: 'detail', q: 'Khách được thối lại bao nhiêu?', o: ['35 đồng', '65 đồng', '100 đồng'], a: 0, why: '找你三十五塊: 找 ở đây nghĩa là thối tiền.' }
      ]
    },
    {
      id: 'l-a1-c', level: 'A1', title: 'Con mèo tên Thứ Hai', kind: 'Hội thoại', speakers: { 小陳: 'Tiểu Trần (bạn cùng phòng)', 阿玲: 'Linh' },
      lines: [
        ['小陳', '這是你的家人嗎？', 'Đây là người nhà bạn à?'],
        ['阿玲', '對，這是我爸爸、媽媽，這是我弟弟。', 'Ừ, đây là bố mẹ mình, đây là em trai mình.'],
        ['小陳', '你弟弟很高！他幾歲？', 'Em trai bạn cao thật! Em mấy tuổi?'],
        ['阿玲', '十八歲，他是學生。', 'Mười tám tuổi, em là sinh viên.'],
        ['小陳', '這隻狗叫什麼名字？', 'Con chó này tên gì?'],
        ['阿玲', '牠叫「麵包」，因為牠很喜歡吃麵包。', 'Nó tên là “Bánh Mì”, vì nó rất thích ăn bánh mì.'],
        ['小陳', '哈哈！我的貓叫「星期一」。', 'Ha ha! Con mèo của mình tên là “Thứ Hai”.'],
        ['阿玲', '為什麼？', 'Tại sao?'],
        ['小陳', '因為牠很兇，大家都怕牠。', 'Vì nó dữ lắm, ai cũng sợ nó.']
      ],
      questions: [
        { t: 'main', q: 'Hai người đang xem gì?', o: ['Ảnh gia đình của Linh', 'Một bộ phim', 'Bản đồ'], a: 0, why: '這是你的家人嗎？ rồi giới thiệu từng người: 爸爸、媽媽、弟弟.' },
        { t: 'detail', q: 'Em trai của Linh bao nhiêu tuổi?', o: ['18', '8', '28'], a: 0, why: '十八歲.' },
        { t: 'infer', q: 'Vì sao con mèo tên là “Thứ Hai”?', o: ['Vì nó dữ, ai cũng sợ, giống ngày thứ Hai', 'Vì nó sinh vào thứ Hai', 'Vì nó chỉ ăn vào thứ Hai'], a: 0, why: '牠很兇，大家都怕牠. Một câu đùa: ai cũng sợ sáng thứ Hai.' }
      ]
    },
    {
      id: 'l-a1-d', level: 'A1', title: 'Đi taxi ra ga', kind: 'Hội thoại', speakers: { 司機: 'Tài xế', 客人: 'Khách' },
      lines: [
        ['司機', '你好，請問到哪裡？', 'Chào bạn, bạn đi đâu?'],
        ['客人', '我要去台北車站。', 'Tôi muốn tới ga Đài Bắc.'],
        ['司機', '好。你很趕嗎？', 'Được. Bạn có vội không?'],
        ['客人', '對，我的火車十點開。現在幾點？', 'Có, tàu của tôi 10 giờ chạy. Bây giờ là mấy giờ?'],
        ['司機', '九點二十分。沒問題，十五分鐘就到。', '9 giờ 20. Không sao, 15 phút là tới.'],
        ['客人', '太好了！', 'Tốt quá!'],
        ['司機', '到了，一百八十塊。', 'Tới rồi, 180 đồng.'],
        ['客人', '可以用悠遊卡嗎？', 'Trả bằng thẻ EasyCard được không ạ?'],
        ['司機', '可以。', 'Được.']
      ],
      questions: [
        { t: 'main', q: 'Khách muốn đi đâu?', o: ['Ga Đài Bắc', 'Sân bay', 'Chợ đêm'], a: 0, why: '我要去台北車站.' },
        { t: 'detail', q: 'Lúc khách hỏi, bây giờ là mấy giờ?', o: ['9:20', '10:00', '9:15'], a: 0, why: '九點二十分. 十點 là giờ tàu chạy, 十五分鐘 là thời gian đi đường.' },
        { t: 'detail', q: 'Khách trả tiền bằng gì?', o: ['Thẻ EasyCard', 'Tiền mặt', 'Thẻ tín dụng'], a: 0, why: '可以用悠遊卡嗎？ 可以. 悠遊卡 là thẻ đi tàu xe, trả được ở nhiều nơi.' }
      ]
    },
    {
      id: 'l-a2-b', level: 'A2', title: 'Đi khám cảm', kind: 'Hội thoại', speakers: { 醫生: 'Bác sĩ', 病人: 'Người bệnh' },
      lines: [
        ['醫生', '請坐。你哪裡不舒服？', 'Mời ngồi. Bạn khó chịu ở đâu?'],
        ['病人', '我從昨天開始頭痛，也有一點發燒。', 'Từ hôm qua tôi bắt đầu đau đầu, cũng hơi sốt.'],
        ['醫生', '會咳嗽嗎？', 'Có ho không?'],
        ['病人', '會，晚上咳得很厲害，睡不好。', 'Có, ban đêm ho nhiều lắm, ngủ không ngon.'],
        ['醫生', '你感冒了。我開三天的藥給你，每天吃三次，吃飯以後吃。', 'Bạn bị cảm rồi. Tôi kê thuốc ba ngày cho bạn, mỗi ngày uống ba lần, uống sau khi ăn.'],
        ['病人', '我可以喝咖啡嗎？', 'Tôi uống cà phê được không ạ?'],
        ['醫生', '這幾天不要喝比較好。多喝溫水，多休息。', 'Mấy hôm này đừng uống thì tốt hơn. Uống nhiều nước ấm, nghỉ ngơi nhiều.'],
        ['病人', '那……珍珠奶茶呢？', 'Thế… trà sữa trân châu thì sao ạ?'],
        ['醫生', '你說呢？', 'Theo bạn thì sao?']
      ],
      questions: [
        { t: 'main', q: 'Người này bị làm sao?', o: ['Bị cảm: đau đầu, ho, hơi sốt', 'Đau bụng', 'Đau chân'], a: 0, why: '頭痛, 發燒, 咳嗽 rồi bác sĩ kết luận 你感冒了.' },
        { t: 'detail', q: 'Uống thuốc khi nào?', o: ['Ngày ba lần, sau khi ăn', 'Ngày một lần, trước khi ngủ', 'Khi nào đau đầu mới uống'], a: 0, why: '每天吃三次，吃飯以後吃. Uống thuốc tiếng Hoa nói là 吃藥.' },
        { t: 'infer', q: 'Câu “你說呢？” của bác sĩ có ý gì?', o: ['Dĩ nhiên là không nên uống', 'Uống bao nhiêu cũng được', 'Bác sĩ không biết'], a: 0, why: 'Hỏi ngược lại “theo bạn thì sao?” khi câu trả lời đã quá rõ.' }
      ]
    },
    {
      id: 'l-a2-c', level: 'A2', title: 'Loa trên tàu cao tốc', kind: 'Thông báo', speakers: { 廣播: 'Loa thông báo' },
      lines: [
        ['廣播', '各位旅客您好，歡迎搭乘台灣高鐵。', 'Kính chào quý khách, hoan nghênh quý khách đi tàu cao tốc Đài Loan.'],
        ['廣播', '這班車開往左營，會停台中、嘉義和台南。', 'Chuyến tàu này chạy tới Tả Doanh, sẽ dừng ở Đài Trung, Gia Nghĩa và Đài Nam.'],
        ['廣播', '自由座在十號到十二號車廂。', 'Ghế tự do nằm ở toa số 10 đến số 12.'],
        ['廣播', '車上不可以抽菸，講電話的時候請小聲一點。', 'Trên tàu không được hút thuốc, khi nghe điện thoại xin nói nhỏ.'],
        ['廣播', '下一站，台中。要下車的旅客，請準備下車。', 'Ga tiếp theo: Đài Trung. Hành khách xuống tàu xin chuẩn bị.']
      ],
      questions: [
        { t: 'main', q: 'Tàu này chạy tới ga cuối nào?', o: ['Tả Doanh (Cao Hùng)', 'Đài Trung', 'Đài Bắc'], a: 0, why: '開往左營: 開往 + nơi đến. Ga Tả Doanh nằm ở Cao Hùng.' },
        { t: 'detail', q: 'Ghế tự do ở toa nào?', o: ['Toa 10 đến 12', 'Toa 1 đến 3', 'Toa nào cũng được'], a: 0, why: '自由座在十號到十二號車廂. 自由座 là vé không ghi số ghế.' },
        { t: 'infer', q: 'Loa nhắc hành khách điều gì khi gọi điện?', o: ['Nói nhỏ', 'Ra ngoài toa', 'Tắt điện thoại'], a: 0, why: '講電話的時候請小聲一點.' }
      ]
    },
    {
      id: 'l-a2-d', level: 'A2', title: 'Hỏi thuê phòng', kind: 'Điện thoại', speakers: { 房東: 'Chủ nhà', 阿明: 'Minh' },
      lines: [
        ['阿明', '您好，請問房間還在嗎？', 'Chào cô, cho cháu hỏi phòng còn không ạ?'],
        ['房東', '還在。你什麼時候要來看？', 'Còn. Khi nào cháu tới xem?'],
        ['阿明', '明天下午六點以後可以嗎？', 'Sau 6 giờ chiều mai được không ạ?'],
        ['房東', '可以。房租一個月八千五百塊，押金兩個月。', 'Được. Tiền nhà một tháng 8.500 đồng, đặt cọc hai tháng.'],
        ['阿明', '水費和電費也包括在裡面嗎？', 'Đã gồm tiền nước và tiền điện chưa ạ?'],
        ['房東', '水費包括，電費要自己付。', 'Gồm tiền nước, tiền điện thì tự trả.'],
        ['阿明', '有冷氣和網路嗎？', 'Có máy lạnh và mạng không ạ?'],
        ['房東', '都有。對了，房間在五樓，沒有電梯。', 'Có hết. À này, phòng ở tầng năm, không có thang máy.'],
        ['阿明', '沒關係，我正好需要運動。', 'Không sao ạ, cháu đang cần tập thể dục.']
      ],
      questions: [
        { t: 'detail', q: 'Tiền thuê một tháng là bao nhiêu?', o: ['8.500 đồng', '5.000 đồng', '17.000 đồng'], a: 0, why: '八千五百塊. 17.000 là tiền cọc hai tháng.' },
        { t: 'detail', q: 'Khoản nào Minh phải tự trả thêm?', o: ['Tiền điện', 'Tiền nước', 'Tiền mạng'], a: 0, why: '水費包括，電費要自己付.' },
        { t: 'infer', q: 'Minh thấy thế nào khi biết không có thang máy?', o: ['Không ngại, coi như tập thể dục', 'Không thuê nữa', 'Đòi giảm giá'], a: 0, why: '沒關係，我正好需要運動.' }
      ]
    },
    {
      id: 'l-b1-b', level: 'B1', title: 'Gọi điện đặt bàn', kind: 'Điện thoại', speakers: { 店員: 'Nhân viên quán', 阮小姐: 'Linh' },
      lines: [
        ['店員', '您好，這裡是老地方火鍋店。', 'Xin chào, đây là quán lẩu Chỗ Cũ.'],
        ['阮小姐', '你好，我想訂星期六晚上七點的位子，六個人。', 'Chào bạn, tôi muốn đặt bàn 7 giờ tối thứ Bảy, sáu người.'],
        ['店員', '不好意思，七點已經客滿了。六點半或八點半可以嗎？', 'Xin lỗi chị, 7 giờ đã kín chỗ rồi. 6 rưỡi hoặc 8 rưỡi được không ạ?'],
        ['阮小姐', '六點半好了。', 'Vậy 6 rưỡi đi.'],
        ['店員', '六點半只剩下兩張三人桌，你們可能要分開坐。', '6 rưỡi chỉ còn hai bàn ba người, có thể anh chị phải ngồi tách ra.'],
        ['阮小姐', '那還是八點半吧，我們想坐在一起。', 'Thế thì 8 rưỡi vậy, chúng tôi muốn ngồi cùng nhau.'],
        ['店員', '好的。跟您確認一下：星期六晚上八點半，六位。位子只保留十分鐘，請準時到。', 'Vâng. Em xác nhận lại: 8 rưỡi tối thứ Bảy, sáu người. Bàn chỉ giữ mười phút, xin tới đúng giờ.'],
        ['阮小姐', '沒問題。那天是我朋友的生日，可以帶蛋糕嗎？', 'Không vấn đề. Hôm đó là sinh nhật bạn tôi, mang bánh kem được không?'],
        ['店員', '當然可以，我們還會送壽星一盤牛肉。', 'Dĩ nhiên là được, quán còn tặng người có sinh nhật một đĩa thịt bò.']
      ],
      questions: [
        { t: 'main', q: 'Cuối cùng họ đặt bàn lúc mấy giờ?', o: ['8 rưỡi', '6 rưỡi', '7 giờ'], a: 0, why: '那還是八點半吧: 還是…吧 = “thôi thì chọn…”.' },
        { t: 'detail', q: 'Vì sao không lấy bàn lúc 6 rưỡi?', o: ['Phải ngồi tách hai bàn', 'Quán chưa mở cửa', 'Giờ đó đã kín chỗ hoàn toàn'], a: 0, why: '六點半只剩下兩張三人桌，可能要分開坐.' },
        { t: 'infer', q: 'Nếu tới trễ 20 phút thì có thể thế nào?', o: ['Mất bàn', 'Bị phạt tiền', 'Không sao cả'], a: 0, why: '位子只保留十分鐘.' },
        { t: 'detail', q: 'Quán tặng gì cho người có sinh nhật?', o: ['Một đĩa thịt bò', 'Một bánh kem', 'Một ly trà sữa'], a: 0, why: '送壽星一盤牛肉. 壽星 là người có sinh nhật.' }
      ]
    },
    {
      id: 'l-b2-b', level: 'B2', title: 'Podcast: chuyện “不好意思”', kind: 'Podcast', speakers: { 主持人: 'Người dẫn chương trình', 來賓: 'Khách mời' },
      lines: [
        ['主持人', '今天我們來聊聊「不好意思」這句話。很多外國朋友說，他們一天可以聽到幾十次。', 'Hôm nay ta nói chuyện về câu “不好意思”. Nhiều bạn nước ngoài nói mỗi ngày họ nghe câu này vài chục lần.'],
        ['來賓', '對，剛來台灣的時候，我以為大家一直在道歉，後來才發現，這句話的用法其實很多。', 'Đúng, hồi mới tới Đài Loan tôi tưởng ai cũng xin lỗi suốt, về sau mới phát hiện câu này thật ra có rất nhiều cách dùng.'],
        ['主持人', '可以舉幾個例子嗎？', 'Bạn nêu vài ví dụ được không?'],
        ['來賓', '比如說，在捷運上要下車，說「不好意思，借過」，意思是請別人讓一讓；想叫服務生的時候說「不好意思」，是為了引起注意。', 'Ví dụ, muốn xuống tàu điện ngầm thì nói “不好意思，借過”, ý là nhờ người khác nhường lối; muốn gọi phục vụ thì nói “不好意思” để họ chú ý.'],
        ['主持人', '那真的做錯事的時候呢？', 'Thế khi làm sai thật thì sao?'],
        ['來賓', '如果只是小事，說「不好意思」就夠了；要是造成別人的損失，就應該說「對不起」，不然別人會覺得你不夠誠懇。', 'Nếu chỉ là chuyện nhỏ, nói “不好意思” là đủ; nếu gây thiệt hại cho người khác thì phải nói “對不起”, không thì người ta thấy bạn chưa đủ thành tâm.'],
        ['主持人', '所以重點不是字面上的意思，而是當時的情況。', 'Vậy điểm chính không phải nghĩa đen của chữ, mà là hoàn cảnh lúc đó.'],
        ['來賓', '沒錯。我現在一個人在家撞到桌子，都會跟桌子說「不好意思」。', 'Đúng thế. Bây giờ ở nhà một mình, lỡ va vào cái bàn, tôi cũng nói “不好意思” với nó.']
      ],
      questions: [
        { t: 'main', q: 'Ý chính của đoạn podcast là gì?', o: ['“不好意思” dùng được trong nhiều hoàn cảnh, không chỉ để xin lỗi', 'Người Đài Loan hay làm sai', 'Không nên nói “不好意思”'], a: 0, why: '這句話的用法其實很多.' },
        { t: 'detail', q: 'Lúc mới tới, khách mời hiểu lầm điều gì?', o: ['Tưởng mọi người liên tục xin lỗi', 'Tưởng câu này là lời chào', 'Tưởng câu này là lời từ chối'], a: 0, why: '我以為大家一直在道歉. 以為 = tưởng là (mà không phải).' },
        { t: 'detail', q: 'Khi nào nên nói “對不起”?', o: ['Khi gây thiệt hại cho người khác', 'Khi muốn xuống tàu', 'Khi gọi phục vụ'], a: 0, why: '要是造成別人的損失，就應該說「對不起」.' },
        { t: 'infer', q: 'Câu cuối cho thấy điều gì?', o: ['Khách mời đã quen miệng câu này', 'Khách mời thấy có lỗi với cái bàn', 'Khách mời không thích ở nhà'], a: 0, why: 'Nói đùa: quen tới mức xin lỗi cả đồ vật.' }
      ]
    }
  );
  window.READING.push(
    {
      id: 'r-a1-b', level: 'A1', genre: 'Thực đơn', title: 'Bảng giá quán trà sữa',
      paras: ['阿熊茶店', '珍珠奶茶：大杯六十元，中杯五十元', '檸檬綠茶：大杯五十元，中杯四十元', '甜度：全糖、半糖、微糖、無糖', '冰塊：正常冰、少冰、去冰、熱的', '今天買一送一！（只有珍珠奶茶）'],
      vi: ['Quán trà A Hùng', 'Trà sữa trân châu: ly lớn 60 đồng, ly vừa 50 đồng', 'Trà xanh chanh: ly lớn 50 đồng, ly vừa 40 đồng', 'Độ ngọt: đủ đường, nửa đường, ít đường, không đường', 'Đá: như thường, ít đá, bỏ đá, nóng', 'Hôm nay mua một tặng một! (chỉ trà sữa trân châu)'],
      questions: [
        { t: 'content', q: 'Một ly trà xanh chanh cỡ vừa giá bao nhiêu?', o: ['40 đồng', '50 đồng', '60 đồng'], a: 0, why: '檸檬綠茶：中杯四十元.' },
        { t: 'content', q: 'Không muốn đường thì chọn gì?', o: ['無糖', '半糖', '去冰'], a: 0, why: '無 = không có. 去冰 là bỏ đá.' },
        { t: 'content', q: 'Hôm nay mua món nào được tặng thêm một ly?', o: ['Trà sữa trân châu', 'Trà xanh chanh', 'Món nào cũng được'], a: 0, why: '買一送一 chỉ áp dụng cho 珍珠奶茶.' }
      ]
    },
    {
      id: 'r-a1-c', level: 'A1', genre: 'Biển báo', title: 'Biển báo quanh bạn',
      paras: ['一號出口：往公園', '小心！地上很滑', '廁所在二樓', '請排隊', '今天休息，明天早上十點開門', '這裡不可以停車'],
      vi: ['Cửa ra số 1: đi công viên', 'Cẩn thận! Sàn rất trơn', 'Nhà vệ sinh ở tầng hai', 'Xin xếp hàng', 'Hôm nay nghỉ, 10 giờ sáng mai mở cửa', 'Ở đây không được đỗ xe'],
      questions: [
        { t: 'content', q: 'Muốn đi vệ sinh thì lên tầng mấy?', o: ['Tầng hai', 'Tầng một', 'Tầng ba'], a: 0, why: '廁所在二樓.' },
        { t: 'content', q: 'Khi nào cửa hàng mở cửa lại?', o: ['10 giờ sáng mai', 'Chiều nay', 'Thứ Hai'], a: 0, why: '明天早上十點開門.' },
        { t: 'intent', q: 'Thấy biển “小心！地上很滑” thì nên làm gì?', o: ['Đi chậm kẻo trượt ngã', 'Xếp hàng', 'Tìm chỗ đỗ xe'], a: 0, why: '小心 = cẩn thận, 滑 = trơn.' }
      ]
    },
    {
      id: 'r-a1-d', level: 'A1', genre: 'Nhật ký', title: 'Nhật ký một con gấu lười',
      paras: ['一月九日，星期六，天氣很冷。', '今天我很晚起床，因為外面很冷。', '早上我喝了一杯熱豆漿。', '下午小美來我家，我們一起看電影。電影不好看，可是蛋糕很好吃。', '晚上我很累，九點就睡覺了。', '明天我想去公園運動。可是明天會下雨，太好了！'],
      vi: ['Ngày 9 tháng 1, thứ Bảy, trời rất lạnh.', 'Hôm nay tớ dậy rất muộn, vì ngoài trời lạnh lắm.', 'Buổi sáng tớ uống một ly sữa đậu nành nóng.', 'Buổi chiều Tiểu Mỹ tới nhà tớ, bọn tớ cùng xem phim. Phim không hay, nhưng bánh kem rất ngon.', 'Buổi tối tớ mệt lắm, mới 9 giờ đã đi ngủ.', 'Mai tớ muốn ra công viên tập thể dục. Nhưng mai trời sẽ mưa, tốt quá!'],
      questions: [
        { t: 'content', q: 'Vì sao A Hùng dậy muộn?', o: ['Vì trời lạnh', 'Vì xem phim khuya', 'Vì bị ốm'], a: 0, why: '因為外面很冷.' },
        { t: 'content', q: 'Buổi chiều, điều gì làm A Hùng hài lòng?', o: ['Bánh kem', 'Bộ phim', 'Trời nắng'], a: 0, why: '電影不好看，可是蛋糕很好吃.' },
        { t: 'nuance', q: 'Vì sao cuối cùng A Hùng viết “太好了！”?', o: ['Trời mưa thì khỏi phải tập', 'Thích tập dưới mưa', 'Được đi xem phim'], a: 0, why: 'Muốn đi tập nhưng mưa thì có cớ ở nhà: gấu lười mà.' }
      ]
    },
    {
      id: 'r-a2-b', level: 'A2', genre: 'Tin nhắn', title: 'Hàng đã tới cửa hàng tiện lợi',
      paras: ['您好，您的包裹已經送到「全友便利商店中山店」了。', '請在十二月三十日晚上十二點以前來拿。', '來拿的時候，請告訴店員您的名字和電話號碼的最後三個數字，也要帶證件。', '請付四百五十元。', '如果時間過了還沒有來拿，包裹會退回去給賣家。'],
      vi: ['Xin chào, gói hàng của bạn đã được đưa tới “Cửa hàng tiện lợi Toàn Hữu, chi nhánh Trung Sơn”.', 'Xin tới lấy trước 12 giờ đêm ngày 30 tháng 12.', 'Khi tới lấy, xin cho nhân viên biết tên và ba số cuối điện thoại của bạn, nhớ mang giấy tờ.', 'Xin trả 450 đồng.', 'Nếu quá hạn mà chưa tới lấy, gói hàng sẽ được trả lại người bán.'],
      questions: [
        { t: 'content', q: 'Gói hàng đang ở đâu?', o: ['Cửa hàng tiện lợi', 'Bưu điện', 'Nhà người bán'], a: 0, why: '已經送到便利商店了. Lấy hàng mua mạng ở cửa hàng tiện lợi (超商取貨) rất phổ biến ở Đài Loan.' },
        { t: 'content', q: 'Khi lấy hàng cần nói gì với nhân viên?', o: ['Tên và ba số cuối điện thoại', 'Địa chỉ nhà', 'Mật khẩu tài khoản'], a: 0, why: '您的名字和電話號碼的最後三個數字.' },
        { t: 'content', q: 'Nếu quá hạn chưa tới lấy thì sao?', o: ['Hàng bị trả lại người bán', 'Hàng được giao tới nhà', 'Phải trả thêm tiền'], a: 0, why: '包裹會退回去給賣家.' }
      ]
    },
    {
      id: 'r-a2-c', level: 'A2', genre: 'Dự báo thời tiết', title: 'Cuối tuần này mặc gì?',
      paras: ['這個週末北部會變冷，台北白天大概十六度，晚上只有十二度。', '星期六整天都可能下雨，出門的時候要記得帶雨傘。', '星期天早上雨比較小，下午太陽就出來了。', '中部和南部的天氣比較好，白天有二十五度，很適合去海邊或爬山。', '早上和晚上比較冷，請多穿一件衣服。'],
      vi: ['Cuối tuần này miền Bắc trở lạnh, Đài Bắc ban ngày khoảng 16 độ, ban đêm chỉ còn 12 độ.', 'Thứ Bảy có thể mưa cả ngày, ra ngoài nhớ mang ô.', 'Sáng Chủ nhật mưa nhỏ hơn, buổi chiều thì trời nắng.', 'Miền Trung và miền Nam thời tiết đẹp hơn, ban ngày 25 độ, rất hợp đi biển hoặc leo núi.', 'Sáng sớm và buổi tối lạnh hơn, xin mặc thêm một chiếc áo.'],
      questions: [
        { t: 'content', q: 'Thứ Bảy ở Đài Bắc nên mang gì?', o: ['Ô', 'Kính râm', 'Đồ bơi'], a: 0, why: '星期六整天都可能下雨，要記得帶雨傘.' },
        { t: 'content', q: 'Muốn đi biển cuối tuần này thì nên tới đâu?', o: ['Miền Trung hoặc miền Nam', 'Miền Bắc', 'Đâu cũng được'], a: 0, why: '中部和南部的天氣比較好，很適合去海邊.' },
        { t: 'content', q: 'Khi nào miền Bắc bắt đầu có nắng?', o: ['Chiều Chủ nhật', 'Sáng thứ Bảy', 'Tối thứ Bảy'], a: 0, why: '星期天下午太陽就出來了.' }
      ]
    },
    {
      id: 'r-a2-d', level: 'A2', genre: 'Giấy nhắn', title: 'Vụ mất trộm bánh flan',
      paras: ['給吃了我布丁的人：冰箱裡的布丁是我的，上面寫了我的名字。這已經是第三次了！小陳', '小陳：對不起，布丁是我吃的。我以為「小陳」是布丁的名字。阿熊', '阿熊：沒關係，你請我喝一杯奶茶就好。小陳', '小陳：奶茶放在冰箱裡了。阿熊', '阿熊：冰箱裡只有一個空杯子。小陳', '小陳：我以為那杯奶茶叫「阿熊」。阿熊'],
      vi: ['Gửi người đã ăn bánh flan của tôi: bánh flan trong tủ lạnh là của tôi, trên đó có ghi tên tôi. Đây đã là lần thứ ba rồi! Tiểu Trần', 'Tiểu Trần: xin lỗi, bánh là tớ ăn. Tớ tưởng “Tiểu Trần” là tên cái bánh. A Hùng', 'A Hùng: không sao, cậu mời tớ một ly trà sữa là được. Tiểu Trần', 'Tiểu Trần: trà sữa để trong tủ lạnh rồi nhé. A Hùng', 'A Hùng: trong tủ lạnh chỉ có một cái ly rỗng. Tiểu Trần', 'Tiểu Trần: tớ tưởng ly trà sữa đó tên là “A Hùng”. A Hùng'],
      questions: [
        { t: 'content', q: 'Tiểu Trần mất bánh mấy lần rồi?', o: ['Ba lần', 'Một lần', 'Hai lần'], a: 0, why: '這已經是第三次了.' },
        { t: 'intent', q: 'A Hùng lấy cớ gì để ăn bánh?', o: ['Tưởng tên người là tên bánh', 'Tưởng bánh sắp hỏng', 'Không nhìn thấy chữ'], a: 0, why: '我以為「小陳」是布丁的名字.' },
        { t: 'nuance', q: 'Ai đã uống ly trà sữa?', o: ['A Hùng', 'Tiểu Trần', 'Người khác'], a: 0, why: '我以為那杯奶茶叫「阿熊」: thấy tên mình nên uống luôn.' }
      ]
    },
    {
      id: 'r-b1-b', level: 'B1', genre: 'Đánh giá trên mạng', title: 'Năm sao và một sao',
      paras: ['阿蘭（五顆星）：牛肉麵的湯很香，肉也很軟。雖然要排隊半個小時，但是真的值得。老闆很親切，還送了我一盤小菜。', '阿俊（三顆星）：麵不錯，可是店裡太吵了，而且冷氣不夠強。如果想跟朋友聊天，可能不太適合。', '阿熊（一顆星）：我吃了三碗，老闆說要付三碗的錢。', '老闆回覆：阿熊先生您好，我們目前沒有「吃三碗付一碗」的活動。謝謝您的支持，歡迎再來。'],
      vi: ['A Lan (5 sao): Nước dùng mì bò rất thơm, thịt cũng mềm. Tuy phải xếp hàng nửa tiếng nhưng rất đáng. Ông chủ thân thiện, còn tặng tôi một đĩa đồ ăn kèm.', 'A Tuấn (3 sao): Mì cũng được, nhưng trong quán ồn quá, máy lạnh lại không đủ mát. Muốn trò chuyện với bạn bè thì có lẽ không hợp lắm.', 'A Hùng (1 sao): Tôi ăn ba tô, ông chủ bảo phải trả tiền ba tô.', 'Chủ quán trả lời: Chào anh A Hùng, hiện quán chưa có chương trình “ăn ba tô trả tiền một tô”. Cảm ơn anh ủng hộ, mời anh lại ghé.'],
      questions: [
        { t: 'content', q: 'A Tuấn chê điều gì?', o: ['Quán ồn và máy lạnh yếu', 'Mì dở', 'Ông chủ khó chịu'], a: 0, why: '店裡太吵了，而且冷氣不夠強. Mì thì 不錯.' },
        { t: 'content', q: 'Vì sao A Lan vẫn cho 5 sao dù phải đợi lâu?', o: ['Món ngon, chủ quán thân thiện', 'Được giảm giá', 'Không phải trả tiền'], a: 0, why: '雖然…但是真的值得. 值得 = đáng.' },
        { t: 'intent', q: 'Vì sao A Hùng chỉ cho 1 sao?', o: ['Không muốn trả tiền cả ba tô', 'Mì bị nguội', 'Phải xếp hàng'], a: 0, why: '我吃了三碗，老闆說要付三碗的錢: một lời chê vô lý.' },
        { t: 'nuance', q: 'Chủ quán trả lời với giọng thế nào?', o: ['Lịch sự mà hài hước', 'Tức giận', 'Xin lỗi và hứa trả lại tiền'], a: 0, why: 'Vẫn 謝謝您的支持, nhưng khéo nhắc rằng không có chuyện ăn ba trả một.' }
      ]
    },
    {
      id: 'r-b2-b', level: 'B2', genre: 'Bài viết đời sống', title: 'Tiếng nhạc của xe rác',
      paras: ['傍晚，街上傳來貝多芬的《給愛麗絲》。剛來台灣的人可能會以為是冰淇淋車，但是走到巷口一看，來的其實是垃圾車。', '為了讓街道更乾淨，台灣許多城市推行「垃圾不落地」：居民不能把垃圾放在路邊，必須等垃圾車來了，親手把垃圾丟上車。音樂的作用，就是提醒大家下樓。', '在台北，一般垃圾還要裝進專用垃圾袋，袋子的價錢已經包括處理費；資源回收則不用付錢。因此，垃圾越少的家庭，花的錢就越少，大家也更願意分類。', '有趣的是，倒垃圾也成了鄰居聊天的時間。有人笑著說：「我認識的鄰居，都是倒垃圾的時候認識的。」'],
      vi: ['Chiều tối, ngoài phố vang lên bản “Thư gửi Elise” của Beethoven. Người mới tới Đài Loan có thể tưởng là xe kem, nhưng ra đầu ngõ xem thì hóa ra là xe rác.', 'Để đường phố sạch hơn, nhiều thành phố ở Đài Loan thực hiện “rác không chạm đất”: người dân không được để rác bên đường, phải đợi xe rác tới rồi tự tay bỏ rác lên xe. Tiếng nhạc là để nhắc mọi người xuống lầu.', 'Ở Đài Bắc, rác thường còn phải bỏ vào túi rác chuyên dụng, giá túi đã gồm phí xử lý; còn đồ tái chế thì không mất tiền. Vì vậy nhà nào càng ít rác thì càng tốn ít tiền, mọi người cũng sẵn lòng phân loại hơn.', 'Điều thú vị là lúc đi đổ rác cũng trở thành giờ hàng xóm trò chuyện. Có người cười nói: “Những người hàng xóm tôi quen, đều là quen lúc đi đổ rác.”'],
      questions: [
        { t: 'content', q: 'Bài viết chủ yếu nói về điều gì?', o: ['Cách đổ rác ở Đài Loan và lợi ích của nó', 'Âm nhạc của Beethoven', 'Xe bán kem'], a: 0, why: 'Đoạn 2 và 3 giải thích “垃圾不落地” và túi rác tính phí.' },
        { t: 'content', q: 'Xe rác phát nhạc để làm gì?', o: ['Nhắc người dân mang rác xuống', 'Quảng cáo kem', 'Giúp tài xế đỡ buồn ngủ'], a: 0, why: '音樂的作用，就是提醒大家下樓.' },
        { t: 'content', q: 'Vì sao người Đài Bắc chịu khó phân loại rác?', o: ['Rác càng ít càng đỡ tốn tiền mua túi', 'Được thưởng tiền', 'Vì thích nghe nhạc'], a: 0, why: '垃圾越少的家庭，花的錢就越少 vì đồ tái chế không mất phí.' },
        { t: 'nuance', q: 'Câu nói cuối bài có ý gì?', o: ['Đổ rác là dịp hiếm hoi hàng xóm gặp nhau', 'Hàng xóm hay cãi nhau vì rác', 'Người nói không thích hàng xóm'], a: 0, why: 'Nói vui: bình thường ai cũng bận, chỉ gặp nhau khi đi đổ rác.' }
      ]
    }
  );
  // Hình đi kèm trong danh sách bài
  const P = { 'l-b2-c': '🌧️', 'l-c1-b': '🎧', 'l-c2-b': '💻', 'l-a1': '💼', 'l-a1-b': '🥚', 'l-a1-c': '🐱', 'l-a1-d': '🚕', 'l-a2': '🏮', 'l-a2-b': '🤒', 'l-a2-c': '🚄', 'l-a2-d': '🏠', 'l-b1': '📧', 'l-b1-b': '🍽️', 'l-b2': '🌀', 'l-b2-b': '🎧', 'l-c1': '👥', 'l-c2': '💡', 'l-pe1': 'c:scope', 'l-pe2': '📦',
    'r-b2-e': '💳', 'r-b2-f': '🍴', 'r-c6': '😴', 'r-c7': '📧', 'r-c8': '📖', 'r-c9': '👵', 'r-a1': '🍜', 'r-a1-b': '🧋', 'r-a1-c': '🚻', 'r-a1-d': '😴', 'r-a2': '📧', 'r-a2-b': '📦', 'r-a2-c': '🌤️', 'r-a2-d': '📝', 'r-b1': '🛵', 'r-b1-b': '🍴', 'r-b2': 'c:solar', 'r-b2-b': '🧹', 'r-c1': '💻', 'r-c2': 'c:pcb', 'r-c3': '🛵', 'r-c4': '🏮', 'r-c5': '🏫', 'r-pe1': '🛡️', 'r-pe2': '📄', 'r-pe3': '📈' };
  window.LISTENING.concat(window.READING).forEach(x => { x.pic = P[x.id] || ''; });
})();

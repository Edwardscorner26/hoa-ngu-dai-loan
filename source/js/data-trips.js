/* Phiêu lưu cùng 阿熊: mỗi chuyến là một tình huống sống ở Đài Loan.
   Các kiểu đoạn trong s:
   ['t', lời kể]                                     ['n' | 'b', chữ Hoa, nghĩa, vẻ mặt?]   n: nhân vật nói, b: 阿熊 nói
   ['q', đề bài, [đúng 1/0, câu, nghĩa, đáp lại, nghĩa đáp lại, ai đáp?], …]   chọn câu nói; câu sai có phản ứng vui rồi chọn lại
   ['h', câu nghe, câu hỏi, đáp án đúng, sai, sai, nghĩa cả câu]    nghe rồi mới hiện chữ
   ['o', nghĩa cần nói, 'các mảnh cách nhau bằng dấu cách', dấu cuối?, cách xếp khác cũng đúng?]
   ['p', đề bài, từ đúng, từ sai, từ sai]             chạm hình
   ['f', chuyện nên biết]
   words: từ đưa vào thẻ ôn; say: câu mang về dùng ngay. */
window.TRIPS = [
  { id: 'boba', zh: '飲料店', py: 'yǐn liào diàn', place: 'Quầy trà sữa', t: 'Ly trà sữa đầu tiên', lv: '0', scene: 'boba', npc: 'clerk', goal: 'Chào hỏi, gọi một ly trà sữa, cảm ơn.',
    s: [
      ['t', 'Bạn vừa tới Đài Loan. Trời nóng 35 độ. Gấu đen 阿熊 kéo bạn tới quầy trà sữa, cô nhân viên cười với bạn.'],
      ['n', '你好！', 'Xin chào!', 'happy'],
      ['q', 'Chào lại cô ấy nào.', [1, '你好！', 'Xin chào!', '歡迎光臨！', 'Hoan nghênh quý khách!'], [0, '再見！', 'Tạm biệt!', '咦？你要走了嗎？', 'Ơ? Bạn đi luôn à?']],
      ['n', '你要喝什麼？', 'Bạn muốn uống gì?'],
      ['p', 'Chạm vào trà sữa trân châu: 珍珠奶茶', '珍珠奶茶', '咖啡', '豆漿'],
      ['o', 'Tôi muốn một ly trà sữa trân châu.', '我要 一杯 珍珠奶茶'],
      ['h', '一杯六十塊。', 'Ly trà bao nhiêu tiền?', '60 đồng', '16 đồng', '600 đồng', 'Một ly sáu mươi đồng.'],
      ['q', 'Trà sữa đây rồi! Nói gì với cô ấy?', [1, '謝謝！', 'Cảm ơn!', '不客氣！', 'Không có gì!'], [0, '對不起！', 'Xin lỗi!', '啊？為什麼對不起？', 'Hả? Sao lại xin lỗi?']]
    ], words: ['你好', '謝謝', '要', '喝', '什麼', '珍珠奶茶'], say: [['我要一杯珍珠奶茶。', 'Tôi muốn một ly trà sữa trân châu.'], ['謝謝！', 'Cảm ơn!']] },

  { id: 'taipei', zh: '台北', py: 'tái běi', place: 'Đài Bắc', t: 'Thẻ tàu và ly trà sữa', lv: 'A1', scene: 'taipei', npc: 'staff', goal: 'Mua thẻ, nạp tiền, hỏi sân ga.',
    s: [
      ['t', '阿熊 ôm ly trà sữa chạy vào ga tàu điện ngầm Đài Bắc. Hôm nay hai bạn muốn đi Đạm Thủy.'],
      ['b', '不好意思，我要買悠遊卡。', 'Xin lỗi cho hỏi, tôi muốn mua thẻ EasyCard.'],
      ['h', '好，一張一百塊。', 'Một thẻ giá bao nhiêu?', '100 đồng', '10 đồng', '1.000 đồng', 'Được, một thẻ một trăm đồng.'],
      ['o', 'Tôi muốn nạp hai trăm đồng.', '我 要 加值 兩百塊'],
      ['q', 'Hỏi đường ra sân ga đi Đạm Thủy.', [1, '請問，往淡水的月台在哪裡？', 'Xin hỏi, sân ga đi Đạm Thủy ở đâu?', '跟著紅色的指標走。', 'Đi theo biển chỉ dẫn màu đỏ.'], [0, '請問，淡水多少錢？', 'Xin hỏi, Đạm Thủy bao nhiêu tiền?', '淡水是一個地方，不賣喔！', 'Đạm Thủy là một nơi, không bán đâu nhé!'], [0, '請問，淡水好喝嗎？', 'Xin hỏi, Đạm Thủy uống ngon không?', '哈哈，淡水不是飲料！', 'Ha ha, Đạm Thủy đâu phải đồ uống!']],
      ['n', '等一下！捷運裡不可以喝飲料喔。', 'Khoan đã! Trong tàu điện không được uống nước đâu nhé.', 'sad'],
      ['q', '阿熊 nhìn ly trà sữa, buồn thiu. Nói gì với anh nhân viên?', [1, '對不起，我不知道。', 'Xin lỗi, tôi không biết.', '沒關係，喝完再進來就好。', 'Không sao, uống xong rồi vào là được.'], [0, '你要喝嗎？', 'Anh uống không?', '謝謝，可是我在上班。', 'Cảm ơn, nhưng tôi đang làm việc.']],
      ['f', 'Qua cửa soát vé tàu điện ngầm Đài Bắc là không được ăn uống, kể cả nước lọc và kẹo cao su. Mức phạt từ 1.500 đến 7.500 đồng Đài tệ.'],
      ['b', '好，我現在喝完！', 'Được, tôi uống hết ngay đây!', 'yay'],
      ['h', '慢慢喝，下一班車三分鐘後到。', 'Bao lâu nữa có tàu?', '3 phút', '13 phút', '30 phút', 'Uống từ từ thôi, chuyến sau ba phút nữa tới.']
    ], words: ['悠遊卡', '加值', '捷運', '月台', '請問', '哪裡', '不可以', '飲料'], say: [['請問，往淡水的月台在哪裡？', 'Xin hỏi, sân ga đi Đạm Thủy ở đâu?'], ['對不起，我不知道。', 'Xin lỗi, tôi không biết.']] },

  { id: 'tamsui', zh: '淡水', py: 'dàn shuǐ', place: 'Đạm Thủy', t: 'Hoàng hôn và món 阿給', lv: 'A1', scene: 'tamsui', npc: 'uncle', goal: 'Gọi món ở quán vỉa hè, nhờ chụp ảnh.',
    s: [
      ['t', 'Phố cổ Đạm Thủy thơm lừng. Bác bán hàng đang múc 阿給: đậu phụ rán nhồi miến, rưới sốt cay ngọt.'],
      ['n', '來喔！阿給、魚丸湯！', 'Vào đây! A-gei, canh cá viên đây!', 'happy'],
      ['b', '阿給是什麼？', 'A-gei là gì vậy ạ?'],
      ['n', '豆腐裡面有冬粉，很好吃！', 'Đậu phụ bên trong có miến, ngon lắm!'],
      ['o', 'Tôi muốn một phần a-gei và một bát canh cá viên.', '我要 一份阿給 和 一碗魚丸湯', '。', '我要 一碗魚丸湯 和 一份阿給'],
      ['n', '內用還是外帶？', 'Ăn tại đây hay mang đi?'],
      ['q', 'Hai bạn muốn ngồi lại ngắm sông.', [1, '內用，謝謝。', 'Ăn tại đây, cảm ơn.', '好，這邊坐！', 'Được, ngồi đây nhé!'], [0, '不用，謝謝。', 'Không cần, cảm ơn.', '不用？你的肚子在叫耶！', 'Không cần? Bụng cậu đang kêu kìa!']],
      ['n', '要不要加辣？', 'Có cho cay không?'],
      ['q', '阿熊 không ăn được cay.', [1, '不要辣，謝謝。', 'Không cay, cảm ơn.', '好，不辣。', 'Được, không cay.'], [0, '大辣！', 'Cay nhiều!', '好辣！我的嘴巴在噴火！', 'Cay quá! Mồm tớ đang phun lửa!', 'b']],
      ['h', '一共一百零五塊。', 'Tổng cộng bao nhiêu tiền?', '105 đồng', '150 đồng', '15 đồng', 'Tổng cộng một trăm lẻ năm đồng.'],
      ['f', '一百零五 là 105, còn 一百五 lại là 150. Nghe kỹ có chữ 零 (líng, số không) hay không nhé.'],
      ['b', '你看，夕陽好漂亮！', 'Nhìn kìa, hoàng hôn đẹp quá!', 'yay'],
      ['q', 'Nhờ bác chụp giúp một tấm ảnh.', [1, '可以幫我們拍照嗎？', 'Bác chụp ảnh giúp chúng cháu được không?', '可以啊！一、二、三，笑一個！', 'Được chứ! Một, hai, ba, cười nào!'], [0, '可以把你的手機給我嗎？', 'Bác đưa điện thoại của bác cho cháu được không?', '啊？這是我的手機耶！', 'Hả? Đây là điện thoại của tôi mà!']]
    ], words: ['內用', '外帶', '辣', '一共', '豆腐', '湯', '拍照', '漂亮'], say: [['內用，謝謝。', 'Ăn tại đây, cảm ơn.'], ['可以幫我們拍照嗎？', 'Chụp ảnh giúp chúng tôi được không?']] },

  { id: 'jiufen', zh: '九份', py: 'jiǔ fèn', place: 'Cửu Phần', t: 'Mưa và ấm trà của bà', lv: 'A1', scene: 'jiufen', npc: 'granny', goal: 'Nói về thời tiết, gọi trà nóng, hỏi giá.',
    s: [
      ['t', 'Cửu Phần hay mưa bất chợt. 阿熊 quên mang ô, ướt như chuột lột.'],
      ['n', '哎呀，你們都濕了！快進來！', 'Ôi trời, các cháu ướt hết rồi! Mau vào đây!', 'sad'],
      ['b', '謝謝阿嬤！我沒有帶雨傘。', 'Cảm ơn bà! Cháu không mang ô.'],
      ['n', '你們要喝熱的還是冰的？', 'Các cháu uống nóng hay lạnh?'],
      ['q', 'Hai bạn đang lạnh run.', [1, '熱的，謝謝。', 'Nóng ạ, cảm ơn bà.', '好，熱茶馬上來。', 'Được, trà nóng có ngay.'], [0, '冰的！', 'Lạnh ạ!', '下雨天喝冰的？會感冒喔！', 'Trời mưa mà uống lạnh? Cảm đấy!']],
      ['h', '小心，茶很燙。', 'Bà dặn gì?', 'Trà nóng bỏng, cẩn thận', 'Trà này rất đắng', 'Trà hết rồi', 'Cẩn thận, trà nóng bỏng đấy.'],
      ['o', 'Ly trà này thơm quá!', '這杯茶 好 香', '！'],
      ['n', '這是台灣的烏龍茶，在山上種的。', 'Đây là trà ô long Đài Loan, trồng trên núi.', 'happy'],
      ['q', 'Hỏi bà ấm trà bao nhiêu tiền.', [1, '請問，這壺茶多少錢？', 'Xin hỏi, ấm trà này bao nhiêu tiền ạ?', '今天下雨，算你們便宜一點。', 'Hôm nay trời mưa, bà tính rẻ cho.'], [0, '請問，阿嬤幾歲？', 'Xin hỏi, bà mấy tuổi ạ?', '呵呵，阿嬤十八歲啦！', 'Hê hê, bà mười tám tuổi thôi!'], [0, '請問，這壺茶幾點？', 'Xin hỏi, ấm trà này mấy giờ ạ?', '茶沒有幾點，只有很好喝！', 'Trà không có mấy giờ, chỉ có ngon thôi!']],
      ['f', 'Chuyện kể rằng xưa làng này chỉ có chín hộ, mỗi lần gửi mua hàng đều đặt “chín phần”, nên mới có tên 九份.'],
      ['b', '雨停了！你看，燈籠亮了！', 'Mưa tạnh rồi! Nhìn kìa, đèn lồng sáng rồi!', 'yay'],
      ['q', 'Chào bà ra về.', [1, '謝謝阿嬤，我們下次再來！', 'Cảm ơn bà, lần sau chúng cháu lại đến!', '好，慢走喔！', 'Ừ, đi cẩn thận nhé!'], [0, '阿嬤晚安，我要睡覺了。', 'Bà ngủ ngon, cháu đi ngủ đây.', '這裡是茶館，不是旅館喔！', 'Đây là quán trà, không phải nhà nghỉ đâu!']]
    ], words: ['下雨', '雨傘', '熱', '冰', '香', '烏龍茶', '便宜', '多少錢'], say: [['我沒有帶雨傘。', 'Tôi không mang ô.'], ['請問，這個多少錢？', 'Xin hỏi, cái này bao nhiêu tiền?']] },

  { id: 'pingxi', zh: '平溪', py: 'píng xī', place: 'Bình Khê', t: 'Điều ước bay lên trời', lv: 'A1', scene: 'pingxi', npc: 'seller', goal: 'Chọn màu, viết lời chúc, nói điều mong ước.',
    s: [
      ['t', 'Dọc đường ray Bình Khê, ai cũng viết điều ước lên đèn trời rồi thả cho bay.'],
      ['n', '要放天燈嗎？一個兩百塊。', 'Thả đèn trời không? Một cái hai trăm.'],
      ['b', '不同的顏色有什麼意思？', 'Các màu khác nhau có ý nghĩa gì ạ?'],
      ['n', '紅色是平安健康，黃色是賺大錢。', 'Màu đỏ là bình an khỏe mạnh, màu vàng là kiếm nhiều tiền.'],
      ['h', '黃色是賺大錢。', 'Đèn màu vàng để cầu gì?', 'Kiếm nhiều tiền', 'Thi đỗ', 'Gặp người yêu', 'Màu vàng là kiếm nhiều tiền.'],
      ['o', 'Tôi muốn cái màu đỏ.', '我 想要 紅色的'],
      ['n', '好，在上面寫你的願望。', 'Được, viết điều ước của bạn lên đi.'],
      ['q', 'Bạn muốn chúc cả nhà khỏe mạnh.', [1, '祝全家身體健康！', 'Chúc cả nhà khỏe mạnh!', '好棒的願望！', 'Điều ước hay quá!'], [0, '祝全家生日快樂！', 'Chúc cả nhà sinh nhật vui vẻ!', '全家今天都生日嗎？好巧喔！', 'Cả nhà đều sinh nhật hôm nay à? Trùng hợp ghê!'], [0, '全家有賣天燈嗎？', 'FamilyMart có bán đèn trời không?', '全家便利商店沒有賣，我這裡才有！', 'FamilyMart không bán đâu, chỗ tôi mới có!']],
      ['f', '全家 vừa là “cả nhà”, vừa là tên tiếng Hoa của cửa hàng FamilyMart ở Đài Loan.'],
      ['b', '我寫：希望每天都有珍珠奶茶！', 'Tớ viết: mong ngày nào cũng có trà sữa!', 'yay'],
      ['n', '哈哈！準備好了嗎？一、二、三，放手！', 'Ha ha! Sẵn sàng chưa? Một, hai, ba, thả!', 'happy'],
      ['q', 'Đèn bay lên cao tít. Bạn reo:', [1, '飛得好高喔！', 'Bay cao quá!', '你們的願望會成真的！', 'Điều ước của các bạn sẽ thành thật!'], [0, '飛得好貴喔！', 'Bay đắt quá!', '不貴不貴，才兩百塊！', 'Không đắt không đắt, có hai trăm thôi mà!']]
    ], words: ['天燈', '顏色', '紅色', '黃色', '願望', '健康', '平安', '希望'], say: [['祝你身體健康！', 'Chúc bạn khỏe mạnh!'], ['我想要紅色的。', 'Tôi muốn cái màu đỏ.']] },

  { id: 'hualien', zh: '花蓮', py: 'huā lián', place: 'Hoa Liên', t: 'Nhận phòng khách sạn', lv: 'A2', scene: 'hualien', npc: 'host', goal: 'Nhận phòng, hỏi bữa sáng, báo phòng lạnh.',
    s: [
      ['t', 'Hai bạn tới khách sạn ở Hoa Liên. Ngoài cửa sổ là hẻm núi đá cẩm thạch.'],
      ['n', '您好，請問有訂房嗎？', 'Chào quý khách, quý khách đã đặt phòng chưa ạ?'],
      ['o', 'Có, tôi họ Nguyễn.', '有， 我姓 阮'],
      ['h', '好的，兩位，住兩個晚上，對嗎？', 'Bạn đặt mấy đêm?', 'Hai đêm', 'Mười đêm', 'Một đêm', 'Vâng, hai người, ở hai đêm, đúng không ạ?'],
      ['n', '麻煩給我看一下護照。', 'Phiền quý khách cho tôi xem hộ chiếu.'],
      ['q', 'Đưa hộ chiếu cho lễ tân.', [1, '這是我的護照。', 'Đây là hộ chiếu của tôi.', '謝謝，請等一下。', 'Cảm ơn, xin chờ một chút.'], [0, '這是我的奶茶。', 'Đây là trà sữa của tôi.', '看起來很好喝，可是我要看護照。', 'Trông ngon đấy ạ, nhưng tôi cần xem hộ chiếu.']],
      ['q', 'Hỏi mấy giờ có bữa sáng.', [1, '請問，早餐幾點開始？', 'Xin hỏi, bữa sáng bắt đầu lúc mấy giờ?', '早上七點到十點。', 'Từ bảy giờ đến mười giờ sáng.'], [0, '請問，早餐是哪一年？', 'Xin hỏi, bữa sáng là năm nào?', '明天就有了，不用等那麼久。', 'Mai là có rồi, không phải chờ lâu thế đâu ạ.']],
      ['h', '餐廳在一樓，電梯在那邊。', 'Nhà ăn ở đâu?', 'Tầng 1', 'Tầng 7', 'Tầng 10', 'Nhà ăn ở tầng một, thang máy ở đằng kia.'],
      ['b', '請問，網路的密碼是什麼？', 'Xin hỏi, mật khẩu mạng là gì ạ?'],
      ['n', '密碼是八個八。', 'Mật khẩu là tám số tám.', 'happy'],
      ['f', 'Số tám 八 (bā) nghe gần giống 發 (fā, phát tài) nên ai cũng thích. Số bốn 四 (sì) nghe giống 死 (sǐ, chết), nhiều khách sạn và bệnh viện không có tầng 4.'],
      ['q', 'Phòng lạnh như tủ đá. Gọi cho lễ tân:', [1, '不好意思，冷氣太冷了。', 'Xin lỗi, điều hòa lạnh quá.', '好的，我馬上請人去看。', 'Vâng, tôi cho người lên xem ngay.'], [0, '不好意思，我太帥了。', 'Xin lỗi, tôi đẹp trai quá.', '呃，這個我沒辦法處理。', 'Ờ, cái này tôi không xử lý được ạ.']]
    ], words: ['訂房', '護照', '早餐', '密碼', '冷氣', '電梯', '住', '馬上'], say: [['請問，早餐幾點開始？', 'Xin hỏi, bữa sáng bắt đầu lúc mấy giờ?'], ['不好意思，冷氣太冷了。', 'Xin lỗi, điều hòa lạnh quá.']] },

  { id: 'taitung', zh: '台東', py: 'tái dōng', place: 'Đài Đông', t: 'Bay bằng khinh khí cầu', lv: 'A2', scene: 'taitung', npc: 'pilot', goal: 'Nói số người, nói mình sợ gì, khen cảnh đẹp.',
    s: [
      ['t', 'Năm giờ sáng trên cao nguyên Lộc Dã. Những quả khinh khí cầu từ từ phồng lên giữa đồng cỏ.'],
      ['n', '早安！你們幾位？', 'Chào buổi sáng! Các bạn mấy người?', 'happy'],
      ['o', 'Chúng tôi có hai người.', '我們 有 兩個人'],
      ['n', '你會怕高嗎？', 'Bạn có sợ độ cao không?'],
      ['q', 'Nói thật: hơi sợ một chút.', [1, '有一點怕。', 'Hơi sợ một chút.', '沒問題，我會飛得很慢。', 'Không sao, tôi sẽ bay thật chậm.'], [0, '我怕冷。', 'Tôi sợ lạnh.', '上面有火，不會冷啦！', 'Ở trên có lửa, không lạnh đâu!'], [0, '我很高。', 'Tôi rất cao.', '我不是問你多高啦！', 'Tôi đâu có hỏi bạn cao bao nhiêu!']],
      ['h', '火很熱，請小心！', 'Anh phi công nhắc gì?', 'Lửa nóng, cẩn thận', 'Gió to, giữ mũ', 'Đừng nói chuyện', 'Lửa rất nóng, xin cẩn thận!'],
      ['b', '哇！我們在飛耶！', 'Oa! Chúng mình đang bay này!', 'yay'],
      ['n', '那邊是山，這邊是海。', 'Bên kia là núi, bên này là biển.'],
      ['q', 'Cảnh đẹp như tranh. Khen một câu:', [1, '風景好美，好像在做夢！', 'Cảnh đẹp quá, như đang mơ!', '我每天看，還是覺得很美。', 'Ngày nào tôi cũng ngắm mà vẫn thấy đẹp.'], [0, '風景好好吃！', 'Phong cảnh ngon quá!', '你是不是餓了？', 'Có phải bạn đói rồi không?']],
      ['h', '風變大了，我們要下去了。', 'Vì sao phải xuống?', 'Vì gió to hơn', 'Vì trời tối', 'Vì hết giờ', 'Gió to lên rồi, chúng ta phải xuống thôi.'],
      ['f', 'Mỗi mùa hè, Lộc Dã (鹿野 Lùyě) ở Đài Đông có lễ hội khinh khí cầu quốc tế. Gió to là hủy bay, nên phải dậy thật sớm lúc trời lặng.'],
      ['q', 'Xuống tới đất an toàn!', [1, '太好玩了，我還想再飛一次！', 'Vui quá, tôi còn muốn bay lần nữa!', '歡迎你們再來！', 'Hoan nghênh các bạn quay lại!'], [0, '太好吃了，我還想再吃一次！', 'Ngon quá, tôi còn muốn ăn lần nữa!', '熱氣球不能吃啦！', 'Khinh khí cầu không ăn được đâu!']]
    ], words: ['怕', '飛', '風景', '山', '海', '風', '小心', '好玩'], say: [['我有一點怕。', 'Tôi hơi sợ một chút.'], ['風景好美！', 'Phong cảnh đẹp quá!']] },

  { id: 'sunmoon', zh: '日月潭', py: 'rì yuè tán', place: 'Hồ Nhật Nguyệt', t: 'Một vòng quanh hồ', lv: 'A2', scene: 'sunmoon', npc: 'captain', goal: 'Mua vé, hỏi nhà vệ sinh, hỏi giờ tàu.',
    s: [
      ['t', 'Buổi sáng ở hồ Nhật Nguyệt, nước xanh như ngọc. Bác thuyền trưởng râu trắng vẫy tay.'],
      ['n', '你們要坐船還是騎腳踏車？', 'Các cháu muốn đi thuyền hay đạp xe?'],
      ['q', '阿熊 chân ngắn, đạp xe không tới.', [1, '我們想坐船。', 'Chúng cháu muốn đi thuyền.', '好，一個人三百塊，可以坐一整天。', 'Được, một người ba trăm, đi được cả ngày.'], [0, '我們想游泳。', 'Chúng cháu muốn bơi.', '湖裡不可以游泳喔！', 'Trong hồ không được bơi đâu nhé!']],
      ['o', 'Tôi muốn mua hai vé.', '我 要 買 兩張 票'],
      ['h', '船十點開，還有五分鐘。', 'Còn bao lâu nữa thuyền chạy?', '5 phút', '10 phút', '50 phút', 'Mười giờ thuyền chạy, còn năm phút nữa.'],
      ['q', 'Bạn muốn đi vệ sinh trước.', [1, '請問，廁所在哪裡？', 'Xin hỏi, nhà vệ sinh ở đâu ạ?', '在旁邊，快去快回！', 'Ngay bên cạnh, đi nhanh về nhanh!'], [0, '請問，廁所幾歲？', 'Xin hỏi, nhà vệ sinh mấy tuổi ạ?', '跟我一樣老，快去吧！', 'Già bằng bác, đi mau đi!']],
      ['b', '船長，那個塔叫什麼名字？', 'Thuyền trưởng ơi, cái tháp kia tên là gì ạ?'],
      ['n', '那是慈恩塔，上去可以看到整個湖。', 'Đó là tháp Từ Ân, lên đó nhìn thấy cả hồ.'],
      ['f', 'Nửa phía đông của hồ tròn như mặt trời, nửa phía tây cong như trăng khuyết: 日 là mặt trời, 月 là mặt trăng, 潭 là đầm nước sâu.'],
      ['h', '下一站是碼頭，請拿好您的東西。', 'Loa trên thuyền nhắc gì?', 'Cầm đủ đồ của mình', 'Mặc áo phao', 'Không được chụp ảnh', 'Trạm tới là bến tàu, xin cầm đủ đồ của quý khách.'],
      ['q', 'Tới nơi rồi. Chào bác thuyền trưởng.', [1, '謝謝船長，辛苦了！', 'Cảm ơn thuyền trưởng, bác vất vả rồi!', '不會不會，玩得開心！', 'Có gì đâu, chơi vui nhé!'], [0, '謝謝船長，恭喜發財！', 'Cảm ơn thuyền trưởng, chúc phát tài!', '還沒過年啦！', 'Đã Tết đâu!']]
    ], words: ['坐船', '腳踏車', '票', '廁所', '旁邊', '分鐘', '東西', '辛苦'], say: [['請問，廁所在哪裡？', 'Xin hỏi, nhà vệ sinh ở đâu?'], ['謝謝，辛苦了！', 'Cảm ơn, bạn vất vả rồi!']] },

  { id: 'alishan', zh: '阿里山', py: 'ā lǐ shān', place: 'A Lý Sơn', t: 'Dậy sớm đón mặt trời', lv: 'A2', scene: 'alishan', npc: 'guide', goal: 'Hỏi giờ, mua vé khứ hồi, gọi bạn dậy.',
    s: [
      ['t', 'Ga A Lý Sơn, chiều muộn. Muốn ngắm bình minh thì sáng mai phải dậy rất sớm.'],
      ['b', '請問，明天日出是幾點？', 'Xin hỏi, mai mặt trời mọc lúc mấy giờ ạ?'],
      ['h', '五點半日出，火車四點半開。', 'Tàu chạy lúc mấy giờ?', '4 giờ 30', '5 giờ 30', '4 giờ 15', 'Năm rưỡi mặt trời mọc, bốn rưỡi tàu chạy.'],
      ['n', '要單程票還是來回票？', 'Bạn lấy vé một chiều hay khứ hồi?'],
      ['q', 'Lên núi rồi còn phải về.', [1, '兩張來回票，謝謝。', 'Hai vé khứ hồi, cảm ơn.', '好的，明天別遲到喔。', 'Vâng, mai đừng tới muộn nhé.'], [0, '兩張單程票，謝謝。', 'Hai vé một chiều, cảm ơn.', '那我們怎麼回來？', 'Thế mình về bằng gì?', 'b']],
      ['t', 'Bốn giờ sáng hôm sau. 阿熊 vẫn ngáy o o.'],
      ['q', 'Gọi 阿熊 dậy!', [1, '起床了！快遲到了！', 'Dậy đi! Sắp muộn rồi!', '等我一下，我在穿外套！', 'Đợi tớ một chút, tớ đang mặc áo khoác!', 'b'], [0, '晚安，好好睡。', 'Ngủ ngon, ngủ cho ngoan.', '好……我再睡五分鐘……', 'Ừ… tớ ngủ thêm năm phút…', 'b']],
      ['o', 'Bên ngoài rất lạnh.', '外面 很 冷'],
      ['h', '車門要關了，請往裡面走。', 'Chị trưởng tàu bảo làm gì?', 'Đi sâu vào trong', 'Xuống tàu', 'Đưa vé ra', 'Cửa tàu sắp đóng, xin đi vào trong.'],
      ['b', '太陽出來了！雲好像大海一樣！', 'Mặt trời lên rồi! Mây như biển lớn vậy!', 'yay'],
      ['f', 'Biển mây tiếng Hoa là 雲海 (yúnhǎi). Đường sắt rừng A Lý Sơn được làm để chở gỗ, đến nay đã hơn 100 năm.'],
      ['q', 'Rủ 阿熊 chụp ảnh chung.', [1, '我們一起拍一張吧！', 'Mình chụp chung một tấm đi!', '好！等我把眼睛打開……', 'Được! Đợi tớ mở mắt ra đã…', 'b'], [0, '我們一起買一張吧！', 'Mình mua chung một tấm đi!', '買什麼？票已經買了啊！', 'Mua gì cơ? Vé mua rồi mà!', 'b']]
    ], words: ['日出', '火車', '來回票', '單程票', '起床', '遲到', '外套', '太陽'], say: [['兩張來回票，謝謝。', 'Hai vé khứ hồi, cảm ơn.'], ['等我一下！', 'Đợi tôi một chút!']] },

  { id: 'tainan', zh: '台南', py: 'tái nán', place: 'Đài Nam', t: 'Ăn đêm ở Đài Nam', lv: 'A2', scene: 'tainan', npc: 'boss', goal: 'Hỏi món ngon, chọn đường đá, tính tiền.',
    s: [
      ['t', 'Đài Nam nổi tiếng đồ ăn vặt. Bụng 阿熊 kêu to hơn trống trong đền.'],
      ['n', '歡迎光臨！要吃什麼？', 'Mời vào! Ăn gì nào?', 'happy'],
      ['b', '老闆，你推薦什麼？', 'Ông chủ gợi ý món gì ạ?'],
      ['n', '牛肉湯！今天的牛肉很新鮮。', 'Canh bò! Bò hôm nay tươi lắm.'],
      ['o', 'Tôi muốn hai bát canh bò với một bát cơm thịt kho.', '我要 兩碗牛肉湯 跟 一碗滷肉飯', '。', '我要 一碗滷肉飯 跟 兩碗牛肉湯'],
      ['h', '紅茶要半糖少冰嗎？', 'Ông chủ hỏi gì về ly hồng trà?', 'Nửa đường, ít đá nhé?', 'Có thêm trân châu không?', 'Uống nóng nhé?', 'Hồng trà lấy nửa đường, ít đá nhé?'],
      ['q', 'Bạn muốn ít ngọt, không đá.', [1, '微糖去冰，謝謝。', 'Ít đường, không đá, cảm ơn.', '好，馬上來！', 'Được, có ngay!'], [0, '全糖，再加三包糖！', 'Đủ đường, thêm ba gói đường nữa!', '年輕人，你的牙齒還好嗎？', 'Bạn trẻ, răng cậu có ổn không đấy?']],
      ['f', 'Gọi đồ uống ở Đài Loan phải chọn đường và đá. Đường: 全糖 đủ, 半糖 nửa, 微糖 ít, 無糖 không. Đá: 正常冰 bình thường, 少冰 ít, 去冰 không đá.'],
      ['b', '好好吃！我可以再來一碗嗎？', 'Ngon quá! Cho tớ thêm bát nữa được không?', 'yay'],
      ['n', '哈哈，你很會吃耶！', 'Ha ha, cậu ăn khỏe ghê!', 'happy'],
      ['q', 'Ăn no rồi. Gọi tính tiền:', [1, '老闆，買單！', 'Ông chủ ơi, tính tiền!', '來了，等一下喔！', 'Có đây, chờ chút nhé!'], [0, '老闆，再見！', 'Ông chủ, tạm biệt!', '欸欸欸！你們還沒付錢！', 'Ê ê ê! Các cậu chưa trả tiền!']],
      ['h', '一共三百二十塊。', 'Hết bao nhiêu tiền?', '320 đồng', '302 đồng', '230 đồng', 'Tổng cộng ba trăm hai mươi đồng.']
    ], words: ['推薦', '新鮮', '牛肉湯', '半糖', '去冰', '買單', '好吃', '付錢'], say: [['老闆，你推薦什麼？', 'Ông chủ gợi ý món gì?'], ['微糖去冰，謝謝。', 'Ít đường, không đá, cảm ơn.'], ['老闆，買單！', 'Ông chủ, tính tiền!']] },

  { id: 'kaohsiung', zh: '高雄', py: 'gāo xióng', place: 'Cao Hùng', t: 'Điện thoại đâu rồi?', lv: 'A2', scene: 'kaohsiung', npc: 'police', goal: 'Báo mất đồ, tả màu sắc, cảm ơn.',
    s: [
      ['t', 'Vừa xuống phà ở Cao Hùng, 阿熊 sờ túi: điện thoại đâu rồi?!'],
      ['b', '糟糕！我的手機不見了！', 'Chết rồi! Điện thoại của tớ mất rồi!', 'oops'],
      ['q', 'Bên đường có đồn cảnh sát. Vào nói gì?', [1, '不好意思，我的手機不見了。', 'Xin lỗi, điện thoại của tôi bị mất.', '別緊張，慢慢說。', 'Đừng căng thẳng, nói từ từ thôi.'], [0, '不好意思，我不見了。', 'Xin lỗi, tôi bị mất tích.', '你不是在這裡嗎？', 'Chẳng phải bạn đang ở đây sao?'], [0, '不好意思，我的手機很漂亮。', 'Xin lỗi, điện thoại của tôi rất đẹp.', '喔……恭喜你？', 'Ờ… chúc mừng bạn?']],
      ['n', '什麼時候不見的？', 'Mất từ lúc nào?'],
      ['o', 'Vừa nãy ở trên thuyền.', '剛剛 在 船上'],
      ['n', '手機是什麼顏色的？', 'Điện thoại màu gì?'],
      ['q', 'Điện thoại màu đen, bên ngoài có hình con gấu.', [1, '黑色的，上面有一隻熊。', 'Màu đen, trên đó có một con gấu.', '好，我打電話問一下。', 'Được, để tôi gọi điện hỏi thử.'], [0, '黑色的，裡面有一隻熊。', 'Màu đen, bên trong có một con gấu.', '裡面有熊？那要打給動物園！', 'Bên trong có gấu? Vậy phải gọi cho sở thú!']],
      ['h', '有人撿到了！請在這裡簽名。', 'Tin gì vậy?', 'Có người nhặt được rồi', 'Điện thoại hỏng rồi', 'Mai mới tìm được', 'Có người nhặt được rồi! Mời bạn ký tên ở đây.'],
      ['b', '太好了！謝謝你！', 'Tốt quá! Cảm ơn anh!', 'yay'],
      ['n', '不客氣，下次小心一點。', 'Không có gì, lần sau cẩn thận hơn nhé.', 'happy'],
      ['f', 'Số cần nhớ ở Đài Loan: 110 gọi cảnh sát, 119 gọi cứu thương và cứu hỏa. Lao động nước ngoài cần giúp gọi 1955, có người nói tiếng Việt.']
    ], words: ['手機', '不見了', '剛剛', '黑色', '警察', '簽名', '打電話', '緊張'], say: [['我的手機不見了。', 'Điện thoại của tôi bị mất.'], ['剛剛在船上。', 'Vừa nãy ở trên thuyền.']] },

  { id: 'kenting', zh: '墾丁', py: 'kěn dīng', place: 'Khẩn Đinh', t: 'Cháy nắng ở biển', lv: 'A2', scene: 'kenting', npc: 'pharm', goal: 'Nói chỗ đau, nghe dặn dùng thuốc.',
    s: [
      ['t', 'Tắm biển Khẩn Đinh cả ngày, 阿熊 đỏ như tôm luộc. Vào hiệu thuốc thôi.'],
      ['n', '你好，哪裡不舒服？', 'Chào bạn, bạn khó chịu ở đâu?', 'sad'],
      ['q', '阿熊 bị cháy nắng, da rất đau.', [1, '我曬傷了，皮膚很痛。', 'Tôi bị cháy nắng, da rất đau.', '我看看……真的很紅。', 'Để tôi xem… đỏ thật.'], [0, '我很好，沒有不舒服。', 'Tôi khỏe, không khó chịu gì.', '那你來藥局做什麼？', 'Thế bạn tới hiệu thuốc làm gì?']],
      ['n', '有沒有發燒？', 'Có bị sốt không?'],
      ['o', 'Không sốt, nhưng hơi đau đầu.', '沒有發燒， 可是 有一點 頭痛'],
      ['n', '你有對什麼藥過敏嗎？', 'Bạn có dị ứng với thuốc gì không?'],
      ['q', 'Bạn không dị ứng thuốc nào.', [1, '沒有。', 'Không ạ.', '好，我拿藥給你。', 'Được, tôi lấy thuốc cho bạn.'], [0, '我對上班過敏。', 'Tôi dị ứng với đi làm.', '我也是！可是這個沒有藥。', 'Tôi cũng thế! Nhưng bệnh này không có thuốc.']],
      ['h', '這個藥一天擦三次。', 'Thuốc bôi mấy lần một ngày?', '3 lần', '1 lần', '4 lần', 'Thuốc này một ngày bôi ba lần.'],
      ['n', '多喝水，今天不要再曬太陽了。', 'Uống nhiều nước, hôm nay đừng phơi nắng nữa.'],
      ['b', '那我可以喝珍珠奶茶嗎？', 'Thế tớ uống trà sữa được không?'],
      ['n', '先喝水啦！', 'Uống nước trước đi đã!', 'happy'],
      ['f', 'Hiệu thuốc là 藥局 (yàojú), phòng khám là 診所 (zhěnsuǒ). Có thẻ bảo hiểm y tế 健保卡 (jiànbǎokǎ) thì khám bệnh ở Đài Loan khá rẻ.'],
      ['q', 'Cảm ơn cô dược sĩ.', [1, '謝謝你，我會多休息。', 'Cảm ơn cô, tôi sẽ nghỉ ngơi nhiều.', '好好休息，早日康復！', 'Nghỉ ngơi nhé, chúc mau khỏe!'], [0, '謝謝你，我會多曬太陽。', 'Cảm ơn cô, tôi sẽ phơi nắng nhiều hơn.', '不行！你有在聽嗎？', 'Không được! Bạn có đang nghe không đấy?']]
    ], words: ['不舒服', '曬傷', '痛', '發燒', '頭痛', '過敏', '藥', '休息'], say: [['我不舒服，有一點頭痛。', 'Tôi không khỏe, hơi đau đầu.'], ['我對這個藥過敏。', 'Tôi dị ứng với thuốc này.']] },

  { id: 'penghu', zh: '澎湖', py: 'péng hú', place: 'Bành Hồ', t: 'Đêm pháo hoa chia tay', lv: 'A2', scene: 'penghu', npc: 'mei', goal: 'Làm quen, đáp lời khen, xin kết bạn LINE.',
    s: [
      ['t', 'Chặng cuối: quần đảo Bành Hồ, đêm pháo hoa. 小美, cô bạn gặp trên thuyền, ngồi cạnh hai bạn.'],
      ['n', '你們是從哪裡來的？', 'Các bạn từ đâu tới?', 'happy'],
      ['o', 'Tôi từ Việt Nam đến.', '我 是 從越南 來的'],
      ['n', '你的中文說得很好耶！', 'Tiếng Hoa của bạn nói tốt ghê!'],
      ['q', 'Người Đài Loan được khen thường khiêm tốn. Bạn đáp:', [1, '沒有啦，我還在學。', 'Đâu có, mình vẫn đang học mà.', '真的很厲害！', 'Giỏi thật mà!'], [0, '對，我是天才。', 'Đúng, mình là thiên tài.', '哈哈，你很有自信喔！', 'Ha ha, bạn tự tin ghê!']],
      ['h', '煙火要開始了！', '小美 nói gì?', 'Pháo hoa sắp bắt đầu', 'Pháo hoa hết rồi', 'Trời sắp mưa', 'Pháo hoa sắp bắt đầu rồi!'],
      ['b', '哇！好漂亮！', 'Oa! Đẹp quá!', 'yay'],
      ['n', '你最喜歡台灣的什麼？', 'Bạn thích nhất điều gì ở Đài Loan?'],
      ['q', 'Trả lời thật lòng, câu nào cũng đúng.', [1, '台灣人很親切。', 'Người Đài Loan rất thân thiện.', '謝謝你，我好感動。', 'Cảm ơn bạn, mình cảm động quá.'], [1, '東西很好吃。', 'Đồ ăn rất ngon.', '我也這麼覺得！', 'Mình cũng thấy thế!'], [1, '風景很美。', 'Phong cảnh rất đẹp.', '下次我帶你去更美的地方！', 'Lần sau mình dẫn bạn tới chỗ đẹp hơn!']],
      ['q', 'Muốn giữ liên lạc với 小美.', [1, '可以加你的 LINE 嗎？', 'Mình thêm LINE của bạn được không?', '好啊！以後常聯絡！', 'Được chứ! Sau này liên lạc thường xuyên nhé!'], [0, '可以吃你的 LINE 嗎？', 'Mình ăn LINE của bạn được không?', '我的 LINE 不好吃啦！', 'LINE của mình không ngon đâu!']],
      ['f', 'LINE là ứng dụng nhắn tin mà hầu như ai ở Đài Loan cũng dùng. Xin LINE dễ thân hơn xin số điện thoại.'],
      ['b', '謝謝大家！我們下次再一起玩！', 'Cảm ơn mọi người! Lần sau mình lại đi chơi cùng nhau!', 'yay']
    ], words: ['從', '中文', '厲害', '煙火', '開始', '最', '親切', '聯絡'], say: [['我是從越南來的。', 'Tôi từ Việt Nam đến.'], ['沒有啦，我還在學。', 'Đâu có, tôi vẫn đang học mà.'], ['可以加你的 LINE 嗎？', 'Tôi thêm LINE của bạn được không?']] }
];

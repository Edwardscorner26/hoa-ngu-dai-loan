/* Tin nhắn thật: người Đài Loan nhắn LINE thế nào. Các đoạn chat viết riêng cho trang, không phải tin thật của ai.
   chats[].m[]: [ai, câu, nghĩa, ghi chú?] tin nhắn · ['', câu] mốc giờ · ['s', ai, dáng của 阿熊, chữ, nghĩa] nhãn dán
     ['h', hỏi, đúng, [sai, sai], giải thích] hỏi ý · ['r', gợi ý, [[điểm, câu, nghĩa, nhận xét], …]] chọn câu trả lời (điểm 1: hợp nhất)
   ai: mã nhân vật trong scenes.js; tin của mình do câu trả lời sinh ra */
window.CHATS = {
  chats: [
    { id: 'lab', zh: '電力電子 Lab', n: 9, who: ['prof', 'senior', 'mei'], t: 'Nhóm chat của lab', goal: 'Đọc ra giờ họp mới và biết khi nào chỉ cần gõ +1', m: [
      ['', '昨天 下午 6:42'],
      ['prof', '明天 meeting 改到 10 點喔', 'Mai họp đổi sang 10 giờ nhé.'],
      ['prof', '每個人準備 5 分鐘就好', 'Mỗi người chuẩn bị 5 phút là đủ.'],
      ['senior', '收到', 'Đã nhận.', '收到 là câu trả lời an toàn nhất trong nhóm có thầy, có sếp.'],
      ['mei', '收到，謝謝老師', 'Em nhận rồi ạ, cảm ơn thầy.'],
      ['r', 'Đến lượt bạn. Trả lời thầy trong nhóm:', [[1, '收到，謝謝老師', 'Em nhận rồi ạ, cảm ơn thầy.', 'Ngắn, đủ lễ phép, ai cũng nhắn y như vậy.'], [0, '喔', 'Ờ.', 'Một chữ 喔 đọc lên như “ờ, biết rồi”. Với thầy thì quá cụt.'], [0, '是的，我已經知道這個消息了。', 'Vâng, tôi đã biết tin này rồi.', 'Đúng ngữ pháp nhưng nghe như thư trả lời tự động. Còn hơi có ý “biết rồi, khỏi nói”.']]],
      ['', '今天 上午 9:12'],
      ['senior', '等一下 meeting 完要不要一起訂飲料', 'Lát họp xong đặt trà sữa chung không?'],
      ['mei', '+1', 'Cho mình một suất.', '+1 nghĩa là “tính cả tôi”. Có người chỉ gõ mỗi dấu +.'],
      ['senior', '要喝的自己填', 'Ai uống thì tự điền nhé.', 'Kèm theo thường là một đường link bảng đặt nước.'],
      ['h', 'Muốn uống thì bạn làm gì?', 'Mở bảng, tự ghi món của mình', ['Ra quán mua hộ cả nhóm', 'Chuyển tiền trước cho 學長'], '自己填 là “tự điền”. Trong lab, đặt nước chung gần như tuần nào cũng có.'],
      ['r', 'Bạn cũng muốn uống:', [[1, '+1 我填好了', 'Tính cả mình, mình điền rồi.', 'Đúng điệu.'], [0, '我也想要喝飲料。', 'Tôi cũng muốn uống đồ uống.', 'Ai cũng hiểu, nhưng không ai gõ đủ chữ thế này. Gõ +1 là xong.'], [0, '不用了謝謝', 'Thôi, cảm ơn.', 'Câu này là từ chối. Đang muốn uống mà.']]],
      ['senior', '好喔 那我訂了', 'Ok, vậy mình đặt nhé.'],
      ['s', 'mei', 'tea', '讚啦', 'Tuyệt!']
    ], words: [['收到', 'đã nhận'], ['+1', 'tính cả tôi'], ['改到', 'đổi sang (giờ khác)'], ['訂', 'đặt (món, vé)'], ['填', 'điền']] },

    { id: 'senior', zh: '學長', n: 0, who: ['senior'], t: 'Đàn anh nhờ việc lúc nửa đêm', goal: '在嗎 là sắp có việc nhờ', m: [
      ['', '晚上 11:48'],
      ['senior', '在嗎', 'Có đó không?', 'Gần như lúc nào sau 在嗎 cũng là một việc nhờ. Nhiều người Đài Loan ghét kiểu hỏi trống không này, nên khi bạn nhờ ai thì nói thẳng việc luôn.'],
      ['r', 'Bạn còn thức:', [[1, '在 怎麼了', 'Đây, sao thế?', 'Tự nhiên. Khi nhắn, người ta dùng dấu cách thay dấu phẩy.'], [0, '是的，我在。請問您有什麼事情嗎？', 'Vâng, tôi có đây. Xin hỏi ngài có việc gì ạ?', 'Với đàn anh cùng lab mà nói 您 thì xa cách quá.'], [0, '嗯', 'Ừm.', 'Một chữ 嗯 nghe như đang khó chịu.']]],
      ['senior', '你還在 lab 嗎', 'Cậu còn ở lab không?'],
      ['senior', '我忘記關 power supply 了 QQ', 'Anh quên tắt nguồn rồi, huhu.', 'QQ là hai con mắt đang khóc.'],
      ['h', '學長 đang muốn gì?', 'Nhờ bạn tắt bộ nguồn giúp', ['Hỏi mượn bộ nguồn', 'Rủ bạn ở lại làm tiếp'], 'Họ không nói thẳng “nhờ em tắt hộ”. Kể chuyện mình quên, rồi khóc QQ, thế là nhờ.'],
      ['r', 'Bạn vẫn ở lab:', [[1, '還在 我幫你關', 'Còn đây, để em tắt giúp.', 'Gọn, đúng thứ họ cần nghe.'], [0, '你應該記得關電源。', 'Anh nên nhớ tắt nguồn.', 'Đúng, nhưng là trách móc. 學長 sẽ gõ “…”.'], [0, '88', 'Bye bye.', '88 đọc là bā bā, gần giống bye bye. Gõ lúc này là bỏ mặc đàn anh.']]],
      ['senior', '感恩！！！', 'Biết ơn!!!', '感恩 nói vui, thân hơn 謝謝.'],
      ['senior', '明天請你喝飲料', 'Mai anh mời nước.'],
      ['r', 'Kết thúc cho thân:', [[1, '哈哈 不用啦 早點睡', 'Haha, khỏi mà. Ngủ sớm đi anh.', '不用啦 mềm hơn hẳn 不用.'], [0, '不需要。', 'Không cần.', 'Có dấu chấm cuối câu lại càng lạnh. Khi nhắn, dấu chấm dễ bị hiểu là đang giận.'], [0, '呵呵', 'Hơ hơ.', '呵呵 thường bị đọc là cười mỉa. Muốn cười thì gõ 哈哈, càng nhiều 哈 càng thật.']]],
      ['s', 'senior', 'yay', '感恩', 'Biết ơn!']
    ], words: [['在嗎', 'có đó không?'], ['QQ', 'mắt khóc, buồn'], ['感恩', 'biết ơn (nói vui)'], ['幫你', 'giúp cậu'], ['啦', 'tiếng cuối cho mềm']] },

    { id: 'mei', zh: '小美', n: 0, who: ['mei'], t: 'Hẹn đi ăn cuối tuần', goal: '都可, 隨便 và câu “sắp tới rồi”', m: [
      ['', '星期五 晚上 8:05'],
      ['mei', '欸 你禮拜六有空嗎', 'Ê, thứ Bảy rảnh không?'],
      ['mei', '要不要去吃火鍋', 'Đi ăn lẩu không?'],
      ['r', 'Bạn muốn đi:', [[1, '好啊 幾點', 'Được chứ, mấy giờ?', '好啊 là nhận lời vui vẻ. Hỏi luôn giờ là có thành ý.'], [0, '好', 'Được.', 'Không sai, nhưng một chữ 好 nghe hơi nguội. Thêm 啊 hoặc 喔 là ấm ngay.'], [0, '好吧', 'Thôi được.', '好吧 là miễn cưỡng nhận lời. Bạn ấy sẽ hỏi: 你不想去喔？']]],
      ['mei', '6 點半？', '6 rưỡi nhé?'],
      ['mei', '你想吃哪一家', 'Cậu muốn ăn quán nào?'],
      ['r', 'Bạn ăn gì cũng được:', [[1, '都可 你選', 'Sao cũng được, cậu chọn đi.', '都可 là nói tắt của 都可以, giới trẻ dùng suốt.'], [0, '隨便', 'Sao cũng được.', 'Nghĩa giống nhau nhưng 隨便 trống không nghe như chẳng quan tâm. Nói 都可 thì hiền hơn.'], [0, '我沒有任何意見。', 'Tôi không có ý kiến gì.', 'Nghe như đang họp cơ quan.']]],
      ['mei', '那就公館那家', 'Vậy quán ở Công Quán nhé.'],
      ['mei', '到了跟我說', 'Tới thì báo mình.'],
      ['', '星期六 晚上 6:28'],
      ['mei', '我快到了！', 'Mình sắp tới rồi!', 'Nhiều khi câu này nghĩa là “vừa ra khỏi nhà”. Bình tĩnh đợi thêm mười phút.'],
      ['mei', '你先點 我要番茄鍋', 'Cậu gọi trước đi, mình lấy nồi cà chua.'],
      ['h', 'Bạn nên làm gì?', 'Vào quán, gọi nồi cà chua cho bạn ấy', ['Đứng ngoài đợi bạn ấy tới', 'Về nhà vì bạn ấy bận'], '你先點 là “cậu gọi trước đi”. 點 ở đây là gọi món (點餐).'],
      ['r', 'Báo lại cho bạn ấy:', [[1, '好喔 慢慢來', 'Ok, cứ từ từ.', '慢慢來 cho người trễ đỡ ngại.'], [0, '你遲到了。', 'Cậu trễ rồi.', 'Đúng sự thật, nhưng bữa lẩu sẽ hơi lạnh.'], [0, '已讀', 'Đã xem.', '已讀 là chữ ứng dụng tự hiện khi bạn mở tin, không ai gõ ra để trả lời.']]],
      ['s', 'mei', 'oops', '歹勢', 'Ngại quá, xin lỗi! (tiếng Đài, đọc pháinn-sè)']
    ], words: [['都可', 'sao cũng được (tắt của 都可以)'], ['點', 'gọi món; giờ'], ['快到了', 'sắp tới'], ['慢慢來', 'cứ từ từ'], ['火鍋', 'lẩu']] },

    { id: 'landlord', zh: '房東', n: 0, who: ['landlord'], t: 'Chủ nhà nhắn tiền điện', goal: 'Đọc ra số tiền, hạn chuyển, ngày thợ tới', m: [
      ['', '上午 10:20'],
      ['s', 'landlord', 'hi', '早安', 'Chào buổi sáng. Người lớn tuổi ở Đài Loan rất hay gửi hình chào như thế này, gọi là 早安圖.'],
      ['landlord', '你好 這個月電費 1240', 'Chào cháu, tiền điện tháng này 1.240.'],
      ['landlord', '跟房租一起轉就可以了', 'Chuyển chung với tiền nhà là được.'],
      ['h', 'Bạn phải làm gì?', 'Chuyển tiền nhà cộng thêm 1.240', ['Đem 1.240 tiền mặt xuống nhà cô chủ', 'Tháng này chỉ trả 1.240, khỏi trả tiền nhà'], '轉 là nói tắt của 轉帳: chuyển khoản. 跟…一起 là “cùng với”.'],
      ['r', 'Bạn chuyển xong và báo:', [[1, '阿姨好，已經轉了，末五碼 48213', 'Cháu chào cô, cháu chuyển rồi, năm số cuối là 48213.', 'Chuyển xong nhắn 末五碼 (năm số cuối của tài khoản mình) để người nhận dễ đối chiếu. Việc này ai thuê nhà cũng làm.'], [0, '轉了', 'Chuyển rồi.', 'Cụt quá với người lớn, lại không biết tiền nào là của bạn.'], [0, '我不要付', 'Tôi không trả.', 'Thôi đừng.']]],
      ['landlord', '有收到 謝謝', 'Cô nhận được rồi, cảm ơn.', '有收到: người Đài Loan hay thêm 有 trước động từ để nói “đã có làm”.'],
      ['landlord', '對了 禮拜四早上師傅會去修冷氣 方便嗎', 'À, sáng thứ Năm thợ tới sửa điều hòa, tiện không?'],
      ['r', 'Sáng thứ Năm bạn có lớp:', [[1, '不好意思，禮拜四早上有課，下午可以嗎？', 'Cháu xin lỗi, sáng thứ Năm cháu có lớp, buổi chiều được không ạ?', 'Xin lỗi, nêu lý do ngắn, đề nghị giờ khác. Đủ ba phần là không ai phiền.'], [0, '不方便', 'Không tiện.', 'Đúng nghĩa, nhưng cô chủ không biết phải hẹn lại lúc nào.'], [0, '好', 'Được.', 'Thợ tới mà bạn đang ở lớp thì ai mở cửa?']]],
      ['landlord', '好 我再跟師傅約', 'Được, cô hẹn lại với thợ.'],
      ['s', 'landlord', 'yay', '沒問題', 'Không sao đâu!']
    ], words: [['電費', 'tiền điện'], ['轉帳', 'chuyển khoản'], ['末五碼', 'năm số cuối tài khoản'], ['師傅', 'thợ'], ['方便', 'tiện']] },

    { id: 'prof', zh: '李老師', n: 0, who: ['prof'], t: 'Nhắn riêng cho thầy', goal: 'Mở đầu, xin dời hẹn, kết thúc sao cho phải phép', m: [
      ['r', 'Bạn muốn xin dời buổi gặp chiều mai. Mở đầu thế nào?', [[1, '老師好，我是越南學生阿明。不好意思打擾了。', 'Em chào thầy, em là Minh, sinh viên Việt Nam. Em xin lỗi đã làm phiền ạ.', 'Chào, xưng tên, xin lỗi vì làm phiền. Lần đầu nhắn cho thầy thì nên có đủ ba phần.'], [0, '在嗎', 'Có đó không?', 'Với thầy thì tuyệt đối không.'], [0, '嗨老師～', 'Hi thầy~', 'Chỉ hợp khi đã rất thân.']]],
      ['r', 'Nói lý do và đề nghị:', [[1, '明天下午我要去移民署辦居留證，請問可以改到星期五嗎？', 'Chiều mai em phải ra Sở Di dân làm thẻ cư trú, thầy cho em dời sang thứ Sáu được không ạ?', 'Lý do cụ thể, kèm phương án. 請問可以…嗎 là khuôn xin phép dùng được mọi nơi.'], [0, '我明天不行，改天', 'Mai em không được, hôm khác nhé.', 'Nói với bạn thì ổn, với thầy thì trống không.'], [0, '老師，我明天沒空。', 'Thầy ơi, mai em không rảnh.', '沒空 với thầy nghe như em bận hơn thầy.']]],
      ['', '下午 3:31'],
      ['prof', '可以啊 那星期五 2 點', 'Được, vậy thứ Sáu 2 giờ.'],
      ['prof', '記得把新的波形帶來', 'Nhớ mang dạng sóng mới tới.'],
      ['h', 'Thứ Sáu bạn cần mang gì?', 'Kết quả đo dạng sóng mới', ['Thẻ cư trú mới', 'Bộ nguồn mới mua'], '波形 (bō xíng) là dạng sóng. 記得 là lời nhắc, không phải hỏi bạn có nhớ không.'],
      ['r', 'Kết thúc:', [[1, '好的，謝謝老師！', 'Dạ vâng, cảm ơn thầy!', 'Với người trên, 好的 lịch sự hơn 好.'], [0, 'ok 掰', 'Ok, bye.', 'Để dành cho bạn bè.'], [0, '辛苦您了，祝您身體健康萬事如意', 'Thầy vất vả rồi, chúc thầy sức khỏe, vạn sự như ý.', 'Quá long trọng cho việc dời một buổi gặp.']]],
      ['s', 'prof', 'yay', '加油', 'Cố lên!']
    ], words: [['打擾', 'làm phiền'], ['改到', 'đổi sang'], ['移民署', 'Sở Di dân'], ['波形', 'dạng sóng'], ['好的', 'vâng ạ']] },

    { id: 'deal', zh: '賣家 小安', n: 0, who: ['an'], t: 'Mua đồ cũ trên mạng', goal: '面交, 店到店, 不議價: chữ của dân mua bán', m: [
      ['', '晚上 9:03'],
      ['r', 'Bạn thấy máy hàn cũ 800 đồng. Hỏi còn hàng không:', [[1, '你好，請問還有嗎？', 'Chào bạn, còn không ạ?', 'Câu mở đầu chuẩn khi mua đồ cũ. Khỏi cần nói 商品.'], [0, '在嗎', 'Có đó không?', 'Người bán ngày nhận mấy chục tin 在嗎, thường lười trả lời.'], [0, '你好，我對您出售的商品很感興趣。', 'Chào ngài, tôi rất hứng thú với món hàng ngài bán.', 'Nghe giống tin lừa đảo dịch bằng máy.']]],
      ['an', '有喔', 'Còn nhé.'],
      ['r', 'Thử trả giá:', [[1, '請問 600 可以嗎？', '600 được không ạ?', 'Nêu luôn con số và hỏi 可以嗎. Lịch sự, dễ trả lời.'], [0, '太貴了', 'Đắt quá.', 'Chê suông thì người ta chỉ gửi lại một cái mặt cười.'], [0, '便宜一點啦啦啦', 'Bớt chút đi đi đi.', 'Một chữ 啦 là đủ dễ thương.']]],
      ['an', '不好意思 不議價喔', 'Xin lỗi, mình không bớt giá nhé.', '不議價 là không trả giá. Lời đăng bán hay ghi sẵn chữ này.'],
      ['an', '可以面交 或店到店 +60', 'Gặp trực tiếp cũng được, hoặc gửi cửa hàng tiện lợi thì thêm 60.'],
      ['h', 'Muốn khỏi tốn 60 thì làm sao?', 'Hẹn gặp trực tiếp để lấy', ['Nhận ở cửa hàng tiện lợi', 'Trả giá thêm lần nữa'], '面交: gặp mặt giao hàng. 店到店: gửi từ cửa hàng tiện lợi này sang cửa hàng khác, người mua chịu phí.'],
      ['r', 'Bạn chọn gặp trực tiếp:', [[1, '面交好了，北車方便嗎？', 'Gặp trực tiếp vậy, ga Đài Bắc tiện không?', '北車 là ga chính Đài Bắc (台北車站). …好了 là “thôi thì chọn… vậy”.'], [0, '我們在台北車站見面交換東西吧。', 'Chúng ta gặp nhau ở ga Đài Bắc trao đổi đồ vật đi.', '交換 là đổi đồ lấy đồ, không phải mua.'], [0, '都可', 'Sao cũng được.', 'Người ta đưa hai cách để bạn chọn, 都可 làm họ phải hỏi lại.']]],
      ['an', '可以 禮拜天下午 3 點 M8 出口', 'Được, Chủ nhật 3 giờ chiều, cửa ra M8.'],
      ['r', 'Chốt hẹn:', [[1, 'OK 到了再密你', 'Ok, tới nơi mình nhắn bạn.', '密 là nhắn riêng (私訊). Gặp người lạ nên chọn chỗ đông như nhà ga, và thử máy trước khi trả tiền.'], [0, '期待與您的會面。', 'Mong được gặp ngài.', 'Mua cái máy hàn thôi mà.'], [0, '88', 'Bye bye.', 'Chưa chốt đã chào thì người ta không biết bạn có tới không.']]]
    ], words: [['面交', 'gặp trực tiếp giao hàng'], ['店到店', 'gửi qua cửa hàng tiện lợi'], ['議價', 'trả giá'], ['北車', 'ga Đài Bắc (nói tắt)'], ['密', 'nhắn riêng']] },

    { id: 'refuse', zh: '阿哲', n: 0, who: ['zhe'], t: 'Từ chối mà không mất lòng', goal: '再看看, 下次, 可能: ba cách nói “không”', m: [
      ['', '下午 5:16'],
      ['zhe', '下禮拜五要去唱歌 你來不來', 'Thứ Sáu tuần sau đi karaoke, cậu tới không?'],
      ['r', 'Bạn không muốn đi, trả lời khéo:', [[1, '我看一下時間喔', 'Để mình xem lịch đã nhé.', 'Ai cũng hiểu là nghiêng về “không”. Vài hôm sau nhắn thêm một câu cho rõ thì càng tử tế.'], [0, '不要', 'Không.', 'Nghe như em bé dỗi.'], [0, '我不喜歡跟你們唱歌。', 'Tôi không thích hát với các bạn.', 'Thật thà nhưng mất bạn.']]],
      ['zhe', '好 那你再跟我說', 'Ừ, có gì báo mình.'],
      ['', '兩天後 晚上 7:40'],
      ['zhe', '所以你星期五可以嗎', 'Thế thứ Sáu được không?'],
      ['r', 'Lần này nói rõ:', [[1, '那天剛好有事 你們玩開心～', 'Hôm đó mình lại có việc, mọi người chơi vui nhé~', '剛好有事 không cần kể việc gì. Chúc họ chơi vui là đủ ấm.'], [0, '再看看', 'Để xem đã.', 'Nói lần hai thì thành lửng lơ, họ không đặt phòng được.'], [0, '……', '…', 'Im lặng còn khó hiểu hơn lời từ chối.']]],
      ['zhe', '可惜 那下次一起', 'Tiếc ghê, lần sau đi chung nhé.'],
      ['h', '下次一起 nghĩa thật là gì?', 'Câu kết lịch sự, chưa hẳn đã có hẹn', ['Tuần sau chắc chắn đi', 'Họ đang giận'], '下次, 改天, 有空再約 thường chỉ là lời chào kết. Có ngày giờ cụ thể mới là hẹn thật.'],
      ['r', 'Đáp lại:', [[1, '一定！', 'Nhất định rồi!', 'Hoặc 好啊下次約. Cả hai đều vui vẻ và không ràng buộc.'], [0, '下次是哪一天？', 'Lần sau là ngày nào?', 'Hỏi dồn vào một câu xã giao thì họ sẽ lúng túng.'], [0, '喔', 'Ờ.', 'Lại lạnh rồi.']]],
      ['s', 'zhe', 'hi', '下次約', 'Hẹn lần sau nhé!']
    ], words: [['剛好', 'vừa khéo, đúng lúc'], ['有事', 'có việc'], ['再看看', 'để xem đã'], ['下次', 'lần sau'], ['可惜', 'tiếc quá']] },

    { id: 'sms', zh: '簡訊', n: 0, who: ['sms'], t: 'Tin nhắn thật hay lừa đảo?', goal: 'Ba tin giao hàng, hai tin là bẫy', m: [
      ['', '今天'],
      ['sms', '您的包裹已送達公館門市，請於 12/30 前攜帶證件取貨。', 'Kiện hàng của bạn đã tới cửa hàng Công Quán, vui lòng mang giấy tờ tới lấy trước 30/12.'],
      ['h', 'Tin này bảo bạn làm gì?', 'Mang giấy tờ ra cửa hàng lấy, trước 30/12', ['Bấm vào link để trả tiền', 'Ở nhà đợi người giao'], 'Không có link, không đòi tiền, có tên cửa hàng và hạn. 門市 là chi nhánh, 取貨 là nhận hàng. Vẫn nên khớp với món bạn thật sự đã đặt.'],
      ['sms', '【物流】您的包裹因地址錯誤無法配送，請點擊連結更新：tw-post.top/x8', 'Kiện hàng không giao được vì sai địa chỉ, vui lòng bấm link để cập nhật.'],
      ['h', 'Bạn làm gì?', 'Không bấm, tự mở trang chính thức để tra mã đơn', ['Bấm vào sửa địa chỉ', 'Bấm vào xem thử thôi'], 'Lừa đảo (詐騙). Dấu hiệu: thúc bấm link lạ, đuôi tên miền kỳ quặc, không ghi mã đơn. Trang của cơ quan nhà nước Đài Loan có đuôi .gov.tw.'],
      ['sms', '海關通知：您的國際包裹尚欠關稅 NT$45，逾期將退回，請立即繳納 cutt.ly/9dk', 'Hải quan báo: kiện hàng quốc tế còn thiếu thuế 45 đồng, quá hạn sẽ trả lại, hãy nộp ngay.'],
      ['h', 'Chỉ 45 đồng thôi, trả cho xong?', 'Không. Gọi 165 hỏi lại', ['Trả, có 45 đồng thôi mà', 'Nhắn lại xin hoãn'], 'Số tiền nhỏ là mồi: thứ họ cần là số thẻ của bạn. 165 là đường dây chống lừa đảo của cảnh sát Đài Loan, gọi miễn phí.'],
      ['r', 'Bạn chụp màn hình gửi nhóm bạn để cảnh báo:', [[1, '這是詐騙 不要點', 'Lừa đảo đấy, đừng bấm.', '詐騙 (zhà piàn) là từ nên thuộc sớm nhất khi sống ở Đài Loan.'], [0, '這個很好用 大家點看看', 'Cái này hay lắm, mọi người bấm thử đi.', 'Ấy, ngược rồi.'], [0, '笑死', 'Cười chết mất.', 'Buồn cười thật, nhưng bạn mới sang có thể không biết là bẫy.']]]
    ], words: [['包裹', 'kiện hàng'], ['門市', 'cửa hàng, chi nhánh'], ['取貨', 'nhận hàng'], ['詐騙', 'lừa đảo'], ['連結', 'đường link']] }
  ],

  // Một chữ trả lời, mấy độ? [tin tới, nghĩa, trả lời, độ 0 lạnh · 1 thường · 2 ấm, giải thích]
  warm: [
    ['我到家了', 'Mình về tới nhà rồi.', '喔', 0, '喔 đứng một mình là chặn chuyện: họ không biết nói gì tiếp.'],
    ['我到家了', 'Mình về tới nhà rồi.', '好喔 早點休息～', 2, 'Có 喔, có câu quan tâm, có dấu ～ kéo dài giọng.'],
    ['明天 7 點可以嗎', 'Mai 7 giờ được không?', '好', 1, 'Đủ ý, trung tính. Với bạn thân thì hơi nguội.'],
    ['明天 7 點可以嗎', 'Mai 7 giờ được không?', '好啊！', 2, '啊 cộng dấu chấm than là háo hức.'],
    ['明天 7 點可以嗎', 'Mai 7 giờ được không?', '好吧', 0, 'Nhận lời mà như đang thở dài.'],
    ['我考過了！', 'Mình thi đậu rồi!', '呵呵', 0, 'Nhiều người đọc 呵呵 là cười khẩy.'],
    ['我考過了！', 'Mình thi đậu rồi!', '哇恭喜！！！', 2, 'Càng nhiều dấu chấm than càng vui thật.'],
    ['你看這張照片', 'Xem tấm ảnh này đi.', '哈哈哈哈哈', 2, 'Từ ba chữ 哈 trở lên mới tính là cười thật.'],
    ['你看這張照片', 'Xem tấm ảnh này đi.', '哈哈', 1, 'Hai chữ 哈 thường chỉ là lịch sự, đôi khi bị chê là cười cho có.'],
    ['報告我改好了', 'Báo cáo mình sửa xong rồi.', '嗯', 0, 'Một chữ 嗯 cho một việc người ta làm cả buổi thì quá ít.'],
    ['報告我改好了', 'Báo cáo mình sửa xong rồi.', '嗯嗯 辛苦了', 2, 'Hai chữ 嗯嗯 thì mềm, thêm 辛苦了 là ghi nhận công sức.'],
    ['晚點打給你', 'Lát gọi cậu nhé.', '嗯嗯', 1, '嗯嗯 là “ừ, biết rồi”, không lạnh cũng không nồng.'],
    ['對不起我會晚到', 'Xin lỗi, mình tới trễ.', '沒關係。', 0, 'Chữ thì tha thứ, dấu chấm thì chưa. Nhắn tin mà chấm câu dễ bị hiểu là giận.'],
    ['對不起我會晚到', 'Xin lỗi, mình tới trễ.', '沒關係啦 慢慢來', 2, '啦 làm câu nhẹ đi, 慢慢來 để họ khỏi cuống.'],
    ['你要吃什麼', 'Cậu ăn gì?', '隨便', 0, 'Nghe như “sao cũng được, mệt quá”.'],
    ['你要吃什麼', 'Cậu ăn gì?', '都可以啊 你想吃什麼', 2, 'Cũng là sao cũng được, nhưng hỏi lại nên thành quan tâm.'],
    ['meeting 改到 3 點', 'Họp đổi sang 3 giờ.', '收到', 1, 'Chuẩn trong công việc, không ai thấy lạnh.']
  ],

  // Chữ tắt, chữ đánh theo âm: [nhóm, chữ, đọc, nghĩa, ghi chú, câu ví dụ?]
  slang: [
    ['Số và chữ cái', '88', 'bā bā', 'bye bye', 'Người trên ba mươi dùng nhiều hơn. Giới trẻ gõ 掰掰.'],
    ['Số và chữ cái', '3Q', 'sān kiu', 'cảm ơn (thank you)', '3 đọc sān, cộng chữ Q. Chỉ dùng với bạn bè.'],
    ['Số và chữ cái', '+1', 'jiā yī', 'tính cả tôi; tôi cũng thế', 'Đặt nước chung, đăng ký, hay chỉ để đồng tình.'],
    ['Số và chữ cái', '94', 'jiǔ sì', 'chính là, đúng là', 'Nhại 就是 (jiù shì). Giọng Đài Loan đọc shì gần như sì nên mới giống. Hơi cũ rồi.'],
    ['Số và chữ cái', '520', 'wǔ èr líng', 'anh yêu em', 'Nhại 我愛你. Ngày 20/5 nhiều cặp chọn đi đăng ký kết hôn.'],
    ['Số và chữ cái', 'QQ', '', 'buồn, khóc', 'Hai con mắt chảy nước mắt. Nhưng 很Q khi nói về đồ ăn là dai giòn.'],
    ['Số và chữ cái', 'XD', '', 'cười to', 'Nghiêng đầu sang trái sẽ thấy mặt cười nhắm mắt.'],
    ['Số và chữ cái', 'CP值', 'CP zhí', 'đáng tiền tới đâu', 'CP值很高 là rẻ mà ngon. Đọc bài đánh giá quán nào cũng gặp.'],
    ['Gõ bằng chú âm', 'ㄏㄏ', 'hē hē', 'hề hề', 'Bằng 呵呵: có thể là cười nhạt. Cẩn thận.'],
    ['Gõ bằng chú âm', 'ㄎㄎ', 'kē kē', 'cười khúc khích', 'Nhẹ và tinh nghịch hơn ㄏㄏ.'],
    ['Gõ bằng chú âm', 'ㄅㄅ', 'bāi bāi', 'bye bye', 'Lấy âm đầu của 掰掰.'],
    ['Gõ bằng chú âm', 'ㄟ', 'ei', 'ê, này', 'Viết chuẩn là 欸.'],
    ['Gõ bằng chú âm', 'ㄉ', 'de', 'chữ 的 viết tắt', '我ㄉ là 我的. Cả câu toàn kiểu này gọi là 注音文, nhiều người khó chịu.'],
    ['Gõ bằng chú âm', 'ㄇ', 'ma', 'chữ 嗎 viết tắt', '好ㄇ là 好嗎.'],
    ['Nói kiểu Đài Loan', '母湯', 'mǔ tāng', 'không được đâu', 'Nhại tiếng Đài 毋通 (m̄-thang). Không liên quan gì tới mẹ hay canh.'],
    ['Nói kiểu Đài Loan', '甘溫', 'gān wēn', 'cảm ơn', 'Nhại 感恩 đọc theo tiếng Đài.'],
    ['Nói kiểu Đài Loan', '揪', 'jiū', 'rủ', '揪團 là rủ cả nhóm. 下次揪我: lần sau rủ mình với.'],
    ['Nói kiểu Đài Loan', '安安', 'ān ān', 'chào', 'Chào khi vào nhóm chat, giờ thường gõ cho vui.'],
    ['Cảm xúc', '笑死', 'xiào sǐ', 'cười chết mất', 'Bằng “haha” của bây giờ.'],
    ['Cảm xúc', '傻眼', 'shǎ yǎn', 'cạn lời', 'Khi gặp chuyện vô lý. 我傻眼.'],
    ['Cảm xúc', '扯', 'chě', 'vô lý hết sức', '太扯了: quá sức tưởng tượng, có khi là khen.'],
    ['Cảm xúc', '超派', 'chāo pài', 'quá ngầu, quá dữ', 'Gốc từ 反派 (vai phản diện). Giới trẻ dùng đùa.'],
    ['Cảm xúc', '厭世', 'yàn shì', 'chán đời', 'Thường nói đùa vào sáng thứ Hai.'],
    ['Cảm xúc', '是在哈囉', 'shì zài hā luó', 'gì vậy trời?', 'Mỉa ai làm chuyện khó hiểu. Đừng dùng với người lớn.'],
    ['Đọc bài đăng', '已讀不回', 'yǐ dú bù huí', 'xem rồi không trả lời', 'Ứng dụng hiện 已讀 khi người kia đã mở tin.'],
    ['Đọc bài đăng', '已讀亂回', 'yǐ dú luàn huí', 'trả lời trớt quớt cho vui', 'Hỏi một đằng, cố tình đáp một nẻo.'],
    ['Đọc bài đăng', '推', 'tuī', 'đồng ý, nên thử', 'Từ diễn đàn PTT. 大推 là rất nên thử.'],
    ['Đọc bài đăng', '雷', 'léi', 'dở, dính bẫy', '踩雷 là vào phải quán dở. 防雷 là “cảnh báo lộ nội dung phim”.'],
    ['Đọc bài đăng', '私訊', 'sī xùn', 'nhắn riêng', 'Cũng nói 密我, 小盒子. 意者私訊: ai muốn mua thì nhắn riêng.'],
    ['Đọc bài đăng', '原PO', 'yuán PO', 'người đăng bài', 'PO là “post” đọc theo kiểu Đài Loan: PO文 là đăng bài.'],
    ['Nghe thì hiểu, đừng bắt chước', '87', 'bā qī', 'đồ ngốc', 'Nhại 白痴. Bạn thân đùa nhau được, người lạ thì thành chửi.'],
    ['Nghe thì hiểu, đừng bắt chước', '靠', 'kào', 'chết tiệt', 'Buột miệng khi bực. Lịch sự hơn thì nói 天啊 hoặc 哎唷.'],
    ['Nghe thì hiểu, đừng bắt chước', '北七', 'běi qī', 'đồ khờ', 'Nhại cách đọc tiếng Đài của 白痴.']
  ]
};

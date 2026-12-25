/* Gói từ vựng theo chủ đề, có hình minh họa.
   Mỗi từ: [chữ, pinyin (cách đọc Đài Loan), nghĩa, hình (emoji OpenMoji hoặc "c:tên" cho hình tự vẽ), câu ví dụ, nghĩa câu, ghi chú] */
window.TOPICS = [
  {
    id: 'food', title: 'Ẩm thực Đài Loan', level: 'A1', pic: '🧋', desc: 'Món ăn, đồ uống quen thuộc ở Đài Loan.',
    words: [
      ['珍珠奶茶', 'zhēn zhū nǎi chá', 'trà sữa trân châu', '🧋', '我每天下午都喝一杯珍珠奶茶。', 'Chiều nào tôi cũng uống một ly trà sữa trân châu.', 'Đặc sản nổi tiếng của Đài Loan, gọi tắt là 珍奶.'],
      ['牛肉麵', 'niú ròu miàn', 'mì bò', '🍜', '這家店的牛肉麵很有名。', 'Mì bò của quán này rất nổi tiếng.'],
      ['滷肉飯', 'lǔ ròu fàn', 'cơm thịt kho băm', '🍚', '滷肉飯又便宜又好吃。', 'Cơm thịt kho băm vừa rẻ vừa ngon.', 'Món cơm bình dân rất phổ biến ở Đài Loan.'],
      ['小籠包', 'xiǎo lóng bāo', 'bánh bao nhỏ hấp', '🥟', '我們點了一籠小籠包。', 'Chúng tôi gọi một xửng tiểu long bao.'],
      ['便當', 'biàn dāng', 'cơm hộp', '🍱', '中午我吃公司附近的便當。', 'Trưa tôi ăn cơm hộp gần công ty.', 'Đài Loan dùng 便當; đại lục hay nói 盒饭.'],
      ['豆漿', 'dòu jiāng', 'sữa đậu nành', '🥛', '早餐我喜歡喝熱豆漿。', 'Bữa sáng tôi thích uống sữa đậu nành nóng.'],
      ['鳳梨酥', 'fèng lí sū', 'bánh dứa', '🍍', '鳳梨酥是很受歡迎的伴手禮。', 'Bánh dứa là món quà mang về rất được ưa chuộng.', 'Đài Loan gọi quả dứa là 鳳梨; đại lục: 菠萝.'],
      ['芒果冰', 'máng guǒ bīng', 'đá bào xoài', '🍧', '夏天一定要吃芒果冰。', 'Mùa hè nhất định phải ăn đá bào xoài.'],
      ['鹽酥雞', 'yán sū jī', 'gà rán muối tiêu', '🍗', '晚上我們去夜市買鹽酥雞。', 'Tối nay chúng ta đi chợ đêm mua gà rán muối tiêu.'],
      ['水餃', 'shuǐ jiǎo', 'sủi cảo luộc', '🥟', '你要幾顆水餃？', 'Bạn muốn mấy cái sủi cảo?', 'Ở Đài Loan đếm sủi cảo bằng 顆.'],
      ['咖啡', 'kā fēi', 'cà phê', '☕', '我早上一定要喝咖啡。', 'Buổi sáng tôi nhất định phải uống cà phê.'],
      ['茶', 'chá', 'trà', '🍵', '台灣的烏龍茶很香。', 'Trà ô long Đài Loan rất thơm.'],
      ['水果', 'shuǐ guǒ', 'trái cây', '🍎', '台灣的水果又甜又便宜。', 'Trái cây Đài Loan vừa ngọt vừa rẻ.'],
      ['蛋', 'dàn', 'trứng', '🥚', '我早餐吃了兩個蛋。', 'Bữa sáng tôi ăn hai quả trứng.'],
      ['早餐', 'zǎo cān', 'bữa sáng', '🍳', '台灣的早餐店很多。', 'Ở Đài Loan có rất nhiều tiệm bán đồ ăn sáng.'],
      ['飲料', 'yǐn liào', 'đồ uống', '🥤', '你要喝什麼飲料？', 'Bạn muốn uống gì?']
    ]
  },
  {
    id: 'transport', title: 'Giao thông', level: 'A1', pic: '🚇', desc: 'Phương tiện, đường đi, thẻ đi tàu.',
    words: [
      ['捷運', 'jié yùn', 'tàu điện ngầm (MRT)', '🚇', '我每天搭捷運上班。', 'Mỗi ngày tôi đi tàu điện ngầm đi làm.', 'Đài Loan: 捷運; đại lục: 地铁.'],
      ['公車', 'gōng chē', 'xe buýt', '🚌', '公車站在銀行旁邊。', 'Trạm xe buýt ở cạnh ngân hàng.', 'Đài Loan: 公車; đại lục: 公交车.'],
      ['機車', 'jī chē', 'xe máy', '🛵', '很多台灣人騎機車上班。', 'Nhiều người Đài Loan đi xe máy đi làm.', 'Đại lục: 摩托车. Ở Đài Loan, 機車 còn là tiếng lóng “khó ưa”.'],
      ['計程車', 'jì chéng chē', 'taxi', '🚕', '下雨了，我們叫計程車吧。', 'Trời mưa rồi, mình gọi taxi nhé.', 'Đài Loan: 計程車; đại lục: 出租车.'],
      ['高鐵', 'gāo tiě', 'tàu cao tốc', '🚄', '搭高鐵從台北到台南只要兩個小時。', 'Đi tàu cao tốc từ Đài Bắc đến Đài Nam chỉ mất hai tiếng.'],
      ['火車', 'huǒ chē', 'tàu hỏa', '🚆', '我想坐火車去花蓮。', 'Tôi muốn đi tàu hỏa đến Hoa Liên.'],
      ['腳踏車', 'jiǎo tà chē', 'xe đạp', '🚲', '週末我們去河邊騎腳踏車。', 'Cuối tuần chúng tôi đi đạp xe ở bờ sông.', 'Đài Loan: 腳踏車 hoặc 單車; đại lục: 自行车.'],
      ['飛機', 'fēi jī', 'máy bay', '✈️', '我搭飛機回越南。', 'Tôi đi máy bay về Việt Nam.'],
      ['機場', 'jī chǎng', 'sân bay', '🛫', '桃園機場離台北不遠。', 'Sân bay Đào Viên không xa Đài Bắc.'],
      ['悠遊卡', 'yōu yóu kǎ', 'thẻ EasyCard (thẻ đi tàu, xe)', '💳', '搭捷運可以用悠遊卡。', 'Đi tàu điện ngầm có thể dùng thẻ EasyCard.'],
      ['紅綠燈', 'hóng lǜ dēng', 'đèn giao thông', '🚦', '過了紅綠燈就到了。', 'Qua đèn giao thông là tới.'],
      ['車站', 'chē zhàn', 'nhà ga, bến xe', '🚉', '我在車站等你。', 'Tôi đợi bạn ở nhà ga.'],
      ['停車場', 'tíng chē chǎng', 'bãi đỗ xe', '🅿️', '公司的停車場已經滿了。', 'Bãi đỗ xe của công ty đã đầy rồi.'],
      ['安全帽', 'ān quán mào', 'mũ bảo hiểm', '⛑️', '騎機車一定要戴安全帽。', 'Đi xe máy nhất định phải đội mũ bảo hiểm.'],
      ['左轉', 'zuǒ zhuǎn', 'rẽ trái', '⬅️', '前面路口左轉。', 'Đến ngã tư phía trước thì rẽ trái.'],
      ['右轉', 'yòu zhuǎn', 'rẽ phải', '➡️', '請在第二個紅綠燈右轉。', 'Xin rẽ phải ở đèn giao thông thứ hai.']
    ]
  },
  {
    id: 'daily', title: 'Sinh hoạt hằng ngày', level: 'A1', pic: '⏰', desc: 'Những việc làm mỗi ngày.',
    words: [
      ['起床', 'qǐ chuáng', 'thức dậy', '⏰', '我每天七點起床。', 'Mỗi ngày tôi dậy lúc bảy giờ.'],
      ['刷牙', 'shuā yá', 'đánh răng', '🪥', '睡覺以前要刷牙。', 'Trước khi ngủ phải đánh răng.'],
      ['洗澡', 'xǐ zǎo', 'tắm', '🛁', '我習慣晚上洗澡。', 'Tôi quen tắm vào buổi tối.'],
      ['睡覺', 'shuì jiào', 'ngủ', '😴', '昨天我十二點才睡覺。', 'Hôm qua mười hai giờ tôi mới đi ngủ.'],
      ['吃飯', 'chī fàn', 'ăn cơm', '🍽️', '我們一起去吃飯吧！', 'Chúng ta cùng đi ăn cơm nhé!'],
      ['上班', 'shàng bān', 'đi làm', '💼', '我八點半上班。', 'Tôi vào làm lúc tám rưỡi.'],
      ['下班', 'xià bān', 'tan làm', '🏠', '下班以後我去運動。', 'Tan làm xong tôi đi tập thể dục.'],
      ['買東西', 'mǎi dōng xī', 'mua đồ', '🛍️', '週末我常常去買東西。', 'Cuối tuần tôi thường đi mua đồ.', 'Người Đài Loan thường đọc 東西 là dōngxī, giữ thanh 1.'],
      ['運動', 'yùn dòng', 'tập thể dục, thể thao', '🏋️', '你平常做什麼運動？', 'Bình thường bạn chơi môn thể thao gì?'],
      ['跑步', 'pǎo bù', 'chạy bộ', '🏃', '我每天早上去公園跑步。', 'Sáng nào tôi cũng ra công viên chạy bộ.'],
      ['看電影', 'kàn diàn yǐng', 'xem phim', '🎬', '我們晚上去看電影好不好？', 'Tối nay mình đi xem phim được không?'],
      ['聽音樂', 'tīng yīn yuè', 'nghe nhạc', '🎧', '我喜歡一邊工作一邊聽音樂。', 'Tôi thích vừa làm việc vừa nghe nhạc.'],
      ['打掃', 'dǎ sǎo', 'dọn dẹp', '🧹', '星期六我要打掃房間。', 'Thứ Bảy tôi phải dọn dẹp phòng.'],
      ['洗衣服', 'xǐ yī fú', 'giặt quần áo', '🧺', '我用洗衣機洗衣服。', 'Tôi giặt quần áo bằng máy giặt.'],
      ['做飯', 'zuò fàn', 'nấu cơm', '🧑‍🍳', '我太太很會做飯。', 'Vợ tôi nấu ăn rất giỏi.'],
      ['散步', 'sàn bù', 'đi dạo', '🚶', '吃完飯我們去散步。', 'Ăn xong mình đi dạo.']
    ]
  },
  {
    id: 'weather', title: 'Thời tiết và mùa', level: 'A1', pic: '🌤️', desc: 'Nắng, mưa, bão và bốn mùa ở Đài Loan.',
    words: [
      ['天氣', 'tiān qì', 'thời tiết', '🌤️', '今天天氣很好。', 'Hôm nay thời tiết rất đẹp.'],
      ['太陽', 'tài yáng', 'mặt trời', '☀️', '今天太陽好大。', 'Hôm nay nắng to quá.'],
      ['下雨', 'xià yǔ', 'mưa', '🌧️', '台北常常下雨。', 'Đài Bắc thường xuyên mưa.'],
      ['雨傘', 'yǔ sǎn', 'cái ô', '☂️', '出門記得帶雨傘。', 'Ra ngoài nhớ mang ô.'],
      ['颱風', 'tái fēng', 'bão', '🌀', '颱風來了，明天不用上班。', 'Bão đến rồi, ngày mai không phải đi làm.', 'Khi bão lớn, chính quyền địa phương ở Đài Loan có thể cho nghỉ làm, nghỉ học (颱風假).'],
      ['打雷', 'dǎ léi', 'sấm', '⛈️', '外面在打雷，好可怕。', 'Bên ngoài đang có sấm, sợ quá.'],
      ['雪', 'xuě', 'tuyết', '❄️', '合歡山冬天會下雪。', 'Núi Hợp Hoan mùa đông có tuyết rơi.'],
      ['熱', 'rè', 'nóng', '🥵', '台北的夏天很熱。', 'Mùa hè Đài Bắc rất nóng.'],
      ['冷', 'lěng', 'lạnh', '🥶', '今天有點冷，多穿一點。', 'Hôm nay hơi lạnh, mặc thêm áo nhé.'],
      ['春天', 'chūn tiān', 'mùa xuân', '🌸', '春天可以去陽明山看花。', 'Mùa xuân có thể lên núi Dương Minh ngắm hoa.'],
      ['夏天', 'xià tiān', 'mùa hè', '🏖️', '夏天我們去海邊玩。', 'Mùa hè chúng tôi đi biển chơi.'],
      ['秋天', 'qiū tiān', 'mùa thu', '🍁', '秋天的天氣最舒服。', 'Thời tiết mùa thu dễ chịu nhất.'],
      ['冬天', 'dōng tiān', 'mùa đông', '⛄', '台灣的冬天不太冷。', 'Mùa đông ở Đài Loan không lạnh lắm.'],
      ['冷氣', 'lěng qì', 'máy lạnh', '🌬️', '辦公室的冷氣太冷了。', 'Máy lạnh văn phòng lạnh quá.', 'Đài Loan: 冷氣; đại lục: 空调.'],
      ['溫度', 'wēn dù', 'nhiệt độ', '🌡️', '今天的溫度是三十五度。', 'Nhiệt độ hôm nay là ba mươi lăm độ.'],
      ['彩虹', 'cǎi hóng', 'cầu vồng', '🌈', '雨停了，天上有彩虹。', 'Mưa tạnh rồi, trên trời có cầu vồng.']
    ]
  },
  {
    id: 'office', title: 'Văn phòng', level: 'A2', pic: '💻', desc: 'Đồ dùng và việc thường gặp ở công ty.',
    words: [
      ['電腦', 'diàn nǎo', 'máy tính', '🖥️', '我的電腦又當機了。', 'Máy tính của tôi lại bị treo rồi.', 'Đài Loan nói máy bị treo là 當機.'],
      ['筆電', 'bǐ diàn', 'máy tính xách tay', '💻', '開會的時候請帶筆電。', 'Khi họp xin mang theo laptop.', 'Đài Loan: 筆電 (viết tắt 筆記型電腦); đại lục: 笔记本电脑.'],
      ['手機', 'shǒu jī', 'điện thoại di động', '📱', '開會的時候請把手機關靜音。', 'Khi họp xin để điện thoại ở chế độ im lặng.'],
      ['印表機', 'yìn biǎo jī', 'máy in', '🖨️', '印表機沒有紙了。', 'Máy in hết giấy rồi.', 'Đài Loan: 印表機; đại lục: 打印机.'],
      ['鍵盤', 'jiàn pán', 'bàn phím', '⌨️', '這個鍵盤打字很舒服。', 'Bàn phím này gõ rất êm.'],
      ['滑鼠', 'huá shǔ', 'chuột máy tính', '🖱️', '我的滑鼠沒電了。', 'Chuột của tôi hết pin rồi.', 'Đài Loan: 滑鼠; đại lục: 鼠标.'],
      ['螢幕', 'yíng mù', 'màn hình', '📺', '請看一下螢幕上的數據。', 'Xin xem số liệu trên màn hình.', 'Đài Loan: 螢幕; đại lục: 屏幕.'],
      ['文件', 'wén jiàn', 'văn bản, tài liệu giấy', '📄', '這份文件需要經理簽名。', 'Văn bản này cần giám đốc ký.'],
      ['資料夾', 'zī liào jiá', 'thư mục, bìa hồ sơ', '📁', '檔案在共用資料夾裡。', 'File nằm trong thư mục dùng chung.', 'Đài Loan đọc 夾 là jiá.'],
      ['會議', 'huì yì', 'cuộc họp', '👥', '下午兩點有一個會議。', 'Hai giờ chiều có một cuộc họp.'],
      ['行事曆', 'xíng shì lì', 'lịch làm việc', '📅', '我把會議加到行事曆了。', 'Tôi đã thêm cuộc họp vào lịch.'],
      ['電子郵件', 'diàn zǐ yóu jiàn', 'email', '📧', '請用電子郵件把報告寄給我。', 'Xin gửi báo cáo cho tôi qua email.', 'Người Đài Loan cũng nói thẳng “email”.'],
      ['名片', 'míng piàn', 'danh thiếp', '📇', '這是我的名片，請多指教。', 'Đây là danh thiếp của tôi, mong được chỉ giáo.'],
      ['筆', 'bǐ', 'bút', '🖊️', '可以借我一支筆嗎？', 'Cho tôi mượn một cây bút được không?'],
      ['迴紋針', 'huí wén zhēn', 'kẹp giấy', '📎', '用迴紋針把這些紙夾起來。', 'Dùng kẹp giấy kẹp mấy tờ này lại.'],
      ['薪水', 'xīn shuǐ', 'tiền lương', '💰', '公司每個月五號發薪水。', 'Công ty trả lương vào ngày mùng 5 hằng tháng.']
    ]
  },
  {
    id: 'shopping', title: 'Mua sắm và tiền', level: 'A2', pic: '🏪', desc: 'Cửa hàng tiện lợi, chợ đêm, trả tiền.',
    words: [
      ['便利商店', 'biàn lì shāng diàn', 'cửa hàng tiện lợi', '🏪', '台灣的便利商店二十四小時都開。', 'Cửa hàng tiện lợi ở Đài Loan mở cửa 24 giờ.', 'Ở Đài Loan có thể đóng tiền điện, gửi hàng, in tài liệu tại cửa hàng tiện lợi.'],
      ['超市', 'chāo shì', 'siêu thị', '🛒', '我下班以後去超市買菜。', 'Tan làm tôi đi siêu thị mua đồ ăn.'],
      ['夜市', 'yè shì', 'chợ đêm', '🏮', '週末的夜市人很多。', 'Chợ đêm cuối tuần rất đông người.'],
      ['錢', 'qián', 'tiền', '💵', '這個多少錢？', 'Cái này bao nhiêu tiền?'],
      ['信用卡', 'xìn yòng kǎ', 'thẻ tín dụng', '💳', '可以刷信用卡嗎？', 'Có thể quẹt thẻ tín dụng không?', 'Quẹt thẻ: 刷卡 (shuākǎ).'],
      ['發票', 'fā piào', 'hóa đơn', '🧾', '台灣的發票可以對獎。', 'Hóa đơn ở Đài Loan có thể dò thưởng.', 'Hóa đơn Đài Loan có số dò xổ số hai tháng một lần.'],
      ['打折', 'dǎ zhé', 'giảm giá', '🏷️', '這件衣服打八折。', 'Bộ quần áo này giảm 20%.', 'Chú ý: 打八折 = trả 80% giá, tức giảm 20%.'],
      ['貴', 'guì', 'đắt', '💎', '這裡的東西有點貴。', 'Đồ ở đây hơi đắt.'],
      ['便宜', 'pián yí', 'rẻ', '🪙', '夜市的衣服很便宜。', 'Quần áo ở chợ đêm rất rẻ.'],
      ['衣服', 'yī fú', 'quần áo', '👕', '我想買幾件新衣服。', 'Tôi muốn mua vài bộ quần áo mới.', 'Người Đài Loan thường đọc yīfú, giữ thanh 2 ở 服.'],
      ['鞋子', 'xié zi', 'giày', '👟', '這雙鞋子很好穿。', 'Đôi giày này đi rất êm.'],
      ['包包', 'bāo bāo', 'túi xách', '👜', '她買了一個新包包。', 'Cô ấy mua một cái túi xách mới.', 'Cách nói khẩu ngữ rất phổ biến ở Đài Loan.'],
      ['禮物', 'lǐ wù', 'quà', '🎁', '這是送給你的禮物。', 'Đây là quà tặng bạn.'],
      ['試穿', 'shì chuān', 'mặc thử', '👗', '我可以試穿嗎？', 'Tôi có thể mặc thử không?'],
      ['排隊', 'pái duì', 'xếp hàng', '🧍', '這家店要排隊很久。', 'Quán này phải xếp hàng rất lâu.'],
      ['塑膠袋', 'sù jiāo dài', 'túi ni lông', '🛍️', '需要塑膠袋嗎？一個一元。', 'Cần túi ni lông không? Một cái một đồng.', 'Đài Loan thu phí túi ni lông ở nhiều cửa hàng.']
    ]
  },
  {
    id: 'health', title: 'Sức khỏe', level: 'A2', pic: '🏥', desc: 'Đi khám bệnh, cơ thể, triệu chứng.',
    words: [
      ['醫院', 'yī yuàn', 'bệnh viện', '🏥', '我陪朋友去醫院看病。', 'Tôi đi cùng bạn đến bệnh viện khám bệnh.'],
      ['醫生', 'yī shēng', 'bác sĩ', '🧑‍⚕️', '醫生說我要多休息。', 'Bác sĩ nói tôi cần nghỉ ngơi nhiều.'],
      ['護理師', 'hù lǐ shī', 'y tá, điều dưỡng', '👩‍⚕️', '護理師幫我量體溫。', 'Y tá đo nhiệt độ cho tôi.', 'Tên gọi chính thức hiện nay ở Đài Loan; trước đây gọi là 護士.'],
      ['藥', 'yào', 'thuốc', '💊', '這個藥一天吃三次。', 'Thuốc này ngày uống ba lần.'],
      ['感冒', 'gǎn mào', 'cảm cúm', '🤧', '我感冒了，一直流鼻水。', 'Tôi bị cảm, cứ chảy nước mũi.'],
      ['發燒', 'fā shāo', 'sốt', '🤒', '他昨天晚上發燒了。', 'Tối qua anh ấy bị sốt.'],
      ['頭痛', 'tóu tòng', 'đau đầu', '🤕', '我頭痛，想早一點回家。', 'Tôi đau đầu, muốn về nhà sớm một chút.'],
      ['牙醫', 'yá yī', 'nha sĩ', '🦷', '我明天要去看牙醫。', 'Ngày mai tôi phải đi nha sĩ.'],
      ['健保卡', 'jiàn bǎo kǎ', 'thẻ bảo hiểm y tế', '🪪', '看病要帶健保卡。', 'Đi khám bệnh phải mang thẻ bảo hiểm y tế.', 'Thẻ của hệ thống bảo hiểm y tế toàn dân Đài Loan (全民健保).'],
      ['口罩', 'kǒu zhào', 'khẩu trang', '😷', '去醫院要戴口罩。', 'Đến bệnh viện phải đeo khẩu trang.'],
      ['眼睛', 'yǎn jīng', 'mắt', '👁️', '一直看螢幕，眼睛很累。', 'Nhìn màn hình suốt, mắt rất mỏi.', 'Người Đài Loan thường đọc yǎnjīng, giữ thanh 1.'],
      ['耳朵', 'ěr duo', 'tai', '👂', '我的耳朵有點痛。', 'Tai tôi hơi đau.'],
      ['手', 'shǒu', 'tay', '✋', '吃飯以前要洗手。', 'Trước khi ăn phải rửa tay.'],
      ['腳', 'jiǎo', 'chân, bàn chân', '🦶', '走了一天，腳好痠。', 'Đi cả ngày, chân mỏi quá.'],
      ['心臟', 'xīn zàng', 'tim', '🫀', '多運動對心臟很好。', 'Tập thể dục nhiều rất tốt cho tim.'],
      ['休息', 'xiū xí', 'nghỉ ngơi', '🛌', '你看起來很累，休息一下吧。', 'Trông bạn rất mệt, nghỉ một chút đi.', 'Đài Loan đọc 息 là xí.']
    ]
  },
  {
    id: 'people', title: 'Gia đình và con người', level: 'A1', pic: '👨‍👩‍👧', desc: 'Người thân, nghề nghiệp, vật nuôi.',
    words: [
      ['爸爸', 'bà ba', 'bố', '👨', '我爸爸是老師。', 'Bố tôi là giáo viên.'],
      ['媽媽', 'mā ma', 'mẹ', '👩', '媽媽做的菜最好吃。', 'Món mẹ nấu ngon nhất.'],
      ['哥哥', 'gē ge', 'anh trai', '👦', '我哥哥在台中工作。', 'Anh trai tôi làm việc ở Đài Trung.'],
      ['姐姐', 'jiě jie', 'chị gái', '👧', '我姐姐比我大三歲。', 'Chị tôi lớn hơn tôi ba tuổi.'],
      ['弟弟', 'dì di', 'em trai', '🧒', '我弟弟還是學生。', 'Em trai tôi vẫn còn là học sinh.'],
      ['爺爺', 'yé ye', 'ông nội', '👴', '爺爺每天早上去公園散步。', 'Sáng nào ông nội cũng ra công viên đi dạo.'],
      ['奶奶', 'nǎi nai', 'bà nội', '👵', '奶奶很會做菜。', 'Bà nội nấu ăn rất giỏi.'],
      ['朋友', 'péng yǒu', 'bạn bè', '🧑‍🤝‍🧑', '他是我在台灣最好的朋友。', 'Anh ấy là người bạn thân nhất của tôi ở Đài Loan.'],
      ['小孩', 'xiǎo hái', 'trẻ con', '👶', '你有小孩嗎？', 'Bạn có con chưa?', 'Người Đài Loan hay nói 小孩 hoặc 小朋友.'],
      ['老師', 'lǎo shī', 'giáo viên', '🧑‍🏫', '我的中文老師是台南人。', 'Giáo viên tiếng Trung của tôi là người Đài Nam.'],
      ['學生', 'xué shēng', 'học sinh, sinh viên', '🧑‍🎓', '這些學生都是越南人。', 'Những sinh viên này đều là người Việt.'],
      ['工程師', 'gōng chéng shī', 'kỹ sư', '🧑‍🔧', '我是電子工程師。', 'Tôi là kỹ sư điện tử.'],
      ['同事', 'tóng shì', 'đồng nghiệp', '👥', '我的同事都很友善。', 'Đồng nghiệp của tôi đều rất thân thiện.'],
      ['狗', 'gǒu', 'con chó', '🐶', '我家養了一隻狗。', 'Nhà tôi nuôi một con chó.'],
      ['貓', 'māo', 'con mèo', '🐱', '這隻貓好可愛！', 'Con mèo này dễ thương quá!']
    ]
  },
  {
    id: 'feelings', title: 'Cảm xúc', level: 'A2', pic: '😄', desc: 'Nói về tâm trạng và cảm giác.',
    words: [
      ['開心', 'kāi xīn', 'vui vẻ', '😄', '今天收到禮物，我很開心。', 'Hôm nay nhận được quà, tôi rất vui.'],
      ['難過', 'nán guò', 'buồn', '😢', '聽到這個消息，我很難過。', 'Nghe tin này, tôi rất buồn.'],
      ['生氣', 'shēng qì', 'tức giận', '😠', '你為什麼生氣？', 'Sao bạn giận vậy?'],
      ['緊張', 'jǐn zhāng', 'hồi hộp, căng thẳng', '😰', '明天要考試，我好緊張。', 'Mai thi rồi, tôi hồi hộp quá.'],
      ['累', 'lèi', 'mệt', '😩', '加班到十點，真的很累。', 'Tăng ca đến mười giờ, thật sự rất mệt.'],
      ['害怕', 'hài pà', 'sợ', '😨', '我害怕打雷。', 'Tôi sợ sấm.'],
      ['驚訝', 'jīng yà', 'ngạc nhiên', '😮', '大家都很驚訝。', 'Mọi người đều rất ngạc nhiên.'],
      ['無聊', 'wú liáo', 'chán', '😑', '這部電影有點無聊。', 'Bộ phim này hơi chán.'],
      ['感動', 'gǎn dòng', 'cảm động', '🥹', '這個故事讓我很感動。', 'Câu chuyện này làm tôi rất cảm động.'],
      ['放心', 'fàng xīn', 'yên tâm', '😌', '放心，我會準時到。', 'Yên tâm, tôi sẽ đến đúng giờ.'],
      ['喜歡', 'xǐ huān', 'thích', '😍', '我很喜歡台灣的生活。', 'Tôi rất thích cuộc sống ở Đài Loan.', 'Người Đài Loan thường đọc xǐhuān, giữ thanh 1.'],
      ['討厭', 'tǎo yàn', 'ghét', '😒', '我討厭塞車。', 'Tôi ghét kẹt xe.']
    ]
  },
  {
    id: 'places', title: 'Nơi chốn trong thành phố', level: 'A1', pic: '🏙️', desc: 'Những địa điểm hay đến.',
    words: [
      ['學校', 'xué xiào', 'trường học', '🏫', '我的學校在捷運站旁邊。', 'Trường tôi ở cạnh ga tàu điện ngầm.'],
      ['公園', 'gōng yuán', 'công viên', '🏞️', '週末公園裡有很多小孩。', 'Cuối tuần trong công viên có rất nhiều trẻ con.'],
      ['銀行', 'yín háng', 'ngân hàng', '🏦', '我要去銀行換錢。', 'Tôi phải ra ngân hàng đổi tiền.'],
      ['郵局', 'yóu jú', 'bưu điện', '🏤', '郵局幾點開門？', 'Bưu điện mấy giờ mở cửa?'],
      ['餐廳', 'cān tīng', 'nhà hàng', '🍴', '這家餐廳要先訂位。', 'Nhà hàng này phải đặt chỗ trước.'],
      ['圖書館', 'tú shū guǎn', 'thư viện', '📚', '我常常在圖書館讀書。', 'Tôi thường học bài ở thư viện.'],
      ['飯店', 'fàn diàn', 'khách sạn', '🏨', '客戶住在台北車站附近的飯店。', 'Khách hàng ở khách sạn gần ga Đài Bắc.', 'Ở Đài Loan 飯店 thường là khách sạn, quán ăn gọi là 餐廳.'],
      ['工廠', 'gōng chǎng', 'nhà máy', '🏭', '我們的工廠在新竹。', 'Nhà máy của chúng tôi ở Tân Trúc.'],
      ['辦公室', 'bàn gōng shì', 'văn phòng', '🏢', '我的辦公室在十樓。', 'Văn phòng của tôi ở tầng mười.'],
      ['家', 'jiā', 'nhà', '🏠', '我家離公司很近。', 'Nhà tôi rất gần công ty.'],
      ['海邊', 'hǎi biān', 'bờ biển', '🌊', '我們去海邊看日落。', 'Mình ra biển ngắm hoàng hôn.'],
      ['山', 'shān', 'núi', '⛰️', '台灣有很多高山。', 'Đài Loan có rất nhiều núi cao.'],
      ['廁所', 'cè suǒ', 'nhà vệ sinh', '🚻', '請問廁所在哪裡？', 'Xin hỏi nhà vệ sinh ở đâu?', 'Lịch sự hơn có thể nói 洗手間.'],
      ['電梯', 'diàn tī', 'thang máy', '🛗', '電梯在大門右邊。', 'Thang máy ở bên phải cửa chính.'],
      ['市場', 'shì chǎng', 'chợ; thị trường', '🧺', '我早上去市場買菜。', 'Buổi sáng tôi đi chợ mua thức ăn.']
    ]
  },
  {
    id: 'parts', title: 'Linh kiện điện tử', level: 'A2', pic: 'c:capacitor', pro: true, desc: 'Hình linh kiện và ký hiệu, dùng cho công việc điện tử công suất.',
    words: [
      ['電阻', 'diàn zǔ', 'điện trở', 'c:resistor', '這顆電阻是十千歐姆。', 'Con điện trở này là 10 kΩ.'],
      ['電容', 'diàn róng', 'tụ điện', 'c:capacitor', '電解電容要注意正負極。', 'Tụ hóa phải chú ý cực dương, cực âm.'],
      ['電感', 'diàn gǎn', 'cuộn cảm', 'c:inductor', '電感的電流不能突然改變。', 'Dòng điện qua cuộn cảm không thể thay đổi đột ngột.'],
      ['二極體', 'èr jí tǐ', 'diode', 'c:diode', '二極體只讓電流往一個方向流。', 'Diode chỉ cho dòng điện chạy theo một chiều.', 'Đài Loan: 二極體; đại lục: 二极管.'],
      ['發光二極體', 'fā guāng èr jí tǐ', 'đèn LED', 'c:led', '綠色的發光二極體表示正常運作。', 'Đèn LED xanh lá cho biết đang hoạt động bình thường.', 'Người Đài Loan cũng nói thẳng “LED”.'],
      ['電晶體', 'diàn jīng tǐ', 'transistor', 'c:transistor', '這顆電晶體的耐壓是六百五十伏特。', 'Transistor này chịu được điện áp 650 V.', 'Đài Loan: 電晶體; đại lục: 晶体管.'],
      ['變壓器', 'biàn yā qì', 'máy biến áp', 'c:transformer', '變壓器把高電壓變成低電壓。', 'Máy biến áp biến điện áp cao thành điện áp thấp.'],
      ['保險絲', 'bǎo xiǎn sī', 'cầu chì', 'c:fuse', '電流太大，保險絲就會燒斷。', 'Dòng quá lớn thì cầu chì sẽ bị đứt.'],
      ['開關', 'kāi guān', 'công tắc; khóa chuyển mạch', 'c:switch', '先把開關關掉再接線。', 'Tắt công tắc trước rồi mới nối dây.'],
      ['電池', 'diàn chí', 'pin, ắc quy', '🔋', '這個電池可以充電。', 'Viên pin này có thể sạc lại.'],
      ['插頭', 'chā tóu', 'phích cắm', '🔌', '請把插頭拔掉。', 'Xin rút phích cắm ra.'],
      ['插座', 'chā zuò', 'ổ cắm', 'c:outlet', '台灣的插座是一百一十伏特。', 'Ổ cắm ở Đài Loan là 110 V.'],
      ['燈泡', 'dēng pào', 'bóng đèn', '💡', '燈泡壞了，要換一個新的。', 'Bóng đèn hỏng rồi, phải thay cái mới.'],
      ['馬達', 'mǎ dá', 'động cơ, mô-tơ', 'c:motor', '變頻器可以控制馬達的轉速。', 'Biến tần có thể điều khiển tốc độ quay của động cơ.', 'Đài Loan hay dùng 馬達; đại lục hay dùng 电机.'],
      ['太陽能板', 'tài yáng néng bǎn', 'tấm pin mặt trời', 'c:solar', '屋頂上裝了太陽能板。', 'Trên mái nhà có lắp tấm pin mặt trời.'],
      ['散熱片', 'sàn rè piàn', 'tấm tản nhiệt', 'c:heatsink', '電晶體要裝在散熱片上。', 'Transistor phải gắn lên tấm tản nhiệt.']
    ]
  },
  {
    id: 'power', title: 'Khái niệm điện tử công suất', level: 'B1', pic: 'c:inverter', pro: true, desc: 'Dòng điện, dạng sóng, thiết bị đo và sự cố.',
    words: [
      ['直流電', 'zhí liú diàn', 'điện một chiều (DC)', 'c:dc', '電池提供的是直流電。', 'Pin cung cấp điện một chiều.'],
      ['交流電', 'jiāo liú diàn', 'điện xoay chiều (AC)', 'c:ac', '家裡的插座是交流電。', 'Ổ cắm trong nhà là điện xoay chiều.'],
      ['逆變器', 'nì biàn qì', 'bộ nghịch lưu (inverter)', 'c:inverter', '逆變器把直流電轉換成交流電。', 'Inverter chuyển điện một chiều thành điện xoay chiều.'],
      ['示波器', 'shì bō qì', 'máy hiện sóng', 'c:scope', '用示波器看一下波形。', 'Dùng máy hiện sóng xem dạng sóng một chút.'],
      ['漣波', 'lián bō', 'gợn sóng (ripple)', 'c:ripple', '輸出電壓的漣波太大了。', 'Gợn sóng của điện áp ra lớn quá.', 'Đài Loan: 漣波; đại lục: 纹波.'],
      ['接地', 'jiē dì', 'nối đất', 'c:ground', '機殼一定要接地。', 'Vỏ máy nhất định phải nối đất.'],
      ['短路', 'duǎn lù', 'ngắn mạch', 'c:short', '輸出短路的時候，保護電路會動作。', 'Khi đầu ra bị ngắn mạch, mạch bảo vệ sẽ tác động.'],
      ['電壓', 'diàn yā', 'điện áp', 'c:volt', '請量一下輸入電壓。', 'Xin đo điện áp đầu vào.'],
      ['電流', 'diàn liú', 'dòng điện', 'c:amp', '負載電流是五安培。', 'Dòng tải là 5 A.'],
      ['波形', 'bō xíng', 'dạng sóng', 'c:wave', '這個波形看起來不太正常。', 'Dạng sóng này trông không bình thường lắm.'],
      ['觸電', 'chù diàn', 'điện giật', '⚡', '小心觸電！', 'Cẩn thận điện giật!'],
      ['溫度', 'wēn dù', 'nhiệt độ', '🌡️', '滿載的時候溫度會升高。', 'Khi đầy tải nhiệt độ sẽ tăng.'],
      ['風扇', 'fēng shàn', 'quạt', 'c:fan', '電源供應器裡面有一個風扇。', 'Trong bộ nguồn có một cái quạt.'],
      ['電路板', 'diàn lù bǎn', 'bo mạch', 'c:pcb', '這塊電路板是第二版。', 'Bo mạch này là phiên bản 2.']
    ]
  }
];

/* Hình dùng trong giao diện */
window.UI_PICS = ['📖', '🎯', '🧩', '🏆'];

/* Hình cho các từ trong bài học (nếu không có trong gói chủ đề) */
window.EXTRA_PICS = {
  '忙': '⏳', '好吃': '😋', '工作': '💼', '吃': '🍽️', '學生': '🧑‍🎓', '越南人': '🙋', '台灣人': '🙋‍♀️', '流鼻水': '🤧', '整理': '🗃️', '打開': '🔓', '關': '📴', '放': '📥', '給': '🤲',
  '電影': '🎬', '開車': '🚗', '跑': '🏃', '寫': '✍️', '說': '🗣️', '喝': '🥤', '公司': '🏢', '開會': '👥', '咖啡店': '☕', '早上': '🌅', '晚上': '🌙', '下午': '🌇',
  '今天': '📅', '明天': '📅', '每天': '🔁', '買': '🛒', '去': '🚶', '看': '👀', '檔案': '🗂️', '寄': '📤', '報告': '📊', '電源': '🔌', '塞車': '🚗', '遲到': '⏰', '生病': '🤒',
  '請假': '📝', '加班': '🌙', '偷': '🦹', '颱風': '🌀', '出貨': '📦', '雨': '🌧️', '中文': '🈶', '字': '✍️', '快': '🐇', '慢': '🐢', '漂亮': '🌸', '流利': '🗣️',
  '電動車': '🚘', '科技': '🔬', '市場': '📈', '轉換器': 'c:inverter', '電源供應器': 'c:psu', '量測': 'c:scope', '負載': 'c:amp', '損耗': '🔥', '危險': '⚠️', '放電': 'c:capacitor',
  '電磁干擾': 'c:wave', '過電流': 'c:amp', '故障': '🛠️', '規格書': '📄', '樣品': '📦', '交期': '📅', '報價': '💲', '降壓': 'c:inverter', '升壓': 'c:inverter', '功率': '⚡', '伏特': 'c:volt',
  '效率': '📈', '切換頻率': 'c:wave', '探棒': 'c:scope', '熱阻': 'c:heatsink', '保護電路': '🛡️', '切斷': '✂️', '立刻': '⚡', '絕緣': '🧤', '超過': '📈', '電磁相容': 'c:wave'
};


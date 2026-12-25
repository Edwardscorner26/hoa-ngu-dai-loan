/* Ngoài đời: người Đài Loan nói thật thế nào. Nội dung viết riêng cho trang này.
   scenes[].l[]: s câu nói thật · b câu sách dạy · v nghĩa · w hai nghĩa sai để chọn · k chữ cần bắt · n ghi chú · y cách đáp tự nhiên [câu, nghĩa] · who người nói khác (nếu có)
   {這樣|jiàng}: mấy chữ này nói dính thành một âm. Tiếng thu sẵn ở data/doi.*, thiếu thì đọc bằng giọng của máy. */
window.DOI = {
  scenes: [
    { id: 'arrive', zh: '入境', t: 'Nhập cảnh ở sân bay', npc: 'immig', scene: 'airport', bg: 'store', goal: 'Hộ chiếu, địa chỉ, dấu vân tay, và chuyện mang thịt', l: [
      { s: '護照。來念書還是工作？', b: '請給我您的護照。請問您來台灣是念書還是工作？', v: 'Hộ chiếu. Sang học hay đi làm?', w: ['Hộ chiếu hết hạn rồi. Có visa không?', 'Hộ chiếu đây. Đi du lịch hay thăm bạn?'], k: ['護照', '念書', '工作'], n: 'Một chữ 護照 (hù zhào) là đủ để xin hộ chiếu. Không phải họ khó chịu, chỉ là hàng còn dài.', y: [['來念書的，念碩士。', 'Tôi sang học, học thạc sĩ.'], ['來工作的。', 'Tôi sang làm việc.']] },
      { s: '念哪一間？', b: '請問您念哪一所大學？', v: 'Học trường nào?', w: ['Ở phòng nào?', 'Học ngành gì?'], k: ['哪一間'], n: 'Trường học cũng đếm bằng 間 khi nói miệng.', y: [['台科大。', 'Đại học Khoa học Kỹ thuật Đài Loan.'], ['這是我的入學通知。', 'Đây là giấy báo nhập học của tôi.']] },
      { s: '住哪裡？有地址嗎？', b: '請問您在台灣住在哪裡？請告訴我您的地址。', v: 'Ở đâu? Có địa chỉ không?', w: ['Ở đâu tới? Có vé về không?', 'Ở mấy ngày? Có tiền mặt không?'], k: ['住', '地址'], y: [['住學校宿舍，地址在這裡。', 'Ở ký túc xá trường, địa chỉ đây ạ.'], ['先住朋友家。', 'Trước mắt ở nhà bạn.']] },
      { s: '手指放上來，看鏡頭。', b: '請把您的手指放在這裡，然後看著鏡頭。', v: 'Đặt ngón tay lên, nhìn vào camera.', w: ['Bỏ mũ ra, nhìn vào màn hình.', 'Ký tên vào đây, rồi đưa tay ra.'], k: ['手指', '鏡頭'], n: 'Lấy dấu vân tay và chụp mặt. Bỏ mũ, bỏ kính râm trước cho nhanh.', y: [['這樣可以嗎？', 'Thế này được chưa ạ?'], ['兩隻手都要嗎？', 'Cả hai tay ạ?']] },
      { s: '好了，三十天內要去辦居留證喔。', b: '可以了，請您在三十天之內去申請居留證。', v: 'Xong rồi, trong 30 ngày phải đi làm thẻ cư trú nhé.', w: ['Xong rồi, bạn được ở lại 30 ngày.', 'Đợi 30 phút rồi lấy thẻ cư trú nhé.'], k: ['三十天內', '居留證'], n: 'Tính từ hôm sau ngày nhập cảnh. Đi học bằng visa cư trú thì ai cũng phải làm.', y: [['好，在哪裡辦？', 'Vâng, làm ở đâu ạ?'], ['知道了，謝謝。', 'Tôi biết rồi, cảm ơn.']] },
      { s: '行李裡面有肉嗎？', b: '請問您的行李裡有沒有肉類產品？', v: 'Trong hành lý có thịt không?', w: ['Trong hành lý có pin không?', 'Hành lý này của ai?'], k: ['行李', '肉'], who: 'staff', n: 'Mang thịt heo từ Việt Nam sang bị phạt 200.000 Đài tệ ngay lần đầu, không nộp được thì có thể bị từ chối nhập cảnh. Bánh mì kẹp thịt, ruốc, mì gói có gói thịt đều tính. Lỡ mang thì bỏ vào thùng trước khi qua cửa.', y: [['沒有。', 'Không có.'], ['有麵包，裡面有肉，可以丟這裡嗎？', 'Có bánh mì, bên trong có thịt, bỏ ở đây được không ạ?']] }
    ] },
    { id: 'sim', zh: '辦門號', t: 'Mua SIM điện thoại', npc: 'telecom', scene: 'telecom', bg: 'store', goal: 'Trả trước hay trả tháng, “ăn no” là gì', l: [
      { s: '要辦預付卡還是月租？', b: '請問您想申請預付卡還是月租型的門號？', v: 'Làm SIM trả trước hay trả theo tháng?', w: ['Trả bằng thẻ hay tiền mặt?', 'Mua điện thoại hay mua SIM?'], k: ['預付卡', '月租'], n: '辦 (bàn) là làm thủ tục. 預付卡 (yù fù kǎ) trả trước, 月租 (yuè zū) trả mỗi tháng.', y: [['先辦預付卡好了。', 'Trước mắt làm SIM trả trước vậy.'], ['月租一個月多少？', 'Trả tháng thì bao nhiêu một tháng?']] },
      { s: '有帶雙證件嗎？', b: '請問您有帶兩種身分證件嗎？', v: 'Có mang hai loại giấy tờ không?', w: ['Có mang hai chiếc điện thoại không?', 'Có người bảo lãnh không?'], k: ['雙證件'], n: '雙證件: hai giấy tờ tùy thân, ví dụ hộ chiếu và thẻ cư trú. Mở tài khoản, thuê nhà cũng hỏi câu này.', y: [['有，護照跟居留證。', 'Có, hộ chiếu và thẻ cư trú.'], ['我只有護照，可以嗎？', 'Tôi chỉ có hộ chiếu, được không?']] },
      { s: '網路要吃到飽的嗎？', b: '請問您需要上網流量沒有限制的方案嗎？', v: 'Mạng có lấy gói dùng thả ga không?', w: ['Mạng dùng ở quán ăn à?', 'Muốn ăn buffet không?'], k: ['吃到飽'], n: '吃到飽 vốn là “ăn tới no” (buffet), nói về mạng thì là không giới hạn dung lượng.', y: [['對，吃到飽的。', 'Vâng, loại không giới hạn.'], ['不用，我學校有網路。', 'Không cần, trường tôi có mạng.']] },
      { s: '要綁約嗎？綁約比較便宜。', b: '請問您願意簽兩年的合約嗎？簽約的話價格比較便宜。', v: 'Có ký hợp đồng dài hạn không? Ký thì rẻ hơn.', w: ['Có mua ốp lưng không? Mua thì tặng dây.', 'Có đổi số không? Đổi thì rẻ hơn.'], k: ['綁約', '便宜'], n: '綁約 (bǎng yuē) là bị ràng buộc theo hợp đồng, hủy giữa chừng phải đền tiền. Hỏi kỹ 綁多久 trước khi ký.', y: [['綁多久？', 'Ràng buộc bao lâu?'], ['不要綁約，謝謝。', 'Không ký dài hạn, cảm ơn.']] },
      { s: '門號自己挑一個。', b: '請您自己選一個電話號碼。', v: 'Tự chọn một số đi.', w: ['Tự lấy số thứ tự đi.', 'Tự điền số nhà vào đi.'], k: ['門號', '挑'], n: '門號 (mén hào) là số điện thoại, không phải số nhà (門牌).', y: [['這個好了。', 'Lấy số này vậy.'], ['有沒有好記一點的？', 'Có số nào dễ nhớ hơn không?']] },
      { s: '好了，重開機就可以用了。', b: '已經辦好了，請您把手機關掉再打開就可以使用了。', v: 'Xong rồi, khởi động lại máy là dùng được.', w: ['Xong rồi, đợi đến mai là dùng được.', 'Chưa được, mang máy đi sửa đi.'], k: ['重開機'], n: '重開機 (chóng kāi jī): tắt rồi bật lại. Trong lab, máy nào treo cũng nghe câu này.', y: [['網路還沒有出現。', 'Chưa thấy có mạng.'], ['可以了，謝謝。', 'Được rồi, cảm ơn.']] }
    ] },
    { id: 'cvs', zh: '便利商店', t: 'Quầy cửa hàng tiện lợi', npc: 'clerk', scene: 'store', bg: 'store', goal: 'Bảy câu nhân viên hỏi liền một mạch', l: [
      { s: '要袋子嗎？', b: '請問您需要購買袋子嗎？', v: 'Lấy túi không?', w: ['Có mang túi theo không?', 'Có hâm nóng không?'], k: ['袋子'], n: 'Rơi mất 請問, 您, 需要. Túi phải trả tiền nên ngày nào cũng bị hỏi.', y: [['不用，謝謝。', 'Không cần, cảm ơn.'], ['要一個。', 'Cho tôi một cái.']] },
      { s: '有會員嗎？', b: '請問您是我們的會員嗎？', v: 'Có thẻ thành viên không?', w: ['Có đi cùng ai không?', 'Có hóa đơn không?'], k: ['會員'], y: [['沒有。', 'Không có.'], ['有，等我一下。', 'Có, đợi tôi chút.']] },
      { s: '便當要加熱嗎？', b: '請問您的便當需要加熱嗎？', v: 'Cơm hộp có hâm nóng không?', w: ['Cơm hộp ăn ở đây à?', 'Cơm hộp lấy mấy phần?'], k: ['加熱'], y: [['要，麻煩你。', 'Có, nhờ bạn.'], ['不用，我帶回去熱。', 'Không, tôi mang về hâm.']] },
      { s: '有載具嗎？', b: '請問您要把發票存在手機裡嗎？', v: 'Có mã lưu hóa đơn điện tử không?', w: ['Có xe chờ bên ngoài không?', 'Có cần đũa thìa không?'], k: ['載具'], n: '載具 (zài jù, cũng có người đọc zǎi jù) là mã vạch trên điện thoại để lưu hóa đơn. Sách ít dạy, nhưng lần nào trả tiền cũng gặp.', y: [['沒有，印出來就好。', 'Không có, in ra là được.'], ['有，我刷一下。', 'Có, để tôi quét.']] },
      { s: '要打統編嗎？', b: '請問發票需要打統一編號嗎？', v: 'Có ghi mã số thuế vào hóa đơn không?', w: ['Có gọi điện cho cửa hàng không?', 'Có đổi điểm lấy quà không?'], k: ['統編'], n: '統編 là mã số thuế của công ty, trường học. Mua đồ cho lab rồi xin thanh toán lại thì mới cần.', y: [['不用。', 'Không cần.'], ['要，我唸給你。', 'Có, để tôi đọc cho.']] },
      { s: '{這樣|jiàng}一百一十五。', b: '一共是一百一十五塊錢。', v: 'Vậy là 115 đồng.', w: ['Vậy là 150 đồng.', 'Vậy là 105 đồng.'], k: ['一百一十五'], n: '這樣 ở đây là “vậy là hết”, thay cho 一共. Nói nhanh dính thành một tiếng “jiàng”.', y: [['付現。', 'Trả tiền mặt.'], ['刷悠遊卡。', 'Quẹt thẻ EasyCard.']] },
      { s: '找您八十五，發票在裡面喔。', b: '這是找您的八十五塊錢，發票在袋子裡面。', v: 'Thối lại 85 đồng, hóa đơn ở bên trong nhé.', w: ['Còn thiếu 85 đồng, chưa có hóa đơn nhé.', 'Giảm 85 đồng, giữ hóa đơn nhé.'], k: ['找', '發票'], y: [['好，謝謝。', 'Vâng, cảm ơn.'], ['發票不用了。', 'Hóa đơn thì thôi ạ.']] }
    ] },
    { id: 'boba2', zh: '手搖飲', t: 'Gọi trà sữa giờ cao điểm', npc: 'clerk', scene: 'boba', bg: 'street', goal: 'Đường, đá, topping trong mười giây', l: [
      { s: '你好，要喝什麼？', b: '您好，請問您想喝什麼飲料？', v: 'Chào bạn, uống gì?', w: ['Chào bạn, mấy người?', 'Chào bạn, đợi ai à?'], k: ['喝什麼'], n: 'Đáp gọn tên món là đủ. 珍珠奶茶 nói tắt thành 珍奶 (zhēn nǎi).', y: [['一杯珍奶。', 'Một ly trà sữa trân châu.'], ['我先看一下。', 'Để tôi xem đã.']] },
      { s: '大杯中杯？', b: '請問您要大杯的還是中杯的？', v: 'Ly lớn hay ly vừa?', w: ['Một ly hay hai ly?', 'Uống nóng hay lạnh?'], k: ['大杯', '中杯'], n: 'Bỏ luôn 還是. Hai danh từ đặt cạnh nhau, giọng hơi lên: đó là câu hỏi chọn.', y: [['大杯。', 'Ly lớn.'], ['中杯就好。', 'Ly vừa là được.']] },
      { s: '甜度冰塊？', b: '請問甜度和冰塊要怎麼調整？', v: 'Đường, đá thế nào?', w: ['Có thêm trân châu không?', 'Có lấy ống hút không?'], k: ['甜度', '冰塊'], n: 'Cả câu dài trong sách chỉ còn hai danh từ. Đáp cũng bốn chữ: đường trước, đá sau.', y: [['半糖少冰。', 'Nửa đường, ít đá.'], ['微糖去冰。', 'Ít đường, không đá.']] },
      { s: '要加料嗎？', b: '請問您想加配料嗎？', v: 'Có thêm topping không?', w: ['Có tính tiền luôn không?', 'Có cần thìa không?'], k: ['加料'], y: [['不用。', 'Không cần.'], ['加椰果。', 'Thêm thạch dừa.']] },
      { s: '這個固定甜度喔，可以嗎？', b: '這杯飲料的甜度不能調整，請問可以嗎？', v: 'Món này độ ngọt cố định nhé, được không?', w: ['Món này hết rồi nhé, được không?', 'Món này ngọt lắm, có thích không?'], k: ['固定'], y: [['可以。', 'Được.'], ['那我換別的。', 'Thế tôi đổi món khác.']] },
      { s: '要裝袋嗎？', b: '請問需要幫您把飲料裝進袋子嗎？', v: 'Có cho vào túi không?', w: ['Có uống ở đây không?', 'Có mua thêm ly nữa không?'], k: ['裝袋'], y: [['不用，直接喝。', 'Không cần, uống luôn.'], ['要，謝謝。', 'Có, cảm ơn.']] },
      { s: '現在單比較多，要等十五分鐘喔。', b: '現在訂單很多，大概需要等十五分鐘。', v: 'Đang nhiều đơn, phải đợi 15 phút nhé.', w: ['Còn 15 ly nữa là hết nhé.', '50 phút nữa đóng cửa nhé.'], k: ['單', '十五分鐘'], n: '單 là 訂單 nói tắt.', y: [['好，我等一下過來拿。', 'Vâng, lát nữa tôi quay lại lấy.'], ['沒關係，我等。', 'Không sao, tôi đợi.']] },
      { s: '號碼牌給你，好了會叫號。', b: '這是您的號碼牌，飲料做好以後我們會叫您的號碼。', v: 'Số của bạn đây, xong sẽ gọi số.', w: ['Đọc số điện thoại cho tôi, xong sẽ gọi.', 'Hết số rồi, mai quay lại.'], k: ['號碼牌', '叫號'], y: [['好，謝謝。', 'Vâng, cảm ơn.'], ['大概要多久？', 'Khoảng bao lâu ạ?']] }
    ] },
    { id: 'breakfast', zh: '早餐店', t: 'Quán ăn sáng đầu ngõ', npc: 'seller', scene: 'kitchen', bg: 'griddle', goal: 'Được gọi là “soái ca” thì đáp thế nào', l: [
      { s: '帥哥，要吃什麼？', b: '先生您好，請問您想吃什麼？', v: 'Anh đẹp trai, ăn gì nào?', w: ['Anh đẹp trai, đợi ai à?', 'Anh đẹp trai, ăn xong chưa?'], k: ['吃什麼'], n: 'Khách nam nào cũng được gọi là 帥哥, khách nữ là 美女, sinh viên là 同學. Không phải tán tỉnh đâu.', y: [['一份蛋餅，一杯大冰奶。', 'Một bánh trứng cuộn, một trà sữa lạnh ly lớn.'], ['一份蘿蔔糕，加蛋。', 'Một phần bánh củ cải, thêm trứng.']] },
      { s: '蛋餅原味的嗎？', b: '請問您的蛋餅要原味的嗎？', v: 'Bánh trứng loại thường à?', w: ['Bánh trứng ăn ở đây à?', 'Bánh trứng mấy cái?'], k: ['原味'], y: [['對，原味。', 'Vâng, loại thường.'], ['加起司。', 'Thêm phô mai.']] },
      { s: '要不要辣？', b: '請問您要加辣椒醬嗎？', v: 'Có cay không?', w: ['Có thêm trứng không?', 'Có cắt ra không?'], k: ['辣'], y: [['不要辣。', 'Không cay.'], ['一點點就好。', 'Một chút thôi.']] },
      { s: '內用外帶？', b: '請問您要在這裡吃，還是要帶走？', v: 'Ăn đây hay mang đi?', w: ['Trả tiền trước hay sau?', 'Một người hay hai người?'], k: ['內用', '外帶'], y: [['外帶。', 'Mang đi.'], ['內用。', 'Ăn ở đây.']] },
      { s: '前面還有三個喔，等一下。', b: '您前面還有三位客人，請您稍等一會兒。', v: 'Trước bạn còn ba người, đợi chút nhé.', w: ['Còn ba cái cuối cùng, lấy nhanh nhé.', 'Đằng trước còn ba chỗ, ngồi đi nhé.'], k: ['三個', '等一下'], y: [['沒關係，不急。', 'Không sao, không vội.'], ['好，那我等一下再來。', 'Vâng, lát nữa tôi quay lại.']] },
      { s: '帥哥，好了喔，八十五。', b: '先生，您的餐點做好了，一共八十五塊錢。', v: 'Anh ơi xong rồi, 85 đồng.', w: ['Anh ơi, đủ rồi, còn 85 cái.', 'Anh ơi, đợi thêm 5 phút.'], k: ['好了', '八十五'], y: [['謝謝老闆娘。', 'Cảm ơn cô chủ.'], ['給你一百。', 'Gửi cô 100.']] }
    ] },
    { id: 'noodle', zh: '麵店', t: 'Quán mì không có thực đơn tiếng Anh', npc: 'boss', scene: 'tainan', bg: 'street', goal: 'Tích phiếu, chọn sợi, tự lấy đồ ăn kèm', l: [
      { s: '幾位？裡面坐喔。', b: '請問有幾位客人？請到裡面坐。', v: 'Mấy người? Vào trong ngồi nhé.', w: ['Mấy giờ? Trong này đóng cửa rồi.', 'Mấy bát? Ngồi ngoài nhé.'], k: ['幾位'], y: [['兩個。', 'Hai người.'], ['一個人。', 'Một người.']] },
      { s: '先畫單，再到前面結帳喔。', b: '請您先在菜單上畫記，再到櫃檯付錢。', v: 'Tích phiếu trước, rồi ra phía trước trả tiền nhé.', w: ['Ăn trước, rồi trả tiền sau nhé.', 'Xếp hàng trước, rồi mới gọi món nhé.'], k: ['畫單', '結帳'], n: '畫單: tự đánh dấu món vào tờ phiếu trên bàn. Không ai ra hỏi món đâu, đừng ngồi đợi.', y: [['好，有筆嗎？', 'Vâng, có bút không ạ?'], ['好，知道了。', 'Vâng, tôi biết rồi.']] },
      { s: '乾的湯的？', b: '請問您的麵要乾的，還是要有湯的？', v: 'Mì khô hay mì nước?', w: ['Sạch hay bẩn?', 'Tô to hay tô nhỏ?'], k: ['乾的', '湯的'], y: [['湯的。', 'Mì nước.'], ['乾的，謝謝。', 'Mì khô, cảm ơn.']] },
      { s: '細麵寬麵？', b: '請問您要細的麵還是寬的麵？', v: 'Sợi nhỏ hay sợi to?', w: ['Mì bò hay mì gà?', 'Ăn cay hay không cay?'], k: ['細麵', '寬麵'], y: [['寬的。', 'Sợi to.'], ['都可以。', 'Loại nào cũng được.']] },
      { s: '小菜自己拿喔。', b: '小菜請您自己到櫃子裡拿。', v: 'Đồ ăn kèm tự lấy nhé.', w: ['Đồ ăn kèm miễn phí nhé.', 'Đồ ăn kèm hết rồi nhé.'], k: ['小菜', '自己拿'], y: [['一盤多少？', 'Một đĩa bao nhiêu?'], ['好。', 'Vâng.']] },
      { s: '一起算嗎？', b: '請問你們要一起付錢嗎？', v: 'Tính chung à?', w: ['Ngồi chung bàn à?', 'Ăn xong rồi à?'], k: ['一起算'], y: [['對，一起。', 'Vâng, tính chung.'], ['分開算，謝謝。', 'Tính riêng, cảm ơn.']] }
    ] },
    { id: 'clinic', zh: '診所', t: 'Đi khám khi bị cảm', npc: 'doctor', scene: 'clinic', bg: 'room', goal: 'Từ quầy đăng ký tới phòng bác sĩ', l: [
      { who: 'nurse', s: '健保卡。第一次來嗎？', b: '請給我您的健保卡。請問您是第一次來看診嗎？', v: 'Thẻ bảo hiểm. Lần đầu tới à?', w: ['Thẻ hết hạn rồi. Mai quay lại nhé?', 'Thẻ tín dụng. Trả luôn chứ?'], k: ['健保卡', '第一次'], y: [['對，第一次。', 'Vâng, lần đầu.'], ['不是，我來過。', 'Không, tôi từng tới rồi.']] },
      { who: 'nurse', s: '幫我填一下初診單。', b: '請您填寫這張初診資料表。', v: 'Điền giúp tôi tờ khai khám lần đầu.', w: ['Giúp tôi cất tờ đơn thuốc này.', 'Tôi điền giúp bạn tờ này nhé.'], k: ['填', '初診單'], n: '幫我… nghe như nhờ vả, thật ra là lời yêu cầu nói cho mềm: 幫我簽名, 幫我坐這邊.', y: [['好，可以借一支筆嗎？', 'Vâng, mượn cái bút được không ạ?'], ['這一格要寫什麼？', 'Ô này viết gì ạ?']] },
      { s: '怎麼了？', b: '請問您哪裡不舒服？', v: 'Bị làm sao?', w: ['Tên là gì?', 'Đợi lâu chưa?'], k: ['怎麼了'], y: [['喉嚨痛，還一直咳嗽。', 'Đau họng, lại ho suốt.'], ['肚子痛，從昨天晚上開始。', 'Đau bụng, từ tối qua.']] },
      { s: '多久了？', b: '這個情況持續多久了？', v: 'Bao lâu rồi?', w: ['Đợi bao lâu rồi?', 'Uống mấy viên rồi?'], k: ['多久'], y: [['三天了。', 'Ba ngày rồi.'], ['從昨天開始。', 'Từ hôm qua.']] },
      { s: '有沒有發燒？', b: '請問您有發燒的情況嗎？', v: 'Có sốt không?', w: ['Có ho không?', 'Có dị ứng không?'], k: ['發燒'], y: [['昨天有，今天退了。', 'Hôm qua có, hôm nay hết rồi.'], ['沒有。', 'Không.']] },
      { s: '對什麼藥會過敏嗎？', b: '請問您對哪一種藥物過敏？', v: 'Có dị ứng thuốc gì không?', w: ['Đang uống thuốc gì à?', 'Có sợ tiêm không?'], k: ['過敏'], y: [['沒有。', 'Không có.'], ['應該沒有。', 'Chắc là không.']] },
      { s: '開三天藥給你，吃了會想睡覺，不要騎車喔。', b: '我開三天份的藥給您，服用以後可能會想睡，請不要騎車。', v: 'Kê thuốc ba ngày, uống vào buồn ngủ, đừng chạy xe nhé.', w: ['Nghỉ ba ngày, ngủ nhiều vào, đừng thức khuya nhé.', 'Ba ngày nữa quay lại, nhớ đi xe tới nhé.'], k: ['三天', '想睡覺', '不要騎車'], y: [['一天吃幾次？', 'Ngày uống mấy lần ạ?'], ['好，謝謝醫生。', 'Vâng, cảm ơn bác sĩ.']] }
    ] },
    { id: 'taxi2', zh: '計程車上', t: 'Trên taxi', npc: 'driver', scene: 'car', bg: 'car', goal: 'Chỉ đường, đổi đường, nghe giá nói tắt', l: [
      { s: '去哪？', b: '請問您要去哪裡？', v: 'Đi đâu?', w: ['Ai đấy?', 'Mấy giờ?'], k: ['哪'], y: [['台大醫院。', 'Bệnh viện Đại học Đài Loan.'], ['到這個地址，謝謝。', 'Tới địa chỉ này, cảm ơn.']] },
      { s: '走高架還是平面？', b: '請問您想走高架道路，還是走一般道路？', v: 'Đi đường trên cao hay đường dưới?', w: ['Đi nhanh hay đi chậm?', 'Đi thẳng hay rẽ trái?'], k: ['高架', '平面'], y: [['哪條比較快？', 'Đường nào nhanh hơn?'], ['都可以，看你。', 'Đường nào cũng được, tùy bác.']] },
      { s: '前面塞車欸，我繞一下喔。', b: '前面的路正在塞車，我換一條路走，好嗎？', v: 'Phía trước kẹt xe rồi, tôi đi vòng chút nhé.', w: ['Phía trước hết đường rồi, xuống đây nhé.', 'Xe trước hỏng rồi, tôi đợi chút nhé.'], k: ['塞車', '繞'], y: [['好，沒關係。', 'Vâng, không sao.'], ['會很久嗎？我趕時間。', 'Có lâu không ạ? Tôi đang vội.']] },
      { s: '停這邊可以嗎？', b: '請問我可以把車停在這裡嗎？', v: 'Dừng đây được không?', w: ['Tính tiền luôn được không?', 'Mở cửa sổ được không?'], k: ['停', '這邊'], y: [['可以，謝謝。', 'Được, cảm ơn.'], ['再前面一點，過紅綠燈。', 'Lên chút nữa, qua đèn xanh đèn đỏ.']] },
      { s: '兩百一。', b: '一共是兩百一十塊錢。', v: '210 đồng.', w: ['201 đồng.', '21 đồng.'], k: ['兩百一'], n: '兩百一 là 210, không phải 201. Số cuối đứng một mình thì hiểu là hàng chục. 201 phải đọc 兩百零一.', y: [['可以刷卡嗎？', 'Quẹt thẻ được không?'], ['不用找了。', 'Khỏi thối lại ạ.']] },
      { s: '東西不要忘了拿喔。', b: '請記得帶走您的東西。', v: 'Đừng quên đồ nhé.', w: ['Đừng ăn trên xe nhé.', 'Đừng quên thắt dây an toàn nhé.'], k: ['東西', '忘'], y: [['好，謝謝大哥。', 'Vâng, cảm ơn bác tài.'], ['都拿了，謝謝。', 'Lấy hết rồi, cảm ơn.']] }
    ] },
    { id: 'phone', zh: '宅配來電', t: 'Điện thoại giao hàng', npc: 'courier', scene: 'room', bg: 'phone', goal: 'Không thấy mặt, chỉ có tiếng rè rè', l: [
      { s: '喂，你好，我宅配啦。', b: '您好，我是宅配公司的人員。', v: 'A lô, chào bạn, giao hàng đây.', w: ['A lô, chào bạn, bên ngân hàng đây.', 'A lô, bạn đặt bàn phải không?'], k: ['宅配'], n: 'Nghe điện thoại khó hơn gặp mặt: không thấy miệng, tiếng bị bóp nhỏ. Bắt chữ 宅配 (zhái pèi, giao hàng) là đủ.', y: [['喂，你好。', 'A lô, chào anh.'], ['對，我是。', 'Vâng, tôi đây.']] },
      { s: '你有一個包裹，現在方便下來拿嗎？', b: '這裡有一個您的包裹，請問您現在方便下樓領取嗎？', v: 'Bạn có một gói hàng, giờ xuống lấy được không?', w: ['Bạn gửi thiếu một gói, mang thêm xuống được không?', 'Gói hàng bị hỏng rồi, đổi gói khác được không?'], k: ['包裹', '下來拿'], y: [['好，我馬上下去。', 'Vâng, tôi xuống ngay.'], ['我現在不在家欸。', 'Giờ tôi không có nhà.']] },
      { s: '那放管理室可以嗎？', b: '那麼，我把包裹放在大樓管理室，可以嗎？', v: 'Vậy gửi phòng quản lý tòa nhà được không?', w: ['Vậy để trước cửa nhà được không?', 'Vậy mai tôi quay lại được không?'], k: ['管理室'], y: [['可以，麻煩你了。', 'Được, phiền anh.'], ['我們這邊沒有管理室。', 'Chỗ tôi không có phòng quản lý.']] },
      { s: '這個要貨到付款喔，三百八。', b: '這件包裹需要貨到付款，一共三百八十塊錢。', v: 'Cái này nhận hàng mới trả tiền nhé, 380 đồng.', w: ['Cái này trả rồi nhé, thừa 308 đồng.', 'Cái này nặng 38 cân nhé.'], k: ['貨到付款', '三百八'], y: [['好，我帶錢下去。', 'Vâng, tôi mang tiền xuống.'], ['可以刷卡嗎？', 'Quẹt thẻ được không?']] },
      { s: '不然明天再送一次，幾點方便？', b: '如果今天不方便，明天可以再送一次，請問幾點方便？', v: 'Hay mai giao lại, mấy giờ tiện?', w: ['Hay bạn tự tới lấy, mấy giờ đóng cửa?', 'Hay trả hàng luôn, mấy giờ rảnh?'], k: ['明天', '幾點'], y: [['下午兩點以後都可以。', 'Sau hai giờ chiều đều được.'], ['可以送到超商嗎？', 'Giao ra cửa hàng tiện lợi được không?']] },
      { s: '好，那先{這樣|jiàng}，掰掰。', b: '好的，那麼就這樣，再見。', v: 'Vâng, vậy nhé, bye.', w: ['Không, vậy không được đâu.', 'Vâng, đợi tôi một chút.'], k: ['先這樣'], n: '先這樣 (xiān zhè yàng, nói nhanh “xiān jiàng”) là cách kết thúc cuộc gọi của gần như mọi người Đài Loan.', y: [['好，謝謝，掰掰。', 'Vâng, cảm ơn, bye.'], ['辛苦了，掰掰。', 'Anh vất vả rồi, bye.']] }
    ] },
    { id: 'lab', zh: '實驗室', t: 'Trong phòng lab', npc: 'senior', scene: 'lab', bg: 'lab', goal: 'Tiếng lóng của dân đo mạch', l: [
      { s: '欸，你板子好了沒？', b: '請問你的電路板完成了嗎？', v: 'Ê, bo mạch của cậu xong chưa?', w: ['Ê, bạn của cậu tới chưa?', 'Ê, cậu khỏe chưa?'], k: ['板子', '好了沒'], n: '…了沒 là cách hỏi 了嗎 ngoài đời. 板子 là 電路板 nói tắt.', y: [['還沒，我還在焊。', 'Chưa, em còn đang hàn.'], ['好了，等一下要測。', 'Xong rồi, lát nữa đo.']] },
      { s: '示波器有人在用嗎？', b: '請問現在有人使用示波器嗎？', v: 'Máy hiện sóng có ai đang dùng không?', w: ['Máy hiện sóng có bị hỏng không?', 'Máy hàn để ở đâu rồi?'], k: ['示波器', '在用'], y: [['沒有，你用啊。', 'Không, anh cứ dùng đi.'], ['我快好了，再五分鐘。', 'Em sắp xong rồi, năm phút nữa.']] },
      { s: '先不要送電喔，我看一下線。', b: '請先不要接通電源，我要檢查一下接線。', v: 'Khoan cấp điện nhé, để anh xem dây đã.', w: ['Cấp điện đi, dây ổn rồi.', 'Đừng gửi mail vội, để anh đọc đã.'], k: ['不要送電', '線'], y: [['好，電源關著。', 'Vâng, nguồn đang tắt.'], ['好，你看一下。', 'Vâng, anh xem đi.']] },
      { s: '這個波形怪怪的欸。', b: '這個波形看起來不太正常。', v: 'Dạng sóng này cứ sai sai.', w: ['Dạng sóng này đẹp ghê.', 'Dạng sóng này lưu chưa?'], k: ['波形', '怪怪的'], y: [['會不會是探棒沒接好？', 'Hay là que đo chưa kẹp chắc?'], ['對啊，雜訊好大。', 'Đúng đó, nhiễu to quá.']] },
      { s: 'MOS 又掛了啦。', b: 'MOSFET 又燒壞了。', v: 'Con MOS lại tèo rồi.', w: ['Con MOS lại hết hàng rồi.', 'Con MOS lại rơi mất rồi.'], k: ['掛了'], n: '掛了 là “tèo rồi”: linh kiện, máy tính, trang web đều nói được. Đừng dùng với người.', y: [['蛤？又燒了喔？', 'Hả? Lại cháy à?'], ['先量一下閘極吧。', 'Đo thử cực cổng trước đi.']] },
      { s: '明天要跟老師 meeting，你 PPT 弄好了嗎？', b: '明天要和教授開會，你的簡報準備好了嗎？', v: 'Mai họp với thầy, cậu làm xong slide chưa?', w: ['Mai thầy nghỉ, cậu gửi slide chưa?', 'Hôm qua thầy khen slide của cậu à?'], k: ['明天', 'meeting', 'PPT'], n: 'Trong lab, 老師 là giáo sư hướng dẫn. Trộn tiếng Anh vào câu là chuyện bình thường.', y: [['差不多了，還差兩頁。', 'Gần xong rồi, còn hai trang.'], ['還沒，今天要熬夜了。', 'Chưa, hôm nay phải thức khuya rồi.']] },
      { s: '不然先{這樣|jiàng}，明天再弄。', b: '那麼今天就到這裡，明天再繼續做。', v: 'Thôi tạm thế đã, mai làm tiếp.', w: ['Không được, phải xong hôm nay.', 'Thôi bỏ đi, làm lại từ đầu.'], k: ['先這樣', '明天'], y: [['好，辛苦了。', 'Vâng, anh vất vả rồi.'], ['好，明天見。', 'Vâng, mai gặp.']] },
      { s: '走啊，去吃宵夜。', b: '我們一起去吃宵夜，好嗎？', v: 'Đi, đi ăn khuya.', w: ['Đi, về phòng ngủ.', 'Đi, mua linh kiện.'], k: ['宵夜'], y: [['走啊，吃什麼？', 'Đi, ăn gì?'], ['我先不要，下次。', 'Em xin kiếu, để lần sau.']] }
    ] },
    { id: 'prof', zh: '跟老師 meeting', t: 'Họp tiến độ với thầy', npc: 'prof', scene: 'meeting', bg: 'room', goal: 'Câu hỏi ngắn mà khó trả lời', l: [
      { s: '最近做得怎麼樣？', b: '請你報告一下最近的研究進度。', v: 'Dạo này làm tới đâu rồi?', w: ['Dạo này có khỏe không?', 'Gần đây có việc làm chưa?'], k: ['最近', '怎麼樣'], y: [['有一點進度，可是效率還上不去。', 'Có tiến triển một chút, nhưng hiệu suất chưa lên được.'], ['模擬跑完了，這禮拜開始畫板子。', 'Chạy mô phỏng xong rồi, tuần này bắt đầu vẽ mạch.']] },
      { s: '上不去是多少？', b: '目前的效率是多少？', v: 'Chưa lên được là bao nhiêu?', w: ['Vì sao không lên lớp?', 'Mất bao nhiêu tiền?'], k: ['多少'], y: [['大概九十五點二。', 'Khoảng 95,2%.'], ['滿載的時候只有九十四。', 'Lúc đầy tải chỉ có 94%.']] },
      { s: '你這個數據怎麼來的？', b: '請說明這些數據是如何取得的。', v: 'Số liệu này ở đâu ra?', w: ['Số liệu này gửi cho ai?', 'Số liệu này sao đẹp thế?'], k: ['數據', '怎麼來'], y: [['這是昨天實測的。', 'Đây là đo thật hôm qua ạ.'], ['這是模擬的，還沒實測。', 'Đây là mô phỏng, chưa đo thật ạ.']] },
      { s: '那你覺得問題出在哪？', b: '你認為問題的原因是什麼？', v: 'Vậy em nghĩ vấn đề nằm ở đâu?', w: ['Vậy em có câu hỏi nào không?', 'Vậy em đi đâu bây giờ?'], k: ['問題', '哪'], y: [['我覺得是切換損耗太大。', 'Em nghĩ là tổn hao chuyển mạch quá lớn.'], ['我還不太確定，想再量一次。', 'Em chưa chắc lắm, muốn đo lại lần nữa.']] },
      { s: '這邊不太對吧？你再想一下。', b: '這個地方可能有錯誤，請你再思考一下。', v: 'Chỗ này không ổn lắm nhỉ? Em nghĩ lại xem.', w: ['Chỗ này không đúng giờ nhỉ? Mai quay lại nhé.', 'Chỗ này được đấy, viết tiếp đi.'], k: ['不太對', '再想一下'], n: '不太對 (không đúng lắm) từ miệng thầy thường là “sai rồi” nói cho nhẹ.', y: [['好，我回去再檢查。', 'Vâng, em về kiểm tra lại.'], ['老師是說哪一段？', 'Thầy nói đoạn nào ạ?']] },
      { s: '回去再跑一次，下禮拜給我看。', b: '請你回去再模擬一次，下個星期給我看結果。', v: 'Về chạy lại, tuần sau cho thầy xem.', w: ['Chạy về nhà đi, tuần sau nghỉ.', 'Tuần này nộp luôn cho thầy.'], k: ['再跑一次', '下禮拜'], n: '跑 không phải chạy bộ: 跑模擬 là chạy mô phỏng. 禮拜 dùng nhiều hơn 星期 khi nói.', y: [['好，我禮拜三以前寄給老師。', 'Vâng, trước thứ Tư em gửi thầy.'], ['好，沒問題。', 'Vâng, không vấn đề gì ạ.']] },
      { s: '有問題就來找我，不要自己悶著。', b: '如果有問題，隨時可以來找我，不要一個人煩惱。', v: 'Vướng gì thì tìm thầy, đừng tự ôm một mình.', w: ['Có câu hỏi thì tự tìm, đừng làm phiền thầy.', 'Có thời gian thì tới, đừng tới muộn.'], k: ['找我', '悶'], y: [['好，謝謝老師。', 'Vâng, em cảm ơn thầy.'], ['那我禮拜四再來找老師。', 'Vậy thứ Năm em lại tới gặp thầy.']] }
    ] },
    { id: 'parts', zh: '電子材料行', t: 'Mua linh kiện', npc: 'dealer', scene: 'parts', bg: 'store', goal: 'Hỏi hàng có sẵn, đổi mã tương đương, mặc cả', l: [
      { s: '要找什麼？', b: '您好，請問您要找什麼零件？', v: 'Tìm gì đấy?', w: ['Tìm ai đấy?', 'Trả lại gì đấy?'], k: ['找'], y: [['有沒有一百伏的 MOS？', 'Có con MOS loại 100 V không?'], ['我要找大電流的電感。', 'Tôi tìm cuộn cảm chịu dòng lớn.']] },
      { s: '這顆沒現貨喔，要等三天。', b: '這個零件目前沒有庫存，需要等三天。', v: 'Con này hết hàng, phải đợi ba ngày.', w: ['Con này chỉ còn ba cái, lấy luôn không?', 'Con này hỏng rồi, đổi con khác đi.'], k: ['沒現貨', '三天'], n: '現貨 (xiàn huò): hàng có sẵn. Linh kiện nào cũng đếm bằng 顆 (kē).', y: [['那有可以代替的嗎？', 'Thế có con nào thay được không?'], ['好，那我先訂。', 'Vâng, vậy tôi đặt trước.']] },
      { s: '代替的話用這顆，規格差不多。', b: '如果要代替，可以用這一個，規格很接近。', v: 'Muốn thay thì dùng con này, thông số gần như nhau.', w: ['Muốn rẻ thì lấy con này, thông số kém hơn.', 'Muốn đổi thì đem con cũ tới trước.'], k: ['代替', '規格'], y: [['耐壓多少？', 'Chịu áp bao nhiêu?'], ['我先看一下規格書。', 'Để tôi xem datasheet đã.']] },
      { s: '要幾顆？', b: '請問您需要幾個？', v: 'Lấy mấy con?', w: ['Mấy đồng một con?', 'Mấy giờ tới lấy?'], k: ['幾顆'], y: [['十顆。', 'Mười con.'], ['先拿兩顆試試看。', 'Lấy thử hai con đã.']] },
      { s: '一顆三十五，十顆算你三百。', b: '一個三十五塊錢，買十個的話，算您三百塊錢。', v: 'Một con 35, mười con tính cậu 300.', w: ['Một con 30, mười con tính cậu 350.', 'Mua 35 con thì mỗi con 10 đồng.'], k: ['三十五', '三百'], y: [['好，那我拿十顆。', 'Được, vậy tôi lấy mười con.'], ['可以再便宜一點嗎？', 'Bớt chút nữa được không?']] },
      { s: '要統編嗎？還是收據就好？', b: '請問您需要打統一編號，還是開收據就可以了？', v: 'Có ghi mã số thuế không? Hay biên lai là được?', w: ['Có lấy túi không? Hay cầm tay là được?', 'Trả tiền mặt không? Hay chuyển khoản?'], k: ['統編', '收據'], n: 'Mua cho lab thì nhớ xin hóa đơn có mã số thuế của trường, không thì khó thanh toán lại.', y: [['要統編，我寫給你。', 'Có ghi mã số thuế, để tôi viết cho.'], ['收據就好。', 'Biên lai là được.']] }
    ] },
    { id: 'claim', zh: '報帳', t: 'Nộp hóa đơn xin trả lại tiền', npc: 'assistant', scene: 'counter', bg: 'room', goal: 'Mua đồ cho lab, làm sao lấy lại tiền', l: [
      { s: '發票帶了嗎？', b: '請問您帶發票來了嗎？', v: 'Mang hóa đơn chưa?', w: ['Mang thẻ sinh viên chưa?', 'Trả tiền chưa?'], k: ['發票'], y: [['帶了，在這裡。', 'Mang rồi, đây ạ.'], ['只有收據，可以嗎？', 'Em chỉ có biên lai, được không ạ?']] },
      { s: '這張沒打統編，不能報喔。', b: '這張發票沒有統一編號，所以不能報帳。', v: 'Tờ này không có mã số thuế, không thanh toán được đâu.', w: ['Tờ này ghi sai ngày, sửa lại đi.', 'Tờ này mờ quá, photo lại đi.'], k: ['沒打統編', '不能報'], n: '報帳 (bào zhàng): nộp hóa đơn để được trả lại tiền. Nói tắt chỉ còn 報.', y: [['那怎麼辦？可以補嗎？', 'Thế làm sao ạ? Bổ sung được không?'], ['我回去請店家重開。', 'Để em về nhờ cửa hàng xuất lại.']] },
      { s: '品名寫清楚，不要只寫零件。', b: '請把品名寫清楚，不要只寫「零件」兩個字。', v: 'Tên hàng ghi rõ vào, đừng chỉ ghi “linh kiện”.', w: ['Số lượng ghi rõ vào, đừng chỉ ghi tổng.', 'Tên người mua ghi rõ vào, đừng viết tắt.'], k: ['品名', '清楚'], y: [['寫電感可以嗎？', 'Ghi “cuộn cảm” được không ạ?'], ['好，我改一下。', 'Vâng, em sửa lại.']] },
      { s: '背面簽名，寫學號。', b: '請在背面簽名，並寫上您的學號。', v: 'Ký mặt sau, ghi mã sinh viên.', w: ['Dán mặt sau, ghi ngày tháng.', 'Ký mặt trước, ghi số điện thoại.'], k: ['背面', '學號'], y: [['簽這邊嗎？', 'Ký chỗ này ạ?'], ['好，寫好了。', 'Vâng, em ghi xong rồi.']] },
      { s: '錢大概下個月才會下來喔。', b: '款項大約要到下個月才會匯入您的帳戶。', v: 'Tiền chắc tháng sau mới về nhé.', w: ['Tiền tháng sau sẽ tăng nhé.', 'Tiền hôm nay nhận luôn nhé.'], k: ['下個月', '下來'], n: '錢下來了: tiền được duyệt và chuyển về rồi. Nghe suốt với học bổng, lương trợ giảng.', y: [['好，沒關係。', 'Vâng, không sao ạ.'], ['會直接匯到帳戶嗎？', 'Có chuyển thẳng vào tài khoản không ạ?']] }
    ] },
    { id: 'bank', zh: '開戶', t: 'Mở tài khoản', npc: 'teller', scene: 'counter', bg: 'room', goal: 'Con dấu, mật khẩu, thẻ rút tiền', l: [
      { s: '開戶喔？證件給我。', b: '您要開戶嗎？請給我您的證件。', v: 'Mở tài khoản à? Đưa giấy tờ đây.', w: ['Rút tiền à? Đưa thẻ đây.', 'Gửi đồ à? Đưa địa chỉ đây.'], k: ['開戶', '證件'], y: [['居留證和護照，對嗎？', 'Thẻ cư trú và hộ chiếu, đúng không ạ?'], ['好，這是我的居留證。', 'Vâng, đây là thẻ cư trú của tôi.']] },
      { s: '有帶印章嗎？', b: '請問您有帶印章來嗎？', v: 'Có mang con dấu không?', w: ['Có mang tiền mặt không?', 'Có mang ảnh thẻ không?'], k: ['印章'], n: 'Nhiều nơi ở Đài Loan dùng con dấu khắc tên thay chữ ký. Tiệm khắc dấu đầu phố nào cũng có.', y: [['沒有，可以簽名嗎？', 'Không có, ký tên được không?'], ['有，在這裡。', 'Có, đây ạ.']] },
      { s: '密碼按六位數，按兩次。', b: '請輸入六位數的密碼，一共輸入兩次。', v: 'Bấm mật khẩu sáu số, bấm hai lần.', w: ['Bấm số điện thoại, bấm chậm thôi.', 'Mật khẩu hai số, bấm sáu lần.'], k: ['密碼', '六位數', '兩次'], y: [['按好了。', 'Tôi bấm xong rồi.'], ['不好意思，按錯了。', 'Xin lỗi, tôi bấm nhầm.']] },
      { s: '提款卡要不要一起辦？', b: '請問您要同時辦理提款卡嗎？', v: 'Có làm thẻ rút tiền luôn không?', w: ['Có chuyển khoản luôn không?', 'Có đổi tiền luôn không?'], k: ['提款卡'], y: [['要，一起辦。', 'Có, làm luôn.'], ['要手續費嗎？', 'Có mất phí không?']] },
      { s: '好了，存摺收好喔。', b: '您的帳戶已經開好了，請把存摺收好。', v: 'Xong rồi, giữ sổ cho cẩn thận nhé.', w: ['Xong rồi, mai quay lại lấy sổ nhé.', 'Hết sổ rồi, dùng thẻ nhé.'], k: ['存摺'], n: '存摺 (cún zhé): sổ tài khoản. Trường và lab hay xin bản photo trang bìa để chuyển học bổng.', y: [['謝謝，辛苦了。', 'Cảm ơn, chị vất vả rồi.'], ['可以影印封面嗎？', 'Photo trang bìa được không ạ?']] }
    ] },
    { id: 'rent', zh: '看房子', t: 'Đi xem phòng trọ', npc: 'landlord', scene: 'room', bg: 'room', goal: 'Nghe ra tiền cọc, tiền điện, điều cấm', l: [
      { s: '你一個人住喔？', b: '請問您是一個人住嗎？', v: 'Ở một mình à?', w: ['Tới một mình à?', 'Nhà có ai không?'], k: ['一個人'], y: [['對，一個人。', 'Vâng, một mình ạ.'], ['跟一個朋友一起。', 'Cùng một người bạn ạ.']] },
      { s: '房租八千五，水電另計。', b: '房租每個月八千五百塊錢，水費和電費另外計算。', v: 'Tiền nhà 8.500, điện nước tính riêng.', w: ['Tiền nhà 8.050, gồm cả điện nước.', 'Tiền nhà 5.800, điện nước miễn phí.'], k: ['八千五', '另計'], n: '八千五 là 8.500. 另計: tính riêng, chưa gồm trong giá.', y: [['電費一度多少？', 'Điện một số bao nhiêu ạ?'], ['有包網路嗎？', 'Có gồm mạng không ạ?']] },
      { s: '押二付一喔。', b: '簽約時要先付兩個月的押金和一個月的房租。', v: 'Cọc hai tháng, trả trước một tháng nhé.', w: ['Trả hai tháng, tặng một tháng nhé.', 'Hai người ở, tính tiền một người nhé.'], k: ['押二', '付一'], y: [['所以一開始要付三個月？', 'Vậy lúc đầu phải trả ba tháng ạ?'], ['好，可以。', 'Vâng, được ạ.']] },
      { s: '不能養寵物，也不能開伙喔。', b: '這裡不可以養寵物，也不可以在房間煮飯。', v: 'Không nuôi thú cưng, cũng không nấu ăn nhé.', w: ['Không hút thuốc, cũng không uống rượu nhé.', 'Không dẫn bạn về, cũng không mở nhạc nhé.'], k: ['寵物', '開伙'], y: [['電鍋可以用嗎？', 'Nồi cơm điện dùng được không ạ?'], ['了解。', 'Cháu hiểu rồi.']] },
      { s: '最少簽一年，可以齁？', b: '租約最少要簽一年，請問可以嗎？', v: 'Ký ít nhất một năm, được chứ?', w: ['Ký xong đợi một năm, được chứ?', 'Trả trước một năm, được chứ?'], k: ['一年'], n: '齁 cuối câu là “nhỉ, chứ”: người nói đang chờ bạn gật đầu.', y: [['可以只簽半年嗎？', 'Ký nửa năm thôi được không ạ?'], ['可以，沒問題。', 'Được ạ, không vấn đề gì.']] },
      { s: '後面還有人要看，喜歡就先付訂金。', b: '之後還有別人要來看房子，如果您喜歡，可以先付訂金。', v: 'Còn người khác muốn xem, thích thì đặt cọc trước đi.', w: ['Đằng sau còn phòng nữa, thích thì xem tiếp đi.', 'Người khác đặt rồi, thích thì đợi đi.'], k: ['還有人', '訂金'], y: [['我再想一下，晚上跟您說。', 'Để cháu nghĩ thêm, tối cháu báo.'], ['訂金要多少？', 'Tiền cọc bao nhiêu ạ?']] }
    ] },
    { id: 'office', zh: '辦居留證', t: 'Gia hạn thẻ cư trú', npc: 'officer', scene: 'counter', bg: 'room', goal: 'Giấy tờ, chụp ảnh lại, đợi mười ngày', l: [
      { s: '先抽號碼牌喔。', b: '請您先抽取號碼牌。', v: 'Lấy số thứ tự trước nhé.', w: ['Đọc số điện thoại trước nhé.', 'Trả tiền trước nhé.'], k: ['號碼牌'], y: [['在哪裡抽？', 'Lấy ở đâu ạ?'], ['好，謝謝。', 'Vâng, cảm ơn.']] },
      { s: '來，辦什麼？', b: '您好，請問您要辦理什麼業務？', v: 'Nào, làm thủ tục gì?', w: ['Nào, có chuyện gì thế?', 'Nào, ngồi đâu?'], k: ['辦什麼'], y: [['我要延居留證。', 'Tôi muốn gia hạn thẻ cư trú.'], ['我要換居留證的地址。', 'Tôi muốn đổi địa chỉ trên thẻ cư trú.']] },
      { s: '護照、居留證、在學證明。', b: '請給我您的護照、居留證和在學證明。', v: 'Hộ chiếu, thẻ cư trú, giấy chứng nhận đang học.', w: ['Hộ chiếu, vé máy bay, tiền mặt.', 'Bằng lái, thẻ bảo hiểm, thẻ sinh viên.'], k: ['護照', '居留證', '在學證明'], n: 'Không có 請給我: đọc tên giấy tờ tức là “đưa đây”. Không phải người ta cáu.', y: [['都在這裡。', 'Đều ở đây ạ.'], ['在學證明可以用影本嗎？', 'Giấy chứng nhận dùng bản photo được không ạ?']] },
      { s: '這一欄漏寫了，補一下。', b: '這一欄您忘記寫了，請您補寫。', v: 'Cột này viết sót rồi, điền thêm đi.', w: ['Cột này viết sai rồi, viết lại tờ khác.', 'Cột này để trống, đừng viết.'], k: ['漏寫', '補'], y: [['這邊要寫中文還是英文？', 'Chỗ này viết tiếng Hoa hay tiếng Anh ạ?'], ['不好意思，我補一下。', 'Xin lỗi, để tôi điền thêm.']] },
      { s: '照片不行喔，要兩年內的。', b: '這張照片不符合規定，需要兩年以內拍的照片。', v: 'Ảnh này không được, phải chụp trong hai năm gần đây.', w: ['Không được chụp ảnh ở đây, đợi hai năm nhé.', 'Ảnh được rồi, đưa hai tấm nhé.'], k: ['照片', '兩年內'], y: [['附近哪裡可以拍？', 'Gần đây chỗ nào chụp được ạ?'], ['好，我拍完再來。', 'Vâng, tôi chụp xong quay lại.']] },
      { s: '大概十個工作天，好了會傳簡訊。', b: '大約需要十個工作天，完成以後我們會傳簡訊通知您。', v: 'Khoảng mười ngày làm việc, xong sẽ nhắn tin.', w: ['Khoảng bốn ngày làm việc, xong sẽ gọi điện.', 'Mười giờ làm việc, nhớ nhắn tin trước.'], k: ['十個工作天', '簡訊'], y: [['要本人來拿嗎？', 'Có phải đích thân tới lấy không ạ?'], ['好，謝謝。', 'Vâng, cảm ơn.']] }
    ] },
    { id: 'hair', zh: '剪頭髮', t: 'Đi cắt tóc', npc: 'stylist', scene: 'salon', bg: 'salon', goal: 'Để không về nhà với quả đầu lạ', l: [
      { s: '有預約嗎？', b: '請問您有事先預約嗎？', v: 'Có hẹn trước không?', w: ['Có thẻ thành viên không?', 'Có đi cùng bạn không?'], k: ['預約'], y: [['沒有，現在可以剪嗎？', 'Không, giờ cắt được không?'], ['有，三點，姓阮。', 'Có, ba giờ, họ Nguyễn.']] },
      { s: '今天要怎麼剪？', b: '請問您今天想剪什麼樣的髮型？', v: 'Hôm nay cắt thế nào?', w: ['Hôm nay ai cắt?', 'Hôm nay mấy giờ cắt?'], k: ['怎麼剪'], y: [['剪短一點就好。', 'Cắt ngắn chút là được.'], ['跟這張照片一樣。', 'Giống ảnh này.']] },
      { s: '兩邊要推嗎？', b: '兩側的頭髮要用電剪推短嗎？', v: 'Hai bên có dùng tông đơ không?', w: ['Hai bên có nhuộm không?', 'Có cần đẩy ghế ra không?'], k: ['推'], n: '推 (tuī) nghĩa gốc là đẩy; ở tiệm tóc là đẩy tông đơ.', y: [['要，推短一點。', 'Có, đẩy ngắn chút.'], ['不要，用剪的。', 'Không, cắt kéo thôi.']] },
      { s: '後面{這樣|jiàng}可以嗎？', b: '您看後面剪這樣可以嗎？', v: 'Phía sau thế này được chưa?', w: ['Ngồi phía sau được không?', 'Lát nữa quay lại được không?'], k: ['後面', '可以嗎'], y: [['可以，很好看。', 'Được, đẹp lắm.'], ['再短一點。', 'Ngắn thêm chút nữa.']] },
      { s: '要洗頭嗎？', b: '請問您需要洗頭嗎？', v: 'Có gội đầu không?', w: ['Có đau đầu không?', 'Có sấy khô không?'], k: ['洗頭'], y: [['不用，剪就好。', 'Không, cắt thôi.'], ['要，謝謝。', 'Có, cảm ơn.']] },
      { s: '水溫可以嗎？會不會太燙？', b: '請問水的溫度可以嗎？會不會太熱？', v: 'Nước được chưa? Có nóng quá không?', w: ['Uống nước không? Có khát không?', 'Phòng lạnh không? Có tắt máy lạnh không?'], k: ['水溫', '燙'], y: [['可以，剛剛好。', 'Được, vừa rồi.'], ['有一點燙。', 'Hơi nóng.']] }
    ] },
    { id: 'hotpot', zh: '火鍋店', t: 'Đi ăn lẩu với bạn', npc: 'waiter', scene: 'diner', bg: 'cafe', goal: 'Đặt bàn, mức gọi tối thiểu, chia tiền', l: [
      { s: '您好，有訂位嗎？', b: '您好，請問您有事先訂位嗎？', v: 'Chào anh chị, có đặt bàn không?', w: ['Chào anh chị, đi mấy người?', 'Chào anh chị, hết chỗ rồi.'], k: ['訂位'], y: [['有，姓阮，六點半，四位。', 'Có, họ Nguyễn, sáu rưỡi, bốn người.'], ['沒有，兩位，還有位子嗎？', 'Không, hai người, còn chỗ không?']] },
      { s: '前面還有三組，可能要等一下喔。', b: '您前面還有三組客人，可能需要等候一段時間。', v: 'Trước còn ba nhóm, có lẽ phải đợi chút nhé.', w: ['Còn ba món chưa lên, đợi chút nhé.', 'Còn ba bàn trống, chọn đi nhé.'], k: ['三組', '等'], y: [['大概要等多久？', 'Khoảng bao lâu ạ?'], ['好，我們等。', 'Vâng, chúng tôi đợi.']] },
      { s: '我們有低消喔，一個人兩百。', b: '本店有最低消費，每人兩百塊錢。', v: 'Quán có mức gọi tối thiểu nhé, mỗi người 200.', w: ['Quán giảm giá nhé, mỗi người 200.', 'Quán tính phí chỗ ngồi nhé, một bàn 200.'], k: ['低消', '兩百'], n: '低消 là 最低消費 nói tắt: mỗi người phải gọi ít nhất từng đó tiền.', y: [['好，了解。', 'Vâng, tôi hiểu rồi.'], ['小孩也要嗎？', 'Trẻ con cũng tính ạ?']] },
      { s: '用餐九十分鐘喔。', b: '用餐時間限制九十分鐘。', v: 'Được ngồi ăn 90 phút nhé.', w: ['19 phút nữa có món nhé.', 'Chín giờ mười đóng cửa nhé.'], k: ['九十分鐘'], y: [['好，沒問題。', 'Vâng, không vấn đề gì.'], ['從現在開始算嗎？', 'Tính từ bây giờ ạ?']] },
      { s: '這個可以收了嗎？', b: '請問這個盤子可以收走了嗎？', v: 'Dọn cái này được chưa?', w: ['Cái này trả lại được không?', 'Món này ngon không?'], k: ['收'], y: [['可以，謝謝。', 'Được, cảm ơn.'], ['還沒，我還要吃。', 'Chưa, tôi còn ăn.']] },
      { s: '一起結還是分開？', b: '請問你們要一起付錢，還是分開付？', v: 'Tính chung hay tính riêng?', w: ['Ngồi chung hay ngồi riêng?', 'Trả tiền mặt hay quẹt thẻ?'], k: ['一起', '分開'], y: [['一起，謝謝。', 'Tính chung, cảm ơn.'], ['分開，可以嗎？', 'Tính riêng được không?']] }
    ] },
    { id: 'market', zh: '夜市攤位', t: 'Sạp hàng chợ đêm', npc: 'uncle', scene: 'market', bg: 'market', goal: 'Ồn, nhanh, và rất nhiều 啦', l: [
      { s: '來喔來喔，要什麼？', b: '歡迎光臨，請問您想買什麼？', v: 'Vào đây vào đây, lấy gì nào?', w: ['Đi thôi đi thôi, đợi gì nữa?', 'Từ từ thôi, còn nhiều mà.'], k: ['要什麼'], y: [['一份臭豆腐。', 'Một phần đậu phụ thối.'], ['這個怎麼賣？', 'Cái này bán sao ạ?']] },
      { s: '大份小份？', b: '請問您要大份的還是小份的？', v: 'Phần lớn hay phần nhỏ?', w: ['Ăn ngay hay mang về?', 'Cay nhiều hay cay ít?'], k: ['大份', '小份'], y: [['小份就好。', 'Phần nhỏ là được.'], ['大份。', 'Phần lớn.']] },
      { s: '香菜要不要？', b: '請問您要加香菜嗎？', v: 'Rau mùi lấy không?', w: ['Ớt lấy không?', 'Nước chấm lấy không?'], k: ['香菜'], n: 'Món đứng đầu câu, 要不要 theo sau. Trật tự này nghe rất nhiều ở quầy hàng.', y: [['不要香菜，謝謝。', 'Không rau mùi, cảm ơn.'], ['要，多一點。', 'Có, nhiều chút.']] },
      { s: '三份算你一百啦。', b: '如果買三份，我算您一百塊錢就好。', v: 'Ba phần tính cậu 100 thôi.', w: ['Mỗi phần 100, ba phần 300.', 'Còn ba phần thôi, nhanh lên.'], k: ['三份', '一百'], n: '算你… là “tính cho cậu giá…”. 啦 cuối câu cho thân mật: người ta đang mời chào.', y: [['好啊，那我買三份。', 'Được, thế tôi mua ba phần.'], ['我一個人吃不完啦。', 'Một mình tôi ăn không hết đâu.']] },
      { s: '要等喔，好了叫你。', b: '請您稍等，做好了我會叫您。', v: 'Phải đợi nhé, xong tôi gọi.', w: ['Hết rồi nhé, mai tới.', 'Nóng đấy nhé, cẩn thận.'], k: ['等', '叫你'], y: [['好，我在旁邊等。', 'Vâng, tôi đợi bên cạnh.'], ['大概幾分鐘？', 'Khoảng mấy phút?']] },
      { s: '小心燙喔，慢慢吃。', b: '食物很燙，請您小心，慢慢吃。', v: 'Cẩn thận nóng, ăn từ từ nhé.', w: ['Cẩn thận xe, đi chậm nhé.', 'Nguội rồi, ăn nhanh nhé.'], k: ['燙'], y: [['謝謝老闆。', 'Cảm ơn ông chủ.'], ['好，謝謝。', 'Vâng, cảm ơn.']] }
    ] },
    { id: 'lift', zh: '電梯裡', t: 'Gặp hàng xóm trong thang máy', npc: 'granny', scene: 'lift', bg: 'lift', goal: 'Những câu hỏi thật ra là lời chào', l: [
      { s: '下班囉？', b: '您好，您下班了嗎？', v: 'Tan làm rồi hả?', w: ['Đi làm hả?', 'Nghỉ việc rồi hả?'], k: ['下班'], n: 'Đây là lời chào, không phải tra hỏi. Đáp 對啊 rồi cười là đủ. 囉 là 了 nói cho thân.', y: [['對啊，剛回來。', 'Vâng, cháu vừa về.'], ['沒有，我去買東西。', 'Không ạ, cháu đi mua đồ.']] },
      { s: '吃飽沒？', b: '您吃過飯了嗎？', v: 'Ăn cơm chưa?', w: ['Ngủ ngon không?', 'Đói không?'], k: ['吃飽'], y: [['吃飽了，您呢？', 'Cháu ăn rồi, còn bà ạ?'], ['還沒，等一下要去吃。', 'Chưa ạ, lát nữa cháu đi ăn.']] },
      { s: '你哪裡人啊？', b: '請問您是從哪裡來的？', v: 'Cháu người ở đâu?', w: ['Cháu ở tầng mấy?', 'Cháu tìm ai?'], k: ['哪裡人'], y: [['我越南人。', 'Cháu người Việt Nam.'], ['越南，河內。', 'Việt Nam, Hà Nội ạ.']] },
      { s: '中文講得很好欸！', b: '您的中文說得非常好！', v: 'Nói tiếng Hoa giỏi thế!', w: ['Tiếng Hoa khó lắm nhỉ!', 'Học tiếng Hoa lâu chưa!'], k: ['中文', '很好'], n: 'Sách dạy đáp 哪裡哪裡, nhưng giờ gần như không ai nói. Người ta đáp 沒有啦.', y: [['沒有啦，還在學。', 'Đâu có ạ, cháu còn đang học.'], ['謝謝，我還在練習。', 'Cảm ơn bà, cháu còn đang tập ạ.']] },
      { s: '來多久了？習慣嗎？', b: '您來台灣多長時間了？生活習慣嗎？', v: 'Sang bao lâu rồi? Quen chưa?', w: ['Ở lại bao lâu? Thích không?', 'Đợi bao lâu rồi? Mệt không?'], k: ['多久', '習慣'], y: [['快兩年了，很習慣。', 'Gần hai năm ạ, quen lắm rồi.'], ['三個月而已，還在適應。', 'Mới ba tháng ạ, cháu còn đang quen dần.']] },
      { s: '有空來家裡坐啊。', b: '有時間的話，歡迎您來我家玩。', v: 'Rảnh qua nhà chơi nhé.', w: ['Nhà còn phòng trống nhé.', 'Rảnh thì trông nhà giúp nhé.'], k: ['有空', '來家裡'], n: 'Câu xã giao cho ấm. Đáp 好啊 là đẹp, đừng hỏi ngay “mấy giờ ạ?”.', y: [['好啊，謝謝阿姨。', 'Vâng ạ, cháu cảm ơn bác.'], ['好，下次去找您。', 'Vâng, lần sau cháu sang.']] }
    ] },
    { id: 'invite', zh: '揪團', t: 'Bạn rủ đi chơi', npc: 'mei', scene: 'tamsui', bg: 'street', goal: 'Nhận lời, từ chối khéo, và “sắp tới rồi”', l: [
      { s: '欸，禮拜六有空嗎？', b: '請問你星期六有時間嗎？', v: 'Ê, thứ Bảy rảnh không?', w: ['Ê, thứ Sáu đi học không?', 'Ê, tuần này bận không?'], k: ['禮拜六', '有空'], y: [['有啊，怎麼了？', 'Rảnh, sao thế?'], ['要看欸，怎麼了？', 'Còn tùy, sao thế?']] },
      { s: '要不要去爬山？', b: '你想不想和我們一起去爬山？', v: 'Đi leo núi không?', w: ['Đi tắm biển không?', 'Đi xem phim không?'], k: ['爬山'], y: [['好啊，幾點？', 'Đi, mấy giờ?'], ['我可能沒辦法欸，有事。', 'Chắc tớ không đi được, có việc rồi.']] },
      { s: '八點捷運站集合，不要遲到喔。', b: '早上八點在捷運站集合，請不要遲到。', v: 'Tám giờ tập trung ở ga tàu, đừng muộn nhé.', w: ['Tám giờ tàu chạy, đừng ngủ quên nhé.', 'Bảy giờ gặp ở nhà tớ, đừng quên nhé.'], k: ['八點', '捷運站', '集合'], y: [['沒問題。', 'Không vấn đề.'], ['八點喔？可以晚一點嗎？', 'Tám giờ á? Muộn chút được không?']] },
      { s: '結束想吃什麼？', b: '爬完山以後，你想吃什麼？', v: 'Xong rồi muốn ăn gì?', w: ['Xong rồi đi đâu?', 'Sáng nay ăn gì?'], k: ['吃什麼'], n: '都可以 nghe như “gì cũng được”, nhưng hay đi kèm một câu “…nhưng không phải cái đó”.', y: [['都可以啊，看你。', 'Gì cũng được, tùy cậu.'], ['吃火鍋好不好？', 'Ăn lẩu được không?']] },
      { s: '你到哪了？我快到了。', b: '你現在在哪裡？我馬上就到了。', v: 'Cậu tới đâu rồi? Tớ sắp tới rồi.', w: ['Cậu đi đâu đấy? Tớ về rồi.', 'Cậu tới chưa? Tớ không đi nữa.'], k: ['到哪', '快到了'], n: '快到了 ngoài đời: có khi là vừa bước ra khỏi nhà.', y: [['我到了，在一號出口。', 'Tớ tới rồi, ở cửa số 1.'], ['再五分鐘！', 'Năm phút nữa!']] },
      { s: '今天好好玩喔，下次再揪！', b: '今天玩得很開心，下次再約吧！', v: 'Hôm nay vui ghê, lần sau lại rủ nhé!', w: ['Hôm nay mệt ghê, lần sau thôi nhé!', 'Hôm nay ít người, lần sau đông hơn nhé!'], k: ['好好玩', '揪'], n: '揪 (jiū) là rủ nhau đi. 揪團 là lập nhóm đi chơi, mua chung.', y: [['好啊，下次再約。', 'Ừ, lần sau lại hẹn.'], ['一定要揪我喔！', 'Nhớ rủ tớ đấy!']] }
    ] },
    { id: 'bus', zh: '公車上', t: 'Trên xe buýt', npc: 'driver', scene: 'bus', bg: 'bus', goal: 'Tài xế nói loa, người đứng chật', l: [
      { s: '往後面走喔，後面還有位子。', b: '請往車廂後面移動，後面還有座位。', v: 'Đi về phía sau nhé, phía sau còn chỗ.', w: ['Xuống cửa sau nhé, phía sau hết chỗ.', 'Đợi xe sau nhé, xe này hết chỗ.'], k: ['往後面', '位子'], y: [['好，不好意思。', 'Vâng, xin lỗi.'], ['不好意思，借過一下。', 'Xin lỗi, cho tôi qua chút.']] },
      { who: 'granny', s: '這班有到火車站嗎？', b: '請問這班公車有開往火車站嗎？', v: 'Chuyến này có tới ga tàu không?', w: ['Chuyến này mấy giờ tới?', 'Ga tàu có xa không?'], k: ['火車站'], y: [['有，還有三站。', 'Có ạ, còn ba trạm nữa.'], ['沒有欸，要坐對面的。', 'Không ạ, phải bắt bên kia đường.']] },
      { who: 'mei', s: '不好意思，借過，我要下車。', b: '對不起，請讓我過去，我要在這一站下車。', v: 'Xin lỗi, cho qua chút, tôi xuống xe.', w: ['Xin lỗi, chỗ này của tôi.', 'Xin lỗi, xe này đi đâu?'], k: ['借過', '下車'], y: [['好，我也要下車。', 'Vâng, tôi cũng xuống.'], ['不好意思。', 'Xin lỗi.']] },
      { s: '有沒有要下車的？', b: '請問還有乘客要下車嗎？', v: 'Có ai xuống không?', w: ['Có ai lên không?', 'Có ai chưa quẹt thẻ không?'], k: ['下車'], y: [['有！等一下！', 'Có! Đợi chút!'], ['有，我要下車！', 'Có, tôi xuống!']] },
      { s: '餘額不足喔。', b: '您的悠遊卡餘額不足，請加值。', v: 'Thẻ không đủ tiền nhé.', w: ['Thẻ bị hỏng nhé.', 'Quẹt lại lần nữa nhé.'], k: ['餘額不足'], n: 'Máy quẹt thẻ cũng đọc câu này. Nạp tiền gọi là 加值 (jiā zhí), làm ở ga tàu hoặc cửa hàng tiện lợi.', y: [['那我投現。', 'Thế tôi bỏ tiền mặt.'], ['不好意思，等我一下。', 'Xin lỗi, đợi tôi chút.']] }
    ] }
  ],

  /* Sách dạy ↔ ngoài đời: [nhóm, câu sách, câu thật, nghĩa, vì sao] */
  pairs: [
    ['Chào và đáp', '你好嗎？', '最近怎麼樣？', 'Dạo này thế nào?', '你好嗎 đúng nhưng nghe như trong sách. Bạn bè hỏi 最近怎麼樣, hàng xóm hỏi 吃飽沒.'],
    ['Chào và đáp', '再見。', '掰掰。', 'Tạm biệt.', '再見 nghe trang trọng, như lâu mới gặp lại. Ngày thường ai cũng 掰掰 (bāi bāi).'],
    ['Chào và đáp', '不客氣。', '不會。', 'Không có gì.', 'Được cảm ơn, người Đài Loan đáp 不會 (bú huì). Không phải “không biết” đâu!'],
    ['Chào và đáp', '對不起，我遲到了。', '抱歉抱歉，塞車。', 'Xin lỗi, kẹt xe.', 'Lỗi nhỏ thì 不好意思, 抱歉. 對不起 để dành cho lỗi nặng.'],
    ['Chào và đáp', '請問您貴姓？', '怎麼稱呼？', 'Xưng hô thế nào ạ?', 'Lịch sự mà không cứng. Đáp: 我姓阮, 叫我小明就好.'],
    ['Chào và đáp', '沒有關係。', '沒事沒事。', 'Không sao không sao.', 'Nói lặp hai lần cho nhẹ: 沒事沒事, 好好好, 對對對.'],
    ['Chào và đáp', '請再說一次。', '不好意思，你說什麼？', 'Xin lỗi, bạn nói gì?', 'Với bạn thân chỉ cần 蛤？ (há?). Với người lạ thì đừng dùng 蛤.'],
    ['Hỏi nhanh', '你吃完飯了嗎？', '吃飽沒？', 'Ăn chưa?', '沒 cuối câu thay cho 了嗎.'],
    ['Hỏi nhanh', '你做完了嗎？', '好了沒？', 'Xong chưa?', 'Dùng cho mọi thứ: cơm, bài tập, bạn gái trang điểm.'],
    ['Hỏi nhanh', '你在做什麼？', '在幹嘛？', 'Đang làm gì đấy?', 'Chỉ nói với bạn bè. Với thầy cô, sếp thì hỏi 在忙嗎.'],
    ['Hỏi nhanh', '發生了什麼事情？', '怎麼了？', 'Sao thế?', 'Bạn bè còn nói 怎樣？'],
    ['Hỏi nhanh', '這個東西多少錢？', '這個怎麼賣？', 'Cái này bán sao?', 'Hay dùng ở chợ, sạp hàng. Trong siêu thị thì hỏi 這個多少.'],
    ['Hỏi nhanh', '你是哪一國人？', '你哪裡人？', 'Bạn người ở đâu?', 'Rơi mất 是. Ngoài đời 是 rơi rất nhiều: 我越南人, 他學生.'],
    ['Hỏi nhanh', '你什麼時候有時間？', '你什麼時候有空？', 'Khi nào rảnh?', '有空 thân hơn 有時間.'],
    ['Hỏi nhanh', '真的是這樣嗎？', '真的假的？', 'Thật hay đùa?', 'Nói lên giọng, mắt mở to. Có thể thay bằng 是喔？'],
    ['Đồng ý', '好的，我知道了。', '好喔。', 'Được rồi.', '好喔 trung tính, thân thiện. Tin nhắn công việc thì 好的, 收到.'],
    ['Đồng ý', '是的，你說得對。', '對啊。', 'Đúng rồi.', '是的 nghe như trả lời phỏng vấn. Ngoài đời là 對, 對啊, 對對對.'],
    ['Đồng ý', '沒有問題。', '可以啊。', 'Được chứ.', '啊 làm câu mềm đi. 可以 một mình nghe hơi lạnh.'],
    ['Đồng ý', '我和他點一樣的。', '我也一樣。', 'Tôi cũng vậy.', 'Gọi món theo bạn: 一樣, 謝謝.'],
    ['Đồng ý', '由你決定。', '看你啊。', 'Tùy cậu.', '都可以, 看你: lịch sự nhường. 隨便 dễ nghe thành “kệ”.'],
    ['Từ chối khéo', '不，我不想去。', '我可能沒辦法欸。', 'Chắc tôi không đi được.', 'Ít ai nói thẳng 不. 可能 + 欸 là một lời từ chối trọn vẹn.'],
    ['Từ chối khéo', '我不想買。', '我再看看。', 'Để tôi xem thêm.', 'Câu ra khỏi cửa hàng an toàn nhất. Người bán hiểu ngay.'],
    ['Từ chối khéo', '我不喜歡這個。', '還好欸。', 'Cũng thường.', '還好 là “cũng tạm”, nhưng rất nhiều khi nghĩa là “không thích lắm”.'],
    ['Từ chối khéo', '不可以。', '不太方便欸。', 'Không tiện lắm.', '不太方便 gần như luôn là “không”.'],
    ['Từ chối khéo', '我不需要。', '不用，謝謝。', 'Không cần, cảm ơn.', 'Người phát tờ rơi, người mời hàng: đáp câu này, chân cứ bước.'],
    ['Từ chối khéo', '以後再說。', '有空再約。', 'Rảnh lại hẹn.', 'Xã giao. Nếu muốn gặp thật, người ta sẽ nói luôn ngày giờ.'],
    ['Khen và đáp', '非常好吃！', '超好吃的！', 'Ngon cực!', '超 thay cho 非常. 蠻好吃的 thì nhẹ hơn: “khá ngon”.'],
    ['Khen và đáp', '哪裡哪裡。', '沒有啦。', 'Đâu có.', 'Được khen thì xua tay: 沒有啦. 哪裡哪裡 chỉ còn trong sách.'],
    ['Khen và đáp', '你很厲害！', '你很強欸！', 'Cậu giỏi thế!', '強 (qiáng) là lời khen cửa miệng của sinh viên, kỹ sư.'],
    ['Khen và đáp', '這個很有趣。', '這個很好笑欸。', 'Cái này buồn cười ghê.', '有趣 hơi văn viết.'],
    ['Khen và đáp', '這家店不錯。', '這家很讚。', 'Quán này được lắm.', '讚 (zàn) vốn là tiếng Đài Loan, cũng là nút “thích” trên mạng.'],
    ['Than thở', '我非常累。', '累死了。', 'Mệt chết đi được.', '…死了 gắn vào đâu cũng được: 熱死了, 餓死了, 笑死.'],
    ['Than thở', '今天非常熱。', '今天超熱的。', 'Hôm nay nóng kinh.', 'Hoặc 熱到爆.'],
    ['Than thở', '糟糕，我忘記了。', '慘了，我忘了。', 'Chết rồi, quên mất.', '慘了, 完蛋了: hai câu cửa miệng khi có chuyện.'],
    ['Than thở', '這件事情很麻煩。', '這很麻煩欸。', 'Cái này phiền ghê.', 'Rơi chữ 事情, thêm 欸.'],
    ['Than thở', '我覺得很驚訝。', '我傻眼。', 'Tôi cạn lời.', '傻眼: đứng hình vì chuyện vô lý.'],
    ['Than thở', '那件事不重要。', '沒差啦。', 'Sao cũng được.', '沒差: khác gì đâu. Nói với bạn bè thôi.'],
    ['Than thở', '我沒有錢了。', '我要吃土了。', 'Sắp phải ăn đất rồi.', 'Cuối tháng, hoặc vừa mua linh kiện xong.'],
    ['Việc và lab', '電腦壞了。', '電腦掛了。', 'Máy tính tèo rồi.', 'Treo máy thì là 當機 (dàng jī).'],
    ['Việc và lab', '請把檔案傳給我。', '檔案丟給我。', 'Ném tệp cho tôi.', '丟 (ném) là gửi tệp, gửi link: 丟群組 là gửi vào nhóm.'],
    ['Việc và lab', '我檢查一下。', '我 check 一下。', 'Để tôi check.', 'Trộn tiếng Anh: check, debug, meeting, deadline, case.'],
    ['Việc và lab', '我會盡快完成。', '我趕一下。', 'Để tôi làm gấp.', '趕 một mình đã là “làm cho kịp”: 趕報告, 趕 deadline.'],
    ['Việc và lab', '我現在很忙，等一會兒再說。', '我先忙，晚點說。', 'Đang bận, lát nói nhé.', 'Kết thúc tin nhắn LINE. 先忙 không phải là giận.'],
    ['Việc và lab', '今天就到這裡吧。', '今天先這樣。', 'Hôm nay tạm thế đã.', 'Kết thúc cuộc họp, cuộc gọi, buổi làm.'],
    ['Đi lại', '請讓我過去。', '借過。', 'Cho qua chút.', 'Hai chữ, dùng cả ngày trên tàu. Nói nhỏ: 不好意思, 借過.'],
    ['Đi lại', '我已經出發了。', '我在路上了。', 'Đang trên đường.', '快到了 thì chưa chắc đâu.'],
    ['Đi lại', '前面的路正在塞車。', '前面塞爆了。', 'Phía trước kẹt cứng.', '…爆了: cực độ. 人爆多 là đông nghẹt.'],
    ['Đi lại', '星期三早上十點半', '禮拜三早上十點半', 'mười rưỡi sáng thứ Tư', '禮拜 khi nói, 星期 khi viết.']
  ],

  /* Chữ nhỏ mà đắt: [chữ, pinyin, nghĩa ngắn, [[câu, nghĩa], …], ghi chú] */
  bits: [
    ['喔', 'ō', 'nhắc nhẹ, báo cho biết', [['要等一下喔。', 'Phải đợi chút nhé.'], ['是喔？', 'Thế à?']], 'Tiểu từ hay gặp nhất ở quầy hàng. Không có 喔, câu nhắc nghe như ra lệnh.'],
    ['啦', 'la', 'thân mật, xua đi, giục', [['沒有啦。', 'Đâu có.'], ['好啦好啦。', 'Được rồi được rồi.']], 'Nói với người thân quen. Kéo dài thì thành nũng nịu hoặc hơi bực.'],
    ['欸', 'ê', 'gọi nhau; ngạc nhiên, tiếc', [['欸，你看！', 'Ê, nhìn kìa!'], ['沒有欸。', 'Không có mất rồi.']], 'Đứng đầu là gọi; đứng cuối là “ấy, đấy”. Trên mạng còn viết ㄟ hoặc 耶.'],
    ['齁', 'hô', 'nhỉ, đúng không', [['很貴齁？', 'Đắt nhỉ?'], ['你又遲到了齁。', 'Lại đi muộn rồi chứ gì.']], 'Người nói chờ bạn gật đầu.'],
    ['吼', 'hỏ', 'bực, trách yêu', [['吼，你很煩欸！', 'Trời ơi, phiền ghê!']], 'Đứng đầu câu, kéo dài. Mẹ gọi con dậy hay dùng.'],
    ['蛤', 'há', 'Hả? Gì cơ?', [['蛤？你說什麼？', 'Hả? Cậu nói gì?']], 'Chỉ dùng với bạn bè. Với thầy cô, khách hàng thì nói 不好意思.'],
    ['嘛', 'ma', 'hiển nhiên là thế', [['就跟你說嘛。', 'Đã bảo mà.']], 'Khác 嗎 (hỏi): 嘛 là khẳng định.'],
    ['囉', 'lo', 'thế nhé, rồi nhé', [['我先走囉。', 'Tớ đi trước nhé.'], ['開動囉！', 'Ăn thôi!']], 'Là 了 nói cho vui vẻ.'],
    ['咧', 'liê', 'thì sao; còn lâu', [['那你咧？', 'Thế còn cậu?'], ['才怪咧！', 'Còn lâu!']], 'Từ tiếng Đài Loan sang. Thân mật.'],
    ['然後', 'rán hòu', 'rồi thì… (tiếng đệm)', [['然後我就跟他說，然後他就走了。', 'Rồi tớ nói với nó, rồi nó đi mất.']], 'Người ta nói 然後 để lấy hơi, không hẳn là “sau đó”. Nghe thấy thì cứ bỏ qua.'],
    ['那個', 'nèi ge', 'ờ… cái đó… (tiếng đệm)', [['那個……不好意思，可以問一下嗎？', 'Ờ… xin lỗi, hỏi chút được không?']], 'Lúc đang nghĩ. Hay đọc thành “nèi ge”.'],
    ['就是', 'jiù shì', 'kiểu như là… (tiếng đệm)', [['就是……有點複雜。', 'Kiểu như là… hơi phức tạp.']], 'Mở đầu khi khó giải thích.'],
    ['對', 'duì', 'ừ, vâng (tiếng nghe)', [['對對對。', 'Đúng đúng đúng.'], ['我們昨天去看了，對。', 'Hôm qua bọn tớ đi xem rồi, vâng.']], 'Nhiều người chốt câu của chính mình bằng 對.'],
    ['其實', 'qí shí', 'thật ra', [['其實還好。', 'Thật ra cũng thường.']], 'Báo trước ý hơi khác với điều bạn nghĩ.'],
    ['還好', 'hái hǎo', 'cũng thường; không hẳn', [['會痛嗎？還好。', 'Có đau không? Cũng thường.']], 'Hỏi có ngon không mà đáp 還好 thì… không ngon lắm.'],
    ['超', 'chāo', 'cực, siêu', [['超扯的！', 'Vô lý kinh khủng!'], ['超多人。', 'Đông kinh.']], 'Thay cho 非常, 很. Người trẻ dùng cả ngày.'],
    ['有點', 'yǒu diǎn', 'hơi… (chê khéo)', [['有點貴欸。', 'Hơi đắt.']], '有點 đi với điều không hay. Khen thì không dùng.'],
    ['歹勢', 'pháinn-sè', 'ngại quá (tiếng Đài Loan)', [['歹勢歹勢！', 'Ngại quá, ngại quá!']], 'Đọc gần như “pái xê”. Nghĩa y hệt 不好意思. Bác tài, chủ quán hay nói.'],
    ['阿姨', 'ā yí', 'cô, dì (gọi người lớn tuổi)', [['阿姨，這個多少？', 'Cô ơi, cái này bao nhiêu?']], 'Cẩn thận: với phụ nữ trẻ thì gọi 小姐 hoặc 姐姐, kẻo mất vui.'],
    ['先', 'xiān', 'tạm, thôi thì (làm mềm câu)', [['我先不要。', 'Tôi xin kiếu.'], ['你先坐。', 'Cứ ngồi đi đã.']], '先不要 không phải “trước tiên đừng”, mà là từ chối nhẹ nhàng.']
  ],
  /* Cùng một chữ, đổi tiếng cuối là đổi ý: [chữ gốc, [[câu, ý], …]] */
  moods: [
    ['好', [['好啊！', 'vui vẻ nhận lời'], ['好喔。', 'ừ, biết rồi, bình thường'], ['好啦。', 'thôi được rồi, đừng giục'], ['好吧。', 'đành vậy, hơi miễn cưỡng']]],
    ['真的', [['真的喔？', 'thế à, chưa biết đấy'], ['真的啦！', 'thật mà, tin đi'], ['真的假的？', 'thật hay đùa vậy'], ['真的欸！', 'ừ nhỉ, đúng thật']]],
    ['沒有', [['沒有啊。', 'đâu có, sao hỏi thế'], ['沒有啦。', 'đâu có, khiêm tốn'], ['沒有欸。', 'không có, tiếc quá'], ['沒有喔。', 'báo cho biết là không có']]],
    ['對', [['對啊。', 'đúng rồi, đồng ý'], ['對喔！', 'ờ nhỉ, giờ mới nhớ ra'], ['對吧？', 'thấy chưa, tôi nói đúng mà'], ['對不起。', 'xin lỗi']]],
    ['不會', [['不會。', 'không có gì (đáp lời cảm ơn)'], ['不會吧？', 'không thể nào, thật sao'], ['不會啊。', 'đâu có, tôi không thấy thế'], ['我不會。', 'tôi không biết làm']]]
  ],

  /* Mỗi cấu trúc ngữ pháp, ngoài đời nghe ra sao: id cấu trúc → [câu, nghĩa, ghi chú] */
  gram: {
    shi: ['我越南人，在這邊念書。', 'Tôi người Việt, đang học ở đây.', '是 hay rơi mất trước quốc tịch, nghề nghiệp.'],
    hen: ['今天超熱的欸。', 'Hôm nay nóng kinh.', '很 nhường chỗ cho 超, 好, 蠻.'],
    timeplace: ['我禮拜三晚上在實驗室啦。', 'Tối thứ Tư tớ ở lab mà.', '禮拜 thay 星期, cuối câu thêm 啦.'],
    leguo: ['你有吃過臭豆腐嗎？', 'Cậu ăn đậu phụ thối bao giờ chưa?', 'Người Đài Loan hay thêm 有 trước động từ: 你有去嗎, 我有看到.'],
    decomp: ['你中文講得超好欸！', 'Cậu nói tiếng Hoa giỏi thế!', '講 nhiều hơn 說, và bỏ 的 sau 你.'],
    ba: ['檔案丟群組就好。', 'Ném tệp vào nhóm là được.', 'Nói nhanh thì bỏ 把, đưa đồ vật lên đầu câu.'],
    suiran: ['累是累，可是很好玩。', 'Mệt thì có mệt, nhưng vui.', 'A 是 A, 可是…: cách nói miệng của 雖然.'],
    yinwei: ['塞車啦，抱歉抱歉。', 'Kẹt xe, xin lỗi nhé.', 'Ít ai nói đủ cả 因為 lẫn 所以. Nêu lý do là đủ.'],
    bei: ['我被老師唸了。', 'Tớ bị thầy mắng.', '被唸 là bị càm ràm; 被放鴿子 là bị cho leo cây.'],
    suizhe: ['越來越冷了欸。', 'Càng ngày càng lạnh.', 'Nói chuyện thì dùng 越來越. 隨著 để dành cho báo cáo.'],
    youyu: ['因為下大雨，今天先不去了。', 'Mưa to nên hôm nay thôi không đi nữa.', '由於 gần như chỉ nghe trong thông báo, email.'],
    qingkuang: ['都這樣了，還能怎麼辦？', 'Đã thế này rồi thì còn làm gì được?', 'Nói miệng dùng 都…了 thay cho 在…的情況下.'],
    guran: ['便宜是便宜，可是很容易壞。', 'Rẻ thì rẻ, nhưng hay hỏng.', '固然 chỉ có trong văn viết.'],
    yuqi: ['在家也是無聊，不如出去走走。', 'Ở nhà cũng chán, thà ra ngoài đi dạo.', 'Nói miệng bỏ 與其, giữ 不如.'],
    zhuanhuan: ['這顆是四十八轉十二的。', 'Con này đổi 48 xuống 12.', 'Trong lab gọi linh kiện là 這顆, bỏ luôn 伏特.'],
    yue: ['越想越氣！', 'Càng nghĩ càng tức!', 'Cả câu chỉ bốn chữ: 越吃越餓, 越講越小聲.'],
    yidan: ['一送電就燒掉。', 'Cứ cấp điện là cháy.', 'Nói miệng dùng 一…就… thay 一旦.'],
    genju: ['規格書寫最高一百二十五度。', 'Datasheet ghi cao nhất 125 độ.', 'Bỏ 根據, nói thẳng nguồn: 老師說, 網路上說.'],
    weile: ['怕遲到，先走囉。', 'Sợ muộn, tớ đi trước nhé.', '怕 (sợ…) hay thay cho 為了不….'],
    liang: ['這個給我兩個。', 'Cho tôi hai cái này.', 'Chỉ tay vào món rồi nói 給我 + số + 個. Quên lượng từ thì cứ dùng 個.'],
    you: ['有大一點的嗎？', 'Có cái to hơn không?', 'Không cần chủ ngữ.'],
    xiang: ['可以幫我拍一張嗎？', 'Chụp giúp tôi một tấm được không?', '可以…嗎 dùng cho gần như mọi lời nhờ.'],
    wen: ['蛤？你說誰？', 'Hả? Cậu nói ai cơ?', 'Hỏi lại chỉ cần một từ: 誰, 哪裡, 幾點.'],
    riqi: ['下禮拜三，三點半，老地方。', 'Thứ Tư tuần sau, ba rưỡi, chỗ cũ.', 'Hẹn nhau chỉ nói thứ, giờ, chỗ. Không cần 是 hay 在.'],
    zhengzai: ['在忙，晚點回你。', 'Đang bận, lát trả lời.', 'Bỏ 我, bỏ 正. Tin nhắn LINE ngày nào cũng gặp.'],
    yiqi: ['走啊，吃飯！', 'Đi ăn thôi!', '走啊 một mình đã là lời rủ.'],
    bi: ['這家比較好吃啦。', 'Quán này ngon hơn.', 'Ít khi nói đủ A 比 B, chỉ cần 比較.'],
    cong: ['走路五分鐘就到了。', 'Đi bộ năm phút là tới.', 'Chỉ đường thì nói thời gian, ít nói 從…到….'],
    kuaiyao: ['快到了快到了！', 'Sắp tới rồi sắp tới rồi!', 'Nói lặp cho người kia yên tâm. Có khi vừa ra khỏi nhà.'],
    jieguo: ['好了沒？', 'Xong chưa?', '好了沒, 吃完沒, 聽懂沒: 沒 cuối câu thay cho 了嗎.'],
    ruguo: ['可以的話，幫我帶一杯。', 'Nếu được thì mua giúp tớ một ly.', 'Nói miệng bỏ 如果, giữ 的話.'],
    yibian: ['邊走邊講啦，來不及了。', 'Vừa đi vừa nói đi, không kịp rồi.', '邊…邊… gọn hơn 一邊…一邊….']
  },

  /* Tai quen giọng thật */
  // Giá nói tắt: [câu nghe, số đúng]
  price: [['{這樣|jiàng}六十五。', 65], ['{這樣|jiàng}四十四。', 44], ['一共十四塊。', 14], ['一共四十塊。', 40], ['{這樣|jiàng}七十五。', 75], ['算你九十就好。', 90], ['一百一。', 110], ['一百零一。', 101], ['{這樣|jiàng}一百五。', 150], ['一百一十四。', 114], ['兩百二。', 220], ['兩百零五。', 205], ['算你兩百五啦。', 250], ['三百六。', 360], ['{這樣|jiàng}三百零六。', 306], ['四百四。', 440], ['五百八。', 580], ['七百九喔。', 790], ['一千二。', 1200], ['一千零二十。', 1020], ['一個月八千五。', 8500], ['兩千四，要刷卡嗎？', 2400], ['一萬五。', 15000], ['一萬零五百。', 10500]],
  // Nuốt chữ: [cả câu, nghĩa, dạng dính, đủ chữ]
  slur: [
    ['就{這樣|jiàng}。', 'Thế thôi.', 'jiàng', '這樣 zhè yàng'], ['{這樣|jiàng}喔？', 'Thế à?', 'jiàng', '這樣 zhè yàng'], ['不是{這樣子|jiàng zi}啦。', 'Không phải thế đâu.', 'jiàng zi', '這樣子 zhè yàng zi'], ['怎麼會{那樣|niàng}？', 'Sao lại như thế?', 'niàng', '那樣 nà yàng'],
    ['{不要|biào}鬧啦。', 'Đừng quậy nữa.', 'biào', '不要 bú yào'], ['我{不要|biào}去。', 'Tớ không đi đâu.', 'biào', '不要 bú yào'], ['你{知道|zào}嗎？', 'Cậu biết không?', 'zào', '知道 zhī dào'], ['我不{知道|zào}欸。', 'Tớ không biết.', 'zào', '知道 zhī dào']
  ],
  // Loa thông báo (viết theo kiểu thông báo thường gặp, không phải lời thật của đơn vị nào): [câu, nghĩa, hai nghĩa sai, chữ cần bắt, ghi chú, tiếng nền]
  loa: [
    ['往淡水的列車即將進站，請退到黃線後方。', 'Tàu đi Đạm Thủy sắp vào ga, lùi ra sau vạch vàng.', ['Tàu đi Đạm Thủy vừa chạy, đợi chuyến sau.', 'Tàu đi Đạm Thủy đổi sang sân ga bên kia.'], ['即將進站'], '即將 (jí jiāng) là 快要 nói kiểu loa.', 'bus'],
    ['台北車站到了，要轉乘高鐵的旅客，請在本站下車。', 'Tới ga Đài Bắc, ai đổi sang tàu cao tốc thì xuống ga này.', ['Tới ga Đài Bắc, tàu cao tốc hôm nay không chạy.', 'Ga tới là Đài Bắc, ai đi cao tốc thì ngồi yên.'], ['高鐵', '下車'], '本站: ga này. 轉乘: đổi tàu, ngoài đời nói 換車.', 'bus'],
    ['右側開門，請小心月台間隙。', 'Cửa mở bên phải, cẩn thận khe hở sân ga.', ['Cửa mở bên trái, cẩn thận bậc thang.', 'Cửa bên phải bị hỏng, xuống cửa khác.'], ['右側', '小心'], '左側 bên trái, 右側 bên phải. Nghe được chữ này là biết đứng sẵn ở cửa nào.', 'bus'],
    ['提醒您，車站和車廂內禁止飲食。', 'Nhắc bạn: cấm ăn uống trong ga và trên tàu.', ['Nhắc bạn: cấm hút thuốc trong ga và trên tàu.', 'Nhắc bạn: trong ga có bán đồ ăn thức uống.'], ['禁止飲食'], 'Trên tàu điện Đài Bắc, uống nước hay nhai kẹo cao su cũng có thể bị phạt.', 'bus'],
    ['各位旅客請注意，開往花蓮的列車誤點約十五分鐘。', 'Tàu đi Hoa Liên trễ khoảng 15 phút.', ['Tàu đi Hoa Liên chạy sớm 15 phút.', 'Tàu đi Hoa Liên còn 50 phút nữa chạy.'], ['花蓮', '誤點', '十五分鐘'], '誤點 (wù diǎn): trễ giờ tàu xe. Người thì nói 遲到.', 'market'],
    ['下一站，師大。下車的乘客請按鈴。', 'Trạm tới là Sư Đại, ai xuống thì bấm chuông.', ['Trạm tới là Sư Đại, ai lên thì quẹt thẻ.', 'Trạm này là Sư Đại, cửa sắp đóng.'], ['下一站', '按鈴'], '', 'bus'],
    ['來賓一百三十五號，請到三號櫃檯。', 'Số 135, mời tới quầy số 3.', ['Số 153, mời tới quầy số 3.', 'Số 135, mời tới quầy số 4.'], ['一百三十五號', '三號'], 'Nghe ở bệnh viện, ngân hàng, bưu điện. 來賓: khách.', 'room'],
    ['生鮮食品現在七折起，歡迎選購。', 'Đồ tươi sống đang giảm từ 30%.', ['Đồ tươi sống đang giảm 70%.', 'Đồ tươi sống mua bảy tặng một.'], ['七折'], '七折 là trả bảy phần, tức giảm 30%. Không phải giảm 70% đâu!', 'store'],
    ['本店將在十點結束營業，請您把握時間結帳。', 'Cửa hàng đóng cửa lúc 10 giờ, mời tranh thủ ra trả tiền.', ['Cửa hàng mở cửa lúc 10 giờ, mời vào xem.', 'Quầy trả tiền số 10 đang trống.'], ['十點', '結帳'], '結束營業: đóng cửa trong ngày, ngoài đời nói 關門. Treo biển thì cũng có thể là dẹp tiệm.', 'store'],
    ['黑色背包的失主，請到一樓服務台。', 'Ai mất ba lô đen, tới quầy dịch vụ tầng 1.', ['Ba lô đen đang giảm giá ở tầng 1.', 'Ai tìm thấy ba lô đen, gửi lại tầng 1.'], ['失主', '一樓'], '失主: người đánh rơi đồ.', 'store'],
    ['車牌五六八八的車主，請盡快移車。', 'Chủ xe biển số 5688, dời xe ngay.', ['Chủ xe biển số 5688, đi rửa xe.', 'Chủ xe biển số 5688, có người đợi ở cổng.'], ['車主', '移車'], '移車: dời xe đi chỗ khác, vì đang chắn đường.', 'street'],
    ['前往河內的旅客，請到五號登機門登機。', 'Khách đi Hà Nội, mời lên máy bay ở cửa số 5.', ['Khách đi Hà Nội, chuyến bay bị hủy.', 'Khách từ Hà Nội tới, lấy hành lý ở băng số 5.'], ['河內', '登機門'], '前往 là 去 nói kiểu loa.', 'market'],
    ['颱風接近，台北市明天停止上班上課。', 'Bão tới gần, mai Đài Bắc nghỉ làm, nghỉ học.', ['Bão tới gần, mai Đài Bắc làm việc bình thường.', 'Bão đã qua, mai Đài Bắc đi làm lại.'], ['停止上班上課'], 'Câu được mong nhất mùa hè. Thành phố nào công bố thì chỉ thành phố đó nghỉ.', 'room'],
    ['地震！請趴下、掩護、穩住。', 'Động đất! Nằm thấp, che đầu, giữ chắc.', ['Động đất! Chạy ngay ra thang máy.', 'Cháy! Dùng khăn ướt che mũi.'], ['地震', '趴下'], 'Ba động tác được dạy ở mọi trường học: 趴下 (pā xià), 掩護 (yǎn hù), 穩住 (wěn zhù).', 'room'],
    ['電梯故障，請改走樓梯。', 'Thang máy hỏng, mời đi thang bộ.', ['Thang bộ đang sửa, mời đi thang máy.', 'Thang máy đầy rồi, đợi chuyến sau.'], ['電梯', '樓梯'], '電梯 thang máy, 樓梯 thang bộ, 電扶梯 thang cuốn.', 'lift'],
    ['您撥的電話沒有回應，請稍後再撥。', 'Số bạn gọi không trả lời, lát nữa gọi lại.', ['Số bạn gọi không có thật.', 'Điện thoại của bạn hết tiền.'], ['沒有回應', '稍後'], '稍後 là 等一下 nói kiểu loa. 撥 là bấm số gọi.', 'phone']
  ],
  // Chữ của loa ↔ chữ hằng ngày
  loaWords: [['即將', '快要', 'sắp'], ['請勿', '不要', 'đừng'], ['前往', '去', 'đi tới'], ['停靠', '停', 'dừng ở'], ['誤點', '晚到', 'trễ giờ'], ['稍後', '等一下', 'lát nữa'], ['結束營業', '關門', 'đóng cửa'], ['禁止', '不可以', 'cấm']],
  // Tuần đầu ở Đài Loan: [mốc, tên chặng, lời dẫn, các phần theo thứ tự]. Mã: tình huống, 'nhan-…' tin nhắn, còn lại là bài tập tai và đọc chữ
  week: [
    ['Trước khi bay', 'Bộ đồ nghề', 'Nghe không kịp là chuyện chắc chắn xảy ra. Thủ sẵn mấy câu xin nói lại đã.', ['cuu', 'nuot']],
    ['Ngày 1', 'Xuống máy bay', 'Qua cửa nhập cảnh, mua SIM, rồi nghe loa mà tìm đúng chuyến tàu vào thành phố.', ['arrive', 'sim', 'loa']],
    ['Ngày 2', 'Có chỗ ngủ', 'Đi xem phòng, ghi đúng địa chỉ, đọc tin chủ nhà nhắn, và chào bà hàng xóm trong thang máy.', ['rent', 'so', 'nhan-landlord', 'lift']],
    ['Ngày 3', 'Có cái ăn', 'Ba quầy bạn sẽ đứng mỗi ngày, và nghe giá cho khỏi đưa nhầm tiền.', ['breakfast', 'cvs', 'boba2', 'gia']],
    ['Ngày 4', 'Tới lab', 'Đàn anh nói tắt, thầy nhắn trong nhóm, và tin nhắn riêng đầu tiên cho thầy.', ['lab', 'mach', 'nhan-lab', 'nhan-prof']],
    ['Ngày 5', 'Chạy giấy tờ', 'Thẻ cư trú, tài khoản ngân hàng, biển báo trong nhà, và mấy tin nhắn lừa đảo.', ['office', 'bank', 'bien', 'nhan-sms']],
    ['Ngày 6', 'Đi lại, lỡ ốm', 'Xe buýt đông, taxi đổi đường, rồi phòng khám khi trái gió trở trời.', ['bus', 'taxi2', 'clinic']],
    ['Ngày 7', 'Có bạn rồi', 'Có người rủ đi ăn. Nhận lời, hẹn giờ, học vài tiếng Đài để góp vui, rồi ngồi vào nồi lẩu đầu tiên.', ['invite', 'nhan-mei', 'dai', 'hotpot']]
  ],
  // Câu cứu nguy khi nghe không kịp: [câu, nghĩa, dùng lúc nào]
  cuu: [
    ['不好意思，可以再說一次嗎？', 'Xin lỗi, nói lại một lần được không ạ?', 'Câu an toàn nhất, nói với ai cũng được. Sách dạy 請再說一次, đúng nhưng nghe như thầy bảo trò.'],
    ['不好意思，你說什麼？', 'Xin lỗi, bạn nói gì ạ?', 'Khi chẳng nghe được chữ nào. Với bạn thân thì chỉ cần 蛤？'],
    ['可以講慢一點嗎？', 'Nói chậm một chút được không?', 'Khi họ nói quá nhanh. Ở Đài Loan 講 và 說 dùng lẫn nhau.'],
    ['一千兩百多少？', 'Một nghìn hai trăm bao nhiêu?', 'Khi nghe được nửa câu: nhắc lại phần đã nghe, hỏi đúng chỗ thiếu. Họ chỉ phải nói lại một chữ.'],
    ['載具是什麼？', '載具 là gì vậy?', 'Khi nghe ra chữ mà không biết nghĩa: lặp lại chữ đó rồi thêm 是什麼.'],
    ['所以是明天下午三點，對嗎？', 'Vậy là ba giờ chiều mai, đúng không?', 'Khi nghe được nhưng chưa chắc. Giờ hẹn và tiền bạc thì lúc nào cũng nên nói lại một lần.'],
    ['等我一下喔，我想一下。', 'Đợi mình chút, để mình nghĩ.', 'Khi cần thêm vài giây. Im lặng thì họ tưởng bạn không hiểu và đổi sang tiếng Anh.'],
    ['可以幫我寫下來嗎？', 'Viết ra giúp mình được không?', 'Tên người, địa chỉ, tên thuốc. Đưa luôn điện thoại cho họ gõ cũng nói câu này.'],
    ['喔，我懂了，謝謝。', 'À, mình hiểu rồi, cảm ơn.', 'Hiểu rồi thì báo một tiếng, để họ khỏi giải thích thêm.']
  ],
  // [ai nói, câu, nghĩa, tình huống, [đúng, sai, sai] mỗi câu kèm nghĩa, vì sao]
  cuuQ: [
    ['clerk', '這樣總共一千兩百八十五喔。', 'Tổng cộng 1.285 nhé.', 'Bạn chỉ bắt được “một nghìn hai trăm”, phần sau trôi mất.', [['一千兩百多少？', 'Một nghìn hai trăm bao nhiêu?'], ['我聽不懂。', 'Tôi nghe không hiểu.'], ['沒關係，謝謝。', 'Không sao, cảm ơn.']], 'Hỏi đúng chỗ thiếu thì họ chỉ nhắc lại con số. Nói 我聽不懂 thì họ phải đoán bạn vướng ở đâu.'],
    ['clerk', '有載具嗎？', 'Có mã lưu hóa đơn điện tử không?', 'Bạn nghe rõ từng tiếng, nhưng không biết 載具 là gì.', [['載具是什麼？', '載具 là gì vậy?'], ['可以講慢一點嗎？', 'Nói chậm một chút được không?'], ['有，謝謝。', 'Có, cảm ơn.']], 'Bạn thiếu nghĩa chứ không thiếu tai, nên nói chậm lại cũng không giúp. Và đừng gật bừa.'],
    ['courier', '你好，我宅配，我在樓下，方便下來拿一下嗎？', 'Chào bạn, mình giao hàng, đang ở dưới nhà, xuống lấy được không?', 'Điện thoại rè, bạn không nghe được chữ nào.', [['不好意思，你說什麼？', 'Xin lỗi, bạn nói gì ạ?'], ['蛤？', 'Há?'], ['好，掰掰。', 'Ừ, bye.']], '蛤？ với người lạ thì hơi cộc. Còn 好，掰掰 là họ mang hàng về luôn.'],
    ['officer', '下禮拜三下午兩點以後再過來拿。', 'Sau hai giờ chiều thứ Tư tuần sau quay lại lấy.', 'Bạn nghe được “thứ Tư” và “hai giờ”, nhưng không dám chắc là tuần nào.', [['所以是下禮拜三兩點以後，對嗎？', 'Vậy là sau hai giờ thứ Tư tuần sau, đúng không ạ?'], ['好，謝謝，掰掰。', 'Vâng, cảm ơn, chào ạ.'], ['你說什麼？', 'Bạn nói gì?']], 'Nói lại theo ý mình rồi thêm 對嗎: đúng thì họ gật, sai thì họ sửa ngay chỗ sai.'],
    ['senior', '欸，你那個 dead time 是設多少？', 'Ê, dead time của cậu đặt bao nhiêu?', 'Bạn hiểu câu hỏi, chỉ cần vài giây để nhớ con số.', [['等我一下喔，我看一下。', 'Đợi em chút, để em xem.'], ['我不知道。', 'Em không biết.'], ['可以再說一次嗎？', 'Nói lại được không?']], 'Câu đệm giữ lượt nói cho bạn. Hiểu rồi mà bảo nói lại thì 學長 sẽ giải thích thừa.'],
    ['doctor', '這個飯後吃，那個睡前吃，不要跟感冒藥一起吃。', 'Thuốc này uống sau ăn, thuốc kia trước khi ngủ, đừng uống chung với thuốc cảm.', 'Nhiều thông tin quá, bạn sợ về nhà nhớ nhầm.', [['可以幫我寫下來嗎？', 'Viết ra giúp em được không ạ?'], ['喔，我懂了，謝謝。', 'À, em hiểu rồi, cảm ơn.'], ['我不要吃藥。', 'Em không uống thuốc.']], 'Chuyện thuốc men đừng ngại nhờ viết. Bác sĩ, dược sĩ nào cũng sẵn lòng.'],
    ['mei', '欸我跟你說，那個誰昨天超扯的，你知道他幹嘛嗎？', 'Ê mình kể này, cái người kia hôm qua vô lý hết sức, cậu biết hắn làm gì không?', 'Bạn thân kể nhanh như gió, bạn chưa biết đang nói về ai.', [['等一下，你說誰？', 'Khoan, cậu nói ai cơ?'], ['請您再說一次。', 'Xin ngài nói lại một lần.'], ['可以幫我寫下來嗎？', 'Viết ra giúp mình được không?']], 'Với bạn thân thì cắt ngang tự nhiên. 請您再說一次 nghe như tổng đài chăm sóc khách hàng.'],
    ['boss', '裡面坐喔，要吃什麼自己畫單，小菜在那邊自己拿。', 'Vào trong ngồi nhé, ăn gì tự đánh dấu vào phiếu, đồ ăn kèm ở đằng kia tự lấy.', 'Quán ồn, ông chủ nói một hơi, bạn không kịp chữ nào.', [['老闆，可以講慢一點嗎？', 'Chú ơi, nói chậm chút được không?'], ['老闆，買單。', 'Chú ơi, tính tiền.'], ['不用，謝謝。', 'Không cần, cảm ơn.']], 'Nói xong câu này họ thường vừa nói chậm vừa chỉ tay, thế là hiểu.'],
    ['landlord', '房租五號以前轉，水費兩個月收一次。', 'Tiền nhà chuyển trước ngày 5, tiền nước hai tháng thu một lần.', 'Bạn nghe được tiền nhà, còn tiền nước thì không.', [['水費是多久收一次？', 'Tiền nước bao lâu thu một lần ạ?'], ['房租多少錢？', 'Tiền nhà bao nhiêu?'], ['好，沒問題。', 'Vâng, không vấn đề gì.']], 'Hỏi thẳng chỗ chưa nghe được, khỏi bắt cô chủ nói lại từ đầu.'],
    ['driver', '前面在塞車，我走高架可以嗎？', 'Phía trước kẹt xe, tôi đi đường trên cao được không?', 'Bạn không biết 高架, nhưng đoán là bác muốn đổi đường.', [['高架會比較貴嗎？', 'Đi 高架 có đắt hơn không ạ?'], ['我不要坐了。', 'Tôi không đi nữa.'], ['對不起。', 'Xin lỗi.']], 'Không cần hiểu hết mới trả lời được: hỏi điều bạn thật sự quan tâm. 高架 là đường trên cao.']
  ],
  // Giọng Đài Loan: zh ch sh nói nhẹ thành z c s. [cả câu, nghĩa, cách nghe, nghĩa sai × 2]
  accent: [
    ['{這是|zè sì}{什|sén}麼？', 'Đây là cái gì?', 'zè sì sén me', ['Bốn cái đấy à?', 'Ai đấy?']],
    ['我{吃|cī}飽了。', 'Tôi no rồi.', 'wǒ cī bǎo le', ['Tôi tới rồi.', 'Tôi mệt rồi.']],
    ['我不{知|zī}道。', 'Tôi không biết.', 'wǒ bù zī dào', ['Tôi không tới.', 'Tôi chưa tới.']],
    ['老{師|sī}在{上|sàng}課。', 'Thầy đang lên lớp.', 'lǎo sī zài sàng kè', ['Tài xế đang lên xe.', 'Thầy đang ở nhà.']],
    ['你{說|suō}{什|sén}麼？', 'Bạn nói gì?', 'nǐ suō sén me', ['Bạn làm gì?', 'Bạn tìm gì?']],
    ['{車|cē}{站|zàn}在{中山|zōng sān}路。', 'Nhà ga ở đường Trung Sơn.', 'cē zàn zài zōng sān lù', ['Nhà ga ở trên núi.', 'Xe dừng ở giữa đường.']],
    ['我{是|sì}{十|sí}{四|sì}樓的。', 'Tôi ở tầng 14.', 'wǒ sì sí sì lóu de', ['Tôi ở tầng 44.', 'Tôi ở tầng 40.']],
    ['{時|sí}間不早了。', 'Không còn sớm nữa.', 'sí jiān bù zǎo le', ['Hết giờ rồi.', 'Vẫn còn sớm.']],
    ['我朋友{生|sēng}日。', 'Sinh nhật bạn tôi.', 'wǒ péng yǒu sēng rì', ['Bạn tôi bị ốm.', 'Bạn tôi giận.']],
    ['{這|zè}{是|sì}我的{書|sū}。', 'Đây là sách của tôi.', 'zè sì wǒ de sū', ['Bốn quyển đều của tôi.', 'Đây là chú tôi.']]
  ]
};

/* Kho mẫu câu tra nhanh, xếp theo cấp TOCFL. Viết riêng cho trang này. Mỗi dòng:
   cấp | mẫu | nghĩa | chữ để trống khi luyện (phải có trong cả hai câu) | cách dùng | câu=nghĩa | câu=nghĩa */
window.MAU_TEXT = `
A1|不 + động từ / tính từ|không (bây giờ, sau này, thói quen)|不|Phủ định việc đang, sắp hay thường làm, và phủ định tính từ. Việc đã qua thì dùng 沒.|我不喝咖啡。=Tôi không uống cà phê.|今天不冷。=Hôm nay không lạnh.
A1|沒 + động từ|đã không, chưa|沒|Phủ định việc đã qua, và phủ định 有. Không đi cùng 了.|我昨天沒去上班。=Hôm qua tôi không đi làm.|他還沒吃飯。=Anh ấy chưa ăn cơm.
A1|……嗎？|… không? … à?|嗎|Thêm vào cuối câu kể là thành câu hỏi có hay không. Không dùng khi trong câu đã có từ để hỏi.|你是學生嗎？=Bạn là sinh viên à?|你喜歡喝茶嗎？=Bạn thích uống trà không?
A1|……呢？|còn … thì sao?|呢|Hỏi ngược lại điều vừa nói, khỏi lặp cả câu.|我很好，你呢？=Tôi khỏe, còn bạn?|我喝茶，你們呢？=Tôi uống trà, còn các bạn?
A1|động từ + 不 + động từ|có … không?|不|Lặp động từ hay tính từ với 不 ở giữa. Nghĩa như 嗎, nghe thân hơn.|你去不去？=Bạn có đi không?|這個貴不貴？=Cái này có đắt không?
A1|有沒有 + danh từ / động từ|có … không? đã … chưa?|有沒有|Người Đài Loan dùng 有沒有 + động từ để hỏi việc đã qua.|你有沒有時間？=Bạn có thời gian không?|你有沒有吃飯？=Bạn đã ăn cơm chưa?
A1|也 + động từ|cũng|也|也 luôn đứng trước động từ, không đứng đầu câu như “cũng” hay đặt tùy chỗ.|我也是越南人。=Tôi cũng là người Việt Nam.|他也想去。=Anh ấy cũng muốn đi.
A1|都 + động từ|đều|都|都 gom những gì đứng trước nó, nên danh từ số nhiều phải nói trước.|我們都是學生。=Chúng tôi đều là sinh viên.|這些我都喜歡。=Mấy cái này tôi đều thích.
A1|A 的 B|B của A|的|Ngược tiếng Việt: người có trước, vật sau.|這是我的手機。=Đây là điện thoại của tôi.|老師的書在哪裡？=Sách của thầy ở đâu?
A1|tính từ + 的 + danh từ|(vật) như thế nào|的|Phần miêu tả luôn đứng trước danh từ.|我要一杯熱的咖啡。=Cho tôi một ly cà phê nóng.|她是很好的老師。=Cô ấy là một giáo viên rất tốt.
A1|在 + nơi chốn|ở (đâu đó)|在|Nói vị trí của người hay vật.|我在公司。=Tôi ở công ty.|洗手間在二樓。=Nhà vệ sinh ở tầng hai.
A1|nơi chốn + 有 + danh từ|ở … có …|有|Giới thiệu thứ gì tồn tại ở một nơi. Nơi chốn nói trước.|這裡有便利商店嗎？=Ở đây có cửa hàng tiện lợi không?|桌子上有一杯水。=Trên bàn có một ly nước.
A1|請 + động từ|xin mời, làm ơn|請|Đặt ở đầu câu cho lịch sự.|請坐。=Mời ngồi.|請等一下。=Xin đợi một chút.
A1|động từ + 一下|… một chút|一下|Làm nhẹ lời đề nghị. Người Đài Loan dùng rất nhiều.|我看一下。=Để tôi xem một chút.|你等一下。=Bạn đợi một lát.
A1|太 + tính từ + 了|… quá|太|Khen mạnh hoặc chê quá mức.|太貴了！=Đắt quá!|太好了！=Tuyệt quá!
A1|多少 + danh từ / 多少錢|bao nhiêu|多少|Hỏi số lớn. Số nhỏ, dưới mười, thường hỏi bằng 幾.|這個多少錢？=Cái này bao nhiêu tiền?|你們有多少人？=Các bạn có bao nhiêu người?
A1|跟 + người + động từ|với, cùng|跟|Cụm “với ai” đứng trước động từ, khác tiếng Việt.|我跟朋友吃飯。=Tôi ăn cơm với bạn.|你想跟我去嗎？=Bạn muốn đi với tôi không?
A1|我要 + danh từ / động từ|tôi lấy …, tôi sẽ …|要|Gọi món, mua đồ thì nói thẳng 我要. 想 nhẹ hơn, mới chỉ là muốn.|我要一杯奶茶。=Cho tôi một ly trà sữa.|明天我要上班。=Ngày mai tôi phải đi làm.
A1|A 還是 B？|A hay B? (câu hỏi)|還是|Chỉ dùng trong câu hỏi lựa chọn. Câu kể thì dùng 或是.|你要熱的還是冰的？=Bạn muốn nóng hay đá?|今天去還是明天去？=Hôm nay đi hay mai đi?
A1|給 + người + vật|đưa cho, cho|給|Người nhận đứng trước vật.|請給我一杯水。=Cho tôi xin một ly nước.|我給你我的電話。=Tôi cho bạn số điện thoại của tôi.
A1|怎麼 + động từ|… thế nào, bằng cách nào|怎麼|Hỏi cách làm. 怎麼 đứng ngay trước động từ.|這個怎麼用？=Cái này dùng thế nào?|去車站怎麼走？=Đi đến nhà ga thế nào?
A1|為什麼……？|tại sao|為什麼|Đứng trước hoặc sau chủ ngữ đều được.|你為什麼學中文？=Tại sao bạn học tiếng Hoa?|他為什麼沒來？=Tại sao anh ấy không đến?
A1|……，對不對？|…, đúng không?|對不對|Hỏi lại cho chắc. Người Đài Loan cũng hay nói 對嗎, 是不是.|你是越南人，對不對？=Bạn là người Việt Nam, đúng không?|今天是星期五，對不對？=Hôm nay là thứ Sáu, đúng không?
A1|先……，再……|trước tiên … rồi …|再|Thứ tự hai việc. 再 chỉ việc làm sau, không phải “lại”.|我們先吃飯，再去看電影。=Chúng ta ăn cơm trước rồi đi xem phim.|你先坐，我再給你看。=Bạn ngồi đã, rồi tôi cho bạn xem.
A2|會 + động từ (tương lai)|sẽ|會|Ngoài nghĩa “biết làm”, 會 còn là “sẽ”, nói điều có thể xảy ra.|明天會下雨。=Ngày mai sẽ mưa.|他今天不會來。=Hôm nay anh ấy sẽ không đến.
A2|應該 + động từ|nên; chắc là|應該|Hai nghĩa: khuyên nên làm, hoặc đoán có lẽ là vậy.|你應該早點睡覺。=Bạn nên ngủ sớm hơn.|他應該在公司。=Chắc anh ấy đang ở công ty.
A2|得 (děi) + động từ|phải|得|Nói miệng, mạnh hơn 要. Đọc là děi, không phải de.|我得走了。=Tôi phải đi rồi.|你得先買票。=Bạn phải mua vé trước.
A2|不用 + động từ|không cần|不用|Trái với 要, 得. Cũng dùng để từ chối lịch sự: 不用，謝謝.|你不用等我。=Bạn không cần đợi tôi.|今天不用上班。=Hôm nay không phải đi làm.
A2|別 / 不要 + động từ|đừng|不要|Bảo ai đó đừng làm gì. Ở Đài Loan 不要 thường gặp hơn 別.|不要擔心。=Đừng lo.|上課的時候不要用手機。=Trong giờ học đừng dùng điện thoại.
A2|……的時候|lúc, khi|的時候|Đặt sau mệnh đề, ngược với tiếng Việt.|吃飯的時候不要看手機。=Lúc ăn cơm đừng xem điện thoại.|我到的時候，他已經走了。=Lúc tôi đến thì anh ấy đã đi rồi.
A2|……以前 / 以後|trước khi, sau khi|以後|Đứng sau mốc thời gian hay mệnh đề.|下班以後我要去買菜。=Tan làm xong tôi đi chợ.|吃飯以後再吃藥。=Ăn cơm xong rồi hãy uống thuốc.
A2|已經……了|đã … rồi|已經|已經 đi cặp với 了 ở cuối.|我已經吃飽了。=Tôi đã ăn no rồi.|他已經下班了。=Anh ấy đã tan làm rồi.
A2|還沒……|vẫn chưa|還沒|Không thêm 了 ở cuối.|我還沒做完。=Tôi vẫn chưa làm xong.|會議還沒開始。=Cuộc họp vẫn chưa bắt đầu.
A2|……了 (cuối câu)|(tình hình đổi) … rồi|了|Không phải quá khứ, mà là có gì đó mới thay đổi.|下雨了。=Mưa rồi.|我不餓了。=Tôi hết đói rồi.
A2|động từ + 著|đang (giữ trạng thái)|著|Nói trạng thái kéo dài: cửa đang mở, người đang đứng.|門開著。=Cửa đang mở.|他站著吃飯。=Anh ấy đứng ăn cơm.
A2|động từ + thời lượng|làm … bao lâu|了|Thời lượng đứng sau động từ. Có 了 ở giữa là việc đã làm.|我等了二十分鐘。=Tôi đã đợi hai mươi phút.|我學了兩年中文。=Tôi đã học tiếng Hoa hai năm.
A2|động từ + 次|… lần|次|Số lần đứng sau động từ.|我去過兩次。=Tôi từng đi hai lần.|請再說一次。=Xin nói lại một lần nữa.
A2|一點 + danh từ / tính từ + 一點|một chút; … hơn một chút|一點|一點 đứng sau tính từ. Trước tính từ thì phải là 有一點, và mang ý chê.|便宜一點好不好？=Rẻ hơn một chút được không?|請你說慢一點。=Xin bạn nói chậm hơn một chút.
A2|有一點 + tính từ|hơi … (không vừa ý)|有一點|Chê nhẹ. Nói nhanh thành 有點.|這個有一點貴。=Cái này hơi đắt.|我今天有一點累。=Hôm nay tôi hơi mệt.
A2|A 跟 B 一樣|A giống B|一樣|Muốn nói “cao bằng” thì thêm tính từ vào sau: 一樣高.|我的手機跟你的一樣。=Điện thoại của tôi giống của bạn.|他跟我一樣高。=Anh ấy cao bằng tôi.
A2|A 沒有 B + tính từ|A không … bằng B|沒有|Cách thường dùng để so sánh kém, thay cho 不比.|今天沒有昨天冷。=Hôm nay không lạnh bằng hôm qua.|我的中文沒有你好。=Tiếng Hoa của tôi không tốt bằng bạn.
A2|A 比 B + tính từ + 多了|A … hơn B nhiều|多了|Sau 比 không dùng 很. Muốn nói hơn nhiều thì thêm 多了 ở sau.|這個比那個便宜多了。=Cái này rẻ hơn cái kia nhiều.|坐捷運比開車快多了。=Đi tàu điện nhanh hơn lái xe nhiều.
A2|最 + tính từ / động từ|nhất|最|最 đứng trước, ngược tiếng Việt.|我最喜歡夏天。=Tôi thích mùa hè nhất.|這家店最有名。=Quán này nổi tiếng nhất.
A2|更 + tính từ|còn … hơn nữa|更|So với cái vốn đã vậy rồi.|明天會更熱。=Ngày mai sẽ còn nóng hơn.|這樣更方便。=Như vậy tiện hơn.
A2|一 + động từ，就……|vừa … là … ngay|就|Hai việc nối nhau sát nút.|我一到家就睡覺。=Tôi vừa về đến nhà là ngủ ngay.|他一看就懂。=Anh ấy nhìn một cái là hiểu.
A2|就 + động từ|(sớm, nhanh) đã … rồi|就|Ý nhanh hoặc sớm hơn mong đợi.|我六點就到公司了。=Mới sáu giờ tôi đã đến công ty rồi.|他十分鐘就做完了。=Anh ấy mười phút là làm xong.
A2|才 + động từ|(muộn, chậm) mới …|才|Trái với 就: muộn hoặc lâu hơn mong đợi. Cuối câu không thêm 了.|他十點才來。=Mười giờ anh ấy mới đến.|我昨天晚上兩點才睡。=Tối qua hai giờ tôi mới ngủ.
A2|對……有興趣|có hứng thú với|有興趣|Cụm “với cái gì” đứng trước, bắt đầu bằng 對.|我對音樂有興趣。=Tôi thích âm nhạc.|你對這個工作有興趣嗎？=Bạn có hứng thú với công việc này không?
A2|幫 + người + động từ|giúp ai làm gì; làm hộ|幫|Hay gặp ở quán, ở quầy: 幫我 + động từ.|請幫我加熱。=Làm ơn hâm nóng giúp tôi.|我幫你拿。=Để tôi cầm giúp bạn.
A2|讓 + người + động từ|để, cho, khiến|讓|Cho phép, hoặc làm cho ai thấy thế nào.|讓我看看。=Để tôi xem nào.|這件事讓他很生氣。=Chuyện này khiến anh ấy rất giận.
A2|động từ + 看 / 看看|… thử xem|看|Lặp động từ cũng ra ý làm thử: 試試看.|你吃吃看。=Bạn ăn thử xem.|我想試試看。=Tôi muốn thử xem sao.
A2|除了……以外，還……|ngoài … ra còn …|除了|Có 還 hay 也 là tính thêm; có 都 thì là trừ ra.|除了咖啡以外，還有茶。=Ngoài cà phê ra còn có trà.|除了星期日以外，我都要上班。=Trừ Chủ nhật, ngày nào tôi cũng đi làm.
A2|……，不過……|…, nhưng mà …|不過|Nhẹ hơn 但是, hợp khi nói chuyện.|我想去，不過沒時間。=Tôi muốn đi, nhưng không có thời gian.|這家店很小，不過很好吃。=Quán này nhỏ nhưng rất ngon.
A2|或是 / 或者|hoặc (câu kể)|或是|Câu kể thì dùng 或是, không dùng 還是.|你可以坐公車或是捷運。=Bạn có thể đi xe buýt hoặc tàu điện.|星期六或是星期日都可以。=Thứ Bảy hoặc Chủ nhật đều được.
A2|往 + hướng + động từ|(đi) về phía|往|Chỉ đường.|往前走，就到了。=Đi thẳng về phía trước là đến.|請往右走。=Xin đi về bên phải.
A2|……的話|nếu …|的話|Đặt cuối mệnh đề điều kiện. Dùng kèm 如果 hay không đều được.|有問題的話，可以問我。=Có vấn đề thì cứ hỏi tôi.|明天下雨的話，我們就不去了。=Mai mà mưa thì chúng ta không đi nữa.
A2|động từ + 得 / 不 + kết quả|làm được / không được|不|Khả năng đạt kết quả. Người Đài Loan hay nói 看不懂, 聽不到.|我聽不懂。=Tôi nghe không hiểu.|這個字我看不清楚。=Chữ này tôi nhìn không rõ.
A2|động từ + 起來|(nghe, nhìn, ăn) có vẻ …|起來|Đi với 看, 聽, 吃 để nêu cảm nhận.|這個看起來很好吃。=Cái này trông ngon quá.|聽起來不錯。=Nghe có vẻ hay đấy.
B1|只要……，就……|chỉ cần … là …|就|Điều kiện đủ, dễ đạt.|只要你有時間，我們就可以去。=Chỉ cần bạn có thời gian là chúng ta đi được.|只要多練習，就會進步。=Chỉ cần luyện nhiều là sẽ tiến bộ.
B1|只有……，才……|chỉ có … mới …|才|Điều kiện bắt buộc, thiếu là không được. Đừng lẫn với 只要……就.|只有他才知道密碼。=Chỉ có anh ấy mới biết mật khẩu.|只有多說，中文才會進步。=Chỉ có nói nhiều thì tiếng Hoa mới tiến bộ.
B1|不但……，而且……|không những … mà còn …|而且|Hai vế cùng một chủ ngữ thì chủ ngữ đứng trước 不但.|這家店不但便宜，而且很好吃。=Quán này không những rẻ mà còn ngon.|他不但會說中文，而且說得很好。=Anh ấy không những biết nói tiếng Hoa mà còn nói rất tốt.
B1|連……都 / 也……|ngay cả … cũng …|連|Nhấn vào trường hợp không ngờ nhất.|我忙得連飯都沒吃。=Tôi bận đến mức cơm cũng chưa ăn.|連小孩都知道。=Đến trẻ con cũng biết.
B1|不管……，都……|bất kể … đều …|都|Sau 不管 phải là từ để hỏi, hoặc có 還是, 多.|不管多忙，他都會運動。=Dù bận đến mấy anh ấy cũng tập thể dục.|不管誰說，我都不相信。=Ai nói tôi cũng không tin.
B1|既然……，就……|đã … thì …|既然|Nêu sự thật đã rõ rồi kết luận. Khác 因為 ở chỗ người nghe cũng biết rồi.|既然來了，就多坐一下。=Đã đến rồi thì ngồi chơi thêm chút.|既然你不喜歡，就不要買。=Bạn đã không thích thì đừng mua.
B1|要不然……|nếu không thì …|要不然|Nói miệng. Viết trang trọng thì dùng 否則.|快一點，要不然會遲到。=Nhanh lên, không thì muộn mất.|記得帶傘，要不然會淋濕。=Nhớ mang ô, không thì bị ướt.
B1|本來……，後來……|ban đầu …, về sau …|後來|後來 chỉ kể chuyện đã qua.|我本來想坐公車，後來決定走路。=Ban đầu tôi định đi xe buýt, sau lại quyết định đi bộ.|他本來不喜歡咖啡，後來天天喝。=Trước đây anh ấy không thích cà phê, về sau ngày nào cũng uống.
B1|原來……|hóa ra, thì ra|原來|Vừa phát hiện ra điều trước đó không biết.|原來你也住這裡！=Thì ra bạn cũng ở đây!|原來是這樣。=Hóa ra là vậy.
B1|難怪……|thảo nào, hèn gì|難怪|Biết lý do rồi nên hết ngạc nhiên. Hay đi cùng 原來.|他昨天沒睡，難怪這麼累。=Hôm qua anh ấy không ngủ, thảo nào mệt thế.|今天放假，難怪人這麼多。=Hôm nay nghỉ lễ, hèn gì đông thế.
B1|差一點……|suýt nữa thì|差一點|Suýt xảy ra nhưng chưa xảy ra.|我差一點遲到。=Tôi suýt đến muộn.|我差一點忘了帶鑰匙。=Tôi suýt quên mang chìa khóa.
B1|從來沒 / 從來不|chưa bao giờ, không bao giờ|從來|從來沒 đi với 過; 從來不 nói thói quen.|我從來沒看過雪。=Tôi chưa từng thấy tuyết.|他從來不喝酒。=Anh ấy không bao giờ uống rượu.
B1|好不容易才……|mãi mới …, vất vả lắm mới …|才|Xong được việc sau nhiều khó khăn.|我好不容易才找到停車位。=Tôi mãi mới tìm được chỗ đậu xe.|他好不容易才買到票。=Anh ấy vất vả lắm mới mua được vé.
B1|động từ + 下去|tiếp tục …|下去|Việc đang làm, cứ làm tiếp.|請你說下去。=Bạn nói tiếp đi.|我們不能這樣等下去。=Chúng ta không thể cứ đợi thế này mãi.
B1|động từ + 出來|… ra (nhận ra, nghĩ ra)|出來|Từ chỗ không thấy thành thấy.|我聽出來了，你是南部人。=Tôi nghe ra rồi, bạn là người miền Nam.|我想不出來。=Tôi nghĩ không ra.
B1|động từ + 得了 / 不了|có thể / không thể …|不了|了 đọc liǎo. Nói khả năng làm hết, làm nổi.|這麼多，我吃不了。=Nhiều thế này tôi ăn không hết.|我明天去不了。=Ngày mai tôi không đi được.
B1|來得及 / 來不及|kịp / không kịp|來不及|Đứng trước động từ.|我來不及吃早餐。=Tôi không kịp ăn sáng.|快走，來不及了！=Đi nhanh lên, không kịp nữa rồi!
B1|忍不住 + động từ|không nhịn được mà|忍不住|Muốn nín mà không được.|我忍不住笑了。=Tôi không nhịn được cười.|看到蛋糕，她忍不住想吃。=Nhìn thấy bánh kem, cô ấy không kìm được muốn ăn.
B1|懶得 + động từ|lười, chẳng buồn|懶得|Nói miệng, việc nhỏ mà ngại làm.|今天懶得做飯。=Hôm nay lười nấu cơm.|我懶得跟他說。=Tôi chẳng buồn nói với anh ta.
B1|值得 + động từ|đáng để|值得|Khen thứ gì đáng làm, đáng xem.|這部電影值得看。=Bộ phim này đáng xem.|這個問題值得討論。=Vấn đề này đáng thảo luận.
B1|對……來說|đối với … mà nói|來說|Nêu quan điểm từ phía ai.|對我來說，發音最難。=Với tôi, phát âm là khó nhất.|對學生來說，這個價錢太貴了。=Với sinh viên thì giá này quá đắt.
B1|在……上 / 方面|về mặt|方面|Giới hạn phạm vi đang nói.|他在工作方面很認真。=Về công việc, anh ấy rất nghiêm túc.|價錢方面沒問題。=Về giá thì không vấn đề gì.
B1|把 + vật + 給 + người|đưa vật cho ai|把|Vật đã xác định thì nói trước bằng 把.|請把護照給我。=Xin đưa hộ chiếu cho tôi.|我把資料寄給你了。=Tôi đã gửi tài liệu cho bạn rồi.
B1|把 A 當成 B|coi, tưởng A là B|當成|Xem như, hoặc nhầm là.|他把我當成日本人。=Anh ấy tưởng tôi là người Nhật.|我把這裡當成自己的家。=Tôi coi nơi này như nhà mình.
B1|一 + lượng từ + 一 + lượng từ|từng … một|一|Làm lần lượt từng cái.|一個一個來，不要急。=Từng người một, đừng vội.|請你一步一步說明。=Xin bạn giải thích từng bước một.
B1|越來越 + tính từ|ngày càng …|越來越|Thay đổi dần theo thời gian. Không thêm 很.|天氣越來越冷了。=Trời ngày càng lạnh.|你的中文越來越好。=Tiếng Hoa của bạn ngày càng tốt.
B1|並 + 不 / 沒|(thật ra) đâu có|並|Nhấn mạnh phủ định, bác lại điều người khác nghĩ.|這個並不貴。=Cái này thật ra đâu có đắt.|我並沒有說過這句話。=Tôi đâu có nói câu này.
B1|到底 + từ để hỏi|rốt cuộc, tóm lại là|到底|Hỏi dồn cho ra lẽ. Không đi với 嗎.|你到底要不要去？=Rốt cuộc bạn có đi không?|這到底是什麼？=Rốt cuộc đây là cái gì?
B1|大概 / 差不多|khoảng chừng; gần như|差不多|差不多 còn có nghĩa “gần giống nhau, tàm tạm”.|差不多要一個小時。=Mất khoảng một tiếng.|這兩個差不多。=Hai cái này gần như nhau.
B1|不如……|chi bằng; không bằng|不如|Đề nghị cách tốt hơn, hoặc so sánh kém.|天氣這麼好，不如出去走走。=Trời đẹp thế này, chi bằng ra ngoài đi dạo.|這家不如那家好吃。=Quán này không ngon bằng quán kia.
B1|反正……|dù sao thì|反正|Dù thế nào kết quả cũng vậy.|反正沒事，我陪你去。=Dù sao cũng rảnh, tôi đi cùng bạn.|你不用急，反正還有時間。=Bạn không cần vội, dù sao vẫn còn thời gian.
B1|說不定……|biết đâu, không chừng|說不定|Đoán điều có thể xảy ra.|問問看，說不定有優惠。=Hỏi thử xem, biết đâu có giảm giá.|他說不定已經到了。=Không chừng anh ấy đến rồi.
B1|……，結果……|…, kết cục là …|結果|Kể điều xảy ra sau đó, thường là ngoài ý muốn.|我等了一個小時，結果他沒來。=Tôi đợi một tiếng, cuối cùng anh ấy không đến.|昨天忘了帶傘，結果全身都濕了。=Hôm qua quên mang ô, rốt cuộc ướt hết cả người.
B2|即使 / 就算……，也……|cho dù … cũng …|也|Giả thiết. 就算 nói miệng, 即使 trang trọng hơn.|就算下雨，我也要去。=Dù mưa tôi cũng đi.|即使失敗，也沒關係。=Cho dù thất bại cũng không sao.
B2|無論……，都……|bất luận … đều …|無論|Như 不管 nhưng trang trọng hơn.|無論發生什麼事，我都支持你。=Dù xảy ra chuyện gì tôi cũng ủng hộ bạn.|無論晴天還是雨天，他都騎車上班。=Dù nắng hay mưa anh ấy đều đi làm bằng xe.
B2|除非……，否則……|trừ khi …, nếu không …|否則|Chỉ có một điều kiện thay đổi được kết quả.|除非有急事，否則不要打電話給他。=Trừ khi có việc gấp, nếu không đừng gọi cho anh ấy.|除非你道歉，否則她不會原諒你。=Trừ khi bạn xin lỗi, không thì cô ấy sẽ không tha thứ.
B2|反而……|ngược lại, trái lại|反而|Kết quả ngược với điều đáng lẽ xảy ra.|吃了藥，反而更不舒服。=Uống thuốc rồi lại càng khó chịu hơn.|價格低，反而沒有人買。=Giá thấp mà lại chẳng ai mua.
B2|居然 / 竟然……|không ngờ lại|竟然|Ngạc nhiên. 竟然 và 居然 thay nhau được.|他竟然忘了開會。=Không ngờ anh ấy lại quên họp.|這麼簡單的題目，他竟然不會。=Câu dễ thế này mà anh ấy lại không biết làm.
B2|畢竟……|suy cho cùng, dù sao cũng|畢竟|Nêu lý do căn bản để thông cảm hay kết luận.|他畢竟是新人，需要時間學習。=Dù sao anh ấy cũng là người mới, cần thời gian học.|畢竟安全最重要。=Suy cho cùng an toàn vẫn là quan trọng nhất.
B2|至於……|còn về …|至於|Chuyển sang chuyện liên quan khác.|時間決定了，至於地點，明天再說。=Thời gian định rồi, còn địa điểm thì mai nói.|至於費用，由公司負責。=Còn về chi phí thì do công ty chịu.
B2|關於……|về (chủ đề)|關於|Nêu chủ đề. Đứng đầu câu, hoặc đứng trước danh từ cùng 的.|關於這個問題，我們再討論。=Về vấn đề này, chúng ta bàn thêm.|我想看關於台灣的書。=Tôi muốn đọc sách về Đài Loan.
B2|對於……|đối với|對於|Nêu đối tượng của thái độ, ý kiến. Trang trọng hơn 對.|對於這個結果，大家都很滿意。=Mọi người đều hài lòng với kết quả này.|他對於工作很有熱情。=Anh ấy rất nhiệt tình với công việc.
B2|按照……|theo (quy định, kế hoạch)|按照|Làm đúng theo một chuẩn có sẵn.|請按照規定辦理。=Xin làm theo quy định.|我們按照計畫進行。=Chúng tôi tiến hành theo kế hoạch.
B2|以免……|để khỏi, kẻo|以免|Trang trọng hơn 免得. Nối hai vế, tránh điều không hay.|請提早出門，以免遲到。=Xin ra khỏi nhà sớm để khỏi muộn.|請小心使用，以免受傷。=Xin dùng cẩn thận kẻo bị thương.
B2|以便……|để tiện|以便|Văn viết: làm trước để việc sau dễ hơn.|請留下電話，以便聯絡。=Xin để lại số điện thoại để tiện liên lạc.|請提早到，以便準備設備。=Xin đến sớm để tiện chuẩn bị thiết bị.
B2|不得不 + động từ|buộc phải|不得不|Không muốn nhưng không còn cách khác.|他不得不接受這個結果。=Anh ấy buộc phải chấp nhận kết quả này.|時間不夠，我們不得不改變計畫。=Không đủ thời gian, chúng tôi buộc phải đổi kế hoạch.
B2|非……不可|nhất định phải|不可|Ý rất mạnh. Người Đài Loan đôi khi bỏ luôn 不可 khi nói.|這件事非解決不可。=Việc này nhất định phải giải quyết.|你今天非去不可嗎？=Hôm nay bạn nhất thiết phải đi à?
B2|難道……嗎？|chẳng lẽ …?|難道|Câu hỏi phản bác, không chờ trả lời.|難道你不知道嗎？=Chẳng lẽ bạn không biết?|難道沒有別的辦法嗎？=Chẳng lẽ không còn cách nào khác?
B2|何必 + động từ|việc gì phải|何必|Khuyên là không cần thiết.|這麼近，何必坐車？=Gần thế này, việc gì phải đi xe?|都是朋友，何必客氣？=Bạn bè cả, việc gì phải khách sáo?
B2|恐怕……|e rằng|恐怕|Đoán điều không hay, hoặc từ chối khéo.|今天恐怕做不完。=Hôm nay e là làm không xong.|這個價格恐怕有困難。=Giá này e là khó.
B2|未必……|chưa chắc|未必|Văn viết và lời nói cẩn trọng.|貴的未必好。=Đồ đắt chưa chắc đã tốt.|他說的未必是真的。=Điều anh ấy nói chưa chắc đã đúng.
B2|多虧……|nhờ có|多虧|Biết ơn: nhờ vậy mà tránh được điều xấu hay được điều tốt.|多虧你提醒我。=Nhờ bạn nhắc tôi.|多虧大家幫忙，我們才能準時完成。=Nhờ mọi người giúp, chúng tôi mới xong đúng hạn.
B2|自從……以後|kể từ khi|自從|Mốc trong quá khứ kéo đến nay.|自從來台灣以後，我天天說中文。=Từ khi sang Đài Loan, ngày nào tôi cũng nói tiếng Hoa.|自從換了工作以後，他變得很忙。=Từ khi đổi việc, anh ấy trở nên rất bận.
B2|趁……|nhân lúc|趁|Tận dụng cơ hội.|趁熱吃。=Ăn lúc còn nóng đi.|趁年輕，多學一點。=Nhân lúc còn trẻ, học thêm đi.
B2|既……又……|vừa … lại vừa …|既|Hai tính chất cùng có. 又 lặp lại đứng trước vế sau.|這個方法既簡單又安全。=Cách này vừa đơn giản vừa an toàn.|她既聰明又努力。=Cô ấy vừa thông minh vừa chăm chỉ.
B2|寧可……，也不……|thà … còn hơn …|寧可|Chọn điều khó hơn để tránh điều ghét.|我寧可走路，也不坐他的車。=Tôi thà đi bộ còn hơn ngồi xe anh ta.|他寧可餓肚子，也不吃那家的飯。=Anh ấy thà nhịn đói chứ không ăn cơm quán đó.
B2|由 + người + động từ|do … (làm)|由|Nêu người chịu trách nhiệm.|這個案子由我負責。=Dự án này do tôi phụ trách.|會議由王經理主持。=Cuộc họp do giám đốc Vương chủ trì.
B2|受到……的影響|chịu ảnh hưởng của|受到|Trang trọng. 受到 còn đi với 歡迎, 重視, 保護.|航班受到颱風的影響。=Chuyến bay bị ảnh hưởng bởi bão.|這個產品受到大家的歡迎。=Sản phẩm này được mọi người ưa chuộng.
B2|以 A 為 B|lấy A làm B|為|Văn viết. 為 ở đây đọc wéi.|我們以安全為第一。=Chúng tôi lấy an toàn làm đầu.|這門課以實驗為主。=Môn học này lấy thực hành làm chính.
B2|所謂……|cái gọi là|所謂|Giải thích một từ, hoặc ngầm ý “tự xưng là”.|所謂朋友，就是互相幫助的人。=Gọi là bạn bè, tức là người giúp đỡ lẫn nhau.|所謂效率，就是用更少的時間做完工作。=Gọi là hiệu suất, tức là làm xong việc trong ít thời gian hơn.
B2|換句話說|nói cách khác|換句話說|Nói lại cho dễ hiểu.|他沒有回答，換句話說，他不同意。=Anh ấy không trả lời, nói cách khác là không đồng ý.|效率提高了，換句話說，損耗減少了。=Hiệu suất tăng, nói cách khác là tổn hao giảm.
B2|總之|tóm lại|總之|Kết luận sau khi đã kể nhiều điều.|總之，安全最重要。=Tóm lại, an toàn là quan trọng nhất.|方法很多，總之，要先試試看。=Có nhiều cách, tóm lại phải thử trước đã.
C1|鑑於……|xét thấy, do|鑑於|Công văn, báo cáo: nêu căn cứ để quyết định.|鑑於安全考量，實驗暫停。=Xét về an toàn, thí nghiệm tạm dừng.|鑑於時間有限，我們只討論重點。=Do thời gian có hạn, chúng ta chỉ bàn điểm chính.
C1|有鑑於此|vì lẽ đó, xét điều này|有鑑於此|Nối đoạn trong văn nghị luận.|有鑑於此，公司決定調整計畫。=Vì lẽ đó, công ty quyết định điều chỉnh kế hoạch.|有鑑於此，我們提出新的方案。=Xét điều này, chúng tôi đưa ra phương án mới.
C1|儘管……，仍然……|mặc dù … vẫn …|仍然|Văn viết của 雖然……還是.|儘管成本很高，公司仍然決定投資。=Mặc dù chi phí rất cao, công ty vẫn quyết định đầu tư.|儘管很累，他仍然完成了工作。=Dù rất mệt, anh ấy vẫn hoàn thành công việc.
C1|不僅……，更……|không chỉ … mà còn …|更|Vế sau quan trọng hơn vế trước.|這不僅是技術問題，更是管理問題。=Đây không chỉ là vấn đề kỹ thuật mà còn là vấn đề quản lý.|運動不僅能減重，更能改善睡眠。=Tập thể dục không chỉ giảm cân mà còn cải thiện giấc ngủ.
C1|之所以……，是因為……|sở dĩ … là vì …|是因為|Nói kết quả trước, lý do sau, để nhấn lý do.|他之所以成功，是因為從不放棄。=Sở dĩ anh ấy thành công là vì không bao giờ bỏ cuộc.|溫度之所以升高，是因為損耗增加。=Sở dĩ nhiệt độ tăng là vì tổn hao tăng.
C1|從……來看|xét từ … thì|來看|Nêu góc nhìn hay căn cứ.|從數據來看，效率提高了。=Xét từ số liệu thì hiệu suất đã tăng.|從長期來看，這個方法比較便宜。=Xét về lâu dài thì cách này rẻ hơn.
C1|以……來說|lấy … mà nói, ví dụ như|來說|Đưa ví dụ cụ thể.|以台北來說，房租越來越貴。=Lấy Đài Bắc làm ví dụ, tiền thuê nhà ngày càng đắt.|以這次實驗來說，結果不太理想。=Nói riêng lần thí nghiệm này thì kết quả không được như ý.
C1|進而……|từ đó mà, tiến tới|進而|Bước sau sâu hơn bước trước.|先了解問題，進而提出解決方法。=Hiểu vấn đề trước, từ đó đưa ra cách giải quyết.|降低溫度，進而延長壽命。=Giảm nhiệt độ, từ đó kéo dài tuổi thọ.
C1|在於……|nằm ở, là ở chỗ|在於|Chỉ ra điểm mấu chốt.|問題在於時間不夠。=Vấn đề là ở chỗ không đủ thời gian.|這個設計的優點在於體積小。=Ưu điểm của thiết kế này là kích thước nhỏ.
C1|有助於……|có ích cho, giúp|有助於|Trang trọng, sau nó là động từ hai âm tiết.|運動有助於改善睡眠。=Tập thể dục giúp cải thiện giấc ngủ.|這個方法有助於提高效率。=Phương pháp này giúp nâng cao hiệu suất.
C1|取決於……|phụ thuộc vào, do … quyết định|取決於|A 取決於 B: B quyết định A.|結果取決於大家的努力。=Kết quả phụ thuộc vào nỗ lực của mọi người.|效率取決於負載的大小。=Hiệu suất phụ thuộc vào độ lớn của tải.
C1|不外乎……|không ngoài, chẳng qua là|不外乎|Tóm lại chỉ có vài khả năng.|原因不外乎這兩個。=Nguyên nhân không ngoài hai điều này.|大家關心的不外乎價格和品質。=Điều mọi người quan tâm chẳng ngoài giá cả và chất lượng.
C1|何況……|huống chi|何況|Thêm lý lẽ mạnh hơn. Cũng nói 更何況.|大人都覺得難，何況小孩？=Người lớn còn thấy khó, huống chi trẻ con?|時間不夠，何況也沒有錢。=Không đủ thời gian, huống chi cũng không có tiền.
C1|未免太……|có phần quá|未免|Chê khéo là quá mức.|這樣說未免太早。=Nói vậy thì có phần quá sớm.|這個價格未免太高了。=Giá này thì hơi quá cao.
C1|足以……|đủ để|足以|Văn viết.|這些證據足以證明他沒錯。=Những bằng chứng này đủ chứng minh anh ấy không sai.|這點問題不足以影響結果。=Vấn đề nhỏ này không đủ ảnh hưởng đến kết quả.
C1|一方面……，另一方面……|một mặt …, mặt khác …|另一方面|Trình bày hai khía cạnh.|一方面要省錢，另一方面要保持品質。=Một mặt phải tiết kiệm, mặt khác phải giữ chất lượng.|他一方面想休息，另一方面又擔心工作。=Một mặt anh ấy muốn nghỉ, mặt khác lại lo công việc.
C2|若非……，……|nếu không phải nhờ …|若非|Văn viết, giả thiết ngược với sự thật.|若非親眼看到，我不會相信。=Nếu không tận mắt thấy, tôi sẽ không tin.|若非大家合作，這件事不可能成功。=Nếu không nhờ mọi người hợp tác, việc này không thể thành.
C2|誠然……，然而……|quả thật …, thế nhưng …|然而|Công nhận rồi phản bác. Rất hợp bài viết nghị luận.|誠然成本降低了，然而品質也下降了。=Quả thật chi phí đã giảm, thế nhưng chất lượng cũng đi xuống.|誠然這個方法很快，然而並不安全。=Cách này quả thật nhanh, thế nhưng không an toàn.
C2|與其說 A，不如說 B|nói là A thì đúng hơn phải nói là B|不如說|Sửa lại cách nhìn cho chính xác hơn.|與其說他聰明，不如說他很努力。=Nói anh ấy thông minh, chi bằng nói anh ấy rất chăm chỉ.|與其說是問題，不如說是機會。=Gọi là vấn đề, chi bằng gọi là cơ hội.
C2|無非是……|chẳng qua chỉ là|無非|Thu hẹp mục đích hay nguyên nhân về một điều.|他這樣做，無非是想幫你。=Anh ấy làm vậy chẳng qua là muốn giúp bạn.|大家努力工作，無非是為了更好的生活。=Mọi người làm việc chăm chỉ, chẳng qua là vì cuộc sống tốt hơn.
C2|以致……|đến nỗi, dẫn đến|以致|Hậu quả không hay, do nguyên nhân ở vế trước.|他沒有檢查，以致數據出錯。=Anh ấy không kiểm tra, dẫn đến số liệu bị sai.|雨太大，以致比賽取消。=Mưa quá to đến nỗi trận đấu bị hủy.
C2|……，從而……|…, nhờ đó mà|從而|Kết quả tự nhiên của vế trước, văn viết.|改善散熱，從而提高可靠度。=Cải thiện tản nhiệt, nhờ đó nâng cao độ tin cậy.|簡化流程，從而節省時間。=Đơn giản hóa quy trình, nhờ đó tiết kiệm thời gian.
C2|縱使……，也……|cho dù … đi nữa cũng …|縱使|Văn viết, mạnh hơn 即使.|縱使失敗，他也不後悔。=Cho dù thất bại, anh ấy cũng không hối hận.|縱使有困難，我們也要完成。=Cho dù có khó khăn, chúng ta cũng phải hoàn thành.
C2|不免……|khó tránh khỏi|不免|Điều tự nhiên sẽ xảy ra.|第一次上台，不免緊張。=Lần đầu lên sân khấu, khó tránh khỏi hồi hộp.|離開家，不免想念家人。=Xa nhà thì khó tránh khỏi nhớ người thân.
C2|……，可見……|…, đủ thấy|可見|Rút ra kết luận từ sự thật vừa nêu.|他每天練習，可見他很認真。=Ngày nào anh ấy cũng luyện tập, đủ thấy anh ấy rất nghiêm túc.|大家都同意，可見這個方法不錯。=Mọi người đều đồng ý, đủ thấy cách này khá tốt.
`;

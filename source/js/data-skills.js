/* Nội dung luyện Nghe – Đọc – Viết */
window.LISTENING = [
  {
    id: 'l-a1', level: 'A1', title: 'Ngày đầu ở công ty', kind: 'Hội thoại', speakers: { 林: 'Ông Lâm (kỹ sư Đài Loan)', 明: 'Minh (kỹ sư Việt Nam)' },
    lines: [
      ['林', '你好！我姓林，我是這裡的工程師。', 'Chào bạn! Tôi họ Lâm, tôi là kỹ sư ở đây.'],
      ['明', '林先生好！我叫阮明，我是越南人。', 'Chào ông Lâm! Tôi tên Nguyễn Minh, tôi là người Việt Nam.'],
      ['林', '歡迎！你是新同事嗎？', 'Hoan nghênh! Bạn là đồng nghiệp mới à?'],
      ['明', '是的，我今天第一天上班。', 'Vâng, hôm nay là ngày đầu tôi đi làm.'],
      ['林', '你每天幾點上班？', 'Mỗi ngày bạn vào làm lúc mấy giờ?'],
      ['明', '我每天早上八點半上班。', 'Mỗi ngày tôi vào làm lúc tám rưỡi sáng.'],
      ['林', '很好。中午我們一起在公司吃飯吧！', 'Tốt lắm. Trưa nay chúng ta cùng ăn cơm ở công ty nhé!'],
      ['明', '好啊，謝謝！', 'Vâng, cảm ơn ông!']
    ],
    questions: [
      { t: 'main', q: 'Đoạn hội thoại chủ yếu nói về việc gì?', o: ['Hai đồng nghiệp làm quen trong ngày đầu đi làm', 'Một buổi phỏng vấn xin việc', 'Gọi món ăn trưa'], a: 0, why: 'Có 新同事 (đồng nghiệp mới) và 第一天上班 (ngày đầu đi làm).' },
      { t: 'detail', q: 'Minh vào làm lúc mấy giờ?', o: ['8:00', '8:30', '9:00'], a: 1, why: '八點半 = 8 giờ rưỡi.' },
      { t: 'infer', q: 'Ông Lâm đối xử với Minh thế nào?', o: ['Thân thiện, mời ăn trưa cùng', 'Lạnh nhạt', 'Không hài lòng'], a: 0, why: '歡迎 và lời mời 一起吃飯吧 cho thấy thái độ thân thiện.' }
    ]
  },
  {
    id: 'l-a2', level: 'A2', title: 'Hẹn đi chợ đêm', kind: 'Hội thoại', speakers: { 美玲: 'Mỹ Linh (người Đài Loan)', 明: 'Minh' },
    lines: [
      ['美玲', '阿明，你週末做了什麼？', 'Minh ơi, cuối tuần bạn làm gì?'],
      ['明', '我星期六去了台南，吃了很多小吃。', 'Thứ Bảy tôi đi Đài Nam, ăn rất nhiều món ăn vặt.'],
      ['美玲', '真的嗎？你吃過臭豆腐嗎？', 'Thật à? Bạn ăn đậu phụ thối bao giờ chưa?'],
      ['明', '還沒吃過。聽說味道很特別。', 'Chưa ăn bao giờ. Nghe nói mùi vị rất đặc biệt.'],
      ['美玲', '那這個星期五晚上我們去士林夜市吧！那裡的臭豆腐很有名。', 'Vậy tối thứ Sáu này mình đi chợ đêm Sĩ Lâm nhé! Đậu phụ thối ở đó rất nổi tiếng.'],
      ['明', '好啊！幾點見面？', 'Được! Mấy giờ gặp?'],
      ['美玲', '七點在捷運站一號出口見。', 'Bảy giờ gặp ở cửa số 1 ga tàu điện ngầm.'],
      ['明', '沒問題，到時候見！', 'Không vấn đề, hẹn gặp lúc đó!']
    ],
    questions: [
      { t: 'main', q: 'Hai người đang hẹn làm gì?', o: ['Đi chợ đêm Sĩ Lâm tối thứ Sáu', 'Đi Đài Nam cuối tuần', 'Ăn trưa ở công ty'], a: 0, why: '這個星期五晚上我們去士林夜市吧.' },
      { t: 'detail', q: 'Họ gặp nhau ở đâu?', o: ['Cửa số 1 ga tàu điện ngầm', 'Cổng chợ đêm', 'Ở công ty'], a: 0, why: '捷運站一號出口. 捷運 là tên gọi tàu điện ngầm ở Đài Loan (đại lục: 地铁).' },
      { t: 'infer', q: 'Vì sao Mỹ Linh chọn chợ đêm Sĩ Lâm?', o: ['Đậu phụ thối ở đó nổi tiếng mà Minh chưa từng ăn', 'Vì gần nhà Minh', 'Vì Minh đã từng ăn ở đó'], a: 0, why: 'Minh nói 還沒吃過, Mỹ Linh nói 那裡的臭豆腐很有名.' }
    ]
  },
  {
    id: 'l-b1', level: 'B1', title: 'Gửi báo cáo cho khách hàng', kind: 'Điện thoại', speakers: { 王經理: 'Giám đốc Vương', 明: 'Minh' },
    lines: [
      ['王經理', '阿明，你把上週的測試報告寄給客戶了嗎？', 'Minh, cậu đã gửi báo cáo thử nghiệm tuần trước cho khách chưa?'],
      ['明', '還沒有。因為有幾個數據要再確認，所以我還沒寄。', 'Chưa ạ. Vì có vài số liệu cần xác nhận lại nên tôi chưa gửi.'],
      ['王經理', '客戶說今天下班以前一定要收到。', 'Khách nói nhất định phải nhận được trước giờ tan làm hôm nay.'],
      ['明', '好的，我下午三點以前把數據確認好，再把報告寄出去。', 'Vâng, trước 3 giờ chiều tôi sẽ xác nhận xong số liệu rồi gửi báo cáo đi.'],
      ['王經理', '寄的時候，記得把我加進副本。', 'Khi gửi nhớ thêm tôi vào CC.'],
      ['明', '沒問題。雖然時間有點趕，但是應該來得及。', 'Không vấn đề. Tuy thời gian hơi gấp nhưng chắc là kịp.']
    ],
    questions: [
      { t: 'main', q: 'Cuộc gọi chủ yếu về việc gì?', o: ['Gửi báo cáo thử nghiệm cho khách hàng', 'Hủy cuộc họp', 'Đặt mua linh kiện'], a: 0, why: '把上週的測試報告寄給客戶.' },
      { t: 'detail', q: 'Vì sao Minh chưa gửi báo cáo?', o: ['Còn vài số liệu cần xác nhận lại', 'Khách chưa yêu cầu', 'Máy tính bị hỏng'], a: 0, why: '因為有幾個數據要再確認，所以我還沒寄.' },
      { t: 'detail', q: 'Giám đốc Vương dặn Minh điều gì?', o: ['Thêm ông vào CC', 'Gọi điện cho khách', 'Dịch báo cáo sang tiếng Anh'], a: 0, why: '副本 = bản sao (CC) trong email.' },
      { t: 'infer', q: 'Minh thấy thời hạn thế nào?', o: ['Hơi gấp nhưng nghĩ là kịp', 'Không thể kịp', 'Còn rất nhiều thời gian'], a: 0, why: '雖然時間有點趕，但是應該來得及.' }
    ]
  },
  {
    id: 'l-b2', level: 'B2', title: 'Bản tin: bão và xuất hàng', kind: 'Tin tức', speakers: { 主播: 'Người dẫn bản tin' },
    lines: [
      ['主播', '受到颱風影響，北部多家工廠今天被迫停工。', 'Do ảnh hưởng của bão, hôm nay nhiều nhà máy ở miền Bắc buộc phải ngừng hoạt động.'],
      ['主播', '根據經濟部的資料，約有三十家電子廠的出貨時間被延後。', 'Theo số liệu của Bộ Kinh tế, khoảng 30 nhà máy điện tử bị lùi thời gian xuất hàng.'],
      ['主播', '業者表示，隨著颱風離開，生產線預計明天下午恢復正常。', 'Các doanh nghiệp cho biết, khi bão rời đi, dây chuyền dự kiến hoạt động bình thường trở lại vào chiều mai.'],
      ['主播', '不過，部分港口仍然關閉，因此出口貨物可能還會延遲兩到三天。', 'Tuy nhiên, một số cảng vẫn đóng cửa, vì vậy hàng xuất khẩu có thể còn chậm thêm hai đến ba ngày.']
    ],
    questions: [
      { t: 'main', q: 'Bản tin nói về điều gì?', o: ['Ảnh hưởng của bão đến nhà máy và việc xuất hàng', 'Tăng trưởng kinh tế', 'Khai trương nhà máy mới'], a: 0, why: '受到颱風影響…出貨時間被延後.' },
      { t: 'detail', q: 'Khoảng bao nhiêu nhà máy điện tử bị lùi thời gian xuất hàng?', o: ['30', '13', '3'], a: 0, why: '約有三十家.' },
      { t: 'infer', q: 'Vì sao hàng xuất khẩu có thể chậm thêm dù dây chuyền đã chạy lại?', o: ['Một số cảng vẫn đóng cửa', 'Thiếu công nhân', 'Thiếu linh kiện'], a: 0, why: '部分港口仍然關閉，因此…延遲.' }
    ]
  },
  {
    id: 'l-c1', level: 'C1', title: 'Tọa đàm: làm việc kết hợp', kind: 'Phỏng vấn', speakers: { 主持人: 'Người dẫn chương trình', 陳教授: 'Giáo sư Trần' },
    lines: [
      ['主持人', '疫情之後，許多公司開始採用混合辦公。您怎麼看？', 'Sau dịch, nhiều công ty bắt đầu áp dụng làm việc kết hợp. Ông nhìn nhận thế nào?'],
      ['陳教授', '遠距工作固然能節省通勤時間，但溝通成本也隨之增加。', 'Làm việc từ xa đúng là tiết kiệm thời gian đi lại, nhưng chi phí giao tiếp cũng tăng theo.'],
      ['主持人', '所以您認為應該回到辦公室嗎？', 'Vậy ông cho rằng nên quay lại văn phòng?'],
      ['陳教授', '倒也不是。與其爭論在哪裡工作，不如思考如何建立有效的協作機制。', 'Cũng không hẳn. Thay vì tranh luận làm việc ở đâu, chi bằng suy nghĩ cách xây dựng cơ chế cộng tác hiệu quả.'],
      ['陳教授', '在團隊成員互相信任的情況下，地點反而沒那麼重要。', 'Khi các thành viên trong nhóm tin tưởng nhau, địa điểm lại không quan trọng đến thế.']
    ],
    questions: [
      { t: 'main', q: 'Quan điểm chính của Giáo sư Trần là gì?', o: ['Nên tập trung xây dựng cơ chế cộng tác hiệu quả thay vì tranh luận về nơi làm việc', 'Mọi người phải quay lại văn phòng', 'Làm từ xa luôn tốt hơn'], a: 0, why: '與其爭論在哪裡工作，不如思考如何建立有效的協作機制.' },
      { t: 'detail', q: 'Theo giáo sư, làm việc từ xa tiết kiệm được gì?', o: ['Thời gian đi lại', 'Tiền thuê nhà', 'Chi phí thiết bị'], a: 0, why: '節省通勤時間.' },
      { t: 'infer', q: '“倒也不是” thể hiện sắc thái gì?', o: ['Phủ nhận nhẹ nhàng, không hoàn toàn đồng ý', 'Đồng ý hoàn toàn', 'Tức giận'], a: 0, why: '倒也不是 = “cũng không hẳn vậy”, cách phủ nhận mềm, lịch sự.' }
    ]
  },
  {
    id: "l-c2", level: "C2", title: "Bài nói: giá trị của sai lầm", kind: "Bài giảng", speakers: {"主持人": "Người dẫn chương trình", "林博士": "Tiến sĩ Lâm"},
    lines: [
      ["主持人", "林博士，您在書中提到，團隊犯的錯越多，表現反而越好，這聽起來有點違反直覺。", "Thưa tiến sĩ Lâm, trong sách ông nói nhóm càng mắc nhiều lỗi thì kết quả lại càng tốt, nghe có vẻ trái với trực giác."],
      ["林博士", "我當初看到數據時，也以為自己算錯了。", "Hồi đầu nhìn số liệu, tôi cũng tưởng mình tính sai."],
      ["林博士", "後來才發現，關鍵不在於犯了多少錯，而在於敢不敢說出來。", "Sau này mới phát hiện, mấu chốt không phải là mắc bao nhiêu lỗi, mà là có dám nói ra hay không."],
      ["林博士", "表現差的團隊並非沒有犯錯，只是大家心照不宣，把問題藏了起來。", "Nhóm kết quả kém không phải là không mắc lỗi, chỉ là ai cũng ngầm hiểu với nhau mà giấu vấn đề đi."],
      ["主持人", "那麼，主管應該鼓勵大家多犯錯嗎？", "Vậy người quản lý có nên khuyến khích mọi người mắc lỗi nhiều hơn không?"],
      ["林博士", "這話只說對了一半。重複同樣的錯誤，就不能美其名曰學習。", "Câu đó chỉ đúng một nửa. Lặp lại cùng một lỗi thì không thể gọi cho đẹp là học hỏi được."],
      ["林博士", "主管真正該做的，是在有人坦承錯誤時，先問「我們學到了什麼」，而不是「這是誰的責任」。", "Điều người quản lý thật sự nên làm là khi có người thừa nhận lỗi, hãy hỏi trước “ta học được gì”, chứ không phải “đây là trách nhiệm của ai”."],
      ["林博士", "說穿了，一個團隊怎麼對待壞消息，就決定了它能走多遠。", "Nói trắng ra, cách một nhóm đối xử với tin xấu quyết định nó đi được bao xa."]
    ],
    questions: [
      {"t": "main", "q": "Ý chính của tiến sĩ Lâm là gì?", "o": ["Nhóm giỏi là nhóm dám nói ra lỗi và học từ đó", "Nên mắc càng nhiều lỗi càng tốt", "Phải phạt người mắc lỗi"], "a": 0, "why": "關鍵不在於犯了多少錯，而在於敢不敢說出來."},
      {"t": "detail", "q": "Nhóm kết quả kém thật ra thế nào?", "o": ["Có lỗi nhưng cùng nhau giấu đi", "Không mắc lỗi nào", "Báo lỗi quá nhiều"], "a": 0, "why": "大家心照不宣，把問題藏了起來."},
      {"t": "infer", "q": "“美其名曰學習” cho thấy thái độ gì?", "o": ["Chê việc dùng tên đẹp để che chuyện không hay", "Khen tinh thần học hỏi", "Trung lập"], "a": 0, "why": "美其名曰… = gọi cho đẹp là…, có ý châm biếm."},
      {"t": "infer", "q": "“說穿了” báo hiệu người nói sắp làm gì?", "o": ["Nói thẳng điều cốt lõi", "Đổi chủ đề", "Xin lỗi"], "a": 0, "why": "說穿了 = nói trắng ra."}
    ]
  },
  {
    id: 'l-pe1', level: 'B1', pro: 'measure', title: 'Đo hiệu suất trong phòng lab', kind: 'Chuyên ngành', speakers: { 明: 'Minh', 張工程師: 'Kỹ sư Trương (đàn anh)' },
    lines: [
      ['明', '學長，這是新版降壓轉換器的量測結果。', 'Anh ơi, đây là kết quả đo của bộ hạ áp phiên bản mới.'],
      ['張工程師', '滿載效率多少？', 'Hiệu suất đầy tải bao nhiêu?'],
      ['明', '滿載是百分之九十四，可是輕載只有百分之八十二。', 'Đầy tải là 94%, nhưng tải nhẹ chỉ có 82%.'],
      ['張工程師', '輕載效率有點低。你的切換頻率設定多少？', 'Hiệu suất tải nhẹ hơi thấp. Tần số chuyển mạch em đặt bao nhiêu?'],
      ['明', '五百kHz。', '500 kHz.'],
      ['張工程師', '頻率越高，切換損耗就越大。輕載的時候可以試試降低頻率。', 'Tần số càng cao thì tổn hao chuyển mạch càng lớn. Lúc tải nhẹ em có thể thử giảm tần số.'],
      ['明', '好，我先把頻率改成三百kHz，再量一次。', 'Vâng, em sẽ đổi tần số thành 300 kHz rồi đo lại.'],
      ['張工程師', '量測以前記得先把探棒校正好。', 'Trước khi đo nhớ hiệu chuẩn đầu dò cho tốt.']
    ],
    questions: [
      { t: 'main', q: 'Hai người đang thảo luận gì?', o: ['Kết quả đo hiệu suất bộ hạ áp và cách cải thiện ở tải nhẹ', 'Mua máy hiện sóng mới', 'Lịch họp với khách hàng'], a: 0, why: '新版降壓轉換器的量測結果, 輕載效率有點低.' },
      { t: 'detail', q: 'Hiệu suất ở tải nhẹ là bao nhiêu?', o: ['82%', '94%', '92%'], a: 0, why: '輕載只有百分之八十二.' },
      { t: 'infer', q: 'Vì sao kỹ sư Trương đề nghị giảm tần số khi tải nhẹ?', o: ['Ở tải nhẹ tổn hao chuyển mạch chiếm tỉ lệ lớn; giảm tần số giúp giảm tổn hao này', 'Máy đo không đo được tần số cao', 'Khách hàng yêu cầu'], a: 0, why: '頻率越高，切換損耗就越大. Ở tải nhẹ, tổn hao dẫn nhỏ nên tổn hao chuyển mạch nổi bật hơn.' },
      { t: 'detail', q: '“學長” Minh dùng để gọi ai?', o: ['Đàn anh / đồng nghiệp đi trước', 'Giám đốc', 'Giáo viên'], a: 0, why: 'Ở Đài Loan, 學長/學姐 (đàn anh/đàn chị) dùng cả trong công ty cho người đi trước.' }
    ]
  },
  {
    id: 'l-pe2', level: 'C1', pro: 'biz', title: 'Họp với nhà cung cấp', kind: 'Chuyên ngành', speakers: { 採購: 'Nhân viên mua hàng', 供應商: 'Nhà cung cấp', 工程師: 'Kỹ sư' },
    lines: [
      ['採購', '關於這顆MOSFET，目前的交期是多久？', 'Về con MOSFET này, thời gian giao hàng hiện tại là bao lâu?'],
      ['供應商', '由於市場需求增加，目前交期大約是十六週。', 'Do nhu cầu thị trường tăng, hiện tại lead time khoảng 16 tuần.'],
      ['採購', '十六週太長了，會影響我們的量產時程。有沒有替代料？', '16 tuần quá dài, sẽ ảnh hưởng tiến độ sản xuất hàng loạt của chúng tôi. Có linh kiện thay thế không?'],
      ['供應商', '我們有一顆規格相近的料號，耐壓同樣是六百五十伏特，交期只要六週。', 'Chúng tôi có một mã linh kiện thông số gần giống, điện áp chịu đựng cũng là 650 V, lead time chỉ 6 tuần.'],
      ['工程師', '導通電阻和閘極電荷呢？根據規格書，這兩個參數會影響效率。', 'Còn điện trở dẫn và điện tích cổng thì sao? Theo datasheet, hai thông số này ảnh hưởng hiệu suất.'],
      ['供應商', '導通電阻稍微高一點，我們可以先提供樣品給貴公司驗證。', 'Điện trở dẫn cao hơn một chút, chúng tôi có thể cung cấp mẫu để quý công ty kiểm chứng trước.'],
      ['採購', '好，麻煩下週以前寄樣品和承認書過來。', 'Được, phiền anh gửi mẫu và bản phê duyệt trước tuần sau.']
    ],
    questions: [
      { t: 'main', q: 'Mục đích chính của cuộc họp?', o: ['Giải quyết lead time dài bằng linh kiện thay thế', 'Đàm phán giảm giá', 'Báo lỗi sản phẩm'], a: 0, why: '交期太長…有沒有替代料？' },
      { t: 'detail', q: 'Lead time của linh kiện thay thế là bao lâu?', o: ['6 tuần', '16 tuần', '10 tuần'], a: 0, why: '交期只要六週.' },
      { t: 'infer', q: 'Vì sao kỹ sư hỏi về điện trở dẫn và điện tích cổng?', o: ['Chúng ảnh hưởng hiệu suất nên phải kiểm tra trước khi đổi linh kiện', 'Muốn giảm giá', 'Khách hàng yêu cầu'], a: 0, why: '根據規格書，這兩個參數會影響效率.' },
      { t: 'detail', q: 'Bên mua yêu cầu gửi gì trước tuần sau?', o: ['Mẫu và bản phê duyệt linh kiện', 'Hóa đơn', 'Hợp đồng'], a: 0, why: '寄樣品和承認書. 承認書 là bản phê duyệt linh kiện, rất phổ biến ở Đài Loan.' }
    ]
  }
];

window.READING = [
  {
    id: 'r-a1', level: 'A1', genre: 'Tin nhắn LINE', title: 'Tối nay ăn gì?',
    paras: ['美玲：明，你今天忙不忙？', '明：今天很忙，下午三點在公司開會。', '美玲：晚上呢？我們一起吃飯，好不好？', '明：好啊！七點在公司旁邊的咖啡店見。', '美玲：那家店的牛肉麵很好吃，也不太貴。', '明：太好了！晚上見！'],
    vi: ['Mỹ Linh: Minh, hôm nay bạn có bận không?', 'Minh: Hôm nay bận lắm, 3 giờ chiều họp ở công ty.', 'Mỹ Linh: Còn buổi tối? Mình đi ăn cùng nhé?', 'Minh: Được! Bảy giờ gặp ở quán cà phê cạnh công ty.', 'Mỹ Linh: Mì bò quán đó ngon lắm, lại không đắt.', 'Minh: Tuyệt quá! Tối gặp!'],
    questions: [
      { t: 'content', q: 'Minh họp lúc mấy giờ?', o: ['3 giờ chiều', '7 giờ tối', '3 giờ sáng'], a: 0, why: '下午三點.' },
      { t: 'intent', q: 'Mỹ Linh nhắn tin để làm gì?', o: ['Rủ Minh đi ăn tối', 'Hỏi về công việc', 'Hủy hẹn'], a: 0, why: '我們一起吃飯，好不好？' },
      { t: 'nuance', q: '“太好了！” thể hiện điều gì?', o: ['Vui vẻ, mong chờ', 'Ngạc nhiên tiêu cực', 'Từ chối'], a: 0, why: '太…了 ở đây là cảm thán tích cực.' }
    ]
  },
  {
    id: 'r-a2', level: 'A2', genre: 'Email', title: 'Email xin nghỉ ốm',
    paras: ['主旨：請假申請', '王經理您好：', '我是工程部的阮明。因為我昨天晚上生病了，今天早上去看了醫生，醫生說我要在家休息兩天，所以想請假到星期四。', '昨天的測試報告我已經寫好了，也把檔案寄給林小姐了。如果有問題，請打我的手機。', '謝謝您！', '阮明　敬上'],
    vi: ['Tiêu đề: Đơn xin nghỉ phép', 'Kính gửi Giám đốc Vương,', 'Tôi là Nguyễn Minh ở phòng Kỹ thuật. Vì tối qua tôi bị ốm, sáng nay đã đi khám, bác sĩ nói tôi cần nghỉ ở nhà hai ngày, nên tôi muốn xin nghỉ đến thứ Năm.', 'Báo cáo thử nghiệm hôm qua tôi đã viết xong và đã gửi file cho cô Lâm. Nếu có vấn đề, xin gọi vào điện thoại di động của tôi.', 'Xin cảm ơn ông!', 'Nguyễn Minh kính thư'],
    questions: [
      { t: 'content', q: 'Minh xin nghỉ đến khi nào?', o: ['Thứ Năm', 'Thứ Hai', 'Thứ Sáu tuần sau'], a: 0, why: '請假到星期四.' },
      { t: 'content', q: 'Minh đã gửi file báo cáo cho ai?', o: ['Cô Lâm', 'Giám đốc Vương', 'Khách hàng'], a: 0, why: '把檔案寄給林小姐了.' },
      { t: 'intent', q: 'Câu “如果有問題，請打我的手機” nhằm mục đích gì?', o: ['Cho thấy vẫn sẵn sàng hỗ trợ khi nghỉ', 'Phàn nàn', 'Đề nghị tăng lương'], a: 0, why: 'Một phép lịch sự thường gặp trong email xin nghỉ ở Đài Loan.' },
      { t: 'nuance', q: '“敬上” ở cuối email là gì?', o: ['Cách ký tên lịch sự (kính thư)', 'Nghĩa là “khẩn cấp”', 'Tên công ty'], a: 0, why: '敬上 đặt sau tên người viết khi gửi cấp trên.' }
    ]
  },
  {
    id: 'r-b1', level: 'B1', genre: 'Bài viết đời sống', title: 'Xe máy ở Đài Loan',
    paras: ['在台灣，機車是很多人每天都會用的交通工具。雖然台北有捷運和公車，但是很多人還是喜歡騎機車上班，因為機車又方便又便宜。', '不過，騎機車也有一些規定。比如說，在大馬路左轉的時候，常常不能直接轉，要先騎到「機車待轉區」等紅燈，再跟著直行的車一起走。很多越南朋友剛來台灣的時候，都覺得這個規定很特別。', '另外，台灣的機車也越來越多是電動的。隨著環保意識提高，政府也提供補助，鼓勵大家換電動機車。'],
    vi: ['Ở Đài Loan, xe máy là phương tiện nhiều người dùng hằng ngày. Tuy Đài Bắc có tàu điện ngầm và xe buýt, nhiều người vẫn thích đi xe máy đi làm vì vừa tiện vừa rẻ.', 'Tuy nhiên, đi xe máy cũng có một số quy định. Ví dụ, khi rẽ trái ở đường lớn thường không được rẽ thẳng, mà phải chạy vào “ô chờ rẽ dành cho xe máy” đợi đèn đỏ rồi đi theo dòng xe đi thẳng. Nhiều bạn Việt Nam mới sang Đài Loan đều thấy quy định này rất đặc biệt.', 'Ngoài ra, xe máy ở Đài Loan ngày càng nhiều xe điện. Cùng với ý thức bảo vệ môi trường tăng lên, chính phủ cũng hỗ trợ tiền để khuyến khích mọi người đổi sang xe máy điện.'],
    questions: [
      { t: 'content', q: 'Vì sao nhiều người thích đi xe máy?', o: ['Tiện và rẻ', 'Nhanh hơn tàu điện ngầm', 'Bị bắt buộc'], a: 0, why: '機車又方便又便宜.' },
      { t: 'content', q: '“機車待轉區” được dùng khi nào?', o: ['Khi rẽ trái ở đường lớn', 'Khi đỗ xe qua đêm', 'Khi đổ xăng'], a: 0, why: '在大馬路左轉的時候…要先騎到「機車待轉區」.' },
      { t: 'intent', q: 'Tác giả nhắc đến “bạn Việt Nam” nhằm mục đích gì?', o: ['Chỉ ra quy định này khác với thói quen ở Việt Nam', 'Phê phán người Việt', 'Quảng cáo xe'], a: 0, why: '覺得這個規定很特別: quy định lạ với người mới đến.' },
      { t: 'argument', q: 'Điều gì thúc đẩy xe máy điện?', o: ['Ý thức môi trường tăng và trợ cấp của chính phủ', 'Giá xăng rẻ', 'Lệnh cấm xe xăng'], a: 0, why: '隨著環保意識提高，政府也提供補助.' }
    ]
  },
  {
    id: 'r-b2', level: 'B2', genre: 'Tin tức (mô phỏng)', title: 'Điện mặt trời lập kỷ lục',
    paras: ['太陽能發電創新高　電網調度面臨挑戰', '（本報訊）根據能源署最新統計，今年上半年太陽能發電量比去年同期成長了百分之二十五，創下歷史新高。隨著屋頂型太陽能板快速普及，中午時段的供電量明顯增加。', '然而，太陽能發電受到天氣影響很大。一旦午後出現雷陣雨，發電量就可能在幾分鐘內大幅下降，對電網的穩定造成壓力。', '專家指出，要解決這個問題，除了增設儲能系統以外，也需要讓逆變器具備更好的電網支援功能，例如在電壓不穩的情況下自動調整輸出。'],
    vi: ['Điện mặt trời đạt mức cao mới, điều độ lưới điện đối mặt thách thức', '(Tin của báo) Theo thống kê mới nhất của Cục Năng lượng, sản lượng điện mặt trời nửa đầu năm nay tăng 25% so với cùng kỳ năm ngoái, lập kỷ lục. Cùng với việc tấm pin mặt trời mái nhà phổ biến nhanh, lượng điện cấp vào buổi trưa tăng rõ rệt.', 'Tuy nhiên, điện mặt trời chịu ảnh hưởng lớn của thời tiết. Một khi có mưa dông buổi chiều, sản lượng có thể giảm mạnh trong vài phút, gây áp lực cho sự ổn định của lưới điện.', 'Chuyên gia chỉ ra rằng để giải quyết vấn đề này, ngoài việc lắp thêm hệ thống lưu trữ năng lượng, còn cần inverter có chức năng hỗ trợ lưới tốt hơn, ví dụ tự điều chỉnh công suất ra khi điện áp không ổn định.'],
    questions: [
      { t: 'content', q: 'Sản lượng điện mặt trời nửa đầu năm tăng bao nhiêu?', o: ['25%', '52%', '2,5%'], a: 0, why: '成長了百分之二十五.' },
      { t: 'content', q: 'Vì sao mưa dông buổi chiều là vấn đề?', o: ['Sản lượng có thể giảm mạnh trong vài phút, gây áp lực cho lưới', 'Làm hỏng tấm pin', 'Làm tăng giá điện'], a: 0, why: '發電量就可能在幾分鐘內大幅下降，對電網的穩定造成壓力.' },
      { t: 'argument', q: 'Chuyên gia đề xuất giải pháp nào?', o: ['Thêm hệ thống lưu trữ và inverter hỗ trợ lưới tốt hơn', 'Cấm điện mặt trời', 'Xây thêm nhà máy nhiệt điện'], a: 0, why: '除了增設儲能系統以外，也需要讓逆變器具備更好的電網支援功能.' },
      { t: 'nuance', q: '“然而” ở đầu đoạn 3 báo hiệu điều gì?', o: ['Chuyển sang mặt hạn chế, vấn đề', 'Thêm ví dụ', 'Kết luận'], a: 0, why: '然而 = tuy nhiên, chuyển ý ngược lại (văn viết).' }
    ]
  },
  {
    id: 'r-c1', level: 'C1', genre: 'Bình luận', title: 'Làm việc kết hợp không phải câu hỏi trắc nghiệm',
    paras: ['混合辦公不是選擇題', '疫情過後，「回辦公室」還是「繼續遠距」成了許多企業討論的焦點。支持遠距的人認為，員工可以省下通勤時間，工作效率反而提高；反對的人則擔心，缺乏面對面交流，團隊的凝聚力會逐漸下降。', '事實上，兩種說法都有一定的道理。由於每個團隊的工作性質不同，硬性規定所有人每週進辦公室幾天，未必能解決問題。對研發團隊來說，在需要密集討論的階段集中到現場，在需要專注的階段則讓成員自行安排，或許才是較務實的做法。', '換言之，企業真正該思考的，不是員工在哪裡工作，而是如何讓資訊順暢流通、讓信任得以建立。在缺乏信任的情況下，無論採用哪一種制度，都難以發揮效果。'],
    vi: ['Làm việc kết hợp không phải câu hỏi trắc nghiệm', 'Sau dịch, “quay lại văn phòng” hay “tiếp tục làm từ xa” trở thành tâm điểm thảo luận của nhiều doanh nghiệp. Người ủng hộ làm từ xa cho rằng nhân viên tiết kiệm được thời gian đi lại, hiệu quả công việc ngược lại còn tăng; người phản đối thì lo rằng thiếu giao lưu trực tiếp, sự gắn kết của nhóm sẽ dần giảm.', 'Thực tế, cả hai cách nói đều có lý ở mức nhất định. Do tính chất công việc của mỗi nhóm khác nhau, quy định cứng nhắc mọi người mỗi tuần lên văn phòng mấy ngày chưa chắc giải quyết được vấn đề. Với nhóm R&D, tập trung tại chỗ ở giai đoạn cần thảo luận dày đặc, còn ở giai đoạn cần tập trung thì để thành viên tự sắp xếp, có lẽ mới là cách làm thực tế hơn.', 'Nói cách khác, điều doanh nghiệp thật sự nên suy nghĩ không phải là nhân viên làm việc ở đâu, mà là làm sao để thông tin lưu thông suôn sẻ, để niềm tin được xây dựng. Khi thiếu niềm tin, dù áp dụng chế độ nào cũng khó phát huy hiệu quả.'],
    questions: [
      { t: 'argument', q: 'Luận điểm chính của bài là gì?', o: ['Điều quan trọng là thông tin lưu thông và niềm tin, không phải nơi làm việc', 'Mọi người nên quay lại văn phòng', 'Làm từ xa luôn hiệu quả hơn'], a: 0, why: '不是員工在哪裡工作，而是如何讓資訊順暢流通、讓信任得以建立.' },
      { t: 'content', q: 'Theo tác giả, nhóm R&D nên làm thế nào?', o: ['Tập trung tại chỗ khi cần thảo luận nhiều, tự sắp xếp khi cần tập trung', 'Làm từ xa 100%', 'Lên văn phòng mỗi ngày'], a: 0, why: 'Đoạn 3.' },
      { t: 'nuance', q: '“未必能解決問題” mang sắc thái gì?', o: ['Chưa chắc giải quyết được (phủ định mềm)', 'Chắc chắn không giải quyết được', 'Chắc chắn giải quyết được'], a: 0, why: '未必 = chưa chắc, mềm hơn 不能.' },
      { t: 'intent', q: 'Tiêu đề “混合辦公不是選擇題” muốn nói gì?', o: ['Vấn đề không đơn giản là chọn một trong hai phương án', 'Làm việc kết hợp là một bài thi trắc nghiệm', 'Không ai được lựa chọn'], a: 0, why: '選擇題 = câu hỏi trắc nghiệm, ẩn dụ cho việc chọn A hoặc B.' }
    ]
  },
  {
    id: 'r-c2', level: 'C2', genre: 'Tiểu luận', title: 'Khi trí tuệ nhân tạo bắt đầu vẽ mạch',
    paras: ['當人工智慧開始畫電路圖', '近來，人工智慧不僅能寫程式，甚至能根據規格自動產生電路設計。不少年輕工程師因此憂心：自己苦學多年的專業，是否終將被機器取代？', '這種焦慮固然可以理解，但若將工程師的價值等同於「畫出一張能動的電路圖」，未免把這份工作看得太窄了。真正的設計，往往始於對需求的追問：客戶要的是最高效率，還是最低成本？產品將在高溫潮濕的環境中運作十年，還是只需撐過保固期？這些取捨，背後牽涉的是商業判斷、安全責任，乃至對使用者的同理心，並非單憑演算法就能決定。', '與其擔心被取代，不如思考如何駕馭這些工具。讓機器處理繁瑣的參數掃描與初步佈局，人則專注於定義問題、驗證假設與承擔決策的後果——這樣的分工，或許才是人工智慧時代工程師應有的位置。'],
    vi: ['Khi trí tuệ nhân tạo bắt đầu vẽ sơ đồ mạch', 'Gần đây, trí tuệ nhân tạo không chỉ viết được chương trình mà còn có thể tự động tạo thiết kế mạch dựa trên thông số. Nhiều kỹ sư trẻ vì thế lo lắng: chuyên môn mình khổ công học nhiều năm liệu cuối cùng có bị máy móc thay thế?', 'Nỗi lo này đành rằng có thể hiểu được, nhưng nếu đánh đồng giá trị của kỹ sư với “vẽ ra một sơ đồ mạch chạy được”, thì e là đã nhìn công việc này quá hẹp. Thiết kế thực sự thường bắt đầu từ việc truy vấn nhu cầu: khách hàng muốn hiệu suất cao nhất hay chi phí thấp nhất? Sản phẩm sẽ chạy mười năm trong môi trường nóng ẩm hay chỉ cần trụ qua thời gian bảo hành? Đằng sau những đánh đổi này là phán đoán kinh doanh, trách nhiệm an toàn, thậm chí cả sự thấu cảm với người dùng, không thể chỉ dựa vào thuật toán mà quyết định.', 'Thay vì lo bị thay thế, chi bằng suy nghĩ cách làm chủ những công cụ này. Để máy xử lý việc quét tham số và bố trí sơ bộ tẻ nhạt, còn con người tập trung định nghĩa vấn đề, kiểm chứng giả thuyết và gánh vác hậu quả của quyết định — sự phân công như vậy có lẽ mới là vị trí kỹ sư nên có trong thời đại trí tuệ nhân tạo.'],
    questions: [
      { t: 'argument', q: 'Theo tác giả, giá trị của kỹ sư nằm ở đâu?', o: ['Định nghĩa vấn đề, cân nhắc đánh đổi và chịu trách nhiệm quyết định', 'Vẽ mạch nhanh hơn AI', 'Viết chương trình'], a: 0, why: 'Đoạn 3 và 4.' },
      { t: 'nuance', q: '“未免把這份工作看得太窄了” thể hiện thái độ gì?', o: ['Phê phán nhẹ nhàng: như thế là nhìn công việc quá hẹp', 'Khen ngợi', 'Hoàn toàn trung lập'], a: 0, why: '未免…了 = “e là hơi…”, phê bình có chừng mực.' },
      { t: 'intent', q: 'Các câu hỏi “客戶要的是…還是…？” dùng để làm gì?', o: ['Minh họa những đánh đổi mà thuật toán không tự quyết được', 'Khảo sát ý kiến người đọc', 'Giới thiệu sản phẩm'], a: 0, why: 'Câu hỏi tu từ dẫn đến kết luận 並非單憑演算法就能決定.' },
      { t: 'content', q: 'Tác giả đề xuất phân công thế nào?', o: ['Máy quét tham số và bố trí sơ bộ; người định nghĩa vấn đề, kiểm chứng và chịu trách nhiệm', 'Con người làm tất cả', 'Máy làm tất cả'], a: 0, why: 'Đoạn cuối.' }
    ]
  },
  {
    id: "r-c3", level: "C1", genre: "Tản văn", title: "Cái giá của sự tiện lợi",
    paras: ["便利的代價", "深夜十一點，只要在手機上點幾下，熱騰騰的宵夜半小時內就會送到門口。我們早已習慣這樣的生活，以致於很少去想，這份便利究竟是誰在承擔。", "對消費者而言，外送省下的是時間；對店家而言，平台帶來了訂單，卻也抽走了將近三成的收入。至於外送員，他們看似自由，實際上卻得跟時間賽跑，萬一在路上發生意外，往往只能自行負責。", "當然，沒有人主張回到沒有外送的年代。問題不在於科技本身，而在於規則是否跟得上改變的速度。如果便利必須建立在某些人的風險之上，那麼它恐怕比我們想像的還要昂貴。"],
    vi: ["Cái giá của sự tiện lợi", "Mười một giờ khuya, chỉ cần chạm vài cái trên điện thoại, bữa khuya nóng hổi sẽ tới tận cửa trong nửa tiếng. Ta đã quen với cuộc sống ấy từ lâu, đến mức hiếm khi nghĩ xem rốt cuộc ai đang gánh sự tiện lợi này.", "Với người tiêu dùng, giao đồ ăn tiết kiệm thời gian; với cửa hàng, nền tảng mang lại đơn hàng nhưng cũng lấy đi gần ba mươi phần trăm thu nhập. Còn người giao hàng trông thì tự do, thực ra phải chạy đua với thời gian, lỡ gặp tai nạn trên đường thì thường chỉ có thể tự chịu.", "Tất nhiên không ai chủ trương quay lại thời chưa có giao đồ ăn. Vấn đề không nằm ở bản thân công nghệ, mà ở chỗ luật lệ có theo kịp tốc độ thay đổi hay không. Nếu sự tiện lợi phải xây trên rủi ro của một số người, thì e rằng nó đắt hơn ta tưởng."],
    questions: [
      {"t": "argument", "q": "Tác giả cho rằng vấn đề nằm ở đâu?", "o": ["Luật lệ chưa theo kịp thay đổi", "Bản thân công nghệ", "Người tiêu dùng quá lười"], "a": 0, "why": "問題不在於科技本身，而在於規則是否跟得上改變的速度."},
      {"t": "content", "q": "Nền tảng lấy của cửa hàng khoảng bao nhiêu?", "o": ["Gần ba mươi phần trăm thu nhập", "Gần một nửa thu nhập", "Không lấy gì"], "a": 0, "why": "抽走了將近三成的收入."},
      {"t": "nuance", "q": "“看似自由，實際上卻…” cho thấy điều gì?", "o": ["Bề ngoài và thực tế trái ngược nhau", "Người giao hàng rất tự do", "Tác giả ghen tị"], "a": 0, "why": "看似…，實際上卻… = trông thì…, thực ra lại…."},
      {"t": "intent", "q": "Câu cuối nói tiện lợi “昂貴” là ý gì?", "o": ["Có người khác đang trả giá thay cho ta", "Phí giao hàng sẽ tăng", "Đồ ăn khuya không ngon"], "a": 0, "why": "昂貴 ở đây là cái giá xã hội, không phải giá tiền."}
    ]
  },
  {
    id: "r-c4", level: "C2", genre: "Tiểu luận", title: "Con phố cũ sau khi sửa",
    paras: ["老街整修之後", "故鄉的老街去年完成了整修。剝落的磚牆被重新粉刷，凌亂的電線也埋進了地下，假日時遊客絡繹不絕，照理說，這該是一樁值得慶賀的美事。", "然而，每次走在其中，我總覺得少了些什麼。賣了四十年豆花的阿婆搬走了，取而代之的是一間又一間大同小異的伴手禮店。建築保存了下來，生活卻悄悄退場；留下的與其說是老街，不如說是老街的布景。", "保存一個地方，究竟是保存它的外表，還是保存人們在那裡生活的方式？前者只需要經費，後者卻需要耐心，以及願意為「不夠賺錢的事」留一點空間的胸襟。遺憾的是，耐心從來不會出現在預算表上。"],
    vi: ["Sau khi con phố cũ được tu sửa", "Con phố cũ ở quê tôi đã tu sửa xong năm ngoái. Bức tường gạch bong tróc được sơn lại, dây điện lộn xộn cũng được chôn xuống đất, ngày nghỉ du khách nườm nượp; lẽ ra đây phải là một chuyện đẹp đáng mừng.", "Thế nhưng mỗi lần đi trong đó, tôi luôn thấy thiếu một điều gì. Bà cụ bán tào phớ bốn mươi năm đã dọn đi, thay vào đó là hết tiệm quà lưu niệm này đến tiệm khác na ná nhau. Kiến trúc thì giữ lại được, còn đời sống đã lặng lẽ rút lui; cái còn lại, nói là phố cũ thì chẳng bằng nói là phông cảnh của phố cũ.", "Bảo tồn một nơi chốn, rốt cuộc là bảo tồn vẻ ngoài của nó, hay bảo tồn cách con người sống ở đó? Cái trước chỉ cần kinh phí, cái sau lại cần kiên nhẫn, và một tấm lòng chịu chừa chút chỗ cho “những việc không đủ lời”. Đáng tiếc là sự kiên nhẫn chưa bao giờ xuất hiện trong bảng dự toán."],
    questions: [
      {"t": "argument", "q": "Theo tác giả, việc tu sửa đã đánh mất điều gì?", "o": ["Đời sống thật của người dân ở đó", "Những bức tường gạch", "Khách du lịch"], "a": 0, "why": "建築保存了下來，生活卻悄悄退場."},
      {"t": "nuance", "q": "“與其說是老街，不如說是老街的布景” mang ý gì?", "o": ["Giống phông cảnh dựng lên hơn là một con phố sống", "Con phố rất đẹp", "Nên xây thêm sân khấu"], "a": 0, "why": "與其說是 A，不如說是 B = nói là A thì chẳng bằng nói là B."},
      {"t": "intent", "q": "“照理說” ở đoạn hai báo trước điều gì?", "o": ["Sắp có ý trái với điều đáng lẽ phải thế", "Tác giả hoàn toàn hài lòng", "Sắp nêu số liệu"], "a": 0, "why": "照理說… thường đi trước 然而…."},
      {"t": "intent", "q": "Câu cuối “耐心從來不會出現在預算表上” là kiểu nói gì?", "o": ["Mỉa nhẹ: điều quan trọng nhất lại không ai tính tới", "Lời khuyên về kế toán", "Lời khen chính quyền"], "a": 0, "why": "Giọng châm biếm nhẹ, kết lại ý ở đoạn cuối."}
    ]
  },
  {
    id: "r-c5", level: "C2", genre: "Xã luận", title: "Trường đại học trong thời ít trẻ em",
    paras: ["少子化浪潮下的大學", "少子化的衝擊早已不是預言，而是現實。近年來，私立大學停辦的消息時有所聞，招生不足的科系更是比比皆是。面對此一困境，有人主張加速退場，讓資源集中於體質良好的學校；也有人憂心，偏鄉學生的受教權將因此受到損害。", "兩種立場看似對立，其實都預設了同一件事：大學的任務是教十八歲到二十二歲的年輕人。倘若跳脫這個框架，空出來的教室未必是負擔，也可能是轉機。在職進修、高齡學習，乃至來自海外的學生，都是過去未曾被認真看待的需求。", "誠然，轉型談何容易。然而，與其把問題歸咎於出生率，不如反問：除了文憑以外，大學還能給人什麼？答得出這個問題的學校，自然不必擔心沒有學生。"],
    vi: ["Trường đại học giữa làn sóng ít sinh con", "Cú sốc ít sinh con từ lâu đã không còn là lời dự báo mà là hiện thực. Những năm gần đây, thỉnh thoảng lại nghe tin trường tư đóng cửa, các khoa tuyển không đủ sinh viên thì đâu đâu cũng có. Trước cảnh khó này, có người chủ trương đẩy nhanh việc rút lui để dồn nguồn lực cho trường còn khỏe; cũng có người lo rằng quyền được học của sinh viên vùng xa sẽ vì thế mà bị tổn hại.", "Hai lập trường trông như đối lập, thật ra đều ngầm định cùng một điều: nhiệm vụ của đại học là dạy thanh niên từ mười tám đến hai mươi hai tuổi. Nếu thoát ra khỏi khung ấy, những phòng học bỏ trống chưa chắc là gánh nặng, cũng có thể là cơ hội xoay chuyển. Học thêm khi đang đi làm, người cao tuổi đi học, cho đến sinh viên từ nước ngoài đều là những nhu cầu trước đây chưa từng được nhìn nhận nghiêm túc.", "Đành rằng chuyển mình đâu có dễ. Nhưng thay vì đổ lỗi cho tỉ lệ sinh, chi bằng hỏi ngược lại: ngoài tấm bằng ra, đại học còn cho người ta được gì? Trường nào trả lời được câu hỏi đó thì tự nhiên chẳng phải lo thiếu sinh viên."],
    questions: [
      {"t": "argument", "q": "Theo bài, hai lập trường đối lập có chung ngầm định nào?", "o": ["Đại học chỉ dành cho người mười tám đến hai mươi hai tuổi", "Mọi trường tư đều nên đóng cửa", "Tỉ lệ sinh sẽ tăng lại"], "a": 0, "why": "都預設了同一件事：大學的任務是教十八歲到二十二歲的年輕人."},
      {"t": "content", "q": "Bài nêu những nhóm người học nào từng bị bỏ qua?", "o": ["Người đi làm, người cao tuổi, sinh viên nước ngoài", "Học sinh tiểu học", "Giáo viên về hưu"], "a": 0, "why": "在職進修、高齡學習，乃至來自海外的學生."},
      {"t": "nuance", "q": "“談何容易” nghĩa là gì?", "o": ["Nói thì dễ, làm đâu có dễ", "Rất dễ làm", "Không cần bàn"], "a": 0, "why": "談何容易 là câu hỏi tu từ: đâu có dễ."},
      {"t": "intent", "q": "Vì sao tác giả kết bài bằng một câu hỏi dành cho các trường?", "o": ["Chuyển trách nhiệm từ tỉ lệ sinh sang giá trị của chính trường học", "Khảo sát ý kiến sinh viên", "Quảng cáo tuyển sinh"], "a": 0, "why": "與其把問題歸咎於出生率，不如反問…."}
    ]
  },
  {
    id: 'r-pe1', level: 'B1', pro: 'safety', genre: 'Hướng dẫn kỹ thuật', title: 'Các bước an toàn trước khi đo bộ nguồn',
    paras: ['電源供應器量測前的安全步驟', '一、量測以前，先確認輸入電源已經關掉，並把插頭拔下來。', '二、大容量的電容在關機以後仍然可能有高電壓。請先用放電電阻把電容放電，再用電表確認電壓低於三十六伏特。', '三、接上探棒的時候，請注意接地夾的位置。一旦接地夾接到高電壓的地方，就可能造成短路，甚至損壞示波器。', '四、如果要量測高側的訊號，建議使用差動探棒，不要把示波器的接地線拔掉。', '五、開機以前，再檢查一次所有的接線，並確認旁邊沒有其他人碰到電路板。'],
    vi: ['Các bước an toàn trước khi đo bộ nguồn', '1. Trước khi đo, xác nhận nguồn vào đã tắt và rút phích cắm ra.', '2. Tụ dung lượng lớn sau khi tắt máy vẫn có thể còn điện áp cao. Hãy dùng điện trở xả để xả tụ trước, rồi dùng đồng hồ đo xác nhận điện áp thấp hơn 36 V.', '3. Khi nối đầu dò, chú ý vị trí kẹp nối đất. Một khi kẹp đất nối vào điểm điện áp cao thì có thể gây ngắn mạch, thậm chí làm hỏng máy hiện sóng.', '4. Nếu cần đo tín hiệu phía cao (high-side), nên dùng đầu dò vi sai, không được tháo dây nối đất của máy hiện sóng.', '5. Trước khi bật máy, kiểm tra lại toàn bộ dây nối và xác nhận không có ai khác chạm vào bo mạch.'],
    questions: [
      { t: 'content', q: 'Sau khi tắt máy, tụ dung lượng lớn thì sao?', o: ['Vẫn có thể còn điện áp cao', 'Hoàn toàn an toàn', 'Tự động hỏng'], a: 0, why: '關機以後仍然可能有高電壓.' },
      { t: 'content', q: 'Phải xác nhận điện áp thấp hơn bao nhiêu?', o: ['36 V', '63 V', '3,6 V'], a: 0, why: '低於三十六伏特.' },
      { t: 'intent', q: 'Vì sao không nên tháo dây đất của máy hiện sóng?', o: ['Mất an toàn (vỏ máy có thể mang điện), nên dùng đầu dò vi sai thay thế', 'Máy sẽ chạy chậm', 'Tốn điện'], a: 0, why: '建議使用差動探棒，不要把示波器的接地線拔掉.' },
      { t: 'nuance', q: 'Trong “甚至損壞示波器”, 甚至 nhấn mạnh điều gì?', o: ['Mức độ nghiêm trọng tăng thêm: “thậm chí”', 'Thời gian', 'Nguyên nhân'], a: 0, why: '甚至 = thậm chí.' }
    ]
  },
  {
    id: 'r-pe2', level: 'B2', pro: 'semi', genre: 'Datasheet (trích)', title: 'Datasheet MOSFET công suất kênh N',
    paras: ['N通道功率MOSFET規格書（節錄）', '一、產品概述：本元件採用新一代溝槽式製程，具有低導通電阻與低閘極電荷的特性，適用於交換式電源、馬達驅動及太陽能逆變器。', '二、絕對最大額定值（Tc=25°C）：汲極-源極電壓 650 V；連續汲極電流 20 A；脈衝汲極電流 60 A；接面溫度 -55～150°C。', '三、注意事項：超過絕對最大額定值可能造成元件永久損壞。實際設計時，建議依照降額準則，將工作電壓控制在額定值的百分之八十以下。在高溫的情況下，連續電流的額定值會隨著溫度升高而降低，請參考第五頁的降額曲線。'],
    vi: ['Datasheet MOSFET công suất kênh N (trích đoạn)', '1. Tổng quan: linh kiện dùng công nghệ trench thế hệ mới, có điện trở dẫn thấp và điện tích cổng thấp, phù hợp cho nguồn xung, điều khiển động cơ và inverter mặt trời.', '2. Giá trị định mức tuyệt đối tối đa (Tc = 25°C): điện áp drain–source 650 V; dòng drain liên tục 20 A; dòng drain xung 60 A; nhiệt độ mối nối −55 đến 150°C.', '3. Lưu ý: vượt quá định mức tuyệt đối tối đa có thể làm hỏng linh kiện vĩnh viễn. Khi thiết kế thực tế, đề nghị theo nguyên tắc giảm định mức, giữ điện áp làm việc dưới 80% định mức. Ở nhiệt độ cao, định mức dòng liên tục giảm khi nhiệt độ tăng, xem đường cong giảm định mức ở trang 5.'],
    questions: [
      { t: 'content', q: 'Điện áp drain–source tối đa là bao nhiêu?', o: ['650 V', '20 V', '60 V'], a: 0, why: '汲極-源極電壓 650 V. Đài Loan: 汲極 (drain), 源極 (source), 閘極 (gate).' },
      { t: 'content', q: 'Linh kiện phù hợp với ứng dụng nào?', o: ['Nguồn xung, điều khiển động cơ, inverter mặt trời', 'Âm thanh hi-fi', 'Đèn LED trang trí'], a: 0, why: '適用於交換式電源、馬達驅動及太陽能逆變器.' },
      { t: 'argument', q: 'Vì sao đề nghị giữ điện áp làm việc dưới 80% định mức?', o: ['Theo nguyên tắc giảm định mức để tăng độ tin cậy', 'Để tiết kiệm điện', 'Vì linh kiện không chạy được ở 650 V'], a: 0, why: '依照降額準則.' },
      { t: 'nuance', q: '“節錄” trong tiêu đề nghĩa là gì?', o: ['Trích đoạn', 'Bản dịch', 'Bản nháp'], a: 0, why: '節錄 = trích một phần.' }
    ]
  },
  {
    id: 'r-pe3', level: 'C1', pro: 'measure', genre: 'Báo cáo thử nghiệm', title: 'Báo cáo hiệu suất PFC totem-pole 600 W',
    paras: ['600W 圖騰柱PFC 效率測試報告', '一、測試目的：驗證第二版樣機在不同負載條件下的效率，並找出輕載效率偏低的原因。', '二、測試條件：輸入電壓 230 Vac，輸出電壓 400 Vdc，切換頻率 65 kHz，環境溫度 25°C。', '三、測試結果：根據量測數據，滿載效率為百分之九十八點一，較第一版提高了百分之零點六；然而在百分之十負載的情況下，效率僅有百分之九十一點三，未達到客戶要求的百分之九十三。', '四、原因分析：由於輕載時切換損耗佔總損耗的比例較高，加上驅動電路的固定損耗，因此效率明顯下降。熱影像顯示，氮化鎵開關的溫度並無異常。', '五、改善建議：為了提升輕載效率，建議在輕載時改採跳週期模式，並評估降低驅動電壓的可行性。預計下週完成韌體修改後再次驗證。'],
    vi: ['Báo cáo thử nghiệm hiệu suất PFC totem-pole 600 W', '1. Mục đích: kiểm chứng hiệu suất của mẫu thử phiên bản 2 ở các điều kiện tải khác nhau và tìm nguyên nhân hiệu suất tải nhẹ thấp.', '2. Điều kiện: điện áp vào 230 Vac, điện áp ra 400 Vdc, tần số chuyển mạch 65 kHz, nhiệt độ môi trường 25°C.', '3. Kết quả: theo số liệu đo, hiệu suất đầy tải là 98,1%, cao hơn phiên bản 1 là 0,6%; tuy nhiên ở 10% tải, hiệu suất chỉ 91,3%, chưa đạt yêu cầu 93% của khách hàng.', '4. Phân tích nguyên nhân: do khi tải nhẹ tổn hao chuyển mạch chiếm tỉ lệ lớn trong tổng tổn hao, cộng thêm tổn hao cố định của mạch lái, nên hiệu suất giảm rõ. Ảnh nhiệt cho thấy nhiệt độ khóa GaN không có gì bất thường.', '5. Đề xuất cải thiện: để nâng hiệu suất tải nhẹ, đề nghị chuyển sang chế độ bỏ chu kỳ (skip cycle) khi tải nhẹ và đánh giá tính khả thi của việc giảm điện áp lái. Dự kiến tuần sau hoàn tất sửa firmware rồi kiểm chứng lại.'],
    questions: [
      { t: 'content', q: 'Hiệu suất ở 10% tải là bao nhiêu?', o: ['91,3%', '98,1%', '93%'], a: 0, why: '效率僅有百分之九十一點三.' },
      { t: 'argument', q: 'Nguyên nhân hiệu suất tải nhẹ thấp là gì?', o: ['Tổn hao chuyển mạch chiếm tỉ lệ cao, cộng tổn hao cố định của mạch lái', 'Khóa GaN quá nóng', 'Điện áp vào quá cao'], a: 0, why: 'Mục 4. Ảnh nhiệt cho thấy GaN không bất thường.' },
      { t: 'content', q: 'Biện pháp được đề xuất là gì?', o: ['Chế độ bỏ chu kỳ khi tải nhẹ và đánh giá giảm điện áp lái', 'Thay toàn bộ linh kiện', 'Tăng tần số chuyển mạch'], a: 0, why: 'Mục 5.' },
      { t: 'nuance', q: '“未達到客戶要求” cho thấy điều gì?', o: ['Kết quả chưa đạt yêu cầu của khách hàng', 'Vượt yêu cầu', 'Khách hàng chưa đưa yêu cầu'], a: 0, why: '未 = chưa (văn viết).' }
    ]
  }
];

window.WRITING = [
  {
    id: 'w-1', level: 'A1', kind: 'Câu', title: 'Giới thiệu bản thân', structures: ['shi', 'hen', 'timeplace'],
    prompt: 'Viết 3–4 câu: tên, quốc tịch, nghề nghiệp, nơi làm việc và một câu nhận xét về công việc.',
    req: [{ re: '是', label: 'Có dùng 是' }, { re: '(很|不|太)', label: 'Có câu tính từ với 很 / 不 / 太' }, { re: '在.+(工作|上班)', label: 'Có “在 + nơi chốn + 工作”' }, { min: 15, label: 'Ít nhất 15 chữ Hán' }],
    words: ['叫', '越南人', '工程師', '公司', '工作', '很忙', '有意思'],
    model: '我叫阮明，我是越南人。我是工程師，我在台北工作。我的工作很忙，可是很有意思。'
  },
  {
    id: 'w-2', level: 'A2', kind: 'Đoạn văn', title: 'Cuối tuần của tôi', structures: ['leguo', 'decomp'],
    prompt: 'Viết đoạn văn 40–80 chữ kể cuối tuần vừa rồi: đã đi đâu, làm gì (了), từng/chưa từng (過), và nhận xét (得).',
    req: [{ re: '了', label: 'Có dùng 了' }, { re: '過', label: 'Có dùng 過' }, { re: '得', label: 'Có bổ ngữ 得' }, { min: 40, label: 'Ít nhất 40 chữ Hán' }],
    words: ['上個週末', '去了', '吃了', '以前', '第一次', '玩得很開心'],
    model: '上個週末我和同事去了台南。我們吃了很多小吃，也去了安平老街。我以前沒去過台南，這是第一次。台南人說話說得很慢，也很熱情。我玩得很開心，下次還想再去。'
  },
  {
    id: 'w-3', level: 'B1', kind: 'Email', title: 'Email cho đồng nghiệp', structures: ['ba', 'yinwei'],
    prompt: 'Viết email cho cô Lâm: báo đã gửi báo cáo thử nghiệm (dùng 把) và xin đổi giờ họp ngày mai vì bạn phải xuống nhà máy (因為…所以…).',
    req: [{ re: '把', label: 'Có câu 把' }, { re: '因為', label: 'Có 因為' }, { re: '所以', label: 'Có 所以' }, { re: '(您好|你好)', label: 'Có lời chào' }, { min: 50, label: 'Ít nhất 50 chữ Hán' }],
    words: ['主旨', '測試報告', '寄給', '工廠', '會議', '改到', '方便嗎'],
    model: '主旨：測試報告與會議時間\n林小姐您好：\n我已經把上週的測試報告寄給您了，請您看一下。因為明天上午我要去工廠，所以想把會議改到下午兩點，不知道您方便嗎？\n謝謝！\n阮明'
  },
  {
    id: 'w-4', level: 'B2', kind: 'Giải thích quy trình', title: 'Quy trình đo hiệu suất bộ nguồn', structures: ['ba', 'yidan'], pro: 'measure',
    prompt: 'Giải thích cho đồng nghiệp mới các bước đo hiệu suất một bộ nguồn: chuẩn bị, cài đặt, ghi số liệu, tính toán và lưu ý an toàn.',
    req: [{ re: '(首先|先)', label: 'Có bước mở đầu (首先 / 先)' }, { re: '(接著|然後|再)', label: 'Có bước nối tiếp (接著 / 然後 / 再)' }, { re: '最後', label: 'Có bước cuối (最後)' }, { re: '把', label: 'Có câu 把' }, { re: '一旦', label: 'Có cảnh báo với 一旦…就…' }, { min: 80, label: 'Ít nhất 80 chữ Hán' }],
    words: ['電子負載', '功率計', '接線', '輸入電壓', '負載點', '溫度穩定', '輸出功率', '除以'],
    model: '量測效率的步驟如下。首先，把電源供應器接上電子負載和功率計，並確認所有接線都正確。接著，把輸入電壓設定為兩百三十伏特，從百分之十負載開始，每次增加百分之十。每個負載點都要等溫度穩定以後再記錄輸入和輸出功率。最後，把輸出功率除以輸入功率，就可以算出效率。要注意的是，一旦發現溫度異常，就要立刻關掉電源。'
  },
  {
    id: 'w-5', level: 'C1', kind: 'Nghị luận ngắn', title: 'Quan điểm về làm việc từ xa', structures: ['youyu', 'guran'],
    prompt: 'Viết đoạn nghị luận 120–200 chữ nêu quan điểm của bạn về làm việc từ xa trong công việc kỹ thuật. Thừa nhận mặt tích cực, rồi đưa lập luận chính và ví dụ.',
    req: [{ re: '(固然|雖然)', label: 'Có nhượng bộ (固然 / 雖然)' }, { re: '由於', label: 'Có 由於' }, { re: '(因此|所以)', label: 'Có kết luận (因此)' }, { min: 120, label: 'Ít nhất 120 chữ Hán' }],
    words: ['遠距工作', '通勤時間', '面對面', '溝通', '專注', '工作性質', '彈性'],
    model: '遠距工作固然能節省通勤時間，但是並不適合所有工作。以研發工作為例，由於設計討論常常需要看著實物和量測結果，因此面對面溝通的效率比較高。另一方面，撰寫文件或模擬分析需要專注，在家工作反而比較不容易被打斷。因此，我認為企業應該根據工作性質彈性安排，而不是一律規定所有人每天進辦公室。'
  },
  {
    id: 'w-6', level: 'C1', kind: 'Báo cáo kỹ thuật', title: 'Báo cáo sự cố MOSFET bị cháy', structures: ['genju', 'weile', 'youyu'], pro: 'biz',
    prompt: 'Viết báo cáo sự cố gồm 3 phần: mô tả vấn đề (MOSFET Q3 cháy khi thử đầy tải), phân tích nguyên nhân (dẫn số liệu đo), đề xuất cải thiện.',
    req: [{ re: '根據', label: 'Dẫn số liệu với 根據' }, { re: '由於', label: 'Phân tích nguyên nhân với 由於' }, { re: '(為了|建議)', label: 'Có đề xuất (為了…建議…)' }, { min: 120, label: 'Ít nhất 120 chữ Hán' }],
    words: ['問題描述', '原因分析', '改善建議', '突波', '漏感', '緩衝電路', '額定值', '燒毀'],
    model: '一、問題描述：在滿載測試時，Q3 MOSFET在開機約十分鐘後燒毀。\n二、原因分析：根據示波器量測，關斷時汲極電壓的突波達到六百八十伏特，超過元件的額定值。由於變壓器的漏感較大，加上緩衝電路的參數不足，因此造成過電壓。\n三、改善建議：為了降低電壓突波，建議調整緩衝電路的電阻與電容值，並改用耐壓較高的元件。修改後將重新進行滿載與高溫測試。'
  },
  {
    id: 'w-7', level: 'C2', kind: 'Bài luận', title: 'Trí tuệ nhân tạo và nghề kỹ sư', structures: ['guran', 'yuqi', 'qingkuang'],
    prompt: 'Viết bài luận khoảng 200–300 chữ: AI sẽ thay đổi công việc của kỹ sư điện tử công suất như thế nào? Cần có luận điểm, phản biện, ví dụ và kết luận.',
    req: [{ re: '固然', label: 'Có 固然…但…' }, { re: '與其.+不如', label: 'Có 與其…不如…' }, { re: '情況下', label: 'Có 在…的情況下' }, { min: 200, label: 'Ít nhất 200 chữ Hán' }],
    words: ['人工智慧', '取代', '取捨', '可靠度', '驗證', '責任', '工具', '判斷'],
    model: '人工智慧在電路設計上的進步固然令人驚訝，但我認為它短期內並不會取代電力電子工程師，而是會改變工程師的工作重心。以電源設計為例，人工智慧可以在幾分鐘內完成元件選擇與參數掃描，這些過去要花好幾天的工作，如今都能交給電腦處理。然而，在規格不明確或安全要求很高的情況下，最後的判斷仍然需要有經驗的人負責。例如，產品要在高溫環境中使用十年，降額要做到多少？成本與可靠度之間該如何取捨？這些問題沒有標準答案。因此，與其擔心被機器取代，不如及早學會使用這些工具，把節省下來的時間用在定義問題、驗證設計和與客戶溝通上。能把人工智慧當成助手的工程師，未來反而會更有競爭力。'
  }
];


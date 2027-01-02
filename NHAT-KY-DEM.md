# Nhật ký đêm 02/01/2027

Vòng lặp: tìm lỗi → sửa → chạy thử lại → đưa lên mạng → chọn việc đáng giá nhất tiếp theo.

## Vòng 1: từ điển Anh nhiều nghĩa sai
- **Khám:** chạy toàn bộ bộ thử không cần Firebase, đều đạt. Đọc soát tay 21 cảnh hội thoại, 71 mẫu câu, 6 nhóm tiếng Anh kỹ thuật, trang phát âm.
- **Lỗi lớn nhất:** ngoài 3.000 từ đã sửa tay hôm trước, nhiều từ hay gặp vẫn mang nghĩa cổ hoặc sai: *style* “cột đồng hồ mặt trời”, *monitor* “trưởng lớp”, *relay* “kíp ngựa”, *zoom* “tiếng kêu vù vù”.
- **Đã sửa:** viết lại nghĩa Việt và Trung cho khoảng 1.930 từ; thêm 80 thuật ngữ điện tử công suất mà từ điển thiếu (rectifier, IGBT, snubber, flyback, optocoupler…).
- **Nội dung bài:** mẫu “make + người + động từ” có hai ví dụ đều không có động từ; câu “If we had…” dịch sai thì; hai câu dịch lệch hạn chót (“by Tuesday night”, “by the end of this week”).
- **Khác:** nghĩa ngắn không còn bị cắt giữa ngoặc. Dữ liệu đổi tên thành `data/anh-3.txt`; `source/tools/anh-va.py` chép bản sửa tay vào từ điển mà không cần tải lại nguồn.

## Vòng 2: nốt phần còn lại của từ điển Anh, đi trọn một bài như người học
- **Khám:** mở từng màn của bài “Họp báo cáo tuần” trên khổ điện thoại; đọc nghĩa của toàn bộ từ tới hạng khoảng 9.000.
- **Đã sửa:** viết lại thêm khoảng 1.050 từ (*generator* “người sinh ra”, *default* “sự thiếu”, *bolt* “cái sàng”, *verb* “thiết bị điện tử”…), gồm khoảng 50 từ trước đó chưa có nghĩa Việt; dọn rác ký hiệu Wiktionary ở gần 40 từ khác.
- **Giao diện:** nút “Nghe lại” không còn dính vào khung xếp câu.
- Dữ liệu giờ là `data/anh-4.txt`.

## Vòng 3: đổi bản từ điển mà không làm mất gì của người học
- **Lỗi có từ trước:** mỗi lần từ điển Anh đổi tên tệp, máy đã tải sẵn để học ngoại tuyến bị xóa bản cũ mà không được tải bản mới. Giờ tải xong bản mới rồi mới xóa; đang mất mạng thì lần mở sau thử lại. Bài thử mới: `source/tests/doitep.py`.
- **Thẻ ôn:** từ đã lưu giờ theo nghĩa mới của từ điển, không giữ nghĩa cũ lúc bấm lưu.

## Vòng 4: thêm 7 bài tiếng Anh, chữ Hán nào cũng có pinyin
- **Bài mới (21 → 28 bài):** Mua quần áo, Kể về gia đình và sở thích (A1); Đi taxi (A2); Bắt chuyện giờ giải lao hội nghị (B1); Đứng poster, Cùng gỡ lỗi bo mạch (B2); Trả giá với nhà cung cấp (C1). Cấp A1 trước chỉ có 3 bài.
- **Lỗi có từ trước:** 88 cụm chữ Hán trong khu tiếng Anh hiện ra không có pinyin (高興, 烤鮭魚, 精神…), vài chữ đọc sai (重現). Đã thêm 94 từ vào kho từ; `anh.py noi` giờ kiểm việc này.
- **Công cụ:** `en-ipa.py` chạy lại không còn làm mất cách đọc của các dạng chia khi thiếu `cmu.dict`.

## Vòng 5: ô tra từ tiếng Hoa
- **Lỗi có từ trước:** kho hơn 3.400 từ của khóa học (từ kiểu Đài Loan, thuật ngữ, tiếng lóng) không tìm được bằng pinyin hay nghĩa. “chu kỳ làm việc” không ra gì, “ripple” ra tiền ảo Ripple. Giờ có mục “Trong kho từ khóa học” đứng đầu kết quả. Bài thử mới: `source/tests/timtu.py`.
- **Link hỏng:** “Mở … trong từ điển Trung” ở từ điển Anh trước dẫn về trang tra từ trống.
- **Âm Hán Việt:** 計畫 là “kế hoạch” (trước ghi “kế hoạ”), 死區 là “tử khu” (trước ghi “tử âu”). 計畫 hiện nghĩa thay vì chỉ ghi “biến thể của 計劃”.
- **Thêm 104 từ:** trường học, giấy tờ, mua bán, tiếng lóng, điện tử công suất (死區時間, 責任週期, 趨膚效應, 共模電感…).

## Vòng 6: từ điển Anh tra được cụm từ, quét hết link
- **Lỗi cùng loại với vòng 5:** 139/461 từ khóa của bài tiếng Anh không tra được (*rush hour*, *traffic light*, *business card*…). Giờ tra được bằng Anh, Việt, Trung; cụm khác (*in terms of*) hiện câu ví dụ trong bài.
- **Link hỏng:** “Tra trong từ điển tiếng Hoa” khi không có kết quả.
- **Bài thử mới:** `link.py` đi theo mọi link (khoảng 860 trang, 2.300 link), không còn link hỏng.

## Vòng 7: âm Hán Việt
- Soát tay cả bảng 1.485 chữ: 6 chữ đang lấy âm Nôm hoặc âm sai (冷 lãnh, 籠 lung, 絲 ti, 獎 tưởng, 扛 giang, 旋 toàn). Từ điển lớn giờ cũng ưu tiên bảng đã soát này.
- Bấm ngẫu nhiên hơn 1.500 lần trên 5 cỡ màn hình, cả hai khu: 0 lỗi.

## Vòng 8: hướng tới cấp C2 (theo yêu cầu của người dùng)
- **Đánh giá:** nội dung tự có chưa đủ đưa tới C2. Khoảng 3.500 từ so với mốc trên 8.000; bài đọc và bài nghe cấp C rất ít; viết và nói không có người sửa.
- **Kho 10.000 từ** (`#kho`): đo vốn từ tiếng Hoa, sáu dải từ A1 tới C2, mỗi lượt sàng ra 20 từ chưa biết, học, kiểm tra, vào thẻ ôn.
- **Phòng đọc** (`#docbai`): dán bài bất kỳ, chạm từ ra nghĩa, pinyin chỉ hiện ở từ chưa biết, ước lượng cỡ bài, lọc từ đáng học, cộng dồn số chữ đã đọc.
- **Nội dung cấp C:** thêm 1 bài đọc C1, 2 bài đọc C2, 1 bài nghe C2 (trước chưa có), 46 từ và thành ngữ văn viết.
- Bài thử mới: `source/tests/kho.py`.

## Vòng 9: thêm nội dung B2–C2
- **9 bài:** đọc B2 (quán không nhận tiền mặt, văn hóa xếp hàng), C1 (ngủ bù, thư gửi ban quản lý), C2 (đọc chậm, tiếng của bà ngoại); nghe B2 (bản tin bão), C1 (podcast nghỉ việc), C2 (tranh luận AI chấm bài).
- Thêm 89 từ. Sửa 10 chỗ đọc sai chữ nhiều âm trong bài mới (假日, 更換, 長者, 反應, 時差…).
- **Công cụ:** `source/tools/them-bai.py` nhập bài đọc, bài nghe từ tệp chữ; cách viết ghi ở đầu tệp.

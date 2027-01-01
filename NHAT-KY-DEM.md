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

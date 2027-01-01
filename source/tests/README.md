# Bộ thử tự động

Chạy sau khi dựng trang (`node source/tools/build.js`). Cần Python, `pip install playwright` và Chrome đã cài trên máy.

| Tệp | Kiểm gì |
|---|---|
| `walk.py lesson 0 1`, `walk.py exam`, `walk.py skill` | Đi hết mọi bài học, đề thi, bài nghe, đọc, viết |
| `content.py`, `content.py doc trips` | Lỗi trong nội dung: đáp án, từ thiếu, đường dẫn; `doc` in chữ + pinyin + nghĩa để đọc soát (trips, hooks, lessons, gram, skills) |
| `play.py trip`, `basic`, `day`, `check` | Chơi hết 13 truyện, 8 chặng nhập môn, 400 đề đố vui, bài kiểm tra trình độ |
| `chu.py data`, `chat`, `do`, `long`, `bien 320x640` | Đọc chữ ngoài đời: nhắn tin hết mọi đoạn (chọn sai trước, chọn đúng ngay), đố ấm lạnh, chữ tắt; mở từng tấm biển, không tấm nào tràn khung |
| `lien.py giu 0 4`, `cho 0 4`, `het 0 3`, `tai`, `chuoi` | Học liền mạch: đổi phiên âm, ẩn dịch giữa chừng không mất bài; tra từ rồi quay lại đúng chỗ; xong phần nào cũng có lối sang phần kế; đi theo nút là qua đủ mọi phần. Số thứ hai là chia làm mấy lượt chạy song song |
| `anh.py noi`, `trang`, `hoc`, `choi`, `dau`, `tra`, `doi` | Khu Tiếng Anh: nội dung đủ câu, câu tiếng Hoa nào cũng có bản tiếng Anh, mọi trang mở được, chơi trọn bài, từ điển Anh, đổi bên, nút Dịch, tải lại giữa bài |
| `BEN=en` trước `sizes.py`, `contrast.py`, `monkey.py` | Chạy ba bộ thử đó trên các trang tiếng Anh |
| `mo.py` | Mở trang nhanh: phần tải sau đến trễ, không đến, sai tên; trang chủ và link thách đấu vẫn dùng được ngay |
| `tudien.py` | Từ điển tải chậm: tra được ngay khi có phần từ thông dụng, tải đủ thì hiện thêm; đứt mạng giữa chừng, tải tiếp không trùng |
| `kho.py` | Kho 10.000 từ: đo vốn từ, học một lượt, vào thẻ ôn; Phòng đọc: dán bài, pinyin theo từ chưa biết, lọc từ |
| `link.py zh`, `link.py en` | Đi theo mọi link trong trang, báo link hỏng hoặc dẫn sai chỗ |
| `timtu.py` | Ô tra từ tiếng Hoa tìm được cả kho từ của khóa học (chữ Hán, pinyin, Việt, Anh); link từ từ điển Anh sang đúng từ |
| `doitep.py` | Từ điển Anh đổi tên tệp: máy đã lưu bản cũ tự tải bản mới rồi mới xóa bản cũ, mất mạng vẫn tra được |
| `moi.py am`, `hv`, `dau`, `so`, `nhai`, `mau`, `in` | Kho mẫu câu, bảng âm và tập tai, Cầu Hán Việt, Đấu từ (kể cả link thách đấu, link hỏng), dán và chia sẻ bộ từ, Nhại theo (đọc lời YouTube, SRT), giấy tập viết |
| `doi.py data`, `drill 0 2`, `live`, `ear`, `nghe`, `tuan` | Khu Ngoài đời: đáp án nhiễu, tiếng thu có đủ, tập từng câu, chạy thật với micro giả, nghe giá, nuốt chữ, giọng, nói vòng, nghe cả đoạn |
| `selfcheck.py` | Tự đánh giá, khó hay dễ sau bài, việc tiếp theo, chế độ tập trung, đáp án nhiễu không trùng nghĩa |
| `speak.py` | Luyện nói: ghi âm bằng micro giả của Chrome, nghe lại, bị chặn micro, nhận dạng giả, rời trang giữa chừng |
| `cloud.py rules`, `sync`, `ui`, `google` | Tài khoản, đồng bộ, lớp học. Cần Firebase Emulator đang chạy (cách bật ghi ở đầu tệp) |
| `audio.py`, `audio.py thu`, `rec.py 360 740` | Giọng đọc, tốc độ, trang ghi âm, trò chơi, tra từ |
| `data.py`, `merge.py` | Không mất tiến độ: hai tab, hai máy, bộ nhớ đầy, đề thi làm dở |
| `write.py 360 740 dark de` | Viết chữ và tra bằng viết tay |
| `see.py 360 740` | Kết quả hiện trong tầm mắt, không nút nào bị che |
| `monkey.py SEED 360 740 light 45` | Bấm ngẫu nhiên 45 giây; đặt `ENG=webkit` hoặc `ENG=firefox` để đổi trình duyệt |
| `sizes.py 280x653 360x740 820x1180@2` | Vỡ bố cục, tràn, chữ lòi khỏi nút ở mọi cỡ màn hình (`@2`: người dùng phóng chữ 200%) |
| `motion.py` | Hiệu ứng: bấm dồn dập, chạm đúp, xoay màn hình, máy tắt hiệu ứng |
| `smooth.py 360 740` | Độ giật trên máy chậm 4 lần; so với bản đang chạy bằng `SITE=<thư mục gốc kho>` |
| `contrast.py 390 844 light` | Chữ có đủ rõ trên nền màu không (WCAG AA), cả chế độ tối. Thêm `a` hoặc `b` để chạy một nửa. Còn báo: phần cố ý che, ngôi sao, chữ 華 ở logo |
| `other.py webkit 390 844` | Safari / Firefox (cần `playwright install webkit firefox`) |
| `pin.py`, `lab.py` | So pinyin với `pypinyin` (cần `pip install pypinyin`) |
| `read1.py`, `plan1.py`, `live.py PHIÊN_BẢN` | Cách đọc trong từ điển, lịch nhắc, trang trên mạng |

Đặt `PYTHONIOENCODING=utf-8` trên Windows. Dữ liệu trong bộ thử là dữ liệu giả.

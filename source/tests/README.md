# Bộ thử tự động

Chạy sau khi dựng trang (`node source/tools/build.js`). Cần Python, `pip install playwright` và Chrome đã cài trên máy.

| Tệp | Kiểm gì |
|---|---|
| `walk.py lesson 0 1`, `walk.py exam`, `walk.py skill` | Đi hết mọi bài học, đề thi, bài nghe, đọc, viết |
| `audio.py`, `rec.py 360 740` | Giọng đọc, tốc độ, trang ghi âm, trò chơi, tra từ |
| `data.py`, `merge.py` | Không mất tiến độ: hai tab, hai máy, bộ nhớ đầy, đề thi làm dở |
| `write.py 360 740 dark de` | Viết chữ và tra bằng viết tay |
| `see.py 360 740` | Kết quả hiện trong tầm mắt, không nút nào bị che |
| `monkey.py SEED 360 740 light 45` | Bấm ngẫu nhiên 45 giây; đặt `ENG=webkit` hoặc `ENG=firefox` để đổi trình duyệt |
| `sizes.py 280x653 360x740 820x1180@2` | Vỡ bố cục, tràn, chữ lòi khỏi nút ở mọi cỡ màn hình (`@2`: người dùng phóng chữ 200%) |
| `motion.py` | Hiệu ứng: bấm dồn dập, chạm đúp, xoay màn hình, máy tắt hiệu ứng |
| `smooth.py 360 740` | Độ giật trên máy chậm 4 lần; so với bản đang chạy bằng `SITE=<thư mục gốc kho>` |
| `contrast.py 390 844 light` | Chữ có đủ rõ trên nền màu không (WCAG AA), cả chế độ tối. Còn báo: phần cố ý che, sao chưa đạt, chữ 華 ở logo |
| `other.py webkit 390 844` | Safari / Firefox (cần `playwright install webkit firefox`) |
| `pin.py`, `lab.py` | So pinyin với `pypinyin` (cần `pip install pypinyin`) |
| `read1.py`, `plan1.py`, `live.py PHIÊN_BẢN` | Cách đọc trong từ điển, lịch nhắc, trang trên mạng |

Đặt `PYTHONIOENCODING=utf-8` trên Windows. Dữ liệu trong bộ thử là dữ liệu giả.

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
| `other.py webkit 390 844` | Safari / Firefox (cần `playwright install webkit firefox`) |
| `pin.py`, `lab.py` | So pinyin với `pypinyin` (cần `pip install pypinyin`) |
| `read1.py`, `plan1.py`, `live.py PHIÊN_BẢN` | Cách đọc trong từ điển, lịch nhắc, trang trên mạng |

Đặt `PYTHONIOENCODING=utf-8` trên Windows. Dữ liệu trong bộ thử là dữ liệu giả.

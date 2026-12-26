# Thu giọng đọc kiểu Đài Loan

Tạo các tệp `data/doi/<nhóm>-<bản>.mp3` và mục lục `source/js/data-doi-clips.js`. Chạy hoàn toàn trên máy mình, không tốn lượt Claude. Chỉ cần chạy lại khi **thêm hoặc sửa câu** trong khu Ngoài đời, Luyện nghe, Phiêu lưu.

Giọng là giọng tổng hợp: mỗi vai một cách trộn các vectơ giọng đi kèm mô hình (`voices.py`), không sao chép giọng của ai. Mẫu giọng của từng vai nằm trong `mau/`, nên thu thêm câu mới vẫn ra đúng giọng cũ.

## Chuẩn bị một lần

1. Chọn một thư mục trống ở ổ còn chỗ (cần khoảng 6 GB), đặt biến `GIONG` trỏ tới đó. Ví dụ `set GIONG=D:\giong`.
2. Tải mã nguồn [BreezyVoice](https://github.com/mtkresearch/BreezyVoice) vào `%GIONG%\src\BreezyVoice-main` (cần cả `third_party/Matcha-TTS`).
3. Tải mô hình [BreezyVoice-300M](https://huggingface.co/MediaTek-Research/BreezyVoice-300M) vào `%GIONG%\model`: `llm.pt`, `flow.pt`, `hift.pt`, `spk2info.pt`, `cosyvoice.yaml`.
4. Tạo môi trường Python 3.11 rồi cài: `torch==2.5.1 torchaudio==2.5.1 "numpy<2" conformer==0.3.2 diffusers==0.32.0 "huggingface_hub<0.27" HyperPyYAML==1.2.2 "ruamel.yaml<0.18" librosa soundfile openai-whisper lameenc omegaconf einops inflect tiktoken pypinyin`.
5. Bước nghe kiểm dùng môi trường và mô hình của máy nghe ghi âm (`ghi-am/.venv`, `ghi-am/models/asr`), cài thêm `pypinyin` vào đó.

## Các bước

| Lệnh | Việc |
|---|---|
| `python jobs.py` | Mở trang bằng Chrome ẩn, xuất mọi câu cần thu kèm cách đọc ra `jobs.json` (cần playwright, và đã dựng trang bằng `build.js`) |
| `python lap.py 1` | Chia câu chưa có bản đạt thành cụm 3–5 câu cùng vai, câu dài xen câu ngắn. Đọc riêng một câu quá ngắn thì mô hình hay thêm tiếng lạ |
| `python gen.py 1` | Thu từng cụm. CPU 8 nhân: khoảng 15–30 giây một cụm. Dừng giữa chừng rồi chạy lại thì làm tiếp |
| `python cat.py` | Cắt theo khoảng lặng, gắn từng đoạn với từng câu, rồi cho máy nghe lại từng câu đã cắt |
| `python cuu.py` | Cắt lại những cụm còn câu chưa đạt theo cách khác (gắn từng âm, cắt ở chỗ im nhất). Hai câu dính liền nhau thì phải nhờ bước này |
| `python mk.py 0` | In ra câu chưa đạt |
| `lap.py 2`, `gen.py 2`, `cat.py`… | Thu lại câu chưa đạt. Thường sau 4–6 vòng còn dưới 3% |
| `python mk.py BẢN` | Chọn bản thu tốt nhất, rút khoảng lặng, cân độ to, đóng gói |

`cat.py`, `cuu.py` chạy bằng Python của `ghi-am/.venv`; các bước khác chạy bằng môi trường ở mục trên.

**Chỉ thêm vài câu:** cứ chạy đúng các bước trên. Câu nào đã có tiếng trên trang thì được bỏ qua lúc thu và lấy lại nguyên vẹn lúc đóng gói, nên chỉ mất vài phút. Muốn thu lại tất cả thì đặt `LAI=1` (khoảng ba tiếng).

Máy chấm thế nào (`diem.py`, `cham.py`): so âm nghe được với âm phải đọc, trừ điểm khi lệch thanh điệu, khi cao độ lệch hẳn giọng của vai, khi nhanh hay chậm bất thường, và khi đầu hoặc đuôi bị cắt đột ngột. Câu nào quá 0,24 điểm thì không đóng gói, trang tự dùng giọng đọc của máy cho câu đó.

Đổi nội dung thì **tăng số bản** khi chạy `mk.py` (1, 2, 3…): trình duyệt giữ tệp trong `data/` mãi, tên tệp phải khác thì mới tải bản mới.

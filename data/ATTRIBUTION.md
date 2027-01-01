# Nguồn dữ liệu từ điển

| Tệp | Nguồn | Giấy phép |
|---|---|---|
| `dict.txt` | CVDICT của Phong Phan (https://github.com/ph0ngp/CVDICT), dịch từ CC-CEDICT. Đã đổi định dạng và sắp xếp lại theo tần suất. | CC BY-SA 4.0 (bản phái sinh này cũng theo CC BY-SA 4.0) |
| `hanviet.json` | hanviet-pinyin-words (https://github.com/ph0ngp/hanviet-pinyin-words), rút gọn theo các chữ có trong từ điển | MIT |
| `../source/js/data-hv.js`, `../source/js/data-am.js` | Dựng bằng `source/tools/am.py` từ `hanviet.json`, `dict.txt` và danh sách từ của khóa học, có sửa tay | Theo giấy phép của các nguồn đó |
| `chars.json` | Make Me a Hanzi (https://github.com/skishore/makemeahanzi): bộ thủ, cấu tạo, loại cấu tạo; số nét lấy từ hanzi-writer-data | LGPL (dictionary.txt của Make Me a Hanzi) |
| `strokes/*.json`, `hw.txt` | hanzi-writer-data 2.0.1 (https://github.com/chanind/hanzi-writer-data), dựa trên Make Me a Hanzi và phông Arphic | Arphic Public License (xem `strokes/ARPHICPL.TXT`) |
| Thứ tự xếp hạng trong `dict.txt` | Tần suất từ và chữ SUBTLEX-CH (Cai & Brysbaert, 2010), chỉ dùng để sắp xếp | Theo điều khoản của SUBTLEX-CH |
| `doi/*.mp3` | Giọng đọc khu Ngoài đời, bài Luyện nghe và truyện Phiêu lưu: giọng tổng hợp bằng mô hình BreezyVoice-300M của MediaTek Research (https://huggingface.co/MediaTek-Research/BreezyVoice-300M), không phải giọng của một người thật | Mô hình theo Apache License 2.0 |
| `en-2.txt`, `../source/js/data-en.js` | Nghĩa tiếng Anh từ CC-CEDICT (https://cc-cedict.org, qua gói npm cedict-json 1.3.20251213), một số thuật ngữ bổ sung thủ công | CC BY-SA 4.0 |
| `anh-1.txt`, `../source/js/en-ipa.js`: nghĩa tiếng Việt | Wiktionary tiếng Việt (https://vi.wiktionary.org, qua https://kaikki.org/viwiktionary/), đã rút gọn, khoảng 1.200 từ thông dụng và kỹ thuật viết lại bằng tay | CC BY-SA 4.0 (cả tệp `anh-1.txt` theo giấy phép này) |
| `anh-1.txt`: nghĩa tiếng Trung, thứ hạng tần suất, dạng chia | ECDICT của skywind3000 (https://github.com/skywind3000/ECDICT), chuyển sang phồn thể Đài Loan bằng OpenCC | MIT |
| `anh-1.txt`, `../source/js/en-ipa.js`: cách đọc | CMU Pronouncing Dictionary (https://github.com/cmusphinx/cmudict), đổi sang IPA giọng Mỹ | BSD 2 điều khoản, Carnegie Mellon University |

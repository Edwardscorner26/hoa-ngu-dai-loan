# Máy nghe ghi âm

Chương trình nhỏ chạy trên laptop, phục vụ trang **Học từ ghi âm** của Hoa Ngữ Đài Loan: chép lời tiếng Hoa Đài Loan (kể cả câu lẫn tiếng Anh), sửa thuật ngữ điện tử công suất bị nghe thành chữ đồng âm, đặt dấu câu và chia thành từng câu trọn vẹn (`tach_cau.py`), dịch từng câu sang tiếng Việt và tiếng Anh. Không gửi âm thanh hay chữ ra ngoài, không dùng Claude.

## Dùng

1. Máy mới: bấm đúp `cai-dat.bat` một lần (cần [Python 3.12](https://www.python.org/downloads/); tải khoảng 6 GB).
2. Mỗi lần dùng: bấm đúp `mo-ghi-am.bat`, giữ cửa sổ đó mở. Trang tự mở; lần đầu bấm **Kết nối máy nghe** và cho phép trình duyệt truy cập mạng cục bộ.
3. Chọn tệp ghi âm, bấm **Chép lời và dịch**. Có thể đóng trang; nếu tắt máy giữa chừng, lần mở sau máy nghe làm tiếp từ đoạn đang dở.

Bài chép bằng bản cũ (câu bị cắt vụn): mở bài đó, bấm **Chia lại câu và thêm tiếng Anh**; không cần chép lời lại.

Bản chữ được giữ trong `ket-qua/` (không đưa lên GitHub). Bản sao âm thanh trong `tam/` bị xóa khi xong.

Thêm thuật ngữ riêng: sửa `source/js/data-power.js` (mỗi dòng: chữ|pinyin|tiếng Việt|tiếng Anh), chạy lại máy nghe; muốn trang web cũng hiện từ mới thì dựng lại trang.

## Mô hình

| Việc | Mô hình | Giấy phép |
|---|---|---|
| Chép lời | [Breeze-ASR-25](https://huggingface.co/MediaTek-Research/Breeze-ASR-25) của MediaTek Research, bản int8 [shdennlin/breeze-asr-25-ct2](https://huggingface.co/shdennlin/breeze-asr-25-ct2) | Apache-2.0 |
| Đặt dấu câu | [CT-Transformer](https://huggingface.co/funasr/ct-punc) của FunASR, [bản ONNX](https://huggingface.co/csukuangfj/sherpa-onnx-punct-ct-transformer-zh-en-vocab272727-2024-04-12), chạy trên CPU | Apache-2.0 |
| Dịch | [Hy-MT3-1.8B](https://huggingface.co/tencent/Hy-MT3-1.8B) của Tencent, `chuyen_doi_dich.py` chuyển sang int8 | Apache-2.0 |
| Bộ chạy | [faster-whisper](https://github.com/SYSTRAN/faster-whisper), [CTranslate2](https://github.com/OpenNMT/CTranslate2) | MIT |

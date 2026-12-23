# Hoa Ngữ Đài Loan (bản web riêng)

Trang tự học tiếng Hoa phồn thể theo cách dùng ở Đài Loan, hướng tới TOCFL. Bản này chạy hoàn toàn trên trình duyệt: không cần tài khoản Claude, không tốn lượt dùng Claude.

## Đưa lên mạng miễn phí bằng GitHub Pages

1. Đưa toàn bộ thư mục này lên một kho GitHub (để `index.html` ở thư mục gốc).
2. Vào **Settings → Pages**, mục *Build and deployment* chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
3. Sau 1–2 phút, trang có địa chỉ dạng `https://<tên-tài-khoản>.github.io/<tên-kho>/`.

## Dùng trên điện thoại

- Mở địa chỉ trên bằng Chrome (Android) hoặc Safari (iPhone), chọn **Thêm vào màn hình chính**. Trang mở như một ứng dụng và vẫn dùng được khi mất mạng (từ điển cần mở một lần khi có mạng để lưu dữ liệu).
- Tiến độ lưu trong trình duyệt của từng máy. Để chuyển tiến độ giữa laptop và điện thoại: trang **Đồng bộ → Chuyển bằng tệp**.
- Nhắc học: trang **Kế hoạch & nhắc học → Tải tệp lịch** hoặc **Thêm vào Google Calendar**.

## Học từ ghi âm

Trang **Học từ ghi âm** chép lời và dịch bản ghi âm tiếng Hoa (đến 3–4 tiếng) bằng AI chạy ngay trên laptop, không tốn lượt Claude và không gửi âm thanh lên mạng. Cài và mở máy nghe theo `ghi-am/README.md`. Muốn học trên điện thoại: xuất tệp bài học (.json) ở laptop rồi mở tệp đó trên điện thoại.

## Mở trên máy tính không cần mạng

Từ điển đọc dữ liệu trong thư mục `data/`, nên trình duyệt cần mở trang qua một máy chủ web, không mở trực tiếp tệp `index.html`. Ví dụ, trong thư mục này chạy:

```
python -m http.server 8000
```

rồi mở `http://localhost:8000`.

## Nguồn dữ liệu

Xem `data/ATTRIBUTION.md` (CVDICT, Make Me a Hanzi, hanzi-writer-data, Hanzi Writer) và giấy phép đi kèm.

## Mã nguồn

Thư mục `source/` chứa mã nguồn (`js/`, `css/`, `index.html`). Sau khi sửa, chạy `node source/tools/build.js` rồi chép nội dung `source/dist/site/` ra thư mục gốc của kho.

## Dùng ở mọi nơi

- **Mất mạng vẫn học được:** trang mở từ bộ nhớ máy, bản mới tải ngầm rồi mới hỏi tải lại. Vào **Học không cần mạng** để tải sẵn từ điển (khoảng 8 MB) và thứ tự nét chữ (khoảng 13 MB), hoặc cài lên máy như một ứng dụng.
- **Giao diện theo màn hình:** điện thoại có thanh tab dưới; máy tính bảng và điện thoại xoay ngang có thanh biểu tượng bên trái; màn rộng có thanh bên đầy đủ, bài ghi âm chia hai cột.
- **Phím tắt:** `/` hoặc Ctrl+K tra từ; ôn thẻ: phím cách để lật, 1–4 để chấm, S để nghe; ghi âm: A/D câu trước, câu sau, S nghe lại, Q dừng sau mỗi câu.

# Bật tài khoản cho nhiều người học

Trang dùng Firebase của Google để giữ tài khoản và tiến độ. Miễn phí, không cần thẻ ngân hàng. Chỉ chủ trang làm một lần, khoảng 10 phút. Người học chỉ việc bấm đăng nhập.

Chưa bật cũng không sao: ai mở trang vẫn học đủ mọi phần, tiến độ nằm trên máy của họ, và một máy dùng chung vẫn chia được nhiều người học (bấm hình con gấu ở góc phải trên).

## Các bước

Mở trang, vào **Tài khoản**, bấm dòng **“Bạn là chủ trang? Bật tài khoản cho mọi người”**. Trang hướng dẫn từng bước giống dưới đây và tự kiểm giúp bạn ở bước 6.

1. Mở <https://console.firebase.google.com>, đăng nhập Google, bấm **Create a new Firebase project**. Đặt tên (vd: `hoa-ngu`), tắt Google Analytics, bấm **Create project**.
2. Cột trái chọn **Security → Authentication**, bấm **Get started**. Ở thẻ **Sign-in method**:
   - bật **Email/Password**, bấm **Save**;
   - bật **Google**, chọn email hỗ trợ của bạn, bấm **Save**.
3. Vẫn ở Authentication, thẻ **Settings → Authorized domains**, bấm **Add domain**, thêm địa chỉ trang, vd: `edwardscorner26.github.io`.
4. Cột trái chọn **Databases & Storage → Firestore**, bấm **Create database**: chọn **Standard edition**, nơi đặt máy chủ **asia-east1 (Taiwan)**, chế độ **Production**.
5. Trong Firestore mở thẻ **Rules**, xóa hết chữ cũ, dán toàn bộ tệp [firestore.rules](firestore.rules), bấm **Publish**.
6. Bấm bánh răng cạnh **Project Overview → Project settings**, kéo xuống **Your apps**, bấm biểu tượng **</>**, đặt tên, bấm **Register app**. Chép đoạn `firebaseConfig`, dán vào ô trên trang, bấm **Kiểm tra**. Mọi dòng xanh là được.
7. Bấm **Chép cấu hình**, rồi **Mở tệp tai-khoan.json trên GitHub**. Trong ô soạn thảo bấm Ctrl+A, Ctrl+V, bấm **Commit changes** hai lần. Đợi 1–2 phút rồi tải lại trang.

Tệp `tai-khoan.json` sau khi xong có dạng:

```json
{
  "apiKey": "AIza…",
  "authDomain": "hoa-ngu-xxxx.firebaseapp.com",
  "projectId": "hoa-ngu-xxxx"
}
```

Không muốn dùng nút Google thì thêm `"google": false`. Muốn tắt tài khoản thì đổi nội dung tệp lại thành `{}`; dữ liệu trên Firebase vẫn còn.

## Mời bạn bè

- **Lập lớp:** Lớp học → Lập lớp mới → **Mời bạn**. Gửi đường link hoặc mã 6 ký tự.
- **Vào lớp:** mở link, tạo tài khoản, chọn tên và gấu, bấm **Vào lớp**.
- Bạn cùng lớp chỉ thấy tên hiển thị, hình gấu, điểm tuần, chuỗi ngày và số tem. Không thấy email, không thấy bài làm.

## An toàn và giới hạn

- Khóa `apiKey` của Firebase được thiết kế để công khai, để trong kho công khai không sao. Dữ liệu được bảo vệ bằng luật ở bước 5: mỗi người chỉ đọc và ghi được tiến độ của chính mình.
- Mật khẩu do Google giữ dạng mã hóa, trang không thấy được. Về kỹ thuật, chủ dự án Firebase mở được dữ liệu tiến độ, nên hãy nói trước với người học.
- Bản ghi âm, giọng luyện nói và khóa Claude API không bao giờ gửi lên.
- Mức miễn phí: mỗi ngày 50.000 lượt đọc, 20.000 lượt ghi, 1 GiB lưu trữ (<https://firebase.google.com/docs/firestore/quotas>). Đủ cho vài trăm người học. Hết mức trong ngày thì trang tự lưu trên máy và gửi lên hôm sau.
- Điểm tuần do máy của từng người gửi lên nên có thể bị sửa. Bảng lớp là để vui, không nên dùng để chấm điểm.

## Cho người sửa mã

Luật được thử bằng máy chủ giả trên máy, xem `source/tests/cloud.py`.

# Hướng dẫn cho AI viết code trong dự án này

Web game Toán lớp 2 cho bé đọc chậm, ngại đọc chữ, sợ kiểm tra. Sẽ bán tài khoản cho phụ huynh.

**Đang ưu tiên: game ôn học kì 1 (Bài 1 đến 36).** Chưa làm thêm nội dung học kì 2 cho tới khi chủ dự án bảo.

Đọc trước khi làm:

- `README.md`: cách chạy, cấu trúc thư mục, cách thêm bài.
- `docs/BAN-GIAO.md`: màn hình nào đã có, còn thiếu, công nghệ, ghi chú kĩ thuật.
- `docs/KE-HOACH.md`: việc chia thành từng phần. Chỉ làm đúng phần được giao, làm xong thì đổi trạng thái của phần đó.

## Quy tắc code

- Trả lời và viết chú thích bằng tiếng Việt.
- Giao diện viết bằng React 19, chạy trên Vite. Không viết giao diện bằng JavaScript thuần nữa.
- Dùng JavaScript và JSX. Không đổi sang Next.js, không thêm thư viện lớn ngoài danh sách trong `docs/BAN-GIAO.md`, trừ khi chủ dự án đồng ý.
- Giữ tách lớp: khuôn game (`src/templates`) không chứa số hay câu chữ của riêng bài nào; dữ liệu nằm trong `src/data`. Không gắn cứng bài học vào code.
- `src/engine`, `src/generators` và `src/data` không được dùng React hay đụng tới DOM, để `npm test` chạy bằng Node.
- Mỗi màn hình là một component trong `src/screens`, mỗi khuôn game là một component trong `src/templates`. Không dùng `document.querySelector` hay `innerHTML` để đổi giao diện; mọi thay đổi đi qua state. Ngoại lệ duy nhất là các hạt pháo giấy, sao bay trong `core/fx.js`.
- Hẹn giờ trong component thì dùng `useLater()` ở `core/hooks.js`, không gọi thẳng `setTimeout`. Cộng xu và `saveResult` chỉ gọi khi bé bấm hoặc khi hết giờ, không gọi trong effect.
- Giữ `data-do`, `data-arg`, `data-tap`, `data-value` trên nút, vì `npm run choi-thu` dựa vào chúng.
- Chỉ đọc và ghi tiến độ qua `core/store.js`. Đổi cấu trúc dữ liệu đã lưu thì phải chuyển được dữ liệu cũ, không làm mất xu và kết quả của bé.
- Chữ từ người dùng nhập (tên bé, email) luôn đặt trong JSX bình thường. `dangerouslySetInnerHTML` chỉ dùng cho tranh SVG có sẵn trong `src/art`.
- Không đưa khóa bí mật vào code hay vào biến `VITE_*`, vì biến đó lộ ra trình duyệt.

## Quy tắc sản phẩm

- Mỗi câu hỏi phải có `audio_text` và nút nghe đọc đề. Chữ cho bé phải ngắn.
- Sai không trừ điểm: rung nhẹ, hiện mẹo, làm lại ở vòng Phục thù. Chế độ Kiểm tra tắt mẹo nhưng giữ nút đọc đề.
- Kĩ năng mới phải chơi được cả 3 chế độ Học, Ôn, Kiểm tra. Mã kĩ năng lấy trong `src/data/skills.json`, không tự đặt mã mới.
- Không chép nguyên văn sách hay đề thi. Soạn câu mới.
- Vẽ bằng SVG, màu tươi, nút lớn, theo phong cách Nghé Con đang có. Màn cho phụ huynh thì gọn và ít hoạt hình hơn, nhưng cùng font và bảng màu.
- Dùng tốt trên điện thoại dọc (390 px) và iPad ngang (1180 px), không tràn ngang.

## Trước khi báo xong

- Đổi dữ liệu hoặc luật chơi: `npm test`.
- Đổi khuôn hoặc màn chơi: mở `npm run dev`, rồi `npm run choi-thu` cho phần vừa đổi, ví dụ `npm run choi-thu -- XEM_LICH`.
- Luôn chạy `npm run build` và `npm run format`.
- Làm xong một mục thì cập nhật trạng thái trong `docs/BAN-GIAO.md`.

# Hướng dẫn cho Claude khi sửa dự án này

- Trả lời và viết chú thích trong code bằng tiếng Việt.
- Giữ tách lớp: khuôn game (`src/templates`) không chứa số hay câu chữ của riêng bài nào; dữ liệu nằm trong `src/data`. Không gắn cứng bài học vào code.
- `src/engine` và `src/generators` không được đụng tới DOM, để `npm test` chạy bằng Node.
- Mỗi câu hỏi phải có `audio_text`. Kĩ năng mới phải chơi được cả 3 chế độ. Mã kĩ năng lấy trong `src/data/skills.json`.
- Sai không trừ điểm. Chế độ Kiểm tra tắt mẹo nhưng giữ nút đọc đề.
- Không chép nguyên văn sách hay đề thi. Soạn câu mới.
- Chữ trên màn hình cho bé phải ngắn. Vẽ bằng SVG theo phong cách Nghé Con.
- Đổi dữ liệu hoặc luật chơi thì chạy `npm test`. Đổi khuôn hoặc màn hình thì chạy thêm `npm run choi-thu` cho phần vừa đổi, ví dụ `npm run choi-thu -- XEM_LICH`.

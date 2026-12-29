# Nghé Con phiêu lưu: web game Toán 2

Game học Toán lớp 2 cho bé ngại đọc chữ. Bám theo sách Kết nối tri thức. Có 3 chế độ: Học, Ôn, Kiểm tra.

## Chạy trên máy

Cần [Node.js](https://nodejs.org) bản 22 trở lên.

```bash
npm install
npm run dev
```

Mở địa chỉ hiện ra (thường là http://localhost:5173). Điện thoại hoặc iPad cùng mạng Wi-Fi mở được bằng địa chỉ ở dòng `Network`.

| Lệnh                     | Để làm gì                                                                   |
| ------------------------ | --------------------------------------------------------------------------- |
| `npm run build`          | Tạo thư mục `dist` để đưa lên hosting                                       |
| `npm run build:mot-file` | Gói cả game vào một file HTML để gửi chơi thử                               |
| `npm run tao-bo-de`      | Tạo 4 đề cố định cho từng trò học kì 1 chưa có file đề                      |
| `npm test`               | Kiểm tra dữ liệu, bộ sinh số, luật chơi (vài giây)                          |
| `npm run choi-thu`       | Máy tự chơi hết mọi trò trên Chrome (vài phút, cần `npm run dev` đang chạy) |

## Đang chơi được

| Kĩ năng                                    | Bài            | Đảo                                     |
| ------------------------------------------ | -------------- | --------------------------------------- |
| Bảng nhân 2, bảng nhân 5                   | 39, 40         | Đảo Nhân Chia (đang ẩn, thuộc học kì 2) |
| 3 điểm thẳng hàng; đếm hình                | 25, 26         | Xưởng Hình                              |
| Số đến 100                                 | 1              | Vương Quốc Số 100                       |
| Kg và lít; xem giờ; xem lịch; đổi dm và cm | 15, 29, 30, 55 | Trạm Đo Lường                           |
| Cộng, trừ có nhớ; tính hai bước            | 20, 22, 60     | Pháo Đài Cộng Trừ                       |
| Nhiều hơn, ít hơn                          | 13             | Làng Lời Văn                            |
| Trận Boss trộn 10 câu                      |                | Đấu Trường Boss                         |

Danh mục `skills.json` có đủ 57 kĩ năng. Kĩ năng chưa có dòng trong `dynamic_rules.json` là phần còn phải làm. Đảo nào chưa có kĩ năng chơi được thì tự khóa.

## Code nằm ở đâu

```
src/
  data/        LỚP 2: dữ liệu JSON
    book_curriculum.json   sách, bài học, bài nào dạy skill_id nào
    topics.json            mạch kiến thức, thuộc đảo nào
    skills.json            tên, mẹo nhớ, lời dạy ở chế độ Học
    exercises/dynamic_rules.json   tham số để tự sinh số
    exercises/static_bank.json     câu soạn sẵn
    sets/                         đề cố định của Ôn và Kiểm tra học kì 1
    lands, modes, exams, shop, config   bản đồ, trận Boss, 3 chế độ, cửa hàng, nhân vật
  templates/   LỚP 1: khuôn game (chỉ vẽ và nhận thao tác)
  generators/  bộ sinh câu hỏi (chỉ tính số và viết chữ)
  engine/      luật của lượt chơi: Phục thù, điểm, đồng hồ
  screens/     bản đồ, màn chơi, rương thưởng, Đảo Thú Cưng
  art/         tranh SVG, nhân vật
  core/        lưu tiến độ, đọc đề, âm thanh, hiệu ứng, hook dùng chung
  ui/          nút và mảnh giao diện dùng ở nhiều nơi
  App.jsx      khung ứng dụng, chuyển màn
```

## Thêm nội dung

**Đổi số, đổi độ khó:** sửa `params` trong `dynamic_rules.json`. Ví dụ `"n": [2, 5]` của bảng nhân là số toa tàu.

**Thêm câu soạn sẵn:** thêm một mục vào `static_bank.json` theo mẫu các câu `NIH-...`. Sau khi thêm trò học kì 1, chạy `npm run tao-bo-de`. Lệnh giữ nguyên đề đã có. Chỉ dùng `npm run tao-bo-de -- --ghi-de <skill_id>` khi muốn thay cả 4 đề của riêng trò đó.

**Thêm kĩ năng dùng khuôn có sẵn:**

1. Trong `skills.json`, thêm `short`, `quick_tip`, `quick_tip_audio`, `allowed_games` và 3 câu `lesson_script` cho kĩ năng đó.
2. Thêm một dòng vào `dynamic_rules.json`. Cần cách sinh số mới thì viết thêm một hàm trong `generators/`.

**Thêm khuôn game:** tạo một component trong `templates/` và khai báo ở `templates/index.js`. Đầu file đó ghi khuôn cần những gì.

**Đổi hoặc thêm nhân vật:** vẽ một file như `art/characters/nghe.js`, khai báo ở `art/characters/index.js`, rồi đổi `character` trong `config.json`.

### Một câu hỏi trông thế nào

Câu tự sinh và câu soạn sẵn đều ra cùng một dạng trước khi vào khuôn game:

```js
{
  skill_id, game_template,
  question_text,        // chữ trên bảng gỗ
  audio_text,           // chữ để máy đọc, viết "nhân", "xăng ti mét" thay cho kí hiệu
  keywords_highlight,   // từ được tô nổi trong đề
  label,                // tên ngắn để báo cho phụ huynh
  answer, options,      // đáp án và 4 lựa chọn (nếu khuôn dùng nút chọn)
  data,                 // số liệu riêng của khuôn game
}
```

## Luật chung của game

- Học tập thử 3 câu. Mỗi trò học kì 1 có 4 đề dùng chung cho Ôn và Kiểm tra, mỗi đề 10 câu cố định. Chơi lại sẽ xáo thứ tự câu và đáp án.
- Đề nào cũng có nút 🔊. Có nút 💡, trừ khi Kiểm tra.
- Sai không trừ điểm: rung nhẹ, hiện mẹo, cho chọn lại. Câu sai khi Ôn được làm lại ở vòng Phục thù.
- Kiểm tra 10 câu, 15 phút, mỗi câu trả lời một lần, chấm thang 10.
- Không chép nguyên văn đề hay sách. Câu mới phải tự soạn.

## Làm tiếp

Danh sách màn hình còn thiếu, thứ tự làm và công nghệ nằm ở [docs/BAN-GIAO.md](docs/BAN-GIAO.md). Quy tắc cho AI viết code nằm ở [AGENTS.md](AGENTS.md).

Tiến độ hiện chỉ lưu trên trình duyệt của máy đang chơi.

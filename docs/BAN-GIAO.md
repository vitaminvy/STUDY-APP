# Bàn giao: màn hình, thứ tự làm, công nghệ

Cập nhật 29/12/2026. Phần ghi **(đề xuất)** là chủ dự án chưa chốt.

## 1. Màn hình

### Đã có

| Màn                             | File                     | Ghi chú                                         |
| ------------------------------- | ------------------------ | ----------------------------------------------- |
| Bản đồ 6 đảo học kì 1           | `screens/MapScreen.jsx`  | Đảo chưa có trò thì tự khóa                     |
| Bảng chọn kĩ năng, đề và chế độ | `screens/MapScreen.jsx`  | Mở trên bản đồ                                  |
| Màn chơi                        | `screens/PlayScreen.jsx` | 12 khuôn game, 3 chế độ, vòng Phục thù, đồng hồ |
| Rương thưởng và điểm            | `screens/WinScreen.jsx`  |                                                 |
| Đảo Thú Cưng (cửa hàng)         | `screens/HomeScreen.jsx` | 4 phụ kiện                                      |
| Đấu Trường Boss học kì 1 (BO1)  | `data/exams.json`        | 10 câu trộn 9 kĩ năng                           |

### Còn thiếu

| Mã  | Màn                            | Có gì trên màn                                                          | Đợt |
| --- | ------------------------------ | ----------------------------------------------------------------------- | --- |
| PH1 | Cổng phụ huynh                 | Hỏi phép tính người lớn (16 × 3) hoặc PIN 4 số; lần đầu cho đặt PIN     | 2   |
| PH2 | Báo cáo đèn giao thông         | Từng kĩ năng Xanh, Vàng, Đỏ, câu hay sai, nút "Giao bé ôn phần Đỏ ngay" | 2   |
| PH3 | Giao nhiệm vụ                  | Chọn bài và chế độ; bản đồ chỉ mở phần được giao, xong mới mở cửa hàng  | 2   |
| PH4 | Cài đặt cho bé                 | Tự đọc đề, bật tắt đồng hồ, giới hạn 15 hoặc 20 phút, đổi PIN           | 2   |
| BE1 | Tạo và chọn hồ sơ bé           | Tên gọi; nhiều bé trên một máy; nhân vật chỉ có Nghé Con                | 2   |
| BE2 | Nhiệm vụ hôm nay và chuỗi ngày | Dải nhỏ trên bản đồ, không cần màn riêng                                | 2   |
| BE3 | Hết giờ chơi                   | Nghé chào tạm biệt, phụ huynh nhập PIN để chơi thêm                     | 2   |
| TK1 | Giới thiệu (trang bán hàng)    | Game làm được gì, nút Chơi thử, giá                                     | 3   |
| TK2 | Đăng ký, đăng nhập phụ huynh   | Email; bé không có tài khoản riêng                                      | 3   |
| TK3 | Mở khóa                        | Quyền lợi, giá, hiện khi bấm vào bài trả phí                            | 3   |
| TK4 | Thanh toán QR                  | Mã VietQR có sẵn số tiền và nội dung, tự báo khi nhận tiền              | 3   |
| TK5 | Tài khoản                      | Gói đang dùng, ngày hết hạn, lịch sử đơn, xóa dữ liệu                   | 3   |
| TK6 | Điều khoản và quyền riêng tư   | Trang chữ                                                               | 3   |
| TT1 | Kiểm tra đầu vào và kết quả    | 5 đến 7 câu, gợi ý bài nên học trước. Có trong bản thiết kế Stitch      | 3   |
| BO2 | Đấu Trường Boss học kì 2       | 10 câu trộn đủ 6 vùng                                                   | 4   |

## 2. Thứ tự làm

**Kế hoạch chi tiết từng phần và câu lệnh cho Codex nằm ở [KE-HOACH.md](KE-HOACH.md).** Dưới đây là các đợt lớn.

**Đợt 0. Chuyển giao diện sang React.** Đã xong ngày 29/12/2026. Cách code được chia ở mục 5.

**Đợt 1. Game ôn học kì 1 (Bài 1 đến 36).** Chủ dự án muốn làm phần này trước. Danh sách trò ở mục 3.

**Đợt 2. Góc phụ huynh và hồ sơ bé, chưa cần máy chủ.** Lưu trên máy bằng `core/store.js`. Đây là phần để bán hàng, và làm trước thì biết rõ cần lưu gì trước khi dựng máy chủ.

**Đợt 3. Tài khoản, thanh toán, đưa lên mạng.** Khách vẫn chơi thử không cần đăng nhập. Đăng ký xong thì chuyển tiến độ trên máy lên tài khoản.

**Đợt 4. Học kì 2.** Bắt đầu bằng Bài 37 đến 54, còn 21 kĩ năng:

| Đảo                 | Kĩ năng còn thiếu                                                                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Nhân Chia (9)       | `T2_NHAN_Y_NGHIA`, `T2_LOI_VAN_NHAN`, `T2_THUA_SO_TICH`, `T2_CHIA_Y_NGHIA`, `T2_LOI_VAN_CHIA`, `T2_SO_BI_CHIA_THUONG`, `T2_BANG_CHIA_2`, `T2_BANG_CHIA_5`, `T2_NHAN_CHIA_HON_HOP`                      |
| Hình Khối (3)       | `T2_NHAN_DANG_KHOI`, `T2_GHEP_XEP_KHOI`, `T2_QUY_LUAT_HINH`                                                                                                                                            |
| Vương Quốc 1000 (9) | `T2_TRAM_CHUC_DON_VI`, `T2_SO_TRON_TRAM_CHUC`, `T2_SO_SANH_TRON_TRAM_CHUC`, `T2_LIEN_TRUOC_LIEN_SAU`, `T2_DOC_VIET_SO_1000`, `T2_LAP_SO`, `T2_TACH_TONG_1000`, `T2_SO_SANH_1000`, `T2_SAP_XEP_SO_1000` |

Khuôn cần thêm: `NOI_CAP`, `DIEN_DAU`, `TO_MAU`. Bảng nhân khi Ôn đang chỉ tới 5 toa tàu, còn Kiểm tra hỏi tới × 10, nên cho Ôn hỏi đủ tới × 10. Sau đó tới Bài 55 đến 75, Boss học kì 2, rồi mới tới phần cho giáo viên, trung tâm.

## 3. Game ôn học kì 1

**Phần 1 đã xong.** Bộ sinh của 11 kĩ năng học kì 1 đã qua kiểm thử ở các mốc 10, 20, 30, 40 câu cho Ôn và Kiểm tra. Đổi dm và cm dùng thêm tranh thước trong `TRAC_NGHIEM`. Đếm hình có 20 mẫu cơ bản và 5 mẫu bổ sung khi Kiểm tra.

**Phần 2 đã xong.** Ôn và Kiểm tra dùng chung 4 đề cố định mỗi trò, lưu trong `src/data/sets`. Khi thêm trò học kì 1, chạy `npm run tao-bo-de` để tạo đề còn thiếu. `core/store.js` giữ nguyên khóa lưu cũ, thêm `sets[skill_id][số đề][mode]` cho trạng thái hoàn thành và điểm cao nhất, cùng `bossPlays` cho số trận đã tính khi có giới hạn. Bản chơi thử vẫn mở hết (`free: null`). Xem [kế hoạch](KE-HOACH.md).

**Phần 3 đã xong.** Rương có nút chuyển đề cùng chế độ, sau Đề 4 có thể vào Boss nếu còn lượt. Kiểm tra và Boss hỏi lại khi thoát, không lưu dở. Bản đồ hiện “Chơi tiếp” cho các đảo có đề Ôn dở được phép mở.

`core/store.js` lưu `reviews` trong `toan-2:v1`, mỗi cặp kĩ năng và đề có một lượt Ôn dở. Khi hoàn thành, lượt đó được xóa cùng lúc ghi kết quả. `engine/session.js` khôi phục thứ tự câu và lựa chọn, vị trí câu, số đúng, các câu sai và vòng Phục thù. Các thao tác đang làm trong một câu nhiều bước bắt đầu lại từ đầu câu đó. Khi thêm hồ sơ bé, chuyển cả `reviews` theo bé.

Xếp theo số đề có dạng đó, đếm trong 22 đề học kì 1 của 19 trường (21 đề cuối kì, 1 đề giữa kì). Đề lấy trên mạng, chưa chắc đề nào cũng đã thi thật, nên con số chỉ để xếp thứ tự.

### Đã chơi được (5 kĩ năng)

| Kĩ năng                   | Trò                                        | Số đề có |
| ------------------------- | ------------------------------------------ | -------- |
| `T2_CONG_CO_NHO_100`      | Đặt tính có nhớ                            | 22       |
| `T2_LOI_VAN_NHIEU_IT_HON` | Nhiều hơn, ít hơn                          | 17       |
| `T2_DIEM_DOAN_THANG`      | 3 điểm thẳng hàng (chưa có đếm đoạn thẳng) | 8        |
| `T2_XEM_LICH`             | Xem lịch                                   | 5        |
| `T2_DOI_DON_VI_DO_DAI`    | Đổi dm và cm                               | 3        |

### Nhóm A (6 kĩ năng, đã xong ngày 29/12/2026)

Cùng 5 kĩ năng trên, các dạng đã có trò chiếm khoảng 81% số câu trong 22 đề.

| Kĩ năng             | Trò                                                         | Khuôn                       | Số đề có |
| ------------------- | ----------------------------------------------------------- | --------------------------- | -------- |
| `T2_TRU_CO_NHO_100` | Đặt tính trừ, chạm để nhớ 1                                 | `DAT_TINH_DOC`              | 21       |
| `T2_SO_DEN_100`     | Xếp thẻ số lên toa tàu; đếm bó chục; chọn số theo điều kiện | `XEP_THU_TU`, `TRAC_NGHIEM` | 20       |
| `T2_TINH_HAI_BUOC`  | Nhảy qua đá, mỗi bước cộng hoặc trừ                         | `MUI_TEN`                   | 16       |
| `T2_XEM_GIO`        | Đọc giờ; chỉnh kim; 16 giờ là 4 giờ chiều                   | `DONG_HO`, `TRAC_NGHIEM`    | 12       |
| `T2_KG_LIT`         | Đặt quả cân cho thăng bằng; đọc cân; tính kèm kg, l         | `CAN_DIA`, `TRAC_NGHIEM`    | 12       |
| `T2_DEM_HINH_PHANG` | Chạm từng hình; đếm hình trong hình ghép                    | `DEM_HINH`                  | 12       |

- `TRAC_NGHIEM` dùng lại được cho nhiều dạng: bộ sinh câu đưa `data.picture` (vẽ ở `art/pictures.js`) và `tip`.
- Hình ghép nằm trong `data/exercises/figures.json`. Chỉ khai báo điểm và đoạn thẳng, `engine/figures.js` tự đếm. Thêm hình thì đếm tay rồi ghi số vào `tests/questions.test.js`.
- Mỗi chế độ có độ khó riêng, chỉnh bằng `params` trong `dynamic_rules.json`.

### Nhóm B (7 kĩ năng)

| Kĩ năng                  | Trò (đề xuất)                             | Khuôn                      | Số đề có |
| ------------------------ | ----------------------------------------- | -------------------------- | -------- |
| `T2_LOI_VAN_THEM_BOT`    | Gộp, thêm, bớt trên sơ đồ                 | Mở rộng `SO_DO_DOAN_THANG` | 9        |
| `T2_LIEN_TRUOC_LIEN_SAU` | Thả diều đúng chỗ trên tia số             | Mới: `TIA_SO`              | 8        |
| `T2_DUONG_GAP_KHUC`      | Nghé đi hết đường gấp khúc, cộng các đoạn | Mới: `DUONG_GAP_KHUC`      | 6        |
| `T2_THANH_PHAN_CONG_TRU` | Gắn tên số hạng, tổng, số bị trừ, hiệu    | `TRAC_NGHIEM`              | 4        |
| `T2_TIM_SO_HANG`         | Tìm số còn thiếu                          | `TRAC_NGHIEM`              | 3        |
| `T2_CONG_QUA_10_20`      | Gom cho đủ 10                             | Mới: `KHUNG_10`            | 2        |
| `T2_TRU_QUA_10_20`       | Tách để về 10                             | `KHUNG_10`                 | 0        |

Hai dạng cuối ít khi được hỏi riêng, nhưng bé phải vững thì mới làm được cộng trừ có nhớ.

### Nhóm C: làm sau (7 kĩ năng)

`T2_CONG_KHONG_NHO_100`, `T2_TRU_KHONG_NHO_100` (dùng lại `DAT_TINH_DOC`, bỏ ô nhớ), `T2_LOI_VAN_HON_KEM`, `T2_TINH_DO_DAI`, `T2_NHAM_TRON_TRAM_CHUC`, `T2_DIEN_DAU_PHEP_TINH`, `T2_VE_GHEP_HINH`.

### Đấu Trường Boss học kì 1 (BO1, đã xong)

10 câu trộn từ 9 kĩ năng, 15 phút, thưởng 100 xu. Khai báo trong `data/exams.json`: `parts` ghi mỗi kĩ năng mấy câu, đổi số ở đây là đổi trận. Điểm chung lưu ở `results.BO1.thi`, điểm riêng từng kĩ năng lưu ở `results[skill_id].boss`, không lẫn với bài Kiểm tra của kĩ năng đó.

### Bản đồ học kì 1 (đã xong)

`data/lands.json` có một bộ đảo cho mỗi học kì, `semester` trong `config.json` chọn bộ nào. Bản đồ học kì 1 có 6 đảo: Vương Quốc Số 100, Pháo Đài Cộng Trừ, Làng Lời Văn, Trạm Đo Lường, Xưởng Hình, Đấu Trường Boss.

- Kĩ năng tự hiện trên bản đồ học kì 1 khi có trong bài của học kì 1, hoặc có `"also_semester": 1` trong `skills.json`.
- Bảng nhân 2 và 5 đang ẩn, không xóa. Thêm `?hoc-ki=2` vào địa chỉ để xem bản đồ học kì 2.

Lưu ý khi làm:

- `T2_TINH_HAI_BUOC` và `T2_DOI_DON_VI_DO_DAI` đang gắn với bài của học kì 2, nên nút chọn chỉ hiện tên dạng, không hiện số bài.
- Mọi số trong học kì 1 không quá 100.
- Nguồn câu: chỉ lấy dạng và mức độ từ kho đề, rồi soạn câu mới.

## 4. Công nghệ (đề xuất)

| Việc                            | Dùng                                                                  | Vì sao                                                                                                                                                                                                                                                                                        |
| ------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Game                            | React trên Vite, SVG (chủ dự án đã chọn React)                        | Hợp với các màn nhiều ô nhập và trạng thái như Góc Phụ Huynh, tài khoản. Dữ liệu JSON, bộ sinh câu và luật chơi giữ nguyên                                                                                                                                                                    |
| Chuyển trang                    | React Router                                                          | Có địa chỉ riêng cho trang giới thiệu, đăng nhập, Góc Phụ Huynh. Trong lượt chơi thì không cần                                                                                                                                                                                                |
| Trạng thái chung                | `core/store.js` thêm hàm `subscribe`, đọc bằng `useSyncExternalStore` | Tiến độ còn nhỏ, chưa cần thư viện quản lí trạng thái                                                                                                                                                                                                                                         |
| Cài lên iPad, chơi khi mất mạng | `vite-plugin-pwa`                                                     | Vẫn một bộ code, chưa cần làm app riêng                                                                                                                                                                                                                                                       |
| Đăng nhập, cơ sở dữ liệu        | Supabase (Postgres)                                                   | Có sẵn đăng nhập email và phân quyền từng dòng. Gói miễn phí 50.000 người dùng mỗi tháng, 500 MB, nhưng tự tạm dừng sau 1 tuần không dùng và không sao lưu. Khi bán thật thì lên gói Pro từ 25 USD một tháng ([bảng giá](https://supabase.com/pricing))                                       |
| Việc phải giữ bí mật            | Supabase Edge Functions                                               | Tạo đơn, nhận báo có tiền, mở khóa tài khoản                                                                                                                                                                                                                                                  |
| Thanh toán                      | Dịch vụ VietQR có webhook như payOS hoặc SePay                        | Cá nhân đăng ký được, tiền về thẳng tài khoản, nhưng hoàn tiền phải làm tay ([so sánh](https://viblo.asia/p/scan-to-paid-03-chon-duong-nao-de-tich-hop-so-sanh-cong-thanh-toan-api-ngan-hang-va-dich-vu-doc-bien-dong-so-du-PoL7ev764vk)). Phí từng bên chưa kiểm tra, xem lại trước khi chọn |
| Đưa lên mạng                    | Cloudflare Pages                                                      | File tĩnh miễn phí, không giới hạn lượt tải ([bảng giá](https://developers.cloudflare.com/pages/functions/pricing))                                                                                                                                                                           |
| Giọng đọc                       | Giữ Web Speech, sau này thêm file MP3 thu sẵn                         | Nhiều máy không có giọng tiếng Việt. Câu tự sinh số thì ghép từ các đoạn ngắn                                                                                                                                                                                                                 |
| Kiểm thử                        | `npm test` và `npm run choi-thu` đang có                              |                                                                                                                                                                                                                                                                                               |

## 5. Ghi chú kĩ thuật

### Giao diện React (Đợt 0, đã xong)

| Phần                | Ở đâu                        | Ghi nhớ                                                                |
| ------------------- | ---------------------------- | ---------------------------------------------------------------------- |
| Chuyển màn          | `App.jsx`                    | Mỗi lúc chỉ một màn được vẽ. Thêm React Router khi có trang ngoài game |
| Đọc tiến độ         | `useStore()`                 | Ghi thì vẫn gọi `update()` và `saveResult()` trong `core/store.js`     |
| Hẹn giờ             | `useLater()`                 | Tự bỏ khi component biến mất                                           |
| Tranh vẽ sẵn        | `<Art svg>`, `<Strokes svg>` | `Art` cho cả bức, `Strokes` cho nét vẽ nằm trong một `<svg>` khác      |
| Mảnh của khuôn game | `ui/game.jsx`                | `useGame()`, `Board`, `Tap`, `Choices`, `Keypad`, `Ask`                |

Màn chơi giữ luật đúng, sai, mẹo, đồng hồ. Khuôn game chỉ vẽ, nhận thao tác rồi gọi `good()` hoặc `bad()`. Cách viết một khuôn ghi ở đầu `templates/index.js`; xem `CauThuoc.jsx` làm mẫu vì nó ngắn nhất.

- Mỗi câu là một component mới nên trạng thái câu trước tự mất.
- React StrictMode chạy effect hai lần khi `npm run dev`, nên cộng xu và `saveResult` phải nằm trong hàm xử lí sự kiện hoặc hẹn giờ.
- Giữ khóa `toan-2:v1` để bé không mất tiến độ.
- `window.__game()` chỉ có khi chạy dev, để máy tự chơi biết đáp án.

### Các đợt sau

**Đèn giao thông (đề xuất).** Chưa đủ 5 câu: xám "chưa đủ dữ liệu". Từ 85% đúng ngay lần đầu: Xanh. Từ 60% đến dưới 85%: Vàng. Dưới 60%: Đỏ. `saveResult` hiện chỉ cộng dồn, nên cần lưu thêm vài lượt gần nhất và tính theo các lượt đó; nếu không, bé tiến bộ mà đèn vẫn đỏ. Viết phép tính này thành hàm thuần trong `engine/` và có kiểm thử.

**Hồ sơ nhiều bé.** `core/store.js` đang lưu một bé dưới khóa `toan-2:v1`. Khi thêm hồ sơ, đưa dữ liệu cũ thành hồ sơ đầu tiên.

**PIN lưu trên máy chỉ ngăn bé bấm nhầm**, không phải bảo mật thật. Quyền trả phí không được dựa vào PIN hay localStorage.

**Bảng dữ liệu gợi ý khi có máy chủ:**

| Bảng           | Giữ gì                                                             |
| -------------- | ------------------------------------------------------------------ |
| `children`     | Hồ sơ bé, thuộc về một phụ huynh                                   |
| `plays`        | Mỗi lượt chơi một dòng: bé, skill_id, chế độ, số câu đúng, câu sai |
| `child_state`  | Xu, đồ đã mua, cài đặt, nhiệm vụ được giao                         |
| `orders`       | Đơn hàng, số tiền, mã chuyển khoản, trạng thái                     |
| `entitlements` | Tài khoản được mở gói nào, tới ngày nào                            |

Bật phân quyền từng dòng (RLS) cho mọi bảng: phụ huynh chỉ thấy con mình. `orders` và `entitlements` chỉ máy chủ được ghi.

**Thanh toán.** Chỉ mở khóa khi máy chủ nhận webhook có chữ ký đúng và đủ số tiền. Webhook có thể tới hai lần, nên xử lí lặp lại không được cộng hai lần. Không tin số tiền hay trạng thái do trình duyệt gửi lên.

**Dữ liệu trẻ em.** Luật Bảo vệ dữ liệu cá nhân có hiệu lực từ 1/1/2026 và có quy định riêng cho trẻ em ([Điều 24](https://lsvn.vn/cong-bo-du-lieu-ca-nhan-cua-tre-tu-07-tuoi-phai-duoc-nguoi-dai-dien-dong-y-a167752.html)). Tài khoản do phụ huynh lập, chỉ hỏi tên gọi của bé, không hỏi trường, ảnh hay ngày sinh, có nút xóa dữ liệu. Nhờ người hiểu luật xem lại trước khi bán.

## 6. Chủ dự án cần chốt, câu lệnh cho Codex

Xem [KE-HOACH.md](KE-HOACH.md).

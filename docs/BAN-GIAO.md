# Bàn giao: màn hình, thứ tự làm, công nghệ

Cập nhật 29/12/2026. Phần ghi **(đề xuất)** là chủ dự án chưa chốt.

## 1. Màn hình

### Đã có

| Màn                         | File              | Ghi chú                                        |
| --------------------------- | ----------------- | ---------------------------------------------- |
| Bản đồ 7 đảo                | `screens/map.js`  | Đảo chưa có trò thì tự khóa                    |
| Bảng chọn kĩ năng và chế độ | `screens/map.js`  | Mở trên bản đồ                                 |
| Màn chơi                    | `screens/play.js` | 6 khuôn game, 3 chế độ, vòng Phục thù, đồng hồ |
| Rương thưởng và điểm        | `screens/win.js`  |                                                |
| Đảo Thú Cưng (cửa hàng)     | `screens/home.js` | 4 phụ kiện                                     |

### Còn thiếu

| Mã  | Màn                            | Có gì trên màn                                                          | Đợt |
| --- | ------------------------------ | ----------------------------------------------------------------------- | --- |
| PH1 | Cổng phụ huynh                 | Hỏi phép tính người lớn (16 × 3) hoặc PIN 4 số; lần đầu cho đặt PIN     | 2   |
| PH2 | Báo cáo đèn giao thông         | Từng kĩ năng Xanh, Vàng, Đỏ, câu hay sai, nút "Giao bé ôn phần Đỏ ngay" | 2   |
| PH3 | Giao nhiệm vụ                  | Chọn bài và chế độ; bản đồ chỉ mở phần được giao, xong mới mở cửa hàng  | 2   |
| PH4 | Cài đặt cho bé                 | Tự đọc đề, bật tắt đồng hồ, giới hạn 15 hoặc 20 phút, đổi PIN           | 2   |
| BE1 | Tạo và chọn hồ sơ bé           | Tên gọi, chọn nhân vật; nhiều bé trên một máy                           | 2   |
| BE2 | Nhiệm vụ hôm nay và chuỗi ngày | Dải nhỏ trên bản đồ, không cần màn riêng                                | 2   |
| BE3 | Hết giờ chơi                   | Nghé chào tạm biệt, phụ huynh nhập PIN để chơi thêm                     | 2   |
| TK1 | Giới thiệu (trang bán hàng)    | Game làm được gì, nút Chơi thử, giá                                     | 3   |
| TK2 | Đăng ký, đăng nhập phụ huynh   | Email; bé không có tài khoản riêng                                      | 3   |
| TK3 | Mở khóa                        | Quyền lợi, giá, hiện khi bấm vào bài trả phí                            | 3   |
| TK4 | Thanh toán QR                  | Mã VietQR có sẵn số tiền và nội dung, tự báo khi nhận tiền              | 3   |
| TK5 | Tài khoản                      | Gói đang dùng, ngày hết hạn, lịch sử đơn, xóa dữ liệu                   | 3   |
| TK6 | Điều khoản và quyền riêng tư   | Trang chữ                                                               | 3   |
| TT1 | Kiểm tra đầu vào và kết quả    | 5 đến 7 câu, gợi ý bài nên học trước. Có trong bản thiết kế Stitch      | 3   |
| BO1 | Đấu Trường Boss học kì 1       | Thi thử 10 câu trộn các dạng của học kì 1                               | 1   |
| BO2 | Đấu Trường Boss học kì 2       | 10 câu trộn đủ 6 vùng                                                   | 4   |

## 2. Thứ tự làm

**Đợt 0. Chuyển giao diện sang React.** Làm trước mọi màn mới, để không phải viết hai lần. Chỉ đổi cách viết, chưa đổi hình ảnh hay thêm tính năng. Chi tiết ở mục 5.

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

Xếp theo số đề có dạng đó, đếm trong 22 đề học kì 1 của 19 trường (21 đề cuối kì, 1 đề giữa kì). Đề lấy trên mạng, chưa chắc đề nào cũng đã thi thật, nên con số chỉ để xếp thứ tự.

### Đã chơi được (5 kĩ năng)

| Kĩ năng                   | Trò                                        | Số đề có |
| ------------------------- | ------------------------------------------ | -------- |
| `T2_CONG_CO_NHO_100`      | Đặt tính có nhớ                            | 22       |
| `T2_LOI_VAN_NHIEU_IT_HON` | Nhiều hơn, ít hơn                          | 17       |
| `T2_DIEM_DOAN_THANG`      | 3 điểm thẳng hàng (chưa có đếm đoạn thẳng) | 8        |
| `T2_XEM_LICH`             | Xem lịch                                   | 5        |
| `T2_DOI_DON_VI_DO_DAI`    | Đổi dm và cm                               | 3        |

### Nhóm A: làm trước (6 kĩ năng)

Xong nhóm này thì các dạng đã có trò chiếm khoảng 81% số câu trong 22 đề (hiện là 28%).

| Kĩ năng             | Trò (đề xuất)                                        | Khuôn                                   | Số đề có |
| ------------------- | ---------------------------------------------------- | --------------------------------------- | -------- |
| `T2_TRU_CO_NHO_100` | Đặt tính trừ, chạm để mượn 1 chục                    | Mở rộng `DAT_TINH_DOC`                  | 21       |
| `T2_SO_DEN_100`     | Xếp các toa số từ bé đến lớn; chọn số theo điều kiện | Mới: `XEP_THU_TU`, `TRAC_NGHIEM`        | 20       |
| `T2_TINH_HAI_BUOC`  | Nghé nhảy qua đá, mỗi bước cộng hoặc trừ             | Mới: `MUI_TEN`                          | 16       |
| `T2_XEM_GIO`        | Xoay kim đồng hồ; 16 giờ là 4 giờ chiều              | Mới: `DONG_HO`                          | 12       |
| `T2_KG_LIT`         | Cân đĩa và rót nước; tính kèm kg, l                  | Mới: `CAN_DIA`, dùng thêm `TRAC_NGHIEM` | 12       |
| `T2_DEM_HINH_PHANG` | Chạm từng tam giác, tứ giác để đếm                   | Mới: `DEM_HINH`                         | 12       |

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

### Đấu Trường Boss học kì 1 (BO1)

Làm sau Nhóm A. 10 câu, 15 phút (đề xuất): 1 đặt tính cộng, 1 đặt tính trừ, 2 số đến 100, 1 nhiều hơn ít hơn, 1 tính hai bước, 1 xem giờ, 1 kg và lít, 1 đếm hình, 1 xem lịch.

Hiện `screens/play.js` chọn một khuôn cho cả lượt theo câu đầu tiên. Boss trộn nhiều dạng nên phải chọn khuôn theo từng câu, và ghi kết quả riêng cho từng kĩ năng.

### Bản đồ học kì 1 (đề xuất)

Bản đồ đang chia theo học kì 2. Thêm `semester` vào `config.json` để chọn học kì, và cho mỗi học kì một bộ đảo:

| Đảo               | Kĩ năng                                     |
| ----------------- | ------------------------------------------- |
| Vương Quốc Số 100 | Số đến 100, liền trước liền sau             |
| Pháo Đài Cộng Trừ | Các dạng cộng, trừ, tính hai bước, tìm số   |
| Làng Lời Văn      | Nhiều hơn ít hơn, thêm bớt, hơn kém         |
| Trạm Đo Lường     | Kg và lít, xem giờ, xem lịch, đổi dm và cm  |
| Xưởng Hình        | 3 điểm thẳng hàng, đường gấp khúc, đếm hình |
| Đấu Trường Boss   | BO1                                         |

Bảng nhân 2 và 5 thuộc học kì 2 nên ẩn khỏi bản đồ học kì 1, không xóa.

Lưu ý khi làm:

- `T2_TINH_HAI_BUOC` và `T2_DOI_DON_VI_DO_DAI` đang gắn với bài của học kì 2, nên màn hình sẽ hiện "Bài 60", "Bài 55". Ở học kì 1 chỉ hiện tên dạng, không hiện số bài, cho tới khi có sách tập một để đối chiếu.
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

### Đợt 0: chuyển sang React

| Phần                                        | Làm gì                                                                                              |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `data/`, `engine/`, `generators/`, `tests/` | Giữ nguyên                                                                                          |
| `core/speech.js`, `sound.js`, `store.js`    | Giữ, chỉ thêm `subscribe` cho store                                                                 |
| `art/`                                      | Giữ các hàm trả về chuỗi SVG, bọc trong một component `<Art svg={...} />`. Chưa cần vẽ lại bằng JSX |
| `styles.css`                                | Giữ tên class và hình thức                                                                          |
| `screens/`                                  | Viết lại thành component                                                                            |
| `templates/`                                | Viết lại thành component. Đây là phần nhiều việc nhất, vì khuôn đang sửa thẳng vào trang            |
| `core/nav.js`, `core/ui.js`                 | Thay bằng React Router và component                                                                 |

Khuôn game trong React nhận câu hỏi và báo kết quả, không tự chuyển câu:

```jsx
<DatTinhDoc q={q} mode={mode} tipOn={tipOn} revealed={revealed} onRight={(text) => {}} onWrong={() => {}} />
```

- Mỗi câu là một component mới (`key` theo số thứ tự câu) để trạng thái câu trước tự mất.
- Hẹn giờ, đọc đề, đồng hồ phải được dọn trong hàm dọn dẹp của `useEffect`. React StrictMode chạy effect hai lần khi `npm run dev`, nên cộng xu và `saveResult` phải nằm trong hàm xử lí sự kiện, không nằm trong effect.
- Giữ khóa `toan-2:v1` để bé không mất tiến độ.
- Giữ các `id`, class, thuộc tính `data-do`, `data-arg`, `data-tap`, `data-value` và hàm `window.__game()` khi chạy dev, vì `npm run choi-thu` dựa vào chúng.

**Xong khi:** `npm test` và toàn bộ `npm run choi-thu` đạt mà không phải nới lỏng bài kiểm thử, ảnh trước và sau giống nhau trên điện thoại và iPad.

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

## 6. Chủ dự án cần chốt

1. Nhân vật chính: chỉ Nghé Con, hay cho bé chọn Sư Tử, Mèo Mướp, Sóc Nâu? Cần trước màn BE1.
2. Giá 149.000đ (lấy từ bản Stitch) là mua một lần hay theo thời hạn? Cần trước màn TK3.
3. Nhận tiền bằng tài khoản cá nhân, hộ kinh doanh hay công ty? Cần trước khi chọn dịch vụ thanh toán.
4. Trò nào cho chơi thử miễn phí ở bản học kì 1? Đề xuất: đặt tính có nhớ, nhiều hơn ít hơn, xem lịch.

## 7. Câu lệnh mẫu cho Codex

Giao từng mục một, xong mục này mới sang mục sau. Ví dụ:

> Đọc AGENTS.md và docs/BAN-GIAO.md. Làm Đợt 0: chuyển giao diện sang React, giữ nguyên hình ảnh, dữ liệu và luật chơi. Trước khi sửa, chụp lại các màn để so sánh. Bắt đầu bằng khung ứng dụng, bản đồ và khuôn DOAN_TAU, rồi mới tới 5 khuôn còn lại. Xong thì chạy npm test, npm run choi-thu và npm run build, rồi báo lại kết quả kèm ảnh trước và sau.

Xong Đợt 0 thì tới:

> Đọc AGENTS.md và docs/BAN-GIAO.md. Làm kĩ năng T2_TRU_CO_NHO_100 trong Nhóm A của game ôn học kì 1, chơi được cả 3 chế độ, bằng cách mở rộng khuôn DAT_TINH_DOC. Thêm kiểm thử cho bộ sinh số, chạy npm test, npm run choi-thu và npm run build, rồi báo lại kèm ảnh.

> Đọc AGENTS.md và docs/BAN-GIAO.md. Làm màn PH1 và PH2 của Đợt 2. Chưa làm PH3, PH4. Có kiểm thử cho hàm tính đèn giao thông, chạy npm test và npm run build, chụp màn hình cỡ điện thoại và iPad rồi báo lại.

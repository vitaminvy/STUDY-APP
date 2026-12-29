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
| PH1 | Cổng phụ huynh                 | Hỏi phép tính người lớn (16 × 3) hoặc PIN 4 số; lần đầu cho đặt PIN     | 1   |
| PH2 | Báo cáo đèn giao thông         | Từng kĩ năng Xanh, Vàng, Đỏ, câu hay sai, nút "Giao bé ôn phần Đỏ ngay" | 1   |
| PH3 | Giao nhiệm vụ                  | Chọn bài và chế độ; bản đồ chỉ mở phần được giao, xong mới mở cửa hàng  | 1   |
| PH4 | Cài đặt cho bé                 | Tự đọc đề, bật tắt đồng hồ, giới hạn 15 hoặc 20 phút, đổi PIN           | 1   |
| BE1 | Tạo và chọn hồ sơ bé           | Tên gọi, chọn nhân vật; nhiều bé trên một máy                           | 1   |
| BE2 | Nhiệm vụ hôm nay và chuỗi ngày | Dải nhỏ trên bản đồ, không cần màn riêng                                | 1   |
| BE3 | Hết giờ chơi                   | Nghé chào tạm biệt, phụ huynh nhập PIN để chơi thêm                     | 1   |
| TK1 | Giới thiệu (trang bán hàng)    | Game làm được gì, nút Chơi thử, giá                                     | 3   |
| TK2 | Đăng ký, đăng nhập phụ huynh   | Email; bé không có tài khoản riêng                                      | 3   |
| TK3 | Mở khóa                        | Quyền lợi, giá, hiện khi bấm vào bài trả phí                            | 3   |
| TK4 | Thanh toán QR                  | Mã VietQR có sẵn số tiền và nội dung, tự báo khi nhận tiền              | 3   |
| TK5 | Tài khoản                      | Gói đang dùng, ngày hết hạn, lịch sử đơn, xóa dữ liệu                   | 3   |
| TK6 | Điều khoản và quyền riêng tư   | Trang chữ                                                               | 3   |
| TT1 | Kiểm tra đầu vào và kết quả    | 5 đến 7 câu, gợi ý bài nên học trước. Có trong bản thiết kế Stitch      | 3   |
| BO1 | Đấu Trường Boss                | 10 câu trộn đủ 6 vùng                                                   | 4   |

## 2. Thứ tự làm

**Đợt 0. Chuyển giao diện sang React.** Làm trước mọi màn mới, để không phải viết hai lần. Chỉ đổi cách viết, chưa đổi hình ảnh hay thêm tính năng. Chi tiết ở mục 4.

**Đợt 1. Góc phụ huynh và hồ sơ bé, chưa cần máy chủ.** Lưu trên máy bằng `core/store.js`. Đây là phần để bán hàng, và làm trước thì biết rõ cần lưu gì trước khi dựng máy chủ.

**Đợt 2. Đủ nội dung Bài 37 đến 54.** Còn 21 kĩ năng:

| Đảo                 | Kĩ năng còn thiếu                                                                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Nhân Chia (9)       | `T2_NHAN_Y_NGHIA`, `T2_LOI_VAN_NHAN`, `T2_THUA_SO_TICH`, `T2_CHIA_Y_NGHIA`, `T2_LOI_VAN_CHIA`, `T2_SO_BI_CHIA_THUONG`, `T2_BANG_CHIA_2`, `T2_BANG_CHIA_5`, `T2_NHAN_CHIA_HON_HOP`                      |
| Hình Khối (3)       | `T2_NHAN_DANG_KHOI`, `T2_GHEP_XEP_KHOI`, `T2_QUY_LUAT_HINH`                                                                                                                                            |
| Vương Quốc 1000 (9) | `T2_TRAM_CHUC_DON_VI`, `T2_SO_TRON_TRAM_CHUC`, `T2_SO_SANH_TRON_TRAM_CHUC`, `T2_LIEN_TRUOC_LIEN_SAU`, `T2_DOC_VIET_SO_1000`, `T2_LAP_SO`, `T2_TACH_TONG_1000`, `T2_SO_SANH_1000`, `T2_SAP_XEP_SO_1000` |

Làm trước `T2_NHAN_Y_NGHIA` (Bài 37) và `T2_NHAN_DANG_KHOI` (Bài 46), vì cùng với Bài 39 đây là 3 bài chơi thử miễn phí. Khuôn cần thêm: `TRAC_NGHIEM`, `NOI_CAP`, `DIEN_DAU`, `TIA_SO`, `TO_MAU`, `XEP_THU_TU`.

Kiểm tra lại một điểm đang có: bảng nhân khi Ôn chỉ tới 5 toa tàu, còn Kiểm tra hỏi tới × 10. Nên cho Ôn hỏi đủ tới × 10.

**Đợt 3. Tài khoản, thanh toán, đưa lên mạng.** Khách vẫn chơi thử không cần đăng nhập. Đăng ký xong thì chuyển tiến độ trên máy lên tài khoản.

**Đợt 4. Bài 55 đến 75 và Đấu Trường Boss.** Sau đó mới tới phần cho giáo viên, trung tâm.

## 3. Công nghệ (đề xuất)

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

## 4. Ghi chú kĩ thuật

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

## 5. Chủ dự án cần chốt

1. Nhân vật chính: chỉ Nghé Con, hay cho bé chọn Sư Tử, Mèo Mướp, Sóc Nâu? Cần trước màn BE1.
2. Giá 149.000đ (lấy từ bản Stitch) là mua một lần hay theo thời hạn? Cần trước màn TK3.
3. Nhận tiền bằng tài khoản cá nhân, hộ kinh doanh hay công ty? Cần trước khi chọn dịch vụ thanh toán.

## 6. Câu lệnh mẫu cho Codex

Giao từng mục một, xong mục này mới sang mục sau. Ví dụ:

> Đọc AGENTS.md và docs/BAN-GIAO.md. Làm Đợt 0: chuyển giao diện sang React, giữ nguyên hình ảnh, dữ liệu và luật chơi. Trước khi sửa, chụp lại các màn để so sánh. Bắt đầu bằng khung ứng dụng, bản đồ và khuôn DOAN_TAU, rồi mới tới 5 khuôn còn lại. Xong thì chạy npm test, npm run choi-thu và npm run build, rồi báo lại kết quả kèm ảnh trước và sau.

Xong Đợt 0 thì tới:

> Đọc AGENTS.md và docs/BAN-GIAO.md. Làm màn PH1 và PH2 của Đợt 1. Chưa làm PH3, PH4. Có kiểm thử cho hàm tính đèn giao thông, chạy npm test và npm run build, chụp màn hình cỡ điện thoại và iPad rồi báo lại.

> Đọc AGENTS.md và docs/BAN-GIAO.md. Thêm kĩ năng T2_BANG_CHIA_2, chơi được cả 3 chế độ. Dùng lại khuôn đang có nếu hợp, nếu không thì nói rõ cần khuôn gì trước khi viết.

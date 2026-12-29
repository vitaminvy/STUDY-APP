# Kế hoạch giao Codex

Cập nhật 29/12/2026. Chỗ ghi **(đề xuất)** là chủ dự án chưa chốt, đổi được.

**Cách dùng:** làm lần lượt từ Phần 1. Mỗi lần dán đúng một câu lệnh trong khung cho Codex, chơi thử thấy ổn rồi mới dán câu tiếp theo.

| Phần | Làm gì                                                          | Cần gì trước                       | Trạng thái |
| ---- | --------------------------------------------------------------- | ---------------------------------- | ---------- |
| 1    | Mọi trò đủ 40 câu khác nhau                                     |                                    | Chưa làm   |
| 2    | Chọn mốc 10, 20, 30, 40 câu                                     | Phần 1                             | Chưa làm   |
| 3    | Trạm nghỉ sau mỗi 10 câu, chơi dở chơi tiếp                     | Phần 2                             | Chưa làm   |
| 4    | Hồ sơ bé (BE1)                                                  | Chốt nhân vật                      | Chưa làm   |
| 5    | Cổng phụ huynh, báo cáo (PH1, PH2)                              | Phần 4                             | Chưa làm   |
| 6    | Giao nhiệm vụ, cài đặt, hết giờ (PH3, PH4, BE3)                 | Phần 5                             | Chưa làm   |
| 7    | Nhiệm vụ hôm nay, chuỗi ngày (BE2)                              | Phần 6                             | Chưa làm   |
| 8    | Trang giới thiệu, kiểm tra đầu vào, màn mở khóa (TK1, TT1, TK3) | Chốt giá, chốt phần miễn phí       | Chưa làm   |
| 9    | Tài khoản phụ huynh (TK2, TK5, TK6)                             | Tạo dự án Supabase                 | Chưa làm   |
| 10   | Thanh toán QR (TK4)                                             | Phần 9, tài khoản payOS hoặc SePay | Chưa làm   |
| 11   | Đưa lên mạng, cài lên iPad                                      | Tài khoản Cloudflare, tên miền     | Chưa làm   |

Các trò Nhóm B xen vào lúc nào cũng được từ sau Phần 2, xem cuối trang.

---

## Phần 1. Mọi trò đủ 40 câu khác nhau

Đã chạy thử bộ sinh câu ở 10, 20, 30, 40 câu cho cả Ôn và Kiểm tra (29/12/2026):

| Trò                         | Kết quả                                                                       | Phải làm                                         |
| --------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------ |
| Đổi dm và cm                | **Chỉ có 10 câu. Chọn từ 20 câu là lỗi, không vào được màn chơi**             | Thêm kiểu câu mới, xem dưới                      |
| Đếm hình                    | Đủ câu, nhưng Ôn chỉ có 5 hình ghép, Kiểm tra có 11, còn lại toàn là hình rời | Thêm hình vào `figures.json` cho đủ 20 hình ghép |
| Bảng nhân 2, bảng nhân 5    | Lặp nhiều (đang ẩn, thuộc học kì 2)                                           | Chưa cần làm                                     |
| 10 trò còn lại của học kì 1 | Đủ 40 câu, không lặp                                                          | Không phải sửa                                   |

**Đổi dm và cm, thêm các kiểu câu:** số có cả hai đơn vị (`1 dm 5 cm = ? cm`), so sánh (`2 dm` và `15 cm`, chọn cái dài hơn), cộng trừ kèm đơn vị (`3 dm + 4 dm = ? dm`). Cây cầu `CAU_THUOC` chỉ vẽ được tối đa 5 dm, nên kiểu mới dùng khuôn `TRAC_NGHIEM` và thêm tranh thước vào `art/pictures.js`.

**Xong khi:** có kiểm thử chạy mọi kĩ năng học kì 1 ở cả 4 mốc, không lỗi và không lặp câu.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 1 trong KE-HOACH.md: mọi trò học kì 1 sinh đủ 40 câu khác nhau. Sửa trò đổi dm và cm, thêm hình ghép cho trò đếm hình. Thêm kiểm thử cho 4 mốc 10, 20, 30, 40. Chạy npm test, npm run choi-thu cho hai trò vừa sửa, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh chụp cỡ điện thoại và iPad.
```

## Phần 2. Chọn mốc 10, 20, 30, 40 câu

**Mốc dùng cho chế độ nào (đề xuất):**

| Chế độ   | Số câu               | Thời gian           | Xu                   |
| -------- | -------------------- | ------------------- | -------------------- |
| Học      | Giữ 3 câu có lời dạy | Không tính giờ      | Giữ 10 xu            |
| Ôn       | 10, 20, 30, 40       | Không tính giờ      | 20 xu cho mỗi 10 câu |
| Kiểm tra | 10, 20, 30, 40       | 15, 25, 35, 45 phút | 50 xu cho mỗi 10 câu |
| Boss     | Giữ 10 câu           | Giữ 15 phút         | Giữ 100 xu           |

Ôn hiện có 5 câu, sau phần này ít nhất là 10.

**Trên màn hình:** trong bảng chọn chế độ (`ModeSheet` ở `MapScreen.jsx`), thêm một hàng 4 nút tròn to `10 20 30 40` có chữ "Mấy câu?", nằm giữa hàng chọn kĩ năng và 3 thẻ chế độ. Nút đang chọn thì đậm màu. Nhớ mốc bé chọn lần trước, lần đầu là 10. Đảo Boss không hiện hàng này.

**Khóa mốc cho bản miễn phí (chủ dự án đã chốt: miễn phí 10 và 20, khóa 30 và 40). Làm sẵn nhưng để mở hết:**

- `modes.json`: thêm `counts`, số phút theo mốc, xu cho mỗi 10 câu.
- `config.json`: thêm `"free_counts": null`. `null` là mở hết như bây giờ. Sau này đổi thành `[10, 20]` là khóa 30 và 40.
- Hàm thuần `canPlay(count, { freeCounts, unlocked })` trong `src/engine/access.js`, có kiểm thử. Mọi chỗ hỏi quyền đều gọi hàm này.
- Mốc bị khóa vẫn hiện, có hình ổ khóa. Chạm vào thì Nghé nói "Nhờ bố mẹ mở nhé!", không vào chơi.

**Lưu ý:**

- Thanh máu Boss đang vẽ mỗi câu một vạch, 40 vạch sẽ quá nhỏ trên điện thoại. Vẽ tối đa 10 vạch, máu tụt theo phần trăm.
- `saveResult` ghi thêm số câu của lượt chơi.
- `npm run choi-thu` chạy mọi trò ở mốc 10, và chỉ một trò ở mốc 40, để không quá lâu.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 2 trong KE-HOACH.md: cho chọn 10, 20, 30, 40 câu ở chế độ Ôn và Kiểm tra. Mở hết các mốc, nhưng làm sẵn free_counts và canPlay để sau này khóa. Có kiểm thử cho canPlay ở cả hai trường hợp mở hết và chỉ mở 10, 20. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh bảng chọn cỡ điện thoại và iPad, cả lúc mở hết và lúc có khóa.
```

## Phần 3. Trạm nghỉ và chơi tiếp (đề xuất)

40 câu là dài với bé ngại học, nên chia thành chặng 10 câu.

- **Trạm nghỉ (chỉ khi Ôn):** cứ hết 10 câu thì sửa ngay các câu sai của chặng đó (vòng Phục thù), rồi hiện màn nhỏ: Nghé vẫy tay, "Xong 10 câu rồi!", số xu của chặng, hai nút **Chơi tiếp** và **Nghỉ chút**. Không để dồn câu sai tới cuối.
- **Nghỉ chút:** lưu lượt đang chơi, về bản đồ. Đảo đó có nhãn "Chơi tiếp". Chạm vào thì hỏi chơi tiếp hay chơi lượt mới.
- **Xu** cộng theo từng chặng đã xong, nên nghỉ giữa chừng không mất xu. Rương cuối lượt không cộng lại phần đã trả.
- **Kiểm tra** không có trạm nghỉ vì đang tính giờ. Bấm thoát giữa chừng thì hỏi lại một lần: "Bỏ bài này nhé?".
- Lưu lượt dở trong `core/store.js`: danh sách câu, đang ở câu mấy, câu sai, số đúng. Luật chia chặng nằm trong `engine/session.js`, có kiểm thử.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 3 trong KE-HOACH.md: trạm nghỉ sau mỗi 10 câu khi Ôn, và lưu lượt chơi dở để chơi tiếp. Kiểm thử: nghỉ ở câu 10 rồi tải lại trang vẫn chơi tiếp đúng câu 11, xu không bị cộng hai lần. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh.
```

## Phần 4. Hồ sơ bé (BE1)

- **Màn "Ai chơi đây?"** hiện khi mở game nếu có từ 2 bé: mỗi bé một thẻ tròn lớn có nhân vật và tên, thêm thẻ dấu cộng. Có một bé thì vào thẳng bản đồ.
- **Màn tạo hồ sơ:** ô "Con tên gì?" (tên gọi ở nhà, tối đa 12 chữ), hàng chọn nhân vật, nút "Bắt đầu". Không hỏi họ tên đầy đủ, trường, ngày sinh, ảnh.
- Tối đa 3 bé trên một máy (đề xuất). Đổi bé bằng nút nhân vật ở góc bản đồ.
- **Dữ liệu:** giữ khóa `toan-2:v1`. Đổi bên trong thành `{ active, children: [...] }`, mỗi bé có riêng `coins`, `owned`, `wear`, `character`, `results`, `history` và lượt chơi dở. Mở game lần đầu sau khi cập nhật thì dữ liệu cũ thành hồ sơ đầu tiên, đủ xu và đồ đã mua.
- `history` giữ 100 lượt gần nhất: `{ skill_id, mode, count, right, total, wrong, at }`. Báo cáo ở Phần 5 cần cái này.
- Chưa chốt nhân vật thì chỉ để Nghé Con, hàng chọn tự hiện khi có thêm nhân vật trong `art/characters/index.js`.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 4 trong KE-HOACH.md: tạo, chọn và đổi hồ sơ bé, thêm history. Kiểm thử việc chuyển dữ liệu cũ: xu, đồ đã mua và kết quả phải còn nguyên. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh cỡ điện thoại và iPad.
```

## Phần 5. Cổng phụ huynh và báo cáo (PH1, PH2)

**PH1. Cổng phụ huynh.** Nút "Bố mẹ" nhỏ ở góc bản đồ. Lần đầu hỏi một phép nhân người lớn (ví dụ 16 × 3) rồi cho đặt PIN 4 số. Lần sau nhập PIN. Quên PIN thì làm phép nhân để đặt lại. PIN chỉ để bé không bấm nhầm, không phải bảo mật.

**PH2. Báo cáo.** Đọc trong 10 giây là hiểu, từ trên xuống:

1. Một câu tóm tắt: "Tuần này Bông chơi 4 ngày, làm 80 câu, đúng 72 câu".
2. Thẻ "Cần ôn ngay": tối đa 3 kĩ năng đỏ, mỗi kĩ năng có một câu hay sai và nút "Cho bé ôn ngay" (vào thẳng chế độ Ôn, 10 câu).
3. Danh sách mọi kĩ năng theo đảo, mỗi dòng có đèn màu kèm chữ (Vững, Khá, Cần ôn, Chưa đủ dữ liệu), để người mù màu vẫn đọc được.

**Cách tính đèn (đề xuất):** gộp các lượt Ôn, Kiểm tra, Boss gần nhất cho tới khi đủ 20 câu. Dưới 5 câu: xám. Từ 85% đúng ngay lần đầu: xanh. Từ 60% đến dưới 85%: vàng. Dưới 60%: đỏ. Không tính lượt Học. Viết thành hàm thuần trong `src/engine/report.js`.

Kiểu dáng: nền sáng, thẻ gọn, ít hoạt hình, cùng font và bảng màu với game.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 5 trong KE-HOACH.md: cổng phụ huynh và báo cáo đèn. Hàm tính đèn là hàm thuần, có kiểm thử ở các mốc 5 câu, 60%, 85%. Làm cả màn trống khi bé chưa chơi gì. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh cỡ điện thoại và iPad.
```

## Phần 6. Giao nhiệm vụ, cài đặt, hết giờ (PH3, PH4, BE3)

- **PH3. Giao nhiệm vụ:** phụ huynh chọn tối đa 3 việc, mỗi việc gồm kĩ năng, chế độ, số câu. Nút "Lấy theo báo cáo" tự điền các kĩ năng đỏ. Khi có nhiệm vụ, bản đồ làm nổi đảo được giao, các đảo khác mờ và cửa hàng khóa cho tới khi xong. Phụ huynh hủy được bất cứ lúc nào.
- **PH4. Cài đặt cho bé:** tự đọc đề (bật, tắt), hiện đồng hồ khi Kiểm tra (tắt thì vẫn không giới hạn giờ), thời gian chơi mỗi ngày (không giới hạn, 15, 20, 30 phút), đổi PIN, xóa hồ sơ bé (hỏi lại một lần).
- **BE3. Hết giờ chơi:** đợi bé làm xong câu đang làm, lưu lượt dở, rồi hiện Nghé đi ngủ và chữ "Mai mình chơi tiếp nhé!". Nút nhỏ "Bố mẹ" để nhập PIN và cho thêm 10 phút. Sang ngày mới tính lại từ đầu.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 6 trong KE-HOACH.md: giao nhiệm vụ, cài đặt cho bé, màn hết giờ. Kiểm thử: hết giờ không làm mất lượt đang chơi, sang ngày mới thì tính lại giờ, xong nhiệm vụ thì cửa hàng mở lại. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh.
```

## Phần 7. Nhiệm vụ hôm nay và chuỗi ngày (BE2)

- Dải nhỏ trên bản đồ: hình ngọn lửa và số ngày liền, bên cạnh là 3 ô nhiệm vụ. Không làm màn riêng.
- Phụ huynh có giao việc thì hiện việc đó. Không giao thì game tự chọn 1 việc: 10 câu của kĩ năng đang yếu nhất, hoặc kĩ năng chưa chơi.
- Chơi xong ít nhất 10 câu trong ngày thì chuỗi tăng 1. Xong nhiệm vụ thưởng 30 xu, một lần mỗi ngày.
- Nghỉ một ngày thì chuỗi tạm dừng, không về 0. Nghỉ từ 2 ngày liền thì bắt đầu lại, Nghé nói "Mình bắt đầu chuỗi mới nhé!". Không dùng lời trách bé.
- Ngày tính theo giờ trên máy. Hàm tính chuỗi là hàm thuần trong `src/engine/streak.js`.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 7 trong KE-HOACH.md: dải nhiệm vụ hôm nay và chuỗi ngày trên bản đồ. Kiểm thử hàm tính chuỗi: chơi hai lần một ngày, nghỉ một ngày, nghỉ hai ngày, qua tháng mới. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh.
```

## Phần 8. Trang giới thiệu, kiểm tra đầu vào, màn mở khóa (TK1, TT1, TK3)

Thêm React Router: `/` giới thiệu, `/choi` game, `/phu-huynh`, `/mo-khoa`, `/dieu-khoan`. Bản một file (`npm run build:mot-file`) dùng địa chỉ kiểu `#/choi`.

- **TK1. Giới thiệu:** một câu nói rõ game làm được gì, nút lớn "Chơi thử miễn phí" vào thẳng game, 3 hình chụp thật từ game, phần báo cáo cho bố mẹ, giá, câu hỏi thường gặp. Không bịa lời khen, số người dùng hay chứng nhận.
- **TT1. Kiểm tra đầu vào:** 7 câu dễ dần khó từ 7 kĩ năng, không đồng hồ, không gọi là "kiểm tra" với bé mà là "Chơi thử xem nào". Kết quả nói với bố mẹ nên bắt đầu ở đảo nào. Dùng lại cách trộn câu của trận Boss (`data/exams.json`).
- **TK3. Mở khóa:** chỉ vào được sau cổng phụ huynh. So sánh bản miễn phí và bản đầy đủ thành hai cột, giá, nút "Mở khóa". Khi chưa có Phần 10 thì nút hiện "Sắp có".
- Bé chạm mốc bị khóa thì chỉ thấy "Nhờ bố mẹ mở nhé!", không thấy giá.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 8 trong KE-HOACH.md: React Router, trang giới thiệu, lượt chơi thử đầu vào, màn mở khóa. Chưa làm đăng nhập và thanh toán. Giá và phần miễn phí lấy theo mục "Chủ dự án cần chốt"; mục nào chưa chốt thì để trong config.json và báo lại cho tôi. Chạy npm test, npm run choi-thu, npm run build, npm run build:mot-file, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh.
```

## Phần 9. Tài khoản phụ huynh (TK2, TK5, TK6)

**Bạn làm trước:** tạo dự án Supabase, đưa Codex địa chỉ dự án và khóa công khai (publishable hoặc anon). Đừng dán khóa bí mật (secret hoặc service_role) vào chat hay vào code.

- **TK2. Đăng ký, đăng nhập:** email và mật khẩu, quên mật khẩu, ô đồng ý điều khoản. Vẫn chơi thử được mà không cần tài khoản. Bé không có tài khoản riêng.
- Đăng nhập lần đầu thì chuyển hồ sơ trên máy lên tài khoản. Nếu tài khoản đã có hồ sơ thì hỏi giữ bản nào hay giữ cả hai, không tự ghi đè.
- Mất mạng vẫn chơi được, có mạng lại thì gửi lên. Mỗi lượt chơi có mã riêng để gửi lại không bị tính hai lần.
- **TK5. Tài khoản:** gói đang dùng, ngày hết hạn, lịch sử đơn, đăng xuất, tải dữ liệu, xóa tài khoản và toàn bộ dữ liệu của bé.
- **TK6. Điều khoản và quyền riêng tư:** Codex viết bản nháp, bạn nhờ người hiểu luật xem lại trước khi bán.
- Bảng dữ liệu và quy tắc phân quyền: xem mục 5 của `BAN-GIAO.md`.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 9 trong KE-HOACH.md: tài khoản phụ huynh bằng Supabase. Viết các bảng và quyền thành file migration trong repo. Bật RLS cho mọi bảng, và kiểm thử rằng phụ huynh A không đọc được dữ liệu của phụ huynh B. Phụ huynh không tự ghi được bảng orders và entitlements. Không đưa khóa bí mật vào code hay biến VITE_. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại, ghi rõ tôi phải bấm gì trong Supabase.
```

## Phần 10. Thanh toán QR (TK4)

**Bạn làm trước:** chọn payOS hoặc SePay, đăng ký, và tự nhập khóa bí mật vào phần Secrets của Supabase.

- **TK4:** mã VietQR có sẵn số tiền và nội dung chuyển khoản, đồng hồ đếm ngược, nút sao chép nội dung, dòng "Đang chờ tiền về". Tiền tới thì tự sang màn "Đã mở khóa".
- Số tiền do máy chủ quyết định. Chỉ mở khóa khi máy chủ nhận webhook có chữ ký đúng, đúng đơn, đủ tiền. Webhook tới hai lần không được cộng thời hạn hai lần.
- Chuyển thiếu, sai nội dung, hoặc quá hạn: hiện cách liên hệ, và ghi lại để bạn xử lí tay.
- `canPlay` lấy quyền từ bảng `entitlements`. Đổi `free_counts` thành `[10, 20]` là bước cuối cùng, chỉ làm khi bạn nói "bật khóa".

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 10 trong KE-HOACH.md: thanh toán VietQR qua [payOS hoặc SePay]. Đọc tài liệu mới nhất của dịch vụ đó trước khi viết. Kiểm thử webhook: chữ ký sai, thiếu tiền, gửi hai lần, đơn quá hạn. Chỉ dùng môi trường thử, chưa bật khóa mốc 30 và 40. Chạy npm test, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại các bước tôi phải tự làm.
```

## Phần 11. Đưa lên mạng, cài lên iPad

- Cloudflare Pages lấy code từ repo, có bản xem thử cho mỗi thay đổi.
- `vite-plugin-pwa`: biểu tượng Nghé, thêm được vào màn hình chính, chơi được khi mất mạng.
- Khi có bản mới thì đợi bé chơi xong lượt rồi mới cập nhật.
- Danh sách phải thử trước khi bán: đăng ký, trả tiền thật một đơn nhỏ, hoàn tiền, xóa dữ liệu, giọng đọc trên iPhone, iPad, Android.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 11 trong KE-HOACH.md: chuẩn bị đưa lên Cloudflare Pages và cài được như ứng dụng. Chưa tự đưa lên mạng, hãy viết các bước để tôi bấm. Kiểm tra chơi được khi mất mạng. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại.
```

---

## Xen kẽ: các trò Nhóm B

Danh sách ở mục 3 của `BAN-GIAO.md`. Mỗi lần giao một trò, đổi mã trong câu lệnh. Thứ tự: `T2_LOI_VAN_THEM_BOT`, `T2_LIEN_TRUOC_LIEN_SAU`, `T2_DUONG_GAP_KHUC`, `T2_THANH_PHAN_CONG_TRU`, `T2_TIM_SO_HANG`, `T2_CONG_QUA_10_20`, `T2_TRU_QUA_10_20`.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm kĩ năng T2_LOI_VAN_THEM_BOT trong Nhóm B, theo khuôn ghi ở mục 3 của BAN-GIAO.md. Chơi được cả 3 chế độ, sinh đủ 40 câu khác nhau, có mẹo và lời đọc. Thêm kiểm thử cho bộ sinh câu và cách chơi trong tests/choi-thu.mjs. Chạy npm test, npm run choi-thu cho trò này, npm run build, npm run format, rồi báo lại kèm ảnh cỡ điện thoại và iPad.
```

## Chủ dự án cần chốt

1. **Đã chốt 29/12/2026:** miễn phí mốc 10 và 20, mốc 30 và 40 cần mở khóa. Hiện vẫn mở hết.
   **Còn phải chốt trước Phần 8: bản trả phí có thêm gì nữa?** Chỉ khóa mốc 30 và 40 thì chưa đủ để bán: câu tự sinh nên bé chơi mốc 10 ba lần là được 30 câu. Đề xuất trả phí mở thêm trận Boss, chi tiết câu hay sai, giao nhiệm vụ và nhiều hồ sơ bé. Đèn báo cáo thì để miễn phí.
2. **Giá 149.000đ** (lấy từ bản Stitch) là mua một lần hay theo năm? Cần trước Phần 8.
3. **Nhân vật:** chỉ Nghé Con, hay thêm Sư Tử, Mèo Mướp, Sóc Nâu? Cần trước Phần 4, chưa chốt thì làm Nghé Con trước.
4. **Nhận tiền** bằng tài khoản cá nhân, hộ kinh doanh hay công ty? Cần trước Phần 10.

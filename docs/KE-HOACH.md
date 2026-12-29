# Kế hoạch giao Codex

Cập nhật 29/12/2026. Chỗ ghi **(đề xuất)** là chủ dự án chưa chốt, đổi được.

**Khi lập lại kế hoạch sau Phần 2**, xem [ghi chú dành cho Claude](GHI-CHU-PHAN-2.md) về cách chia dạng bài, bộ đề và báo cáo lỗi sai cho phụ huynh.

**Cách dùng:** làm lần lượt từ Phần 1. Mỗi lần dán đúng một câu lệnh trong khung cho Codex, chơi thử thấy ổn rồi mới dán câu tiếp theo.

| Phần | Làm gì                                                          | Cần gì trước                       | Trạng thái |
| ---- | --------------------------------------------------------------- | ---------------------------------- | ---------- |
| 1    | Mọi trò đủ 40 câu khác nhau                                     |                                    | Đã xong    |
| 2    | Bộ đề: mỗi trò 4 đề, mỗi đề 10 câu cố định                      | Phần 1                             | Đã xong    |
| 3    | Chơi liền đề tiếp theo, chơi dở chơi tiếp                       | Phần 2                             | Đã xong    |
| 4    | Hồ sơ bé (BE1)                                                  |                                    | Chưa làm   |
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

**Đã xong.** Cả 11 kĩ năng trên bản đồ học kì 1 sinh đủ 10, 20, 30 và 40 câu khác nhau trong từng lượt Ôn và Kiểm tra. Kiểm thử tự động bao phủ 88 tổ hợp kĩ năng, chế độ và số câu. Phần 2 dùng bộ sinh này để tạo đề cố định.

- **Đổi dm và cm.** Giữ cầu tối đa 5 nhịp khi Học. Ôn và Kiểm tra có thêm ba dạng dùng tranh thước trong `TRAC_NGHIEM` gồm đổi số đo có hai đơn vị, so sánh độ dài và cộng trừ cùng đơn vị.
- **Đếm hình.** Thêm 15 hình ghép và đối chiếu số tam giác, tứ giác với kết quả đếm tay. Lượt 40 câu có 20 câu hình rời và 20 hình ghép khác nhau. Lật hình hoặc đổi loại hình cần đếm vẫn tính là cùng một mẫu.
- **Kiểm tra.** `npm test` đạt 28/28. `npm run choi-thu` đạt 12/12 lượt cho hai trò ở cả ba chế độ trên Chrome cỡ 390 × 780 và 1180 × 820. Build và định dạng mã đều đạt.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 1 trong KE-HOACH.md: mọi trò học kì 1 sinh đủ 40 câu khác nhau. Sửa trò đổi dm và cm, thêm hình ghép cho trò đếm hình. Thêm kiểm thử cho 4 mốc 10, 20, 30, 40. Chạy npm test, npm run choi-thu cho hai trò vừa sửa, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh chụp cỡ điện thoại và iPad.
```

## Phần 2. Bộ đề

**Đã xong.** Có 44 đề cố định cho 11 trò học kì 1. Mỗi trò có 40 câu khác nhau, gồm cả câu soạn sẵn. Chơi lại chỉ đảo thứ tự câu và các lựa chọn. Đề có sao khi đã xong ở ít nhất một chế độ. Điểm cao nhất và xu lần đầu tính riêng cho từng chế độ.

**Đang mở hết** với `free: null`. Đã thử cấu hình 3 đề và 3 trận Boss trong phiên Chrome riêng. Thoát giữa trận không mất lượt. Trận đã kết thúc hoặc hết giờ chỉ tính khi đang giới hạn.

**Quy tắc**

| Chế độ   | Chơi gì                           | Thời gian      | Xu                                    |
| -------- | --------------------------------- | -------------- | ------------------------------------- |
| Học      | 3 câu có lời dạy, như bây giờ     | Không tính giờ | 10 xu                                 |
| Ôn       | Chọn Đề 1, 2, 3 hoặc 4            | Không tính giờ | 20 xu lần đầu xong đề, chơi lại 5 xu  |
| Kiểm tra | Cùng 4 đề đó, tắt mẹo             | 15 phút        | 50 xu lần đầu xong đề, chơi lại 10 xu |
| Boss     | 10 câu trộn, tự sinh mới mỗi trận | 15 phút        | 100 xu                                |

Ôn và Kiểm tra dùng chung đề, nên mỗi trò có đúng 40 câu khác nhau. Đề 1 và 2 lấy độ khó của Ôn, Đề 3 và 4 lấy độ khó của Kiểm tra.

**Trên màn hình:** trong bảng chọn (`ModeSheet` ở `MapScreen.jsx`), giữa hàng kĩ năng và 3 thẻ chế độ, thêm 4 ô: `Đề 1`, `Đề 2`, `Đề 3`, `Đề 4`, dưới mỗi ô ghi nhỏ `câu 1-10`, `câu 11-20`, `câu 21-30`, `câu 31-40`. Đề đã xong có ngôi sao. Mở bảng thì chọn sẵn đề đầu tiên chưa xong. Đảo Boss không có hàng này. Thẻ Học không theo đề, nên ghi "3 câu tập thử".

**Cách làm:**

- Đề nằm trong file, không sinh lúc chơi. Viết `npm run tao-bo-de`: gọi bộ sinh câu, tách 4 đề không trùng, ghi ra `src/data/sets/<skill_id>.json`. Nhờ vậy sau này sửa bộ sinh câu thì đề cũ không đổi.
- Lệnh này giữ nguyên file đã có. Để tạo lại riêng một trò, chạy `npm run tao-bo-de -- --ghi-de <skill_id>`.
- Mỗi câu có mã riêng, ví dụ `T2_XEM_GIO-D2-07`, để sau này báo cáo được câu nào hay sai.
- Câu soạn sẵn trong `static_bank.json` cũng được xếp vào đề.
- Kết quả từng đề lưu qua `core/store.js`: đã xong chưa, điểm cao nhất, ở Ôn và ở Kiểm tra. Xu và kết quả cũ của bé phải còn nguyên.
- Trò của học kì 2 đang ẩn thì chưa tạo đề, vẫn chơi bằng câu tự sinh như cũ.

**Khóa cho bản miễn phí, làm sẵn nhưng để mở hết:**

- `config.json`: thêm `"free": null`. `null` là mở hết, dùng trong lúc chơi thử. Sau này đổi thành `{ "sets": 3, "boss_plays": 3 }`: mỗi trò mở 3 đề (30 câu khác nhau), Boss chơi được 3 trận.
- Số 3 trận Boss là **đề xuất**, đổi trong config là xong. Tính tổng số trận của mỗi bé, đánh xong hoặc hết giờ thì tính 1 trận. Trận đã chơi lúc còn mở hết thì không tính, nên lưu bộ đếm riêng, không lấy từ `results`.
- Hai hàm thuần `canPlaySet(number, access)` và `bossPlaysLeft(used, access)` trong `src/engine/access.js`, có kiểm thử. Mọi chỗ hỏi quyền đều gọi hai hàm này.
- Đề bị khóa vẫn hiện, có hình ổ khóa. Boss còn mấy trận thì ghi trên thẻ. Chạm vào phần bị khóa thì Nghé nói "Nhờ bố mẹ mở nhé!", không vào chơi.

`npm test` kiểm tra đáp án và nội dung khi chơi lại của cả 440 câu. `npm run choi-thu` chạy mọi trò ở Đề 1, riêng Xem giờ chạy đủ 4 đề. Chạy `npm run choi-thu -- bang-chon` để thử riêng bảng chọn và giới hạn Boss ở cả hai kích cỡ. Đặt `ANH_BANG_CHON` thành đường dẫn thư mục để lưu ảnh.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 2 trong KE-HOACH.md: chia mỗi trò học kì 1 thành 4 đề cố định, mỗi đề 10 câu, và cho chọn đề ở chế độ Ôn và Kiểm tra. Kiểm thử: 40 câu của mỗi trò không trùng nhau, chơi lại đề nào thì gặp đúng câu của đề đó, đáp án đúng. Để mở hết, nhưng làm sẵn phần khóa đề và giới hạn trận Boss, có kiểm thử cho cả lúc mở hết và lúc khóa. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh bảng chọn cỡ điện thoại và iPad, cả lúc mở hết và lúc có khóa.
```

## Phần 3. Chơi liền đề tiếp theo, chơi dở chơi tiếp

**Đã xong.** Mỗi trò có thể lưu riêng từng đề Ôn đang dở trên trình duyệt. Nếu một đảo có nhiều bài dở, chạm đảo sẽ gợi ý lượt gần nhất. Bé có thể chọn bài khác mà vẫn giữ tiến độ. Khi đề kế tiếp đã có bài dở, nút ở rương cũng hỏi bé muốn chơi tiếp hay chơi lại.

- **Kiểm thử.** `npm test` kiểm tra khôi phục ở câu 6 cho cả 44 đề, kể cả thứ tự lựa chọn và vòng Phục thù. Chạy `npm run choi-thu -- choi-tiep` để kiểm tra riêng trên Chrome ở hai kích cỡ. Đặt `ANH_CHOI_TIEP` thành đường dẫn thư mục để lưu ảnh trước và sau khi tải lại, bản đồ, hộp thoại, Phục thù và rương.

- **Chơi liền:** mở rương xong thì có nút lớn **Đề tiếp theo**, cạnh nút về bản đồ. Bé muốn chơi 20, 30 hay 40 câu thì cứ bấm tiếp, và sau mỗi 10 câu luôn có chỗ nghỉ. Hết Đề 4 thì nút đổi thành "Đánh Boss" nếu còn lượt. Đề tiếp theo bị khóa thì ẩn nút này.
- **Chơi dở:** thoát giữa chừng khi Ôn thì lưu lại. Đảo đó có nhãn "Chơi tiếp". Chạm vào thì hỏi chơi tiếp hay chơi lại từ đầu.
- **Kiểm tra và Boss** không lưu dở vì đang tính giờ. Bấm thoát thì hỏi lại một lần: "Bỏ bài này nhé?".
- Lưu lượt dở trong `core/store.js`: đề nào, thứ tự câu, đang ở câu mấy, câu sai, số đúng. Phần khôi phục nằm trong `engine/session.js`, có kiểm thử.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 3 trong KE-HOACH.md: nút Đề tiếp theo sau khi mở rương, và lưu đề đang ôn dở để chơi tiếp. Kiểm thử: thoát ở câu 6 rồi tải lại trang vẫn chơi tiếp đúng câu đó, câu sai trước đó vẫn được làm lại, xu không bị cộng hai lần. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh.
```

## Phần 4. Hồ sơ bé (BE1)

- **Màn "Ai chơi đây?"** hiện khi mở game nếu có từ 2 bé: mỗi bé một thẻ tròn lớn có Nghé Con (đeo đồ của bé đó) và tên, thêm thẻ dấu cộng. Có một bé thì vào thẳng bản đồ.
- **Màn tạo hồ sơ:** ô "Con tên gì?" (tên gọi ở nhà, tối đa 12 chữ), nút "Bắt đầu". Không hỏi họ tên đầy đủ, trường, ngày sinh, ảnh.
- Tối đa 3 bé trên một máy (đề xuất). Đổi bé bằng nút hình Nghé ở góc bản đồ.
- **Dữ liệu:** giữ khóa `toan-2:v1`. Đổi bên trong thành `{ active, children: [...] }`, mỗi bé có riêng `coins`, `owned`, `wear`, `character`, `results`, `history`, kết quả từng đề, số trận Boss đã tính và đề đang chơi dở. Mở game lần đầu sau khi cập nhật thì dữ liệu cũ thành hồ sơ đầu tiên, đủ xu và đồ đã mua.
- `history` giữ 100 lượt gần nhất: `{ skill_id, mode, set, right, total, wrong, at }`. Báo cáo ở Phần 5 cần cái này.
- Nhân vật chỉ có Nghé Con (đã chốt), nên không có bước chọn nhân vật. Giữ nguyên trường `character` để sau này thêm được.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 4 trong KE-HOACH.md: tạo, chọn và đổi hồ sơ bé, thêm history. Kiểm thử việc chuyển dữ liệu cũ: xu, đồ đã mua và kết quả phải còn nguyên. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh cỡ điện thoại và iPad.
```

## Phần 5. Cổng phụ huynh và báo cáo (PH1, PH2)

**PH1. Cổng phụ huynh.** Nút "Bố mẹ" nhỏ ở góc bản đồ. Lần đầu hỏi một phép nhân người lớn (ví dụ 16 × 3) rồi cho đặt PIN 4 số. Lần sau nhập PIN. Quên PIN thì làm phép nhân để đặt lại. PIN chỉ để bé không bấm nhầm, không phải bảo mật.

**PH2. Báo cáo.** Đọc trong 10 giây là hiểu, từ trên xuống:

1. Một câu tóm tắt: "Tuần này Bông chơi 4 ngày, làm 80 câu, đúng 72 câu".
2. Thẻ "Cần ôn ngay": tối đa 3 kĩ năng đỏ, mỗi kĩ năng có một câu hay sai và nút "Cho bé ôn ngay" (vào thẳng chế độ Ôn, đề đầu tiên chưa xong hoặc đề có điểm thấp nhất).
3. Danh sách mọi kĩ năng theo đảo, mỗi dòng có đèn màu kèm chữ (Vững, Khá, Cần ôn, Chưa đủ dữ liệu), để người mù màu vẫn đọc được.

**Cách tính đèn (đề xuất):** gộp các lượt Ôn, Kiểm tra, Boss gần nhất cho tới khi đủ 20 câu. Dưới 5 câu: xám. Từ 85% đúng ngay lần đầu: xanh. Từ 60% đến dưới 85%: vàng. Dưới 60%: đỏ. Không tính lượt Học. Viết thành hàm thuần trong `src/engine/report.js`.

Kiểu dáng: nền sáng, thẻ gọn, ít hoạt hình, cùng font và bảng màu với game.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 5 trong KE-HOACH.md: cổng phụ huynh và báo cáo đèn. Hàm tính đèn là hàm thuần, có kiểm thử ở các mốc 5 câu, 60%, 85%. Làm cả màn trống khi bé chưa chơi gì. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh cỡ điện thoại và iPad.
```

## Phần 6. Giao nhiệm vụ, cài đặt, hết giờ (PH3, PH4, BE3)

- **PH3. Giao nhiệm vụ:** phụ huynh chọn tối đa 3 việc, mỗi việc gồm kĩ năng, chế độ và đề số mấy. Nút "Lấy theo báo cáo" tự điền các kĩ năng đỏ. Khi có nhiệm vụ, bản đồ làm nổi đảo được giao, các đảo khác mờ và cửa hàng khóa cho tới khi xong. Phụ huynh hủy được bất cứ lúc nào.
- **PH4. Cài đặt cho bé:** tự đọc đề (bật, tắt), hiện đồng hồ khi Kiểm tra (tắt thì vẫn không giới hạn giờ), thời gian chơi mỗi ngày (không giới hạn, 15, 20, 30 phút), đổi PIN, xóa hồ sơ bé (hỏi lại một lần).
- **BE3. Hết giờ chơi:** đợi bé làm xong câu đang làm, lưu lượt dở, rồi hiện Nghé đi ngủ và chữ "Mai mình chơi tiếp nhé!". Nút nhỏ "Bố mẹ" để nhập PIN và cho thêm 10 phút. Sang ngày mới tính lại từ đầu.

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 6 trong KE-HOACH.md: giao nhiệm vụ, cài đặt cho bé, màn hết giờ. Kiểm thử: hết giờ không làm mất lượt đang chơi, sang ngày mới thì tính lại giờ, xong nhiệm vụ thì cửa hàng mở lại. Chạy npm test, npm run choi-thu, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại kèm ảnh.
```

## Phần 7. Nhiệm vụ hôm nay và chuỗi ngày (BE2)

- Dải nhỏ trên bản đồ: hình ngọn lửa và số ngày liền, bên cạnh là 3 ô nhiệm vụ. Không làm màn riêng.
- Phụ huynh có giao việc thì hiện việc đó. Không giao thì game tự chọn 1 việc: một đề của kĩ năng đang yếu nhất, hoặc kĩ năng chưa chơi.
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
- Bé chạm đề bị khóa hoặc hết lượt Boss thì chỉ thấy "Nhờ bố mẹ mở nhé!", không thấy giá.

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
- `canPlaySet` và `bossPlaysLeft` lấy quyền từ bảng `entitlements`. Có tài khoản rồi thì số trận Boss đã dùng lưu trên máy chủ. Đổi `free` trong config từ `null` thành `{ "sets": 3, "boss_plays": 3 }` là bước cuối cùng, chỉ làm khi bạn nói "bật khóa".

```
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm Phần 10 trong KE-HOACH.md: thanh toán VietQR qua [payOS hoặc SePay]. Đọc tài liệu mới nhất của dịch vụ đó trước khi viết. Kiểm thử webhook: chữ ký sai, thiếu tiền, gửi hai lần, đơn quá hạn. Chỉ dùng môi trường thử, chưa bật khóa đề và giới hạn Boss. Chạy npm test, npm run build, npm run format. Cập nhật trạng thái trong KE-HOACH.md rồi báo lại các bước tôi phải tự làm.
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
Đọc AGENTS.md, docs/BAN-GIAO.md và docs/KE-HOACH.md. Chỉ làm kĩ năng T2_LOI_VAN_THEM_BOT trong Nhóm B, theo khuôn ghi ở mục 3 của BAN-GIAO.md. Chơi được cả 3 chế độ, sinh đủ 40 câu khác nhau và tạo 4 đề bằng npm run tao-bo-de, có mẹo và lời đọc. Thêm kiểm thử cho bộ sinh câu và cách chơi trong tests/choi-thu.mjs. Chạy npm test, npm run choi-thu cho trò này, npm run build, npm run format, rồi báo lại kèm ảnh cỡ điện thoại và iPad.
```

## Đã chốt (29/12/2026)

- Mỗi trò chia thành bộ đề. Bản miễn phí có 30 câu khác nhau mỗi trò.
- Boss bản miễn phí chỉ chơi được một số trận.
- Đang chơi thử thì mở hết.
- Nhân vật: chỉ Nghé Con.

## Chủ dự án cần chốt

1. **Boss miễn phí mấy trận?** Đề xuất 3 trận cho mỗi bé. Không gấp, đổi trong config lúc nào cũng được.
2. **Bản trả phí có gì?** Cần trước Phần 8. Hiện mỗi trò có 4 đề mà miễn phí đã được 3, nên phần trả phí mới hơn 1 đề. Đề xuất trả phí có thêm: Boss không giới hạn, nút "Đề mới" tự sinh 10 câu mới mỗi lần, chi tiết câu hay sai, giao nhiệm vụ. Đèn báo cáo thì để miễn phí.
3. **Giá 149.000đ** (lấy từ bản Stitch) là mua một lần hay theo năm? Cần trước Phần 8.
4. **Nhận tiền** bằng tài khoản cá nhân, hộ kinh doanh hay công ty? Cần trước Phần 10.

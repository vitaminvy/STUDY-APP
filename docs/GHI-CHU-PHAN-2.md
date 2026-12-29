# Ghi chú sau Phần 2 để Claude đề xuất kế hoạch mới

## Mục tiêu của lần lập kế hoạch tới

Đọc [hướng dẫn dự án](../AGENTS.md), [bàn giao](BAN-GIAO.md) và [kế hoạch hiện tại](KE-HOACH.md), rồi đối chiếu với ghi chú này và mã nguồn. **Đề xuất kế hoạch để chủ dự án xem trước.** Ở bước lập kế hoạch, chưa sửa game, tạo lại đề hay thay thế kế hoạch hiện tại.

**Hiện trạng sau Phần 2.** Có 11 trò học kì 1. Mỗi trò có 3 câu Học và 4 đề cố định dùng chung cho Ôn tập và Kiểm tra, mỗi đề 10 câu. Boss sinh câu mới mỗi trận. Các mục chưa đánh dấu bên dưới là ý tưởng và yêu cầu cho lần phát triển tiếp theo.

### Mong muốn của chủ dự án

- Bé bấm Học rồi chọn từng dạng để luyện. Khi Ôn tập, mỗi đề bao phủ đủ các dạng của trò và có thể bổ sung thêm đề.
- Phụ huynh xem được các dạng bé làm sai trong cả Học, Ôn tập, Kiểm tra và Boss. Bấm vào nhãn để xem đúng câu bé đã gặp, câu trả lời và cách sửa.
- Theo dõi tiến bộ khi Học riêng với đánh giá năng lực. Giữ lại lần trả lời đầu tiên và ghi nhận khi bé sửa đúng.

### Những điểm cần đưa vào kế hoạch mới

1. **Đối chiếu với kế hoạch cũ.** Nêu rõ phần nào giữ, phần nào cần sửa hoặc đổi thứ tự, nhất là Phần 3 về chuyển đề và chơi tiếp, Phần 4 về lịch sử từng bé và Phần 5 về báo cáo.
2. **Kiểm tra tính khả thi trên 11 trò.** Liệt kê các dạng bài và cách nhận diện từng dạng. Kiểm tra đề hiện có đã phủ đủ dạng chưa, kho câu có đủ để tách đề Kiểm tra hay không và cách giữ tiến độ cũ khi thay đổi bộ đề.
3. **Chia việc thành các phần có thể giao riêng.** Với mỗi phần, ghi mục tiêu, việc cần làm trước, dữ liệu cần lưu, tiêu chí hoàn thành và cách kiểm thử. Nêu rõ dữ liệu nào phải thu thập từ màn chơi để sau này phụ huynh xem lại được.
4. **Tách đề xuất khỏi quyết định đã chốt.** Đưa ra phương án khuyến nghị và những câu hỏi cần chủ dự án quyết định. Việc tách đề Kiểm tra, số lượng 6 đề Ôn và 3 đề Kiểm tra, số câu Học mỗi dạng, tiêu chí gắn nhãn và hạn mức 3 trận Boss đều cần xem xét. Các ví dụ bên dưới dùng để minh họa.

**Bản chơi thử đang mở hết** với `"free": null` trong [config.json](../src/data/config.json). Cấu hình 3 đề và 3 trận Boss chỉ dùng để kiểm thử. Giữ mở hết cho đến khi chủ dự án yêu cầu bật khóa.

## Thiết kế lại Học và Ôn tập

- [ ] **Học → Chọn dạng bài → Xem hướng dẫn → Tập riêng dạng đã chọn.** Sau khi bé bấm Học, hiện các dạng bài của trò đó. Mỗi dạng có hướng dẫn và câu tập riêng. Cách học hiện tại chỉ có 3 câu cho cả trò, bé có thể chưa kịp hiểu một dạng đã phải chuyển sang dạng khác. Số câu mỗi dạng chưa chốt.

  - Ví dụ, trò **Xem giờ** có thể chia thành đọc giờ đúng, đọc giờ hơn 15 phút, đọc giờ rưỡi, chỉnh kim theo giờ cho trước và đổi giữa hai cách gọi giờ (như 4 giờ chiều và 16 giờ).
  - Trò **Đổi dm và cm** có thể chia thành đổi dm sang cm, đổi cm sang dm, đổi số đo có cả dm và cm, so sánh độ dài và cộng trừ số đo cùng đơn vị.

- [ ] **Ôn tập → Chọn đề → Làm bài tổng hợp.** Mỗi đề Ôn cần có đủ các dạng bài của trò, kể cả khi bé chỉ học riêng một dạng trước đó. Ví dụ, nếu Xem giờ có 5 dạng và mỗi đề có 10 câu thì có thể chia 2 câu mỗi dạng.
- [ ] **Cho phép bổ sung thêm đề.** Mỗi trò hiện có 4 đề. Bé có thể luyện thêm cùng các dạng bài với câu hỏi mới ở những đề tiếp theo. Giữ nguyên nội dung và tiến độ của các đề cũ khi thêm đề mới. Số đề mỗi trò chưa chốt.
- [ ] **Kiểm thử từng đề Ôn.** Đối chiếu các dạng trong từng đề với danh sách dạng ở màn Học. Nếu một đề thiếu dạng, báo rõ tên trò, số đề và dạng còn thiếu.

## Kiểm tra từng trò (đề xuất cho lần sửa sau)

Hiện Ôn tập và Kiểm tra dùng chung 4 đề. Hướng chỉnh sửa là giữ cùng các dạng bài nhưng dùng câu hỏi riêng để đánh giá bé có vận dụng được cách làm khi gặp dữ kiện mới hay không.

- [ ] **Kiểm tra → Chọn đề → Làm bài → Xem kết quả.** Mỗi đề bao phủ đủ các dạng của một trò. Ví dụ, với dạng đổi dm sang cm, đề Ôn hỏi “3 dm = ? cm”, đề Kiểm tra hỏi “7 dm = ? cm”.
- [ ] **Tách hai bộ đề.** Đề xuất mỗi trò có 6 đề Ôn và 3 đề Kiểm tra, mỗi đề 10 câu. Số đề và cách chia quyền miễn phí cho từng chế độ vẫn cần chốt.
- [ ] **Giữ thời gian 15 phút và thang điểm 10.** Bé được nghe đọc đề, tắt mẹo trong lúc làm bài. Mỗi câu trả lời một lần. Chỉ cho luyện lại câu sai sau khi nộp bài hoặc hết giờ.
- [ ] **Hiện tổng điểm và số câu đúng theo từng dạng.** Ví dụ, bé đạt 7/10 ở trò Đổi dm và cm. Bé làm đúng 2/2 câu đổi dm sang cm, 2/2 câu đổi cm sang dm, 1/2 câu đổi hỗn hợp, 0/2 câu so sánh và 2/2 câu tính toán.
- [ ] **Thêm nút “Ôn lại dạng bài chưa vững”.** Với kết quả trên, cho bé luyện lại phần so sánh và đổi hỗn hợp. Giữ nguyên điểm của lượt Kiểm tra đã nộp.
- [ ] **Kiểm thử khi tách đề.** Đối chiếu nội dung để phát hiện câu trùng giữa Ôn và Kiểm tra, kể cả khi đổi mã câu hoặc đảo đáp án. Kiểm tra từng đề có đủ dạng, điểm từng dạng cộng lại đúng tổng điểm và nút ôn lại mở đúng phần bé cần luyện.

**Lộ trình dự kiến** là Học từng dạng → Ôn tập tổng hợp một trò → Kiểm tra một trò → Đánh Boss tổng hợp nhiều kĩ năng trong học kì.

## Góc phụ huynh – Bấm vào nhãn để xem câu sai (đề xuất cho Phần 5)

### Quá trình Học

**Góc phụ huynh → Quá trình học → Chọn trò → Bấm vào nhãn dạng bài để xem chi tiết.**

- [ ] **Lưu lỗi sai khi Học để theo dõi tiến bộ.** Khi lưu lịch sử ở Phần 4, ghi lại từng lượt Học theo bé, trò và dạng bài. Loại các lượt Học khỏi phép tính tỉ lệ đúng và mức đánh giá năng lực. Phần đánh giá năng lực chỉ dùng Ôn tập, Kiểm tra và Boss.
- [ ] **Hiện cả dạng đã học và chưa học.** Các nhãn dự kiến gồm “Chưa học”, “Tự làm được”, “Cần gợi ý” và “Cần luyện thêm”. Cần chốt tiêu chí gắn nhãn dựa trên nhiều lượt, tránh kết luận từ một lần sai.
- [ ] **Cho phụ huynh xem từng câu bé làm sai.** Khi bấm vào nhãn, phụ huynh xem được đề gốc, hình minh họa, câu trả lời đầu tiên, đáp án đúng và việc bé đã sửa được hay chưa. Ghi riêng lần bé chủ động bấm xem mẹo và lần game tự hướng dẫn để tránh tính nhầm số lần bé cần trợ giúp.
- [ ] **Ghi nhận tiến bộ theo từng dạng.** So sánh các lượt theo thời gian, kể cả khi bé chuyển sang Ôn tập hoặc Kiểm tra. Ví dụ, “Khi học đọc giờ rưỡi, con đã bấm xem mẹo 3 lần. Ở lượt ôn gần nhất, con tự làm đúng 5/5 câu.”
- [ ] **Kiểm thử báo cáo Học.** Khi bé mới chỉ học, phụ huynh vẫn xem được câu sai và phần đánh giá năng lực hiện “Chưa đủ dữ liệu”. Khi bé tự làm đúng 5/5 câu cùng dạng ở lần ôn sau, báo cáo giữ lịch sử Học, ghi nhận tiến bộ và chỉ tính 5 câu Ôn vào đánh giá.

### Ôn tập, Kiểm tra và Boss

**Góc phụ huynh → Chọn lượt Ôn tập, Kiểm tra hoặc trận Boss → Chọn nhãn dạng bài → Xem từng câu sai.**

- [ ] **Lưu và báo cáo các dạng bé làm sai ở cả Ôn tập, Kiểm tra và Boss.** Ghi rõ chế độ, tên trò, số đề hoặc mã trận và thời điểm của từng lượt. Phụ huynh có thể bấm vào nhãn để xem câu sai ngay cả khi bé mới chỉ Ôn tập.
- [ ] **Khi đánh Boss, nhóm câu sai theo kĩ năng và dạng bài trong từng trận.** Ví dụ, bấm nhãn “Xem giờ · Đọc giờ rưỡi” để xem các câu bé làm sai thuộc dạng đó trong trận đã chọn. Vì Boss sinh câu mới mỗi trận, cần lưu đề gốc, hình minh họa nếu có, câu trả lời của bé và đáp án đúng để xem lại. Lưu báo cáo cả khi mở hết và khi giới hạn lượt Boss.
- [ ] **Khi Ôn tập, giữ lại lần trả lời đầu tiên.** Nếu bé trả lời sai rồi sửa đúng sau khi xem mẹo hoặc ở vòng Phục thù, vẫn giữ câu đó trong nhãn của dạng tương ứng và ghi thêm “Đã sửa đúng”. Mỗi câu chỉ tính sai một lần trong mỗi lượt.

Ví dụ, bé làm Đề 2 của trò Đổi dm và cm được **7/10 điểm**. Dưới tổng điểm, phụ huynh thấy hai nhãn có thể bấm, **[So sánh độ dài · sai 2/2]** và **[Đổi số đo hỗn hợp · sai 1/2]**. Bấm nhãn đầu sẽ mở đúng hai câu so sánh bé làm sai. Bấm nhãn thứ hai sẽ chuyển sang câu đổi số đo hỗn hợp.

- [ ] **Tạo nhãn theo bài làm thực tế.** Mỗi dạng có câu sai hiện một nhãn. Ghi số câu sai trên tổng số câu của dạng đó trong đề. Dạng làm đúng hết không cần nhãn. Nếu bé làm đúng cả đề, hiện “Con làm đúng tất cả các câu”. Câu chưa trả lời khi hết giờ ghi riêng là “Chưa làm”.
- [ ] **Cho phụ huynh xem lại từng câu.** Hiện đề gốc kèm hình nếu có, câu trả lời của bé, đáp án đúng và cách làm ngắn gọn. Ví dụ, với “3 dm 5 cm = ? cm”, bé trả lời 8 cm. Đáp án là 35 cm vì 3 dm bằng 30 cm, cộng thêm 5 cm được 35 cm.
- [ ] **Cho bé ôn riêng dạng đang xem.** Đặt nút “Cho bé ôn dạng này” trong phần chi tiết của từng nhãn. Giữ nguyên kết quả lần làm bài trước.
- [ ] **Chuẩn bị dữ liệu khi lưu lịch sử ở Phần 4.** Mỗi câu cần mã dạng bài và tên dễ hiểu, dùng chung với danh sách dạng ở chế độ Học. Lưu mã câu, nội dung hoặc phiên bản đề, câu trả lời đầu tiên của bé và trạng thái đúng, sai hoặc chưa làm theo từng lượt. Giữ được hình và thao tác của bé với câu tương tác. Mỗi câu chỉ tính một lần dù bé sửa nhiều lần. Nhãn mô tả dạng bài, tránh suy đoán nguyên nhân bé sai.
- [ ] **Kiểm thử với ví dụ 7/10.** Phải có đúng hai nhãn. Mỗi nhãn mở đúng số câu sai của dạng đó, không lẫn câu đúng, lượt khác hay hồ sơ bé khác. Kiểm tra thêm trường hợp đúng hết và hết giờ còn câu chưa làm.
- [ ] **Kiểm thử riêng lượt Ôn tập.** Bé sai một câu so sánh rồi làm đúng ở vòng Phục thù. Khi mở lại báo cáo, phụ huynh vẫn thấy nhãn so sánh với một câu sai, câu trả lời ban đầu và trạng thái “Đã sửa đúng”. Nếu bé làm Kiểm tra cùng số đề sau đó, kết quả hai lượt vẫn tách riêng.
- [ ] **Kiểm thử riêng trận Boss.** Chơi hai trận rồi tải lại trang. Mở từng nhãn ở trận đầu và kiểm tra câu hỏi, hình, câu trả lời của bé và đáp án đúng vẫn khớp với trận đó. Câu chưa làm khi hết giờ phải được ghi riêng. Không đếm trùng lỗi khi tổng hợp kết quả theo trận và theo kĩ năng.

## Cần xử lý hoặc xác nhận

- [ ] **Chốt số trận Boss miễn phí cho mỗi bé.** Đã chốt 3 đề miễn phí mỗi trò (30 câu). Mức 3 trận Boss vẫn là đề xuất.
- [ ] **Thử trên điện thoại và iPad thật.** Đã kiểm tra trên Chrome ở 390 × 780 và 1180 × 820. Trên thiết bị thật, mở Trạm Đo Lường → Xem giờ, thử chạm cả 4 đề, nghe đọc câu hỏi, xoay màn hình và kiểm tra xem bảng chọn có bị cắt không.
- [ ] **Tách tiến độ theo bé ở Phần 4.** Hiện mỗi trình duyệt lưu một hồ sơ. Khi thêm nhiều bé, chuyển cả `sets` và `bossPlays` sang hồ sơ đầu tiên, giữ nguyên xu, đồ đã mua và kết quả. Thử đổi bé để kiểm tra điểm và lượt Boss có bị dùng chung không.
- [ ] **Trước khi bán, kiểm tra quyền trên máy chủ.** Hiện giới hạn được xử lý trên trình duyệt. Xóa dữ liệu trình duyệt có thể làm mất tiến độ và đặt lại lượt Boss. Khi có tài khoản, kiểm tra quyền và lưu số trận đã dùng trên máy chủ theo [Phần 10](KE-HOACH.md#phần-10-thanh-toán-qr).
- [ ] **Kiểm tra cảnh báo Node khi chạy `npm test`.** Node 25.8.1 từng báo `--localstorage-file` thiếu đường dẫn hợp lệ. Cả 44 kiểm thử vẫn đạt. Chạy lại với `node --trace-warnings --test tests/*.test.js` để tìm nơi phát cảnh báo nếu còn xuất hiện.

## Đã sửa, cần kiểm tra lại khi thay đổi code

- [x] **Hết giờ khi chưa trả lời câu nào từng báo “đúng hết”.** Đã sửa màn kết quả. Khi bật giới hạn, hết giờ hoặc đánh xong tính đúng một trận. Thoát giữa trận và các trận lúc mở hết không tính lượt.
- [x] **Tệp JavaScript vượt 500 kB sau khi thêm 440 câu.** Đã tách dữ liệu đề khỏi mã giao diện. Cả `npm run build` và `npm run build:mot-file` đều thành công.

## Cách kiểm tra lại

1. Chạy `npm test` để kiểm tra 44 đề, đáp án, câu trùng, điểm và xu. Khi chơi lại cùng đề, 10 câu giữ nguyên dù thứ tự câu và nút trả lời có thể đổi.
2. Chạy `npm run dev`, rồi mở cửa sổ dòng lệnh khác và chạy `npm run choi-thu -- bang-chon`. Kiểm thử tự thử cả hai cấu hình trong phiên Chrome riêng, không cần sửa `config.json`.
3. Chơi lại Đề 1 của Xem lịch, tải lại trang giữa các lượt. Ôn thưởng 20 rồi 5 xu. Kiểm tra thưởng 50 rồi 10 xu. Đề đã xong có sao và bảng chọn tự chuyển sang đề đầu tiên chưa xong.

Kết quả lần gần nhất là 44/44 kiểm thử Node và 96/96 lượt kiểm tra trên Chrome. Ảnh đối chiếu nằm trong thư mục `Anh-Phan-2` cùng cấp với thư mục dự án `STUDY-APP` trên máy.

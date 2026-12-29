/* LỚP 1: KHO KHUÔN GAME. Khuôn chỉ vẽ và nhận thao tác; số và chữ nằm hết trong câu hỏi (q).
   Mỗi khuôn có:
     layout        'stage' (bảng ở giữa) hoặc 'track' (đường ray, khi Kiểm tra thì Boss to chiếm sân)
     hint          câu Nghé nói đầu mỗi câu hỏi
     draw(game)    trả về SVG của sân chơi
     start(game)   dọn khu nút bấm bên dưới
     tap(game, data, el)  bé chạm một phần tử có data-tap; gọi game.good hoặc game.bad
     tip(game)     hiện gợi ý trên sân và trả về một câu ngắn
     reveal(game)  hiện đáp án và trả về phép tính hoàn chỉnh
     leave(game)   (không bắt buộc) hoạt cảnh trước khi sang câu sau */
import DOAN_TAU from './doan-tau.js';
import DAT_TINH_DOC from './dat-tinh-doc.js';
import XEM_LICH from './xem-lich.js';
import DIEM_THANG_HANG from './diem-thang-hang.js';
import SO_DO_DOAN_THANG from './so-do-doan-thang.js';
import CAU_THUOC from './cau-thuoc.js';

export const templates = { DOAN_TAU, DAT_TINH_DOC, XEM_LICH, DIEM_THANG_HANG, SO_DO_DOAN_THANG, CAU_THUOC };

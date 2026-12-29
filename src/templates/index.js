/* LỚP 1: KHO KHUÔN GAME. Khuôn chỉ vẽ và nhận thao tác; số và chữ nằm hết trong câu hỏi (q).

   Mỗi khuôn khai báo ở đây gồm:
     Component  component vẽ sân chơi và khu nút bấm. Mỗi câu hỏi là một component mới, nên state luôn bắt đầu lại.
     layout     'stage' (bảng ở giữa) hoặc 'track' (đường ray, khi Kiểm tra thì Boss to chiếm sân)
     hint       câu Nghé nói đầu mỗi câu hỏi

   Trong component:
     - lấy câu hỏi và các việc nhờ màn chơi bằng useGame(): q, mode, good(text, el), bad(el), say(text)
     - dùng Tap cho hình bấm được, Choices hoặc Keypad cho khu nút (src/ui/game.jsx)
     - hẹn giờ bằng useLater() để tự bỏ khi sang câu
     - đưa cho màn chơi 3 việc qua useImperativeHandle(ref, ...):
         tip()     hiện gợi ý trên sân, trả về câu ngắn (hoặc { text, audio }); trả về rỗng nếu mẹo đang chạy dở
         reveal()  hiện đáp án, trả về phép tính hoàn chỉnh
         leave()   (không bắt buộc) hoạt cảnh trước khi sang câu, trả về số mili giây cần chờ */
import { DoanTau } from './DoanTau.jsx';
import { DatTinhDoc } from './DatTinhDoc.jsx';
import { XemLich } from './XemLich.jsx';
import { DiemThangHang } from './DiemThangHang.jsx';
import { SoDoDoanThang } from './SoDoDoanThang.jsx';
import { CauThuoc } from './CauThuoc.jsx';
import { TracNghiem } from './TracNghiem.jsx';
import { XepThuTu } from './XepThuTu.jsx';
import { MuiTen } from './MuiTen.jsx';
import { DongHo } from './DongHo.jsx';
import { CanDia } from './CanDia.jsx';
import { DemHinh } from './DemHinh.jsx';

const DOAN_TAU = { Component: DoanTau, layout: 'track', hint: 'Đếm quả trên các toa nhé.' };
const DAT_TINH_DOC = { Component: DatTinhDoc, layout: 'stage', hint: 'Tính cột đơn vị trước.' };
const XEM_LICH = { Component: XemLich, layout: 'stage', hint: 'Chạm thẳng vào ô ngày.' };
const DIEM_THANG_HANG = { Component: DiemThangHang, layout: 'stage', hint: 'Chạm lần lượt 3 điểm.' };
const SO_DO_DOAN_THANG = { Component: SoDoDoanThang, layout: 'stage', hint: 'Chọn phép tính trước.' };
const CAU_THUOC = { Component: CauThuoc, layout: 'stage', hint: 'Trả lời đúng để qua cầu!' };
const TRAC_NGHIEM = { Component: TracNghiem, layout: 'stage', hint: 'Nhìn tranh rồi chọn nhé.' };
const XEP_THU_TU = { Component: XepThuTu, layout: 'stage', hint: 'So hàng chục trước.' };
const MUI_TEN = { Component: MuiTen, layout: 'stage', hint: 'Làm từ trái sang phải.' };
const DONG_HO = { Component: DongHo, layout: 'stage', hint: 'Kim ngắn chỉ giờ, kim dài chỉ phút.' };
const CAN_DIA = { Component: CanDia, layout: 'stage', hint: 'Đặt quả cân lên đĩa nhé.' };
const DEM_HINH = { Component: DemHinh, layout: 'stage', hint: 'Đếm số cạnh của hình.' };

export const templates = {
  DOAN_TAU,
  DAT_TINH_DOC,
  XEM_LICH,
  DIEM_THANG_HANG,
  SO_DO_DOAN_THANG,
  CAU_THUOC,
  TRAC_NGHIEM,
  XEP_THU_TU,
  MUI_TEN,
  DONG_HO,
  CAN_DIA,
  DEM_HINH,
};

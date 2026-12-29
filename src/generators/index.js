/* Bộ sinh câu hỏi. Mỗi hàm nhận (params, số câu, {mode, rng}) và trả về danh sách câu.
   Hàm ở đây chỉ tính số và viết chữ, không vẽ và không đụng tới trang web. */
import { bang_nhan } from './bang-nhan.js';
import { cong_co_nho_100 } from './cong-co-nho.js';
import { tru_co_nho_100 } from './tru-co-nho.js';
import { lich } from './lich.js';
import { ba_diem } from './ba-diem.js';
import { nhieu_it_hon } from './nhieu-it-hon.js';
import { doi_dm_cm } from './doi-do-dai.js';

export const generators = { bang_nhan, cong_co_nho_100, tru_co_nho_100, lich, ba_diem, nhieu_it_hon, doi_dm_cm };

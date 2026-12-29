/* Danh sách nhân vật chính. Thêm nhân vật: vẽ một file như nghe.js (khung 200 x 226, đủ 3 nét mặt) rồi khai báo ở đây. */
import { drawNghe } from './nghe.js';

export const characters = {
  nghe: { name: 'Nghé', draw: drawNghe },
};

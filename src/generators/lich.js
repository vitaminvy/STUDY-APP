import { unique } from '../engine/random.js';

const WEEKDAYS = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'];
const WHEN = { 7: 'tuần sau', '-7': 'tuần trước', 1: 'ngày mai', '-1': 'hôm qua' };

/** params.moves: các bước nhảy ngày được hỏi (7, -7, 1, -1); params.month: tên tháng có 31 ngày. */
export const lich = ({ moves, month }, count, { rng }) =>
  unique(
    count,
    (turn) => {
      const move = moves[turn % moves.length];
      const offset = rng.int(0, 4); // ngày 1 rơi vào cột thứ mấy (0 = thứ Hai)
      let day = rng.int(9, 22);
      const column = (day - 1 + offset) % 7;
      // Hôm qua và ngày mai luôn nằm cùng hàng với hôm nay để bé chỉ nhìn sang bên.
      if (move === 1 && column === 6) day--;
      if (move === -1 && column === 0) day++;
      const weekday = WEEKDAYS[(day - 1 + offset) % 7];
      const target = Math.abs(move) === 7 ? `${weekday} ${WHEN[move]}` : WHEN[move];
      return {
        question_text: `Hôm nay ngày ${day}. Chạm vào ${target}`,
        audio_text: `Hôm nay là ${weekday}, ngày ${day}. Chạm vào ${target} nhé!`,
        keywords_highlight: [target],
        label: `ngày ${day}, ${WHEN[move]}`,
        answer: day + move,
        data: { day, move, offset, month, when: WHEN[move] },
      };
    },
    (q) => q.label,
  );

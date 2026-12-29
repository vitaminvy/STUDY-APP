import { unique } from '../engine/random.js';

/** Hai số có hai chữ số, cột đơn vị luôn đủ 10, tổng không quá 99. */
export const cong_co_nho_100 = (_params, count, { rng }) =>
  unique(
    count,
    () => {
      const unitA = rng.int(2, 9);
      const unitB = rng.int(10 - unitA, 9);
      const tenA = rng.int(1, 7);
      const tenB = rng.int(1, 8 - tenA);
      const a = tenA * 10 + unitA;
      const b = tenB * 10 + unitB;
      return {
        question_text: 'Đặt tính rồi tính',
        audio_text: `Đặt tính rồi tính: ${a} cộng ${b}`,
        keywords_highlight: [],
        label: `${a} + ${b}`,
        answer: a + b,
        data: { a, b, sign: '+' },
      };
    },
    (q) => q.label,
  );

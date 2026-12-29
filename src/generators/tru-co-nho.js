import { unique } from '../engine/random.js';

/** Hai số có hai chữ số, cột đơn vị luôn phải mượn, hiệu từ 10 trở lên. */
export const tru_co_nho_100 = (_params, count, { rng }) =>
  unique(
    count,
    () => {
      const unitA = rng.int(0, 8);
      const unitB = rng.int(unitA + 1, 9);
      const tenA = rng.int(3, 9);
      const tenB = rng.int(1, tenA - 2);
      const a = tenA * 10 + unitA;
      const b = tenB * 10 + unitB;
      return {
        question_text: 'Đặt tính rồi tính',
        audio_text: `Đặt tính rồi tính: ${a} trừ ${b}`,
        keywords_highlight: [],
        label: `${a} − ${b}`,
        answer: a - b,
        data: { a, b, sign: '−' },
      };
    },
    (q) => q.label,
  );

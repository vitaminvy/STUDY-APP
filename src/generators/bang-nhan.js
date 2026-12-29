import { optionsNear } from '../engine/random.js';

/** params: base (bảng mấy), n [từ, đến] khi Học và Ôn, n_exam khi Kiểm tra, fruit (hình quả). */
export const bang_nhan = ({ base, n, n_exam, fruit }, count, { mode, rng }) => {
  const [from, to] = mode === 'thi' ? n_exam : n;
  const pool = rng.mix(Array.from({ length: to - from + 1 }, (_, i) => from + i));
  return Array.from({ length: count }, (_, i) => {
    // Hết số thì quay vòng lệch một bước, để không lặp lại đúng một câu.
    const times = pool[(i + Math.floor(i / pool.length)) % pool.length];
    const answer = base * times;
    const data = { base, n: times, fruit };
    const label = `${base} × ${times}`;
    // Khi Ôn, cứ hai câu có một câu nhìn tàu chọn phép nhân.
    if (mode === 'on' && i % 2) {
      const other = base === 2 ? 5 : 2;
      return {
        question_text: 'Tàu này là phép nhân nào?',
        audio_text: 'Đoàn tàu này là phép nhân nào?',
        keywords_highlight: [],
        label,
        answer: label,
        options: rng.mix([label, `${base} × ${times + 1}`, `${base} × ${times - 1}`, `${other} × ${times}`]),
        data,
      };
    }
    const wrong = rng.mix([answer + base, answer - base, base + times, answer + 1, answer - 1, answer + 2 * base]);
    return {
      question_text: `${base} × ${times} = ?`,
      audio_text: `${base} nhân ${times} bằng mấy?`,
      keywords_highlight: [],
      big: true,
      label,
      answer,
      options: optionsNear(answer, wrong, rng),
      data,
    };
  });
};

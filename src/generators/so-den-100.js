import { optionsNear, unique } from '../engine/random.js';

const swap = (n) => (n % 10) * 10 + Math.floor(n / 10);

/** Đếm bó chục và que lẻ; khi Kiểm tra thì đọc thẻ chữ, đơn vị nói trước để bé phải đọc kĩ. */
const cau_tao = (rng, mode) => {
  const tens = rng.int(2, mode === 'hoc' ? 5 : 9);
  const units = rng.int(1, 9);
  if (tens === units) return null;
  const answer = tens * 10 + units;
  const cards = [`${units} đơn vị`, `${tens} chục`];
  const read = mode === 'thi';
  return {
    game_template: 'TRAC_NGHIEM',
    question_text: read ? 'Ghép lại được số nào?' : 'Có mấy que tính?',
    audio_text: read ? `Số gồm ${cards.join(' và ')} là số nào?` : 'Mỗi bó có 10 que tính. Hỏi có tất cả mấy que tính?',
    keywords_highlight: [],
    label: `${tens} chục ${units} đơn vị là ${answer}`,
    tip: 'Số chục viết trước, số đơn vị viết sau',
    answer,
    options: optionsNear(answer, [swap(answer), answer + 10, tens + units, answer + 1], rng),
    data: { picture: read ? { type: 'the_chu', cards } : { type: 'que_tinh', tens, units } },
  };
};

/** Số đứng giữa hai số, hoặc số tròn chục liền sau. */
const o_giua = (rng) => {
  const answer = rng.int(12, 98);
  const [low, high] = [answer - 1, answer + 1];
  return {
    game_template: 'TRAC_NGHIEM',
    question_text: `Số nào lớn hơn ${low}, bé hơn ${high}?`,
    audio_text: `Số nào lớn hơn ${low} và bé hơn ${high}?`,
    keywords_highlight: ['lớn hơn', 'bé hơn'],
    label: `${low} < ${answer} < ${high}`,
    tip: `Đếm tiếp: sau ${low} là số mấy?`,
    answer,
    options: optionsNear(answer, [low, high, answer > 89 ? answer - 10 : answer + 10], rng),
    data: { picture: { type: 'the_chu', cards: [`${low} < ? < ${high}`] } },
  };
};
const tron_chuc = (rng) => {
  const from = rng.int(1, 8) * 10 + rng.int(1, 9);
  const answer = Math.ceil(from / 10) * 10;
  return {
    game_template: 'TRAC_NGHIEM',
    question_text: `Số tròn chục liền sau ${from}?`,
    audio_text: `Số tròn chục liền sau số ${from} là số nào?`,
    keywords_highlight: ['tròn chục'],
    label: `Sau ${from}, số tròn chục là ${answer}`,
    tip: 'Số tròn chục có số 0 ở cuối',
    answer,
    options: optionsNear(answer, [answer - 10, from + 1, answer + 10, answer + 1], rng),
    data: { picture: { type: 'the_chu', cards: [`${from} → ?`] } },
  };
};

const xep = (rng, size, down) => {
  const numbers = new Set();
  // Có hai số cùng hàng chục, để bé phải so cả hàng đơn vị.
  const ten = rng.int(2, 8) * 10;
  numbers.add(ten + rng.int(0, 4)).add(ten + rng.int(5, 9));
  while (numbers.size < size) numbers.add(rng.int(11, 99));
  const answer = [...numbers].sort((a, b) => (down ? b - a : a - b));
  const shown = rng.mix(answer);
  if (shown.join() === answer.join()) return null;
  const order = down ? 'lớn đến bé' : 'bé đến lớn';
  return {
    game_template: 'XEP_THU_TU',
    question_text: `Xếp từ ${order}`,
    audio_text: `Xếp các số ${shown.join(', ')} theo thứ tự từ ${order}`,
    keywords_highlight: [order],
    label: `Từ ${order}: ${answer.join(', ')}`,
    answer,
    data: { numbers: shown, down },
  };
};

/** params.cards: số thẻ phải xếp ở từng chế độ. */
export const so_den_100 = ({ cards }, count, { mode, rng }) =>
  unique(
    count,
    (turn) => {
      if (mode === 'hoc') return [cau_tao, o_giua, () => xep(rng, cards.hoc, false)][turn % 3](rng, mode);
      if (turn % 2) return xep(rng, cards[mode], turn % 4 === 3);
      return rng.pick([cau_tao, o_giua, tron_chuc])(rng, mode);
    },
    (q) => q.label,
  );

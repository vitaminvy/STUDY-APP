import { optionsNear, unique } from '../engine/random.js';

const WEIGHTS = [1, 2, 5, 10];
const withUnit = (q, unit) => ({
  ...q,
  answer: `${q.answer} ${unit}`,
  options: q.options.map((n) => `${n} ${unit}`),
});

const can = (rng, [from, to]) => {
  const kg = rng.int(from, to);
  return {
    game_template: 'CAN_DIA',
    question_text: 'Đặt quả cân cho thăng bằng',
    audio_text: `Quả bí nặng ${kg} ki lô gam. Đặt quả cân lên đĩa bên kia cho cân thăng bằng nhé!`,
    keywords_highlight: ['thăng bằng'],
    label: `Quả bí nặng ${kg} kg`,
    answer: kg,
    data: { weights: WEIGHTS },
  };
};

const doc_can = (rng) => {
  const weights = rng.mix(WEIGHTS).slice(0, rng.int(2, 3));
  const kg = weights.reduce((a, b) => a + b);
  const sum = weights.map((w) => `${w} kg`).join(' + ');
  return withUnit(
    {
      game_template: 'TRAC_NGHIEM',
      question_text: 'Quả bí nặng mấy kg?',
      audio_text: 'Cân đang thăng bằng. Quả bí nặng mấy ki lô gam?',
      keywords_highlight: [],
      label: `${sum} = ${kg} kg`,
      tip: 'Cân thăng bằng thì cộng các quả cân lại',
      answer: kg,
      options: optionsNear(kg, rng.mix([kg + 1, kg - 1, kg + 10, weights[0]]), rng),
      data: { picture: { type: 'can_dia', weights } },
    },
    'kg',
  );
};

/** Cộng, trừ số đo kèm đơn vị: can nước tính bằng lít, bao gạo tính bằng ki-lô-gam. */
const tinh = (rng, turn, mode) => {
  const [thing, unit, word] = turn % 2 ? ['can', 'l', 'lít'] : ['bao', 'kg', 'ki lô gam'];
  const adding = rng.chance(0.5);
  const max = mode === 'hoc' ? 9 : 45;
  const x = rng.int(mode === 'hoc' ? 2 : 8, max);
  const y = rng.int(2, max);
  if (x === y) return null;
  const [a, b] = adding ? [x, y] : [x + y, y];
  const answer = adding ? a + b : a - b;
  const sign = adding ? '+' : '−';
  return withUnit(
    {
      game_template: 'TRAC_NGHIEM',
      question_text: `${a} ${unit} ${sign} ${b} ${unit} = ?`,
      audio_text: `${a} ${word} ${adding ? 'cộng' : 'trừ'} ${b} ${word} bằng mấy ${word}?`,
      keywords_highlight: [],
      big: true,
      label: `${a} ${unit} ${sign} ${b} ${unit} = ${answer} ${unit}`,
      tip: `Tính ${a}\u00a0${sign}\u00a0${b} rồi viết thêm ${unit}`,
      answer,
      options: optionsNear(answer, rng.mix([answer + 10, answer - 10, adding ? Math.abs(a - b) : a + b]), rng),
      data: { picture: { type: 'do_vat', thing, labels: [`${a} ${unit}`, `${b} ${unit}`], sign } },
    },
    unit,
  );
};

/** params.kg: cân nặng phải đặt cho đủ, ở từng chế độ [từ, đến]. */
export const kg_lit = ({ kg }, count, { mode, rng }) =>
  unique(
    count,
    (turn) =>
      [() => can(rng, kg[mode]), () => tinh(rng, turn, mode), () => doc_can(rng), () => tinh(rng, turn + 1, mode)][
        turn % 4
      ](),
    (q) => q.label,
  );

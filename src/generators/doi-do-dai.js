import { optionsNear, unique } from '../engine/random.js';

const bridge = ({ n, toDm }, rng) => {
  const cm = n * 10;
  const answer = toDm ? n : cm;
  const wrong = toDm ? [cm, n + 1, cm + 10, n > 1 ? n - 1 : n + 2] : [n, cm + 10, n + 10, cm + 1];
  return {
    question_text: toDm ? `${cm} cm = ? dm` : `${n} dm = ? cm`,
    audio_text: toDm ? `${cm} xăng ti mét bằng mấy đề xi mét?` : `${n} đề xi mét bằng mấy xăng ti mét?`,
    keywords_highlight: [],
    big: true,
    label: toDm ? `${cm} cm = ${n} dm` : `${n} dm = ${cm} cm`,
    answer,
    options: optionsNear(answer, rng.mix(wrong), rng),
    data: { n, toDm },
  };
};

const mixed = (dm, cm, rng) => {
  const answer = dm * 10 + cm;
  return {
    question_text: `${dm} dm ${cm} cm = ? cm`,
    audio_text: `${dm} đề xi mét ${cm} xăng ti mét bằng mấy xăng ti mét?`,
    label: `${dm} dm ${cm} cm = ${answer} cm`,
    tip: `${dm} dm = ${dm * 10} cm. Thêm ${cm} cm nữa nhé!`,
    answer,
    options: optionsNear(answer, [dm + cm, dm * 10, answer + 10], rng),
    data: { picture: { type: 'thuoc', dm, cm } },
  };
};

// Hai số đo bằng dm và hai số đo bằng cm, không có hai đoạn dài bằng nhau.
const compare = (dm, rng) => {
  const cm = dm * 10 + rng.pick([-1, 1]) * rng.int(1, 9);
  const lengths = rng.mix([dm * 10, (dm - 1) * 10, cm, cm - 10]);
  const options = lengths.map((n) => (n % 10 === 0 ? `${n / 10} dm` : `${n} cm`));
  const answer = options[lengths.indexOf(Math.max(...lengths))];
  return {
    question_text: 'Đoạn nào dài nhất?',
    audio_text: `Trong các đoạn dài ${options.join(', ')}, đoạn nào dài nhất?`,
    label: cm > dm * 10 ? `${cm} cm dài hơn ${dm} dm` : `${dm} dm dài hơn ${cm} cm`,
    tip: 'Đổi hết ra cm rồi so sánh. 1 dm = 10 cm.',
    answer,
    options,
    data: { choiceLayout: 'pairs', picture: { type: 'thuoc', lengths, labels: options } },
  };
};

const calculate = (adding, rng) => {
  const unit = rng.pick(['dm', 'cm']);
  const max = unit === 'dm' ? 9 : 40;
  const x = rng.int(1, max);
  const b = rng.int(1, max);
  const a = adding ? x : x + b;
  const answer = adding ? a + b : a - b;
  const sign = adding ? '+' : '−';
  const line = `${a} ${unit} ${sign} ${b} ${unit}`;
  return {
    question_text: `${line} = ? ${unit}`,
    audio_text: `${line} bằng mấy ${unit}?`,
    label: `${line} = ${answer} ${unit}`,
    tip: `Tính ${a} ${sign} ${b} rồi viết thêm ${unit}.`,
    answer,
    options: optionsNear(answer, [answer - 1, answer + 1, answer + 10], rng),
    data: { picture: { type: 'thuoc', a, b, unit, sign } },
  };
};

/** Học dùng cầu tối đa 5 nhịp. Ôn và Kiểm tra xen kẽ bốn dạng trước khi trộn cả lượt. */
export const doi_dm_cm = ({ n: [from, to] }, count, { mode, rng }) => {
  const all = [];
  for (let n = from; n <= to; n++) all.push({ n, toDm: false }, { n, toDm: true });
  const order = rng.mix(all);
  const addFirst = rng.chance(0.5);
  const make = (turn) => {
    if (mode === 'hoc') return bridge(order[turn % order.length], rng);
    const round = Math.floor(turn / 4);
    if (turn % 4 === 0 && round < order.length) return bridge(order[round], rng);
    let q;
    if (turn % 4 === 1) q = mixed(rng.int(from, to), rng.int(1, 9), rng);
    else if (turn % 4 === 2) q = compare(rng.int(2, to), rng);
    else q = calculate(round % 2 === 0 ? addFirst : !addFirst, rng);
    return { game_template: 'TRAC_NGHIEM', keywords_highlight: [], ...q };
  };
  return unique(count, make, (q) => q.label);
};

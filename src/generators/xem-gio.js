import { optionsNear, unique } from '../engine/random.js';

const say = (hour, minute) => (minute ? `${hour} giờ ${minute} phút` : `${hour} giờ`);
const next = (hour, by = 1) => ((hour - 1 + by) % 12) + 1;

const doc = (rng, minutes) => {
  const hour = rng.int(1, 12);
  const minute = rng.pick(minutes);
  const answer = say(hour, minute);
  const mark = minute / 5 || 12;
  // Bẫy hay gặp: đọc ngược hai kim, đọc số kim dài chỉ thành số phút, lệch một giờ.
  const wrong = minute
    ? [
        `${mark} giờ ${hour * 5 === 60 ? 15 : hour * 5} phút`,
        say(hour, mark),
        say(next(hour), minute),
        say(hour, 45 - minute),
      ]
    : [say(next(hour)), say(next(hour, 11)), say(hour === 12 ? 6 : 12), say(next(hour, 2))];
  return {
    question_text: 'Đồng hồ chỉ mấy giờ?',
    audio_text: 'Đồng hồ chỉ mấy giờ?',
    keywords_highlight: [],
    label: `Đồng hồ chỉ ${answer}`,
    tip: minute
      ? `Kim dài chỉ số ${mark} là ${minute} phút. Kim ngắn vừa qua số ${hour}`
      : `Kim dài chỉ số 12 là giờ đúng. Kim ngắn chỉ số ${hour}`,
    answer,
    options: rng.mix([...new Set([answer, ...wrong])].slice(0, 4)),
    data: { hour, minute },
  };
};

const chinh = (rng, minutes) => {
  const hour = rng.int(1, 11);
  const minute = rng.pick(minutes);
  const answer = say(hour, minute);
  return {
    question_text: `Chỉnh đồng hồ: ${answer}`,
    audio_text: `Chỉnh đồng hồ chỉ ${answer} nhé!`,
    keywords_highlight: [answer],
    label: `Đây là ${answer}`,
    answer,
    data: { hour, minute, set: true },
  };
};

/** 16 giờ là 4 giờ chiều, và hỏi ngược lại. */
const trong_ngay = (rng) => {
  const hour = rng.int(13, 22);
  const part = hour < 19 ? 'chiều' : hour < 22 ? 'tối' : 'đêm';
  const evening = `${hour - 12} giờ ${part}`;
  const back = rng.chance(0.4);
  const answer = back ? hour : hour - 12;
  return {
    game_template: 'TRAC_NGHIEM',
    question_text: back ? `${evening} là mấy giờ?` : `${hour} giờ là mấy giờ ${part}?`,
    audio_text: back ? `${evening} còn gọi là mấy giờ?` : `${hour} giờ còn gọi là mấy giờ ${part}?`,
    keywords_highlight: [part],
    label: `${hour} giờ là ${evening}`,
    tip: back ? `Lấy ${hour - 12} + 12` : `Lấy ${hour} − 12`,
    answer,
    options: optionsNear(answer, rng.mix([answer - 1, answer + 1, hour - 10]), rng),
    data: { picture: back ? { type: 'the_chu', cards: [evening] } : { type: 'gio_ngay', hour } },
  };
};

/** params.minutes: số phút được hỏi (chương trình lớp 2 chỉ có 0, 15, 30). */
export const xem_gio = ({ minutes }, count, { mode, rng }) =>
  unique(
    count,
    (turn) => {
      if (mode === 'hoc') return [() => doc(rng, [0]), () => doc(rng, [15, 30]), () => chinh(rng, [0])][turn % 3]();
      return [doc, chinh, trong_ngay][turn % 3](rng, minutes);
    },
    (q) => q.label,
  );

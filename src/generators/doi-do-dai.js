import { optionsNear, unique } from '../engine/random.js';

/** Đổi qua lại dm và cm. params.n: [từ, đến] số đề-xi-mét, tối đa 5 để cây cầu vừa màn hình. */
export const doi_dm_cm = ({ n: [from, to] }, count, { rng }) => {
  const all = [];
  for (let n = from; n <= to; n++) all.push({ n, toDm: false }, { n, toDm: true });
  const order = rng.mix(all);
  return unique(
    count,
    (turn) => {
      const { n, toDm } = order[turn % order.length];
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
    },
    (q) => q.label,
  );
};

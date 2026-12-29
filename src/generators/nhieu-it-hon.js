import { optionsNear, unique } from '../engine/random.js';

/** params: a [từ, đến] số đã biết, d [từ, đến] phần hơn kém, names các cặp tên, things đồ vật. */
export const nhieu_it_hon = ({ a: rangeA, d: rangeD, names, things }, count, { rng }) =>
  unique(
    count,
    (turn) => {
      const a = rng.int(...rangeA);
      const d = rng.int(...rangeD);
      const less = turn % 2 === 0;
      const who = names[turn % names.length];
      const thing = rng.pick(things);
      const word = less ? 'ít hơn' : 'nhiều hơn';
      const answer = less ? a - d : a + d;
      return {
        question_text: `${who[0]} có ${a} ${thing}. ${who[1]} ${word} ${d}. ${who[1]} có mấy?`,
        audio_text: `${who[0]} có ${a} ${thing}. ${who[1]} có ${word} ${who[0]} ${d} ${thing}. Hỏi ${who[1]} có mấy ${thing}?`,
        keywords_highlight: [word],
        label: `${a} ${less ? '−' : '+'} ${d}`,
        answer,
        options: optionsNear(answer, rng.mix([answer + 10, answer - 10, less ? a + d : a - d]), rng),
        data: { a, d, less, who, thing },
      };
    },
    (q) => q.label,
  );

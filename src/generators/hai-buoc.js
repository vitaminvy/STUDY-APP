import { optionsNear, unique } from '../engine/random.js';

const fits = (n) => n >= 0 && n <= 100;
const carries = (a, sign, b) => (sign === '+' ? (a % 10) + (b % 10) >= 10 : a % 10 < b % 10);

/** Dãy tính hai bước, mọi kết quả trong phạm vi 100.
    params.carry: ở từng chế độ, số bước có nhớ được phép [ít nhất, nhiều nhất]. */
export const hai_buoc = ({ carry }, count, { mode, rng }) =>
  unique(
    count,
    (turn) => {
      const signs = [
        ['+', '−'],
        ['−', '+'],
        ['+', '+'],
        ['−', '−'],
      ][turn % 4];
      const start = rng.int(11, 89);
      let now = start;
      let withCarry = 0;
      const steps = [];
      for (const sign of signs) {
        const n = rng.int(3, 49);
        const result = sign === '+' ? now + n : now - n;
        if (result < 5 || !fits(result)) return null;
        if (carries(now, sign, n)) withCarry++;
        const other = sign === '+' ? now - n : now + n;
        const wrong = rng.mix([result + 10, result - 10, other]).filter(fits);
        const options = optionsNear(result, [...wrong, result - 1, result - 2], rng);
        steps.push({ sign, n, result, options });
        now = result;
      }
      const [least, most] = carry[mode];
      if (withCarry < least || withCarry > most) return null;
      const line = `${start} ${steps.map((s) => `${s.sign} ${s.n}`).join(' ')}`;
      return {
        question_text: `${line} = ?`,
        audio_text: `${line} bằng mấy?`,
        keywords_highlight: [],
        big: true,
        label: `${line} = ${now}`,
        answer: now,
        data: { start, steps },
      };
    },
    (q) => q.label,
  );

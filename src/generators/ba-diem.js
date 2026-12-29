import { unique } from '../engine/random.js';

const NAMES = 'ABCD';
const between = (v, a, b) => Math.max(a, Math.min(b, v));

/** Bốn điểm trong khung 400 x 330: ba điểm thẳng hàng, điểm còn lại cách đường thẳng ít nhất min_gap. */
export const ba_diem = ({ min_gap }, count, { rng }) =>
  unique(
    count,
    () => {
      const angle = (rng.int(-32, 32) * Math.PI) / 180 + (rng.chance(0.25) ? Math.PI / 2.6 : 0);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const half = Math.min(150 / Math.max(Math.abs(cos), 0.01), 105 / Math.max(Math.abs(sin), 0.01));
      const at = (u, v) => [200 + u * cos - v * sin, 165 + u * sin + v * cos];
      const line = [-half, (half * rng.int(-25, 25)) / 100, half].map((u) => at(u, 0));
      const side = (rng.chance(0.5) ? -1 : 1) * rng.int(76, 96);
      const [ox, oy] = at((half * rng.int(-30, 30)) / 100, side);
      const odd = [between(ox, 40, 360), between(oy, 40, 290)];
      const gap = Math.abs((odd[0] - 200) * sin - (odd[1] - 165) * cos);
      if (gap < min_gap) return null;

      const order = rng.mix([0, 1, 2, 3]);
      const points = order.map((i) => (i === 3 ? odd : line[i]));
      const answer = order.map((v, i) => (v < 3 ? i : -1)).filter((i) => i >= 0);
      return {
        question_text: 'Bắn tia sáng qua 3 điểm thẳng hàng',
        audio_text: 'Chạm vào 3 điểm thẳng hàng để bắn tia sáng nhé!',
        keywords_highlight: [],
        label: '3 điểm thẳng hàng',
        answer,
        data: { points, names: [...NAMES] },
      };
    },
    (q) => q.data.points.flat().map(Math.round).join(),
  );

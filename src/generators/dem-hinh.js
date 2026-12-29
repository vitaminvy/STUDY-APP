import { figures } from '../data/index.js';
import { shapesIn } from '../engine/figures.js';
import { optionsNear, unique } from '../engine/random.js';

const NAMES = { tam_giac: 'hình tam giác', tu_giac: 'hình tứ giác' };
const TIPS = { tam_giac: 'Hình tam giác có 3 cạnh', tu_giac: 'Hình tứ giác có 4 cạnh' };
const COLORS = ['#ff8f86', '#7cc6f7', '#7fdcae', '#c79af0', '#ffb877'];
/** Góc của các đỉnh trên một vòng tròn, theo độ. */
const CORNERS = {
  tam_giac: [
    [0, 120, 240],
    [10, 130, 215],
    [0, 95, 225],
  ],
  tu_giac: [
    [45, 135, 225, 315],
    [30, 150, 210, 330],
    [60, 120, 215, 325],
    [0, 80, 180, 280],
  ],
  khac: [[0, 72, 144, 216, 288], [0, 60, 120, 180, 240, 300], null],
};

const loose = (rng, target, size) => {
  const wanted = rng.int(3, 5);
  const others = ['khac', target === 'tam_giac' ? 'tu_giac' : 'tam_giac'];
  const kinds = rng.mix(Array.from({ length: size }, (_, i) => (i < wanted ? target : others[i % 2])));
  const columns = size / 2;
  const cell = 376 / columns;
  const radius = Math.min(cell, 128) / 2 - 5;
  const items = kinds.map((kind, i) => {
    const center = [12 + (i % columns) * cell + cell / 2, 78 + Math.floor(i / columns) * 134];
    const color = rng.pick(COLORS);
    const corners = rng.pick(CORNERS[kind]);
    if (!corners) return { kind, color, center, radius: radius - 5 };
    const spin = rng.int(-20, 20);
    const points = corners.map((angle) => {
      const a = ((angle + spin) * Math.PI) / 180;
      return [center[0] + radius * Math.sin(a), center[1] - radius * Math.cos(a)].map(Math.round);
    });
    return { kind, color, points };
  });
  return {
    question_text: `Chạm vào các ${NAMES[target]}`,
    audio_text: `Chạm vào tất cả các ${NAMES[target]} nhé!`,
    keywords_highlight: [NAMES[target]],
    label: `Có ${wanted} ${NAMES[target]}`,
    tip: TIPS[target],
    answer: wanted,
    data: { items, target },
  };
};

const joined = (rng, { figure: id, ask }) => {
  const { points, lines, outline } = figures[id];
  const shapes = shapesIn({ points, lines })[ask];
  const flip = rng.chance(0.5);
  const answer = shapes.length;
  return {
    question_text: `Có mấy ${NAMES[ask]}?`,
    audio_text: `Trong hình có mấy ${NAMES[ask]}?`,
    keywords_highlight: [NAMES[ask]],
    label: `Có ${answer} ${NAMES[ask]}`,
    tip: 'Đếm hình nhỏ trước, rồi hình ghép lại',
    answer,
    options: optionsNear(answer, rng.mix([answer - 1, answer + 1, answer + 2]), rng),
    data: { id, figure: { points: points.map(([x, y]) => [flip ? 400 - x : x, y]), lines, outline }, shapes },
  };
};

/** params.easy, params.hard: các hình ghép { figure, ask }; easy dùng khi Học và Ôn, hard thêm vào khi Kiểm tra. */
export const dem_hinh = ({ easy, hard }, count, { mode, rng }) => {
  // Một hình có thể hỏi cả tam giác lẫn tứ giác. Chỉ dùng một lần, kể cả khi lật hình.
  const pool = rng.mix(mode === 'thi' ? [...easy, ...hard] : easy);
  const distinct = [...new Map(pool.map((item) => [item.figure, item])).values()];
  const learning = mode === 'hoc';
  const joinedCount = Math.min(distinct.length, Math.floor(count / (learning ? 3 : 2)));
  const separate = unique(
    count - joinedCount,
    (i) => loose(rng, i % 2 ? 'tu_giac' : 'tam_giac', learning ? 6 : 8),
    (q) => JSON.stringify(q.data),
  );
  return [...separate, ...distinct.slice(0, joinedCount).map((item) => joined(rng, item))];
};

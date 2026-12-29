/* Bắn tia sáng qua 3 điểm thẳng hàng. */
import { S, C, G, L, R, T, board } from '../art/svg.js';
import { star } from '../art/icons.js';
import { sfx } from '../core/sound.js';

const SKY = [
  [50, 60],
  [120, 280],
  [330, 90],
  [250, 40],
  [90, 150],
  [360, 240],
  [180, 220],
  [290, 300],
];

/** Ba điểm thẳng hàng, xếp từ trái sang phải để nối tia và đặt thước. */
const inOrder = ({ answer, data: { points } }) =>
  [...answer].sort((a, b) => points[a][0] - points[b][0] || points[a][1] - points[b][1]);

const beam = ({ q, $ }, picks, color) => {
  const path = 'M' + picks.map((i) => q.data.points[i].join(' ')).join('L');
  $('#beam').innerHTML = L(path, color, 14, 'opacity=".35"') + L(path, color, 5);
};
const glow = (el, opacity) => el.querySelector('.halo').setAttribute('opacity', opacity);

export default {
  layout: 'stage',
  hint: 'Chạm lần lượt 3 điểm.',
  draw({ q, mem }) {
    mem.picks = [];
    const { points, names } = q.data;
    return S(
      400,
      330,
      board(4, 4, 392, 316, '#1d1a4e', '#0f0d30') +
        SKY.map(([x, y], i) => C(x, y, (i % 3) + 1.5, '#fff', 'opacity=".7"')).join('') +
        '<g id="hint"></g><g id="beam"></g>' +
        points
          .map(
            ([x, y], i) =>
              `<g role="button" tabindex="0" data-tap="point" data-value="${i}" aria-label="Điểm ${names[i]}">${C(x, y, 33, 'transparent')}${C(x, y, 20, '#fff', 'opacity=".25" class="halo"')}${G(x - 15, y - 15, 0.75, star())}${T(x + (x > 330 ? -26 : 26), y - 14, 26, names[i], 'style="fill:#fff"')}</g>`,
          )
          .join(''),
    );
  },
  start: (game) => game.ask('Chạm vào 3 ngôi sao'),
  tap(game, data, el) {
    const { q, mem, $ } = game;
    const i = Number(data.value);
    if (mem.picks.includes(i) || mem.picks.length > 2) return;
    mem.picks.push(i);
    glow(el, 0.9);
    sfx.pop(mem.picks.length);
    if (mem.picks.length > 1) beam(game, mem.picks, '#7fe3ff');
    if (mem.picks.length < 3) return;
    if (mem.picks.every((p) => q.answer.includes(p))) return game.good(this.reveal(game), $('#stage'));
    beam(game, mem.picks, '#ff5a4e');
    game.bad($('#beam'));
    if (game.busy) return;
    game.wait(900, () => {
      mem.picks = [];
      $('#beam').innerHTML = '';
      document.querySelectorAll('#stage [data-tap]').forEach((p) => glow(p, 0.25));
    });
  },
  tip({ q, $ }) {
    const line = inOrder(q);
    const [x, y] = q.data.points[line[0]];
    const [u, v] = q.data.points[line[2]];
    const angle = (Math.atan2(v - y, u - x) * 180) / Math.PI;
    const width = Math.hypot(u - x, v - y);
    const ticks = Array.from({ length: Math.floor(width / 20) + 1 }, (_, i) =>
      L(`M${i * 20} 0v${i % 5 ? 9 : 17}`, '#2b2350', 2.5),
    ).join('');
    $('#hint').innerHTML =
      `<g transform="translate(${x} ${y}) rotate(${angle})">${R(-14, 0, width + 28, 34, 6, '#ffc928')}${ticks}</g>`;
    return 'Đặt thước: 3 điểm nằm sát mép thước';
  },
  reveal(game) {
    beam(game, inOrder(game.q), '#ffe14d');
    return `${game.q.answer.map((i) => game.q.data.names[i]).join(', ')} thẳng hàng`;
  },
};

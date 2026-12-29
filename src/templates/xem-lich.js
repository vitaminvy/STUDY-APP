/* Xem lịch: chạm vào ngày hôm qua, ngày mai, tuần trước, tuần sau. */
import { S, P, R, T, board } from '../art/svg.js';
import { centerOf, fly } from '../core/fx.js';
import { hero } from '../core/ui.js';

const TIPS = {
  7: 'Tuần sau: đi XUỐNG 1 ô',
  '-7': 'Tuần trước: đi LÊN 1 ô',
  1: 'Ngày mai: sang PHẢI 1 ô',
  '-1': 'Hôm qua: sang TRÁI 1 ô',
};
const cellAt = (day, offset) => {
  const i = day - 1 + offset;
  return [22 + (i % 7) * 51, 78 + Math.floor(i / 7) * 49];
};
const capital = (text) => text[0].toUpperCase() + text.slice(1);

export default {
  layout: 'stage',
  hint: 'Chạm thẳng vào ô ngày.',
  draw({ q }) {
    const { day, offset, month } = q.data;
    const pins = [90, 310].map((x) => R(x - 5, -4, 10, 26, 5, '#2b2350')).join('');
    const heads = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']
      .map((t, i) => T(47 + i * 51, 69, 16, t, i === 6 ? 'style="fill:#c22f2c"' : ''))
      .join('');
    const days = Array.from({ length: 31 }, (_, i) => {
      const d = i + 1;
      const [x, y] = cellAt(d, offset);
      return `<g role="button" tabindex="0" data-tap="day" data-value="${d}" aria-label="Ngày ${d}">${R(x + 2, y, 46, 43, 12, d === day ? '#ffc928' : '#fff', 'class="cell"')}${T(x + 25, y + 31, 25, d)}</g>`;
    }).join('');
    return S(
      400,
      330,
      board(8, 8, 384, 318) +
        P('M8 32a24 24 0 0 1 24-24H368a24 24 0 0 1 24 24V48H8z', '#ff5a4e') +
        T(200, 37, 24, month, 'style="fill:#fff"') +
        pins +
        heads +
        '<g id="hint"></g>' +
        days,
    );
  },
  start: (game) => game.ask('Chạm vào ô ngày'),
  tap(game, data, el) {
    const { q, $ } = game;
    const picked = Number(data.value);
    if (picked === q.data.day) return;
    if (picked !== q.answer) {
      el.querySelector('rect').setAttribute('fill', '#ffd0cc');
      return game.bad(el);
    }
    this.reveal(game);
    fly(hero('mung'), 70, centerOf($(`#stage [data-value="${q.data.day}"]`)), centerOf(el), { ms: 900, arc: 60 });
    game.good(`${capital(q.data.when)}: ngày ${q.answer}`, el);
  },
  tip({ q, $ }) {
    const { day, move, offset } = q.data;
    const [x, y] = cellAt(day, offset);
    $('#hint').innerHTML =
      Math.abs(move) === 7 ? R(x - 1, 74, 52, 248, 14, '#8fe3b0') : R(18, y - 4, 362, 51, 14, '#8fe3b0');
    return TIPS[move];
  },
  reveal({ q, $ }) {
    $(`#stage [data-value="${q.answer}"] rect`).setAttribute('fill', '#5fdc94');
    return `Đáp án: ngày ${q.answer}`;
  },
};

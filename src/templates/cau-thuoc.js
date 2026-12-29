/* Đổi dm và cm: mỗi nhịp cầu dài 1 dm, trả lời đúng thì nhân vật qua cầu. */
import { S, C, G, L, P, R, T, nest } from '../art/svg.js';
import { chest } from '../art/props.js';
import { calm } from '../core/fx.js';
import { hero } from '../core/ui.js';
import { sfx } from '../core/sound.js';

/** Nhịp cầu hẹp lại khi cầu dài, để hai bờ luôn đủ chỗ. */
const sizeOf = (n) => Math.min(56, 240 / n);

const span = (x, i, size) =>
  `<g class="wag">${R(x + 1, 156, size - 2, 36, 5, i % 2 ? '#ffc928' : '#ffdf6b')}${Array.from({ length: 9 }, (_, j) =>
    L(`M${x + ((j + 1) * size) / 10} 157v${j === 4 ? 13 : 8}`, '#8a5a00', 2),
  ).join(
    '',
  )}${T(x + size / 2, 188, 14, '1 dm')}<g class="sum">${C(x + size / 2, 216, 19, '#fff')}${T(x + size / 2, 223, 19, (i + 1) * 10)}</g></g>`;

export default {
  layout: 'stage',
  hint: 'Trả lời đúng để qua cầu!',
  draw({ q }) {
    const { n } = q.data;
    const size = sizeOf(n);
    const from = 200 - (n * size) / 2;
    const to = from + n * size;
    const waves = [220, 245, 265]
      .map((y, i) => L(`M${40 + i * 30} ${y}q9 -8 18 0q9 8 18 0M${230 + i * 24} ${y}q9 -8 18 0q9 8 18 0`, '#bfeaff', 4))
      .join('');
    return S(
      400,
      290,
      R(4, 4, 392, 276, 24, '#9fe6ff') +
        C(330, 56, 20, '#ffe14d') +
        P('M4 190H396V256a24 24 0 0 1-24 24H28a24 24 0 0 1-24-24z', '#1f9bf0') +
        waves +
        P(`M4 164H${from}L${from - 8} 280H28a24 24 0 0 1-24-24z`, '#8a4d22') +
        R(4, 154, from - 4, 18, 6, '#4ccb62') +
        P(`M${to} 164H396V256a24 24 0 0 1-24 24H${to + 8}z`, '#8a4d22') +
        R(to, 154, 396 - to, 18, 6, '#4ccb62') +
        G(to + 4, 110, 0.28, nest(chest(), 260, 230)) +
        Array.from({ length: n }, (_, i) => span(from + i * size, i, size)).join('') +
        `<g id="walk">${G(from - 74, 76, 0.38, nest(hero(), 200, 226))}</g>`,
    );
  },
  start: (game) => game.choices(),
  tap(game, data, el) {
    const { q, $ } = game;
    if (Number(data.value) !== q.answer) return game.bad(el);
    el.classList.add('yes');
    game.good(this.reveal(game), el);
    if (!calm)
      $('#walk').animate([{ transform: 'none' }, { transform: `translate(${q.data.n * sizeOf(q.data.n) + 30}px,0)` }], {
        duration: 1100,
        fill: 'forwards',
        easing: 'ease-in-out',
      });
  },
  tip(game) {
    document.querySelectorAll('#stage .wag').forEach((el, i) => {
      el.classList.remove('lit');
      game.wait(100 + i * 450, () => {
        el.classList.add('lit');
        sfx.pop(i);
      });
    });
    return '1 dm = 10 cm. Đếm thêm 10!';
  },
  reveal: ({ q }) => q.label,
};

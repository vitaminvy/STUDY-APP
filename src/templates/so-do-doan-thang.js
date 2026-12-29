/* Lời văn nhiều hơn, ít hơn: nhìn sơ đồ hai thanh, chọn phép tính rồi chọn kết quả. */
import { S, R, T, board } from '../art/svg.js';
import { kid } from '../art/props.js';
import { esc } from '../core/ui.js';
import { sfx } from '../core/sound.js';

const LEFT = 104;
const FULL = 262;
const white = 'style="fill:#fff"';
const sign = (less) => (less ? '−' : '+');

const bar = (y, width, color, shade) => R(LEFT, y, width, 48, 12, color) + R(LEFT, y + 36, width, 12, 6, shade);

export default {
  layout: 'stage',
  hint: 'Chọn phép tính trước.',
  draw({ q, mem }) {
    const { a, d, less, who } = q.data;
    mem.step = 'operation';
    const unit = FULL / Math.max(a, q.answer);
    const known = a * unit;
    const extra = d * unit;
    const asked = q.answer * unit;
    const second = less
      ? bar(134, asked, '#22b573', '#158a55') +
        R(
          LEFT + asked + 3,
          136,
          extra - 4,
          44,
          10,
          '#ffe1de',
          'stroke="#ff5a4e" stroke-width="3" stroke-dasharray="7 5"',
        ) +
        T(LEFT + asked + extra / 2 + 1, 166, 22, d, 'style="fill:#c22f2c"') +
        T(LEFT + asked / 2, 167, 28, '?', white)
      : bar(134, known, '#22b573', '#158a55') +
        R(LEFT + known + 3, 134, extra - 3, 48, 10, '#ffc928') +
        T(LEFT + known + extra / 2, 166, 22, d) +
        T(LEFT + known / 2, 167, 28, '?', white);
    return S(
      400,
      290,
      board(6, 6, 388, 272) +
        kid(52, 66, 0) +
        T(52, 110, 18, esc(who[0])) +
        bar(44, known, '#1f9bf0', '#1270b8') +
        T(LEFT + known / 2, 77, 28, a, white) +
        kid(52, 156, 1) +
        T(52, 200, 18, esc(who[1])) +
        second +
        T(200, 254, 38, `${a} <tspan id="operation" fill="#ff5a4e">◯</tspan> ${d} = <tspan id="result">?</tspan>`),
    );
  },
  start: (game) =>
    game.dock(
      [
        ['+', 'Cộng'],
        ['−', 'Trừ'],
      ]
        .map(
          ([value, name]) =>
            `<button class="ans" data-tap="operation" data-value="${value}"><span style="font-size:1.5em;line-height:1">${value}</span>${name}</button>`,
        )
        .join(''),
      'two',
    ),
  tap(game, data, el) {
    const { q, mem, $ } = game;
    const { who, thing, less } = q.data;
    if (mem.step === 'operation') {
      if (data.value !== sign(less)) return game.bad(el);
      mem.step = 'result';
      $('#operation').textContent = data.value;
      sfx.pop(3);
      game.say('Đúng phép tính rồi! Giờ chọn kết quả.');
      return game.choices();
    }
    if (Number(data.value) !== q.answer) return game.bad(el);
    el.classList.add('yes');
    this.reveal(game);
    game.good(`${who[1]} có ${q.answer} ${thing}`, el);
  },
  tip({ q, mem }) {
    const { a, d, less } = q.data;
    if (mem.step === 'result') return `Tính từng cột: ${a} ${sign(less)} ${d}`;
    return less ? 'Ít hơn là bớt đi: dùng phép trừ' : 'Nhiều hơn là thêm vào: dùng phép cộng';
  },
  reveal({ q, $ }) {
    const { a, d, less } = q.data;
    $('#operation').textContent = sign(less);
    $('#result').textContent = q.answer;
    return `${a} ${sign(less)} ${d} = ${q.answer}`;
  },
};

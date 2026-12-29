/* Đặt tính dọc: cộng cột đơn vị, chạm ô nhớ 1, rồi cộng cột chục. */
import { S, R, T, L, board } from '../art/svg.js';
import { sfx } from '../core/sound.js';
import { speak } from '../core/speech.js';

const tens = (n) => Math.floor(n / 10);
const units = (n) => n % 10;

const markCell = ({ $, mem }) => {
  document.querySelectorAll('#stage .cell').forEach((el) => el.classList.remove('now'));
  $(`#cell-${mem.at} .cell`)?.classList.add('now');
  const carry = $('#cell-carry');
  if (mem.at === 'carry') {
    carry.setAttribute('role', 'button');
    carry.setAttribute('tabindex', 0);
  } else carry.removeAttribute('role');
};

export default {
  layout: 'stage',
  hint: 'Cộng cột đơn vị trước.',
  draw({ q, mem }) {
    const { a, b } = q.data;
    mem.at = 'units';
    const rings = [0, 1, 2, 3, 4].map((i) => R(40 + i * 66, -6, 44, 30, 5, '#98a3c7')).join('');
    const answerCell = (id, x) =>
      `<g id="cell-${id}">${R(x, 246, 84, 62, 14, '#eceafb', 'class="cell"')}${T(x + 42, 298, 56, '')}</g>`;
    return S(
      400,
      330,
      rings +
        board(30, 14, 340, 308, '#d3daf0', '#7d86a8') +
        R(116, 28, 104, 286, 16, '#fff') +
        R(236, 28, 104, 286, 16, '#fff') +
        T(168, 50, 18, 'Chục') +
        T(288, 50, 18, 'Đơn vị') +
        `<g id="cell-carry" data-tap="carry" aria-label="Ô nhớ 1">${R(144, 58, 48, 42, 10, '#fff6cc', 'class="cell" stroke="#d98c00" stroke-width="3" stroke-dasharray="6 5"')}${T(168, 90, 32, '')}</g>` +
        T(168, 154, 60, tens(a)) +
        T(288, 154, 60, units(a)) +
        T(168, 218, 60, tens(b)) +
        T(288, 218, 60, units(b)) +
        L('M58 172h34M75 155v34', '#ff5a4e', 9) +
        L('M52 234H344', '#2b2350', 7) +
        answerCell('tens', 126) +
        answerCell('units', 246),
    );
  },
  start(game) {
    game.keypad();
    markCell(game);
  },
  tap(game, data, el) {
    const { q, mem, $ } = game;
    const { a, b } = q.data;
    if (data.tap === 'carry' && mem.at !== 'carry') return;
    const pressed = data.tap === 'carry' ? 1 : Number(data.value);
    const want = { units: units(a + b), carry: 1, tens: tens(a + b) }[mem.at];
    if (pressed !== want) return game.bad(el);
    $(`#cell-${mem.at} text`).textContent = want;
    sfx.pop(3);
    if (mem.at === 'units') {
      mem.at = 'carry';
      game.say('Chạm ô nháy để nhớ 1.');
      speak('Nhớ một');
    } else if (mem.at === 'carry') {
      mem.at = 'tens';
      game.say('Giờ cộng cột chục, thêm 1 nhớ.');
    } else {
      mem.at = '';
      game.good(this.reveal(game), $('#stage'));
    }
    markCell(game);
  },
  tip({ q, mem }) {
    const { a, b } = q.data;
    const sum = units(a) + units(b);
    if (mem.at === 'units') return `${units(a)} + ${units(b)} = ${sum}, viết ${units(sum)}`;
    if (mem.at === 'carry') return 'Chạm ô nháy để nhớ 1';
    return `${tens(a)} + ${tens(b)}, thêm 1 nhớ`;
  },
  reveal({ q, $ }) {
    const { a, b } = q.data;
    $('#cell-units text').textContent = units(a + b);
    $('#cell-tens text').textContent = tens(a + b);
    $('#cell-carry text').textContent = 1;
    return `${a} + ${b} = ${a + b}`;
  },
};

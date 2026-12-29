/* Đặt tính dọc: cộng cột đơn vị, chạm ô nhớ 1, rồi cộng cột chục. */
import { useImperativeHandle, useState } from 'react';
import { Strokes } from '../art/Art.jsx';
import { L, R, T, board } from '../art/svg.js';
import { sfx } from '../core/sound.js';
import { speak } from '../core/speech.js';
import { Board, Keypad, Tap, useGame } from '../ui/game.jsx';

const tens = (n) => Math.floor(n / 10);
const units = (n) => n % 10;

const frame =
  [0, 1, 2, 3, 4].map((i) => R(40 + i * 66, -6, 44, 30, 5, '#98a3c7')).join('') +
  board(30, 14, 340, 308, '#d3daf0', '#7d86a8') +
  R(116, 28, 104, 286, 16, '#fff') +
  R(236, 28, 104, 286, 16, '#fff') +
  T(168, 50, 18, 'Chục') +
  T(288, 50, 18, 'Đơn vị') +
  L('M58 172h34M75 155v34', '#ff5a4e', 9) +
  L('M52 234H344', '#2b2350', 7);

const AnswerCell = ({ id, x, active, children }) => (
  <g id={`cell-${id}`}>
    <rect className={`cell ${active ? 'now' : ''}`} x={x} y="246" width="84" height="62" rx="14" fill="#eceafb" />
    <text x={x + 42} y="298" fontSize="56">
      {children}
    </text>
  </g>
);

export const DatTinhDoc = ({ ref }) => {
  const { q, good, bad, say } = useGame();
  const { a, b } = q.data;
  const [at, setAt] = useState('units'); // ô đang chờ bé điền: units, carry, tens, rồi hết
  const [filled, setFilled] = useState({});
  const want = { units: units(a + b), carry: 1, tens: tens(a + b) };
  const whole = `${a} + ${b} = ${a + b}`;

  const enter = (value, el) => {
    if (value !== want[at]) return bad(el);
    setFilled({ ...filled, [at]: value });
    sfx.pop(3);
    if (at === 'units') {
      setAt('carry');
      say('Chạm ô nháy để nhớ 1.');
      speak('Nhớ một');
    } else if (at === 'carry') {
      setAt('tens');
      say('Giờ cộng cột chục, thêm 1 nhớ.');
    } else {
      setAt('');
      good(whole);
    }
  };

  useImperativeHandle(ref, () => ({
    tip() {
      const sum = units(a) + units(b);
      if (at === 'units') return `${units(a)} + ${units(b)} = ${sum}, viết ${units(sum)}`;
      if (at === 'carry') return 'Chạm ô nháy để nhớ 1';
      return `${tens(a)} + ${tens(b)}, thêm 1 nhớ`;
    },
    reveal() {
      setFilled(want);
      setAt('');
      return whole;
    },
  }));

  return (
    <>
      <Board width={400} height={330}>
        <Strokes svg={frame} />
        <Tap name="carry" id="cell-carry" label="Ô nhớ 1" enabled={at === 'carry'} onPick={(el) => enter(1, el)}>
          <rect
            className={`cell ${at === 'carry' ? 'now' : ''}`}
            x="144"
            y="58"
            width="48"
            height="42"
            rx="10"
            fill="#fff6cc"
            stroke="#d98c00"
            strokeWidth="3"
            strokeDasharray="6 5"
          />
          <text x="168" y="90" fontSize="32">
            {filled.carry}
          </text>
        </Tap>
        <Strokes
          svg={
            T(168, 154, 60, tens(a)) + T(288, 154, 60, units(a)) + T(168, 218, 60, tens(b)) + T(288, 218, 60, units(b))
          }
        />
        <AnswerCell id="tens" x={126} active={at === 'tens'}>
          {filled.tens}
        </AnswerCell>
        <AnswerCell id="units" x={246} active={at === 'units'}>
          {filled.units}
        </AnswerCell>
      </Board>
      <Keypad onDigit={enter} />
    </>
  );
};

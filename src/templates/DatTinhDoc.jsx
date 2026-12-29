/* Đặt tính dọc, cộng hoặc trừ có nhớ: tính cột đơn vị, chạm ô nhớ 1, rồi tính cột chục.
   Phép trừ làm theo cách trong sách: 1 nhớ được thêm vào số chục ở dưới, nên ô nhớ nằm cạnh số đó. */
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
  L('M52 234H344', '#2b2350', 7);

const SIGNS = { '+': 'M58 172h34M75 155v34', '−': 'M58 172h34' };
const CARRY = { '+': { x: 146, y: 58 }, '−': { x: 190, y: 176 } };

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
  const { a, b, sign } = q.data;
  const adding = sign === '+';
  const carry = CARRY[sign];
  const [at, setAt] = useState('units'); // ô đang chờ bé điền: units, carry, tens, rồi hết
  const [filled, setFilled] = useState({});
  const want = { units: units(q.answer), carry: 1, tens: tens(q.answer) };
  const whole = `${a} ${sign} ${b} = ${q.answer}`;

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
      say(adding ? 'Giờ cộng cột chục, thêm 1 nhớ.' : `Giờ cột chục: ${tens(b)} thêm 1 nhớ, rồi trừ.`);
    } else {
      setAt('');
      good(whole);
    }
  };

  useImperativeHandle(ref, () => ({
    tip() {
      if (at === 'carry') return 'Chạm ô nháy để nhớ 1';
      if (adding) {
        const sum = units(a) + units(b);
        return at === 'units'
          ? `${units(a)} + ${units(b)} = ${sum}, viết ${units(sum)}`
          : `${tens(a)} + ${tens(b)}, thêm 1 nhớ`;
      }
      return at === 'units'
        ? `${units(a)} không trừ được ${units(b)}. Lấy ${10 + units(a)}\u00a0−\u00a0${units(b)}`
        : `${tens(b)} thêm 1 là ${tens(b) + 1}. Lấy ${tens(a)}\u00a0−\u00a0${tens(b) + 1}`;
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
        <Strokes svg={frame + L(SIGNS[sign], '#ff5a4e', 9)} />
        <Tap name="carry" id="cell-carry" label="Ô nhớ 1" enabled={at === 'carry'} onPick={(el) => enter(1, el)}>
          <rect
            className={`cell ${at === 'carry' ? 'now' : ''}`}
            x={carry.x}
            y={carry.y}
            width="44"
            height="42"
            rx="10"
            fill="#fff6cc"
            stroke="#d98c00"
            strokeWidth="3"
            strokeDasharray="6 5"
          />
          <text x={carry.x + 22} y={carry.y + 32} fontSize="32">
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

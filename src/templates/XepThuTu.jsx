/* Xếp số: chạm các thẻ số theo đúng thứ tự, thẻ nhảy lên toa tàu. */
import { useImperativeHandle, useState } from 'react';
import { Strokes } from '../art/Art.jsx';
import { wagonColor } from '../art/train.js';
import { C, L, R, board } from '../art/svg.js';
import { sfx } from '../core/sound.js';
import { Ask, Board, Tap, useGame } from '../ui/game.jsx';

const wagon = (x, width, i) =>
  R(x, 196, width, 46, 10, wagonColor(i)) +
  R(x, 228, width, 14, 7, '#0003') +
  [0.25, 0.75].map((at) => C(x + width * at, 246, 10, '#2b2350') + C(x + width * at, 246, 5, '#ffc928')).join('');

export const XepThuTu = ({ ref }) => {
  const { q, good, bad } = useGame();
  const { numbers, down } = q.data;
  const [placed, setPlaced] = useState(0); // đã xếp đúng mấy số
  const [hint, setHint] = useState(false);
  const step = 372 / numbers.length;
  const width = Math.min(step - 8, 84);
  const left = (i) => 14 + i * step + (step - width) / 2;
  const next = q.answer[placed];
  const whole = q.answer.join(down ? ' > ' : ' < ');

  const pick = (number, el) => {
    if (number !== next) return bad(el);
    setPlaced(placed + 1);
    setHint(false);
    sfx.pop(placed + 1);
    if (placed + 1 === numbers.length) good(q.label);
  };

  useImperativeHandle(ref, () => ({
    tip() {
      setHint(true);
      return `So hàng chục trước. Số ${down ? 'lớn' : 'bé'} nhất còn lại là ${next}`;
    },
    reveal() {
      setPlaced(numbers.length);
      return whole;
    },
  }));

  return (
    <>
      <Board width={400} height={290}>
        <Strokes
          svg={
            board(6, 6, 388, 272) +
            L('M20 260H380', '#98a3c7', 6) +
            numbers.map((_, i) => wagon(left(i), width, i)).join('')
          }
        />
        {q.answer.slice(0, placed).map((number, i) => (
          <g key={number} className="landed">
            <rect x={left(i) + 4} y="142" width={width - 8} height="56" rx="12" fill="#ffc928" />
            <text x={left(i) + width / 2} y="182" fontSize="34">
              {number}
            </text>
          </g>
        ))}
        {numbers.map(
          (number, i) =>
            q.answer.indexOf(number) >= placed && (
              <Tap key={number} name="card" value={number} label={`Số ${number}`} onPick={(el) => pick(number, el)}>
                <rect
                  className={`cell ${hint && number === next ? 'now' : ''}`}
                  x={left(i)}
                  y="30"
                  width={width}
                  height="84"
                  rx="16"
                  fill="#fff"
                  stroke="#1f9bf0"
                  strokeWidth="5"
                />
                <text x={left(i) + width / 2} y="86" fontSize="40">
                  {number}
                </text>
              </Tap>
            ),
        )}
      </Board>
      <Ask>{down ? 'Chạm số lớn nhất trước' : 'Chạm số bé nhất trước'}</Ask>
    </>
  );
};

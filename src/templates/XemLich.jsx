/* Xem lịch: chạm vào ngày hôm qua, ngày mai, tuần trước, tuần sau. */
import { useImperativeHandle, useRef, useState } from 'react';
import { Strokes } from '../art/Art.jsx';
import { P, R, T, board } from '../art/svg.js';
import { centerOf, fly } from '../core/fx.js';
import { useHero } from '../ui/Controls.jsx';
import { Ask, Board, Tap, useGame } from '../ui/game.jsx';

const TIPS = {
  7: 'Tuần sau: đi XUỐNG 1 ô',
  '-7': 'Tuần trước: đi LÊN 1 ô',
  1: 'Ngày mai: sang PHẢI 1 ô',
  '-1': 'Hôm qua: sang TRÁI 1 ô',
};
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const cellAt = (day, offset) => {
  const i = day - 1 + offset;
  return [22 + (i % 7) * 51, 78 + Math.floor(i / 7) * 49];
};
const capital = (text) => text[0].toUpperCase() + text.slice(1);

const frame =
  board(8, 8, 384, 318) +
  P('M8 32a24 24 0 0 1 24-24H368a24 24 0 0 1 24 24V48H8z', '#ff5a4e') +
  [90, 310].map((x) => R(x - 5, -4, 10, 26, 5, '#2b2350')).join('') +
  ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']
    .map((t, i) => T(47 + i * 51, 69, 16, t, i === 6 ? 'style="fill:#c22f2c"' : ''))
    .join('');

export const XemLich = ({ ref }) => {
  const { q, good, bad } = useGame();
  const { day, move, offset, month, when } = q.data;
  const [wrong, setWrong] = useState([]);
  const [hint, setHint] = useState(false);
  const [shown, setShown] = useState(false);
  const today = useRef(null);
  const hero = useHero();

  const pick = (picked, el) => {
    if (picked === day) return;
    if (picked !== q.answer) {
      setWrong([...wrong, picked]);
      return bad(el);
    }
    setShown(true);
    fly(hero.draw('mung'), 70, centerOf(today.current), centerOf(el), { ms: 900, arc: 60 });
    good(`${capital(when)}: ngày ${q.answer}`, el);
  };

  useImperativeHandle(ref, () => ({
    tip() {
      setHint(true);
      return TIPS[move];
    },
    reveal() {
      setShown(true);
      return `Đáp án: ngày ${q.answer}`;
    },
  }));

  const colorOf = (d) => {
    if (shown && d === q.answer) return '#5fdc94';
    if (d === day) return '#ffc928';
    return wrong.includes(d) ? '#ffd0cc' : '#fff';
  };
  const [x, y] = cellAt(day, offset);
  return (
    <>
      <Board width={400} height={330}>
        <Strokes svg={frame} />
        <text x="200" y="37" fontSize="24" style={{ fill: '#fff' }}>
          {month}
        </text>
        {hint &&
          (Math.abs(move) === 7 ? (
            <rect x={x - 1} y="74" width="52" height="248" rx="14" fill="#8fe3b0" />
          ) : (
            <rect x="18" y={y - 4} width="362" height="51" rx="14" fill="#8fe3b0" />
          ))}
        {DAYS.map((d) => {
          const [cx, cy] = cellAt(d, offset);
          return (
            <Tap
              key={d}
              name="day"
              value={d}
              label={`Ngày ${d}`}
              onPick={(el) => pick(d, el)}
              ref={d === day ? today : undefined}
            >
              <rect className="cell" x={cx + 2} y={cy} width="46" height="43" rx="12" fill={colorOf(d)} />
              <text x={cx + 25} y={cy + 31} fontSize="25">
                {d}
              </text>
            </Tap>
          );
        })}
      </Board>
      <Ask>Chạm vào ô ngày</Ask>
    </>
  );
};

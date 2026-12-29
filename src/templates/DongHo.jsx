/* Đồng hồ kim: đọc giờ (chọn đáp án), hoặc chỉnh kim cho đúng giờ (chạm số cho kim ngắn, rồi kim dài). */
import { useImperativeHandle, useState } from 'react';
import { Strokes } from '../art/Art.jsx';
import { C, L, R } from '../art/svg.js';
import { sfx } from '../core/sound.js';
import { Ask, Board, Choices, Tap, useGame } from '../ui/game.jsx';

const X = 200;
const Y = 146;
const around = (n, radius, of = 12) => {
  const angle = (n / of) * 2 * Math.PI;
  return [X + radius * Math.sin(angle), Y - radius * Math.cos(angle)];
};
const face =
  R(120, 262, 34, 22, 8, '#c22f2c') +
  R(246, 262, 34, 22, 8, '#c22f2c') +
  C(X, Y, 140, '#ff5a4e') +
  C(X, Y, 125, '#fff8e3') +
  Array.from({ length: 60 }, (_, i) => {
    const [x, y] = around(i, 120, 60);
    const [u, v] = around(i, i % 5 ? 115 : 111, 60);
    return L(`M${x} ${y}L${u} ${v}`, '#2b2350', i % 5 ? 1.5 : 4);
  }).join('');

const Hand = ({ angle, length, width, color }) => (
  <line
    className="hand"
    x1={X}
    y1={Y + 14}
    x2={X}
    y2={Y - length}
    stroke={color}
    strokeWidth={width}
    strokeLinecap="round"
    style={{ transform: `rotate(${angle}deg)`, transformOrigin: `${X}px ${Y}px` }}
  />
);

const HOUR = '#ff5a4e';
const MINUTE = '#1270b8';

export const DongHo = ({ ref }) => {
  const { q, good, bad, say } = useGame();
  const { hour, minute, set } = q.data;
  const [step, setStep] = useState(set ? 'hour' : 'done'); // hour, minute, done
  const mark = minute / 5 || 12; // số mà kim dài phải chỉ
  const [hint, setHint] = useState(false);

  const turn = (number, el) => {
    if (number !== (step === 'hour' ? hour : mark)) return bad(el);
    setHint(false);
    sfx.pop(3);
    if (step === 'hour') {
      setStep('minute');
      return say('Đúng rồi! Giờ chỉnh kim dài màu xanh.');
    }
    setStep('done');
    good(q.label);
  };

  useImperativeHandle(ref, () => ({
    tip() {
      setHint(true);
      if (!set) return q.tip;
      return step === 'hour' ? `Kim ngắn chỉ số ${hour}` : `${minute} phút thì kim dài chỉ số ${mark}`;
    },
    reveal() {
      setStep('done');
      return q.label;
    },
  }));

  const done = step === 'done';
  const glow = hint && (step === 'hour' ? hour : mark);
  return (
    <>
      <Board width={400} height={290}>
        <Strokes svg={face} />
        {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => {
          const [x, y] = around(n, 92);
          return (
            <Tap key={n} name="number" value={n} label={`Số ${n}`} enabled={!done} onPick={(el) => turn(n, el)}>
              <circle
                className={`cell ${n === glow && !done ? 'now' : ''}`}
                cx={x}
                cy={y}
                r="23"
                fill={n === glow ? '#ffe066' : set ? '#f3e4bd' : 'transparent'}
              />
              <text x={x} y={y + 10} fontSize="28">
                {n}
              </text>
            </Tap>
          );
        })}
        <g style={{ pointerEvents: 'none' }}>
          <Hand
            angle={step === 'hour' ? 0 : (hour % 12) * 30 + (done ? minute / 2 : 0)}
            length={40}
            width={12}
            color={HOUR}
          />
          <Hand angle={done ? minute * 6 : 0} length={64} width={7} color={MINUTE} />
          <circle cx={X} cy={Y} r="10" fill="#2b2350" />
        </g>
      </Board>
      {set ? (
        <Ask>{step === 'hour' ? 'Kim ngắn chỉ số mấy?' : 'Kim dài chỉ số mấy?'}</Ask>
      ) : (
        <Choices items={q.options} answer={q.answer} onRight={(el) => good(q.label, el)} />
      )}
    </>
  );
};

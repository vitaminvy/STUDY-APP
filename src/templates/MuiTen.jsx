/* Dãy mũi tên: nhân vật nhảy qua từng tảng đá, mỗi bước là một phép cộng hoặc trừ. */
import { useImperativeHandle, useState } from 'react';
import { Strokes } from '../art/Art.jsx';
import { E, G, L, P, R, nest } from '../art/svg.js';
import { sfx } from '../core/sound.js';
import { useHero } from '../ui/Controls.jsx';
import { Board, Choices, useGame } from '../ui/game.jsx';

const pond =
  R(4, 4, 392, 276, 24, '#9fe6ff') +
  P('M4 176H396V256a24 24 0 0 1-24 24H28a24 24 0 0 1-24-24z', '#1f9bf0') +
  [30, 170, 300].map((x) => L(`M${x} 266q9 -8 18 0q9 8 18 0`, '#bfeaff', 4)).join('');
const stone = (x) =>
  E(x, 236, 54, 20, '#1270b8') + R(x - 50, 188, 100, 46, 22, '#7d86a8') + E(x, 192, 50, 16, '#b9c2dd');

export const MuiTen = ({ ref }) => {
  const { q, good, say } = useGame();
  const { start, steps } = q.data;
  const [done, setDone] = useState(0); // đã nhảy được mấy bước
  const hero = useHero();
  const gap = 260 / steps.length;
  const at = (i) => 70 + i * gap;
  const values = [start, ...steps.map((s) => s.result)];
  const step = steps[Math.min(done, steps.length - 1)];
  const sum = `${values[Math.min(done, steps.length - 1)]}\u00a0${step.sign}\u00a0${step.n}`;

  const jump = (el) => {
    setDone(done + 1);
    if (done + 1 === steps.length) return good(q.label, el);
    sfx.pop(done + 2);
    say(`Được ${step.result}. Giờ ${steps[done + 1].sign === '+' ? 'cộng' : 'trừ'} ${steps[done + 1].n}.`);
  };

  useImperativeHandle(ref, () => ({
    tip: () => `Làm từ trái sang phải: ${sum}`,
    reveal() {
      setDone(steps.length);
      return q.label;
    },
  }));

  return (
    <>
      <Board width={400} height={290}>
        <Strokes svg={pond + values.map((_, i) => stone(at(i))).join('')} />
        {steps.map(({ sign, n }, i) => (
          <g key={i} opacity={i === done ? 1 : 0.55}>
            <Strokes
              svg={
                L(`M${at(i) + 18} 82Q${at(i) + gap / 2} 46 ${at(i + 1) - 18} 80`, '#2b2350', 5) +
                L(`M${at(i + 1) - 33} 76l15 5l3 -15`, '#2b2350', 5)
              }
            />
            <rect
              x={at(i) + gap / 2 - 40}
              y="22"
              width="80"
              height="40"
              rx="20"
              fill={sign === '+' ? '#158a55' : '#c22f2c'}
            />
            <text x={at(i) + gap / 2} y="52" fontSize="28" style={{ fill: '#fff' }}>
              {sign} {n}
            </text>
          </g>
        ))}
        {values.map((value, i) => (
          <text key={i} x={at(i)} y="226" fontSize="34" style={{ fill: '#fff' }}>
            {i <= done ? value : '?'}
          </text>
        ))}
        <g className="hopper" style={{ transform: `translateX(${at(done) - 40}px)` }}>
          <Strokes key={done} className={done ? 'hopping' : ''} svg={G(0, 100, 0.4, nest(hero.draw(), 200, 226))} />
        </g>
      </Board>
      {/* Bước cuối xong thì giữ nguyên các nút để bé nhìn lại đáp án. */}
      <Choices key={Math.min(done, steps.length - 1)} items={step.options} answer={step.result} onRight={jump} />
    </>
  );
};

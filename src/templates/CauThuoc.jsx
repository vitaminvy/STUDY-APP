/* Đổi dm và cm: mỗi nhịp cầu dài 1 dm, trả lời đúng thì nhân vật qua cầu. */
import { useImperativeHandle, useRef, useState } from 'react';
import { Strokes } from '../art/Art.jsx';
import { chest } from '../art/props.js';
import { C, G, L, P, R, T, nest } from '../art/svg.js';
import { calm } from '../core/fx.js';
import { useLater } from '../core/hooks.js';
import { sfx } from '../core/sound.js';
import { useHero } from '../ui/Controls.jsx';
import { Board, Choices, useGame } from '../ui/game.jsx';

/** Nhịp cầu hẹp lại khi cầu dài, để hai bờ luôn đủ chỗ. */
const sizeOf = (n) => Math.min(56, 240 / n);

const landscape = (from, to) =>
  R(4, 4, 392, 276, 24, '#9fe6ff') +
  C(330, 56, 20, '#ffe14d') +
  P('M4 190H396V256a24 24 0 0 1-24 24H28a24 24 0 0 1-24-24z', '#1f9bf0') +
  [220, 245, 265]
    .map((y, i) => L(`M${40 + i * 30} ${y}q9 -8 18 0q9 8 18 0M${230 + i * 24} ${y}q9 -8 18 0q9 8 18 0`, '#bfeaff', 4))
    .join('') +
  P(`M4 164H${from}L${from - 8} 280H28a24 24 0 0 1-24-24z`, '#8a4d22') +
  R(4, 154, from - 4, 18, 6, '#4ccb62') +
  P(`M${to} 164H396V256a24 24 0 0 1-24 24H${to + 8}z`, '#8a4d22') +
  R(to, 154, 396 - to, 18, 6, '#4ccb62') +
  G(to + 4, 110, 0.28, nest(chest(), 260, 230));

const spanArt = (x, i, size) =>
  R(x + 1, 156, size - 2, 36, 5, i % 2 ? '#ffc928' : '#ffdf6b') +
  Array.from({ length: 9 }, (_, j) => L(`M${x + ((j + 1) * size) / 10} 157v${j === 4 ? 13 : 8}`, '#8a5a00', 2)).join(
    '',
  ) +
  T(x + size / 2, 188, 14, '1 dm');

export const CauThuoc = ({ ref }) => {
  const { q, good } = useGame();
  const { n } = q.data;
  const size = sizeOf(n);
  const from = 200 - (n * size) / 2;
  const [lit, setLit] = useState(0); // số nhịp cầu đã đếm khi xem mẹo
  const walker = useRef(null);
  const { wait } = useLater();
  const hero = useHero();

  useImperativeHandle(ref, () => ({
    tip() {
      setLit(0);
      for (let i = 0; i < n; i++)
        wait(100 + i * 450, () => {
          setLit(i + 1);
          sfx.pop(i);
        });
      return '1 dm = 10 cm. Đếm thêm 10!';
    },
    reveal: () => q.label,
  }));

  const cross = (el) => {
    good(q.label, el);
    if (calm) return;
    walker.current.animate([{ transform: 'none' }, { transform: `translate(${n * size + 30}px,0)` }], {
      duration: 1100,
      fill: 'forwards',
      easing: 'ease-in-out',
    });
  };

  return (
    <>
      <Board width={400} height={290}>
        <Strokes svg={landscape(from, from + n * size)} />
        {Array.from({ length: n }, (_, i) => (
          <g key={i} className={`wag ${i < lit ? 'lit' : ''}`}>
            <Strokes svg={spanArt(from + i * size, i, size)} />
            <g className="sum">
              <circle cx={from + (i + 0.5) * size} cy="216" r="19" fill="#fff" />
              <text x={from + (i + 0.5) * size} y="223" fontSize="19">
                {(i + 1) * 10}
              </text>
            </g>
          </g>
        ))}
        <g ref={walker}>
          <Strokes svg={G(from - 74, 76, 0.38, nest(hero.draw(), 200, 226))} />
        </g>
      </Board>
      <Choices items={q.options} answer={q.answer} onRight={cross} />
    </>
  );
};

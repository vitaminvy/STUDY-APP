/* Bắn tia sáng qua 3 điểm thẳng hàng. */
import { useImperativeHandle, useRef, useState } from 'react';
import { Strokes } from '../art/Art.jsx';
import { star } from '../art/icons.js';
import { C, G, L, R, board } from '../art/svg.js';
import { useLater } from '../core/hooks.js';
import { sfx } from '../core/sound.js';
import { Ask, Board, Tap, useGame } from '../ui/game.jsx';

const SKY = [
  [50, 60],
  [120, 280],
  [330, 90],
  [250, 40],
  [90, 150],
  [360, 240],
  [180, 220],
  [290, 300],
];
const frame =
  board(4, 4, 392, 316, '#1d1a4e', '#0f0d30') +
  SKY.map(([x, y], i) => C(x, y, (i % 3) + 1.5, '#fff', 'opacity=".7"')).join('');

/** Ba điểm thẳng hàng, xếp từ trái sang phải để nối tia và đặt thước. */
const inOrder = ({ answer, data: { points } }) =>
  [...answer].sort((a, b) => points[a][0] - points[b][0] || points[a][1] - points[b][1]);

const beamArt = (points, picks, color) => {
  const path = 'M' + picks.map((i) => points[i].join(' ')).join('L');
  return L(path, color, 14, 'opacity=".35"') + L(path, color, 5);
};

/** Cây thước đặt dọc theo ba điểm. */
const rulerArt = (q) => {
  const line = inOrder(q);
  const [x, y] = q.data.points[line[0]];
  const [u, v] = q.data.points[line[2]];
  const angle = (Math.atan2(v - y, u - x) * 180) / Math.PI;
  const width = Math.hypot(u - x, v - y);
  const ticks = Array.from({ length: Math.floor(width / 20) + 1 }, (_, i) =>
    L(`M${i * 20} 0v${i % 5 ? 9 : 17}`, '#2b2350', 2.5),
  ).join('');
  return `<g transform="translate(${x} ${y}) rotate(${angle})">${R(-14, 0, width + 28, 34, 6, '#ffc928')}${ticks}</g>`;
};

export const DiemThangHang = ({ ref }) => {
  const { q, mode, good, bad } = useGame();
  const { points, names } = q.data;
  const [picks, setPicks] = useState([]);
  const [beam, setBeam] = useState(null); // { line, color }
  const [hint, setHint] = useState(false);
  const beamRef = useRef(null);
  const { wait } = useLater();

  const reveal = () => {
    setBeam({ line: inOrder(q), color: '#ffe14d' });
    return `${q.answer.map((i) => names[i]).join(', ')} thẳng hàng`;
  };
  const pick = (i, el) => {
    if (picks.includes(i) || picks.length > 2) return;
    const next = [...picks, i];
    setPicks(next);
    sfx.pop(next.length);
    if (next.length > 1) setBeam({ line: next, color: '#7fe3ff' });
    if (next.length < 3) return;
    if (next.every((p) => q.answer.includes(p))) return good(reveal());
    setBeam({ line: next, color: '#ff5a4e' });
    bad(beamRef.current || el);
    if (mode === 'thi') return;
    wait(900, () => {
      setPicks([]);
      setBeam(null);
    });
  };

  useImperativeHandle(ref, () => ({
    tip() {
      setHint(true);
      return 'Đặt thước: 3 điểm nằm sát mép thước';
    },
    reveal,
  }));

  return (
    <>
      <Board width={400} height={330}>
        <Strokes svg={frame} />
        <Strokes svg={hint ? rulerArt(q) : ''} />
        <g ref={beamRef}>
          <Strokes svg={beam ? beamArt(points, beam.line, beam.color) : ''} />
        </g>
        {points.map(([x, y], i) => (
          <Tap key={i} name="point" value={i} label={`Điểm ${names[i]}`} onPick={(el) => pick(i, el)}>
            <circle cx={x} cy={y} r="33" fill="transparent" />
            <circle cx={x} cy={y} r="20" fill="#fff" opacity={picks.includes(i) ? 0.9 : 0.25} />
            <Strokes svg={G(x - 15, y - 15, 0.75, star())} />
            <text x={x + (x > 330 ? -26 : 26)} y={y - 14} fontSize="26" style={{ fill: '#fff' }}>
              {names[i]}
            </text>
          </Tap>
        ))}
      </Board>
      <Ask>Chạm vào 3 ngôi sao</Ask>
    </>
  );
};

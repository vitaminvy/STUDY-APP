/* Cân đĩa: đặt quả cân lên đĩa bên phải cho tới khi cân thăng bằng. */
import { useImperativeHandle, useState } from 'react';
import { Strokes } from '../art/Art.jsx';
import { scale } from '../art/scale.js';
import { board } from '../art/svg.js';
import { sfx } from '../core/sound.js';
import { Board, Dock, useGame } from '../ui/game.jsx';

const total = (list) => list.reduce((sum, kg) => sum + kg, 0);
/** Cách đặt ít quả cân nhất: luôn lấy quả nặng nhất còn vừa. */
const fill = (kg, weights) => {
  const list = [];
  for (const w of [...weights].sort((a, b) => b - a)) while (total(list) + w <= kg) list.push(w);
  return list;
};

export const CanDia = ({ ref }) => {
  const { q, tap, good, bad, say } = useGame();
  const { weights } = q.data;
  const [placed, setPlaced] = useState([]);
  const left = q.answer - total(placed);
  const equation = (list) => `${list.map((kg) => `${kg} kg`).join(' + ')} = ${q.answer} kg`;

  const put = (kg, el) => {
    if (kg > left) return bad(el);
    const next = [...placed, kg];
    setPlaced(next);
    sfx.pop(next.length);
    if (kg === left) return good(next.length > 1 ? equation(next) : `Vừa đúng ${q.answer} kg`);
    say(`Đã đặt ${total(next)} kg.`);
  };

  useImperativeHandle(ref, () => ({
    tip: () => `Còn thiếu ${left} kg. Đặt quả ${fill(left, weights)[0]} kg`,
    reveal() {
      const list = [...placed, ...fill(left, weights)];
      setPlaced(list);
      return equation(list);
    },
  }));

  return (
    <>
      <Board width={400} height={290}>
        <Strokes svg={board(6, 6, 388, 272)} />
        <Strokes svg={scale({ weights: placed, tilt: -left / q.answer, label: `${q.answer} kg` })} />
      </Board>
      <Dock>
        {weights.map((kg) => (
          <button key={kg} className="ans sm" data-tap="weight" data-value={kg} onClick={tap((el) => put(kg, el))}>
            {kg} kg
          </button>
        ))}
      </Dock>
    </>
  );
};

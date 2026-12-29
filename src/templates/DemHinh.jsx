/* Đếm hình: chạm từng hình cần tìm trong các hình rời, hoặc đếm hình trong một hình ghép rồi chọn đáp án. */
import { useImperativeHandle, useRef, useState } from 'react';
import { Strokes } from '../art/Art.jsx';
import { board } from '../art/svg.js';
import { useLater } from '../core/hooks.js';
import { sfx } from '../core/sound.js';
import { speak } from '../core/speech.js';
import { Ask, Board, Choices, Tap, useGame } from '../ui/game.jsx';

const pointsOf = (points) => points.map((p) => p.join()).join(' ');
const middle = (points, axis) => points.reduce((sum, p) => sum + p[axis], 0) / points.length;
const frame = board(6, 6, 388, 280);

/** Các hình rời: q.data.items = [{ kind, color, points }] hoặc hình tròn { kind, color, center, radius }. */
const Loose = ({ ref }) => {
  const { q, good, bad } = useGame();
  const { items, target } = q.data;
  const [found, setFound] = useState([]);
  const [hint, setHint] = useState(false);
  const targets = items.flatMap((item, i) => (item.kind === target ? [i] : []));

  const pick = (i, el) => {
    if (found.includes(i)) return;
    if (!targets.includes(i)) return bad(el);
    const next = [...found, i];
    setFound(next);
    setHint(false);
    sfx.pop(next.length);
    if (next.length === targets.length) return good(q.label);
    speak(next.length);
  };
  useImperativeHandle(ref, () => ({
    tip() {
      setHint(true);
      return q.tip;
    },
    reveal() {
      setFound(targets);
      return q.label;
    },
  }));

  const next = targets.find((i) => !found.includes(i));
  return (
    <>
      <Board width={400} height={294}>
        <Strokes svg={frame} />
        {items.map(({ color, points, center, radius }, i) => {
          const order = found.indexOf(i);
          const look = {
            className: `cell ${hint && i === next ? 'now' : ''}`,
            fill: order < 0 ? color : '#ffc928',
            stroke: '#2b2350',
            strokeWidth: 4,
            strokeLinejoin: 'round',
          };
          const [x, y] = center || [middle(points, 0), middle(points, 1)];
          return (
            <Tap key={i} name="shape" value={i} label={`Hình ${i + 1}`} onPick={(el) => pick(i, el)}>
              {points ? <polygon points={pointsOf(points)} {...look} /> : <circle cx={x} cy={y} r={radius} {...look} />}
              {order >= 0 && (
                <text x={x} y={y + 12} fontSize="34">
                  {order + 1}
                </text>
              )}
            </Tap>
          );
        })}
      </Board>
      <Ask>Chạm từng hình</Ask>
    </>
  );
};

/** Hình ghép: q.data.figure = { points, lines }, q.data.shapes là danh sách đỉnh của từng hình phải đếm. */
const Joined = ({ ref }) => {
  const { q, good } = useGame();
  const { figure, shapes } = q.data;
  const [shown, setShown] = useState(-1); // mẹo đang tô hình thứ mấy
  const showing = useRef(false);
  const { wait } = useLater();
  const corners = (list) => list.map((i) => figure.points[i]);

  useImperativeHandle(ref, () => ({
    tip() {
      if (showing.current) return;
      showing.current = true;
      shapes.forEach((_, i) =>
        wait(1400 + i * 1100, () => {
          if (!showing.current) return;
          setShown(i);
          sfx.pop(i);
          speak(i + 1);
        }),
      );
      wait(1400 + shapes.length * 1100, () => {
        showing.current = false;
        setShown(-1);
      });
      return q.tip;
    },
    reveal: () => q.label,
  }));

  return (
    <>
      <Board width={400} height={294}>
        <Strokes svg={frame} />
        <polygon points={pointsOf(corners(figure.outline))} fill="#bfeaff" />
        {shown >= 0 && <polygon points={pointsOf(corners(shapes[shown]))} fill="#ffc928" />}
        {figure.lines.map((line) => (
          <polyline
            key={line.join()}
            points={pointsOf(corners(line))}
            fill="none"
            stroke="#2b2350"
            strokeWidth="6"
            strokeLinecap="round"
          />
        ))}
        {shown >= 0 && (
          <text x={middle(corners(shapes[shown]), 0)} y={middle(corners(shapes[shown]), 1) + 14} fontSize="42">
            {shown + 1}
          </text>
        )}
      </Board>
      <Choices
        items={q.options}
        answer={q.answer}
        onRight={(el) => {
          showing.current = false;
          good(q.label, el);
        }}
      />
    </>
  );
};

export const DemHinh = ({ ref }) => (useGame().q.data.figure ? <Joined ref={ref} /> : <Loose ref={ref} />);

/* Đoàn tàu: mỗi toa có số quả bằng nhau, dùng cho bảng nhân. */
import { useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { Strokes } from '../art/Art.jsx';
import {
  WAGON,
  locomotive,
  trainWidth,
  wagonBack,
  wagonBadge,
  wagonColor,
  wagonFront,
  wagonFruits,
} from '../art/train.js';
import { calm } from '../core/fx.js';
import { useLater } from '../core/hooks.js';
import { sfx } from '../core/sound.js';
import { hush, speak } from '../core/speech.js';
import { Ask, Board, Choices, Tap, useGame } from '../ui/game.jsx';

const DRIVE = 900;
const STAY = 'translateX(-50%)';
const drive = (el, from, to, easing) =>
  calm ? null : el.animate([{ transform: from }, { transform: to }], { duration: DRIVE, easing, fill: 'both' });

/** sum: số hiện trên toa, rỗng thì chưa hiện. empty: toa trống chờ bé xếp quả. */
const Wagon = ({ index, data, empty, sum, onFill }) => {
  const parts = (
    <g transform={`translate(${index * WAGON + 6} 24)`}>
      <Strokes svg={wagonBack} />
      <Strokes className="fruits" svg={wagonFruits(data.base, data.fruit)} />
      <rect className="box" x="0" y="72" width="98" height="42" rx="9" fill={wagonColor(index)} />
      <Strokes svg={wagonFront} />
      <g className="sum">
        <Strokes svg={wagonBadge} />
        <text x="49" y="13" fontSize="26" style={{ fill: '#ffc928' }}>
          {sum}
        </text>
      </g>
    </g>
  );
  return (
    <Tap
      name={empty ? 'wagon' : undefined}
      value={empty ? index : undefined}
      label={`Toa ${index + 1}`}
      enabled={empty}
      onPick={onFill}
      className={`wag ${empty ? 'empty' : ''} ${sum ? 'lit' : ''}`}
    >
      {parts}
    </Tap>
  );
};

export const DoanTau = ({ ref }) => {
  const { q, mode, good, say } = useGame();
  const { base, n } = q.data;
  const exam = mode === 'thi'; // không có tàu để đếm: bé trả lời thẳng để ném sao vào Boss
  const learning = mode === 'hoc';
  const [sums, setSums] = useState({}); // số đang hiện trên từng toa
  const [filled, setFilled] = useState([]); // các toa bé đã xếp quả khi Học
  const [ready, setReady] = useState(!learning);
  const [moving, setMoving] = useState(!exam);
  const tipping = useRef(false);
  const train = useRef(null);
  const { wait } = useLater();
  const whole = `${base} × ${n} = ${base * n}`;

  useLayoutEffect(() => {
    if (exam) return;
    const ride = drive(train.current, 'translateX(-160vw)', STAY, 'cubic-bezier(.2,.8,.3,1)');
    const stop = setTimeout(() => setMoving(false), DRIVE);
    return () => {
      ride?.cancel();
      clearTimeout(stop);
    };
  }, [exam]);

  const fill = (i) => {
    const count = filled.length + 1;
    const sum = count * base;
    // Bé có thể chạm toa theo thứ tự bất kì, số trên toa luôn là tổng đang có.
    setFilled([...filled, i]);
    setSums({ ...sums, [i]: sum });
    sfx.pop(count);
    speak(sum);
    say(`${count} toa có ${sum} quả.`);
    if (count < n) return;
    wait(DRIVE, () => {
      speak(q.audio_text);
      say(`${base} lấy ${n} lần.`);
      setReady(true);
    });
  };

  useImperativeHandle(ref, () => ({
    tip() {
      if (learning && filled.length < n) return 'Chạm vào toa đang nháy.';
      if (tipping.current) return;
      tipping.current = true;
      setSums({});
      for (let i = 0; i < n; i++)
        wait(1500 + i * 700, () => {
          if (!tipping.current) return;
          setSums((old) => ({ ...old, [i]: (i + 1) * base }));
          sfx.pop(i);
          speak((i + 1) * base);
        });
      wait(1500 + n * 700, () => (tipping.current = false));
      const steps = Array.from({ length: n }, (_, i) => (i + 1) * base).join(', ');
      return { text: `Đếm thêm ${base}: ${steps}`, audio: `Đếm thêm ${base} nhé` };
    },
    reveal: () => whole,
    leave() {
      if (exam) return 0;
      hush();
      setMoving(true);
      drive(train.current, STAY, 'translateX(160vw)', 'ease-in');
      return 800;
    },
  }));

  return (
    <>
      {!exam && (
        <>
          <div className="rail" />
          <div className={`train ${moving ? 'move' : ''}`} id="train" ref={train}>
            <Board
              width={trainWidth(n)}
              height={158}
              style={{
                width: `min(94vw, ${trainWidth(n) * 1.25}px, ${((trainWidth(n) / 158) * 31).toFixed(1)}vh)`,
              }}
            >
              {Array.from({ length: n }, (_, i) => (
                <Wagon
                  key={i}
                  index={i}
                  data={q.data}
                  empty={learning && !filled.includes(i)}
                  sum={sums[i]}
                  onFill={() => fill(i)}
                />
              ))}
              <Strokes transform={`translate(${n * WAGON + 8} 24)`} svg={locomotive} />
            </Board>
          </div>
        </>
      )}
      {ready ? (
        <Choices
          items={q.options}
          answer={q.answer}
          onRight={(el) => {
            tipping.current = false;
            good(whole, el);
          }}
        />
      ) : (
        <Ask>Chạm vào toa tàu</Ask>
      )}
    </>
  );
};

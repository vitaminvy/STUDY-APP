/* Lời văn nhiều hơn, ít hơn: nhìn sơ đồ hai thanh, chọn phép tính rồi chọn kết quả. */
import { useImperativeHandle, useState } from 'react';
import { Strokes } from '../art/Art.jsx';
import { kid } from '../art/props.js';
import { R, T, board } from '../art/svg.js';
import { sfx } from '../core/sound.js';
import { Board, Choices, useGame } from '../ui/game.jsx';

const LEFT = 104;
const FULL = 262;
const white = 'style="fill:#fff"';
const bar = (y, width, color, shade) => R(LEFT, y, width, 48, 12, color) + R(LEFT, y + 36, width, 12, 6, shade);

const diagram = ({ answer, data: { a, d, less } }) => {
  const unit = FULL / Math.max(a, answer);
  const known = a * unit;
  const extra = d * unit;
  const asked = answer * unit;
  const second = less
    ? bar(134, asked, '#22b573', '#158a55') +
      R(
        LEFT + asked + 3,
        136,
        extra - 4,
        44,
        10,
        '#ffe1de',
        'stroke="#ff5a4e" stroke-width="3" stroke-dasharray="7 5"',
      ) +
      T(LEFT + asked + extra / 2 + 1, 166, 22, d, 'style="fill:#c22f2c"') +
      T(LEFT + asked / 2, 167, 28, '?', white)
    : bar(134, known, '#22b573', '#158a55') +
      R(LEFT + known + 3, 134, extra - 3, 48, 10, '#ffc928') +
      T(LEFT + known + extra / 2, 166, 22, d) +
      T(LEFT + known / 2, 167, 28, '?', white);
  return (
    board(6, 6, 388, 272) +
    kid(52, 66, 0) +
    bar(44, known, '#1f9bf0', '#1270b8') +
    T(LEFT + known / 2, 77, 28, a, white) +
    kid(52, 156, 1) +
    second
  );
};

const operation = (value, name) => ({
  value,
  content: (
    <>
      <span style={{ fontSize: '1.5em', lineHeight: 1 }}>{value}</span>
      {name}
    </>
  ),
});
const OPERATIONS = [operation('+', 'Cộng'), operation('−', 'Trừ')];

export const SoDoDoanThang = ({ ref }) => {
  const { q, good, say } = useGame();
  const { a, d, less, who, thing } = q.data;
  const sign = less ? '−' : '+';
  const [step, setStep] = useState('operation'); // operation, result, done

  useImperativeHandle(ref, () => ({
    tip() {
      if (step === 'result') return `Tính từng cột: ${a} ${sign} ${d}`;
      return less ? 'Ít hơn là bớt đi: dùng phép trừ' : 'Nhiều hơn là thêm vào: dùng phép cộng';
    },
    reveal() {
      setStep('done');
      return `${a} ${sign} ${d} = ${q.answer}`;
    },
  }));

  return (
    <>
      <Board width={400} height={290}>
        <Strokes svg={diagram(q)} />
        <text x="52" y="110" fontSize="18">
          {who[0]}
        </text>
        <text x="52" y="200" fontSize="18">
          {who[1]}
        </text>
        <text x="200" y="254" fontSize="38">
          {a} <tspan fill="#ff5a4e">{step === 'operation' ? '◯' : sign}</tspan> {d} ={' '}
          <tspan>{step === 'done' ? q.answer : '?'}</tspan>
        </text>
      </Board>
      {step === 'operation' ? (
        <Choices
          key="operation"
          name="operation"
          kind="two"
          items={OPERATIONS}
          answer={sign}
          onRight={() => {
            setStep('result');
            sfx.pop(3);
            say('Đúng phép tính rồi! Giờ chọn kết quả.');
          }}
        />
      ) : (
        <Choices
          key="result"
          items={q.options}
          answer={q.answer}
          onRight={(el) => {
            setStep('done');
            good(`${who[1]} có ${q.answer} ${thing}`, el);
          }}
        />
      )}
    </>
  );
};

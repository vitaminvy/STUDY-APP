/* Trắc nghiệm: xem tranh rồi chọn 1 trong 4 đáp án. Mẹo riêng của câu nằm trong q.tip. */
import { useImperativeHandle } from 'react';
import { Strokes } from '../art/Art.jsx';
import { pictures } from '../art/pictures.js';
import { Board, Choices, useGame } from '../ui/game.jsx';

export const TracNghiem = ({ ref }) => {
  const { q, good } = useGame();
  const { picture } = q.data;
  useImperativeHandle(ref, () => ({ tip: () => q.tip || q.quick_tip, reveal: () => q.label }));
  return (
    <>
      <Board width={400} height={290}>
        <Strokes svg={pictures[picture.type](picture)} />
      </Board>
      <Choices kind={q.data.choiceLayout} items={q.options} answer={q.answer} onRight={(el) => good(q.label, el)} />
    </>
  );
};

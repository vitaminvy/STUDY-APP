import { useLayoutEffect, useRef } from 'react';
import { Art } from '../art/Art.jsx';
import { RoundButton, useHero } from './Controls.jsx';

export const ChoiceDialog = ({ title, detail, mood = 'vui', onClose, children }) => {
  const ref = useRef(null);
  const hero = useHero();
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} className="choice-dialog" aria-labelledby="choice-title" onCancel={onClose}>
      <RoundButton name="close" icon="x" label="Đóng" onClick={onClose} />
      <Art svg={hero.draw(mood)} />
      <h2 id="choice-title">{title}</h2>
      <p>{detail}</p>
      <div className="choice-actions">{children}</div>
    </dialog>
  );
};

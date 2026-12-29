/* Những thứ khuôn game dùng để nói chuyện với màn chơi. */
import { createContext, useContext, useState } from 'react';
import { createPortal } from 'react-dom';

export const GameContext = createContext(null);
/** q, mode, good(text, el), bad(el), say(text), tap(handler). Xem PlayScreen.jsx. */
export const useGame = () => useContext(GameContext);

/** Sân chơi SVG. */
export const Board = ({ width, height, children, ...props }) => (
  <svg viewBox={`0 0 ${width} ${height}`} {...props}>
    {children}
  </svg>
);

/** Một hình bấm được trong sân chơi, bằng tay hoặc bàn phím. onPick nhận phần tử vừa chạm. */
export const Tap = ({ name, value, label, onPick, enabled = true, children, ...props }) => {
  const { tap } = useGame();
  const pick = tap(onPick);
  const active = enabled && {
    role: 'button',
    tabIndex: 0,
    onClick: pick,
    onKeyDown: (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      pick(e);
    },
  };
  return (
    <g data-tap={name} data-value={value} aria-label={label} {...active} {...props}>
      {children}
    </g>
  );
};

/** Khu nút ở cuối màn hình. kind: '' (4 nút), 'two', 'pairs' (2 x 2), 'pad', 'low'. */
export const Dock = ({ kind = '', children }) => {
  const { dockHost } = useGame();
  return (
    dockHost &&
    createPortal(
      <div className={`dock ${kind}`} id="dock">
        {children}
      </div>,
      dockHost,
    )
  );
};

export const Ask = ({ children }) => (
  <Dock kind="low">
    <div className="ask">{children}</div>
  </Dock>
);

/** Các nút chọn. Chọn sai thì nút đó mờ đi (trừ khi Kiểm tra), chọn đúng thì sáng lên. */
export const Choices = ({ name = 'answer', items, answer, onRight, kind }) => {
  const { mode, tap, bad } = useGame();
  const [wrong, setWrong] = useState([]);
  const [right, setRight] = useState(false);
  const small = typeof answer === 'string' && answer.length > 1;
  // Đáp án dài (7 giờ 15 phút) thì xếp 2 cột cho đủ chỗ.
  const long = items.some((item) => typeof item === 'string' && item.length > 5);
  return (
    <Dock kind={kind || (long ? 'pairs' : '')}>
      {items.map((item) => {
        const { value, content } = typeof item === 'object' ? item : { value: item, content: item };
        const state = wrong.includes(value) ? 'no' : right && value === answer ? 'yes' : '';
        const pick = tap((el) => {
          if (wrong.includes(value)) return;
          if (value === answer) {
            setRight(true);
            return onRight(el);
          }
          if (mode !== 'thi') setWrong([...wrong, value]);
          bad(el);
        });
        return (
          <button
            key={value}
            className={`ans ${small ? 'sm' : ''} ${state}`}
            data-tap={name}
            data-value={value}
            onClick={pick}
          >
            {content}
          </button>
        );
      })}
    </Dock>
  );
};

/** Bàn phím số 1 đến 9 và 0. */
export const Keypad = ({ onDigit }) => {
  const { tap } = useGame();
  return (
    <Dock kind="pad">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((digit) => (
        <button
          key={digit}
          className="ans"
          data-tap="digit"
          data-value={digit}
          onClick={tap((el) => onDigit(digit, el))}
        >
          {digit}
        </button>
      ))}
    </Dock>
  );
};

/* Nút và mảnh giao diện dùng ở nhiều màn hình. */
import { Art } from '../art/Art.jsx';
import { characters } from '../art/characters/index.js';
import { ico } from '../art/icons.js';
import { useStore } from '../core/hooks.js';

/** data-do và data-arg để bài kiểm thử tự chơi tìm được nút. */
export const RoundButton = ({ name, icon, label, className = '', onClick }) => (
  <button className={`round ${className}`} data-do={name} aria-label={label} onClick={onClick}>
    <Art svg={ico[icon]} />
  </button>
);

export const Purse = () => {
  const { coins } = useStore();
  return (
    <div className="pill" aria-label={`${coins} xu`}>
      <Art svg={ico.coin} />
      <span>{coins}</span>
    </div>
  );
};

/** Nhân vật bé đang chơi: tên và tranh với đồ đang đeo. mood: 'vui' | 'mung' | 'nghi'. */
export const useHero = () => {
  const { character, wear } = useStore();
  const me = characters[character] || Object.values(characters)[0];
  return { name: me.name, draw: (mood = 'vui', wearing = wear) => me.draw(mood, wearing) };
};

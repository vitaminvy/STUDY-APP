/* Hiệu ứng: pháo giấy, sao bay, thông báo ngắn. Tự tắt khi máy bật chế độ giảm chuyển động. */
import { star } from '../art/icons.js';
import { S } from '../art/svg.js';

export const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const starSvg = S(40, 40, star());

const between = (a, b) => a + Math.random() * (b - a);

export const centerOf = (el) => {
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
};

/** Cho một hình bay theo đường cong từ điểm này tới điểm kia. */
export const fly = (html, size, from, to, { arc = 90, ms = 800, delay = 0, fade = false, done } = {}) => {
  if (calm) return done?.();
  const el = document.createElement('div');
  el.className = 'fx';
  el.style.width = `${size}px`;
  el.innerHTML = html;
  document.body.append(el);
  const at = (x, y) => `translate(${x - size / 2}px,${y - size / 2}px)`;
  const top = Math.min(from[1], to[1]) - arc;
  el.animate(
    [
      { transform: `${at(...from)} scale(.4)` },
      { transform: `${at((from[0] + to[0]) / 2, top)} rotate(200deg)`, offset: 0.45 },
      { transform: `${at(...to)} rotate(420deg)`, opacity: fade ? 0 : 1 },
    ],
    { duration: ms, delay, easing: 'ease-in-out', fill: 'both' },
  ).onfinish = () => {
    el.remove();
    done?.();
  };
};

const PAPER = ['#ff5a4e', '#1f9bf0', '#22b573', '#ffc928', '#ff7eb0'];
export const confetti = (at, count = 36) => {
  for (let i = 0; i < count; i++) {
    const paper = i % 4 > 0;
    const html = paper ? `<div style="height:14px;border-radius:4px;background:${PAPER[i % 5]}"></div>` : starSvg;
    const to = [at[0] + between(-360, 360), at[1] + between(60, 420)];
    fly(html, paper ? 10 : 28, at, to, { arc: between(60, 260), ms: between(1000, 1900), fade: true });
  }
};

export const shake = (el) =>
  calm ||
  el.animate(
    ['none', 'translateX(-8px)', 'translateX(8px)', 'none'].map((transform) => ({ transform })),
    300,
  );

let hide;
export const toast = (text) => {
  const el = document.getElementById('toast');
  el.textContent = text;
  el.classList.add('on');
  clearTimeout(hide);
  hide = setTimeout(() => el.classList.remove('on'), 2400);
};

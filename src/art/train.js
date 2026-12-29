/* Các mảnh của đoàn tàu chở quả. Khuôn Đoàn tàu ghép các mảnh này lại. */
import { P, C, E, R, L, G } from './svg.js';
import { fruit } from './props.js';

const COLORS = ['#ff5a4e', '#1f9bf0', '#a457e8', '#f07b1d', '#22b573'];
export const WAGON = 112;
export const trainWidth = (n) => n * WAGON + 178;

const wheel = (x, y, r) =>
  `<g class="wh">${C(x, y, r, '#2b2350')}${C(x, y, r * 0.55, '#ffc928')}${L(`M${x - r * 0.5} ${y}h${r}M${x} ${y - r * 0.5}v${r}`, '#2b2350', 3)}</g>`;

/** Chỗ xếp quả: 2 quả thì cách đều, nhiều hơn thì 3 quả dưới, 2 quả trên. */
const PLACES = {
  2: [
    [28, 60],
    [70, 60],
  ],
  5: [
    [18, 66],
    [49, 66],
    [80, 66],
    [33, 43],
    [65, 43],
  ],
};
export const wagonColor = (i) => COLORS[i % COLORS.length];
export const wagonBack = R(-4, -24, 106, 150, 0, 'transparent') + R(96, 98, 18, 8, 2, '#2b2350');
export const wagonFruits = (base, kind) =>
  (PLACES[base] || PLACES[5])
    .slice(0, base)
    .map(([x, y]) => G(x, y, base === 2 ? 1.05 : 1.06, fruit[kind]()))
    .join('');
export const wagonFront =
  R(0, 100, 98, 14, 7, '#0003') + R(7, 78, 84, 6, 3, '#fff6') + wheel(22, 118, 14) + wheel(76, 118, 14);
export const wagonBadge = C(49, 4, 24, '#fff') + C(49, 4, 20, '#2b2350');
export const locomotive = `${C(114, -2, 12, '#fff', 'class="puff"')}${R(6, 22, 62, 92, 9, '#ffc928')}${R(48, 22, 20, 92, 9, '#eda200')}${R(0, 12, 76, 16, 8, '#c22f2c')}${R(17, 38, 34, 30, 6, '#bff0ff')}${R(60, 62, 86, 52, 14, '#ff5a4e')}${R(60, 94, 86, 20, 8, '#c22f2c')}${R(102, 24, 24, 42, 4, '#2b2350')}${R(96, 18, 36, 12, 5, '#ffc928')}${C(146, 84, 10, '#ffe37a')}${E(98, 82, 7, 9, '#fff')}${E(122, 82, 7, 9, '#fff')}${C(100, 84, 4, '#2b2350')}${C(124, 84, 4, '#2b2350')}${P('M146 114h18l-10-20h-8z', '#2b2350')}${wheel(30, 116, 18)}${wheel(84, 120, 13)}${wheel(120, 120, 13)}`;

/* Cân đĩa và quả cân. */
import { C, E, L, P, R, T } from './svg.js';

const COLORS = { 1: '#22b573', 2: '#1f9bf0', 5: '#f07b1d', 10: '#a457e8' };
const ARM = 110;

/** Một quả cân, đáy đặt ở (x, y). */
const weight = (kg, x, y, width) => {
  const height = width * 0.95;
  return (
    R(x - width * 0.18, y - height - 7, width * 0.36, 12, 4, '#2b2350') +
    P(`M${x - width * 0.36} ${y - height}H${x + width * 0.36}L${x + width / 2} ${y}H${x - width / 2}z`, COLORS[kg]) +
    T(x, y - height * 0.24, width * 0.56, kg, 'style="fill:#fff"')
  );
};

/** Quả cân xếp thành hàng trên đĩa, nhiều quá thì xếp chồng và nhỏ lại. */
const pile = (weights, x, y) => {
  const perRow = weights.length > 8 ? 5 : 4;
  const width = weights.length > 8 ? 23 : 32;
  return weights
    .map((kg, i) => {
      const row = Math.floor(i / perRow);
      const inRow = Math.min(perRow, weights.length - row * perRow);
      return weight(kg, x + ((i % perRow) - (inRow - 1) / 2) * (width + 3), y - row * (width + 6), width);
    })
    .join('');
};

const pumpkin = (x, y) =>
  E(x, y - 30, 46, 32, '#f07b1d') +
  E(x, y - 30, 24, 32, '#ff9a3c') +
  L(`M${x} ${y - 60}q2 -12 12 -14`, '#22884a', 8) +
  C(x - 12, y - 32, 4, '#2b2350') +
  C(x + 12, y - 32, 4, '#2b2350') +
  L(`M${x - 8} ${y - 21}q8 7 16 0`, '#8c2b45', 3);

/** tilt: -1 (bên trái nặng hẳn) tới 0 (thăng bằng). label: số ghi trên quả bí, nếu có. */
export const scale = ({ weights, tilt, label = '' }) => {
  const drop = -tilt * 26;
  const pan = (x, y) =>
    L(`M${x} ${y - 90}L${x - 58} ${y}M${x} ${y - 90}L${x + 58} ${y}`, '#7d86a8', 3) +
    P(`M${x - 68} ${y}H${x + 68}Q${x + 50} ${y + 20} ${x} ${y + 20}Q${x - 50} ${y + 20} ${x - 68} ${y}z`, '#98a3c7');
  const [left, right] = [172 + drop, 172 - drop];
  return (
    R(192, 66, 16, 178, 6, '#7d86a8') +
    R(140, 240, 120, 18, 9, '#7d86a8') +
    pan(200 - ARM, left) +
    pan(200 + ARM, right) +
    L(`M${200 - ARM} ${left - 90}L${200 + ARM} ${right - 90}`, '#2b2350', 11) +
    C(200, 82, 12, '#ffc928') +
    pumpkin(200 - ARM, left) +
    (label &&
      R(200 - ARM - 38, left + 27, 76, 34, 12, '#2b2350') + T(200 - ARM, left + 52, 24, label, 'style="fill:#fff"')) +
    pile(weights, 200 + ARM, right)
  );
};

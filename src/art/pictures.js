/* Tranh minh họa cho khuôn Trắc nghiệm, cỡ 400 x 290. Câu hỏi chọn tranh bằng data.picture = { type, ... }. */
import { scale } from './scale.js';
import { C, E, G, L, P, R, T, board } from './svg.js';

const white = 'style="fill:#fff"';
const sheet = board(6, 6, 388, 272);

const stick = (x, y, color = '#f6b73c') => R(x, y, 7, 74, 3.5, color) + R(x, y, 7, 10, 3.5, '#ff5a4e');
const bundle = (x, y) =>
  [0, 1, 2, 3, 4].map((i) => stick(x + i * 8, y, i % 2 ? '#f6b73c' : '#e59f1e')).join('') +
  R(x - 3, y + 32, 46, 11, 5, '#1f9bf0');

/** Que tính: mỗi bó 10 que, và các que lẻ. */
const que_tinh = ({ tens, units }) => {
  const perRow = Math.max(3, Math.ceil(tens / 2));
  return (
    sheet +
    Array.from({ length: tens }, (_, i) =>
      bundle(26 + (i % perRow) * 48, (tens > perRow ? 38 : 88) + Math.floor(i / perRow) * 104),
    ).join('') +
    Array.from({ length: units }, (_, i) =>
      stick(284 + (i % 5) * 19, (units > 5 ? 38 : 88) + Math.floor(i / 5) * 104),
    ).join('')
  );
};

/** Một hoặc hai tấm thẻ chữ. */
const the_chu = ({ cards }) =>
  sheet +
  cards
    .map((text, i) => {
      const width = 340 / cards.length;
      const x = 30 + i * width;
      const color = ['#1f9bf0', '#f07b1d'][i];
      return (
        R(x + 6, 82, width - 12, 124, 22, '#0002') +
        R(x + 6, 74, width - 12, 124, 22, color) +
        T(x + width / 2, 150, cards.length > 1 ? 32 : 46, text, white)
      );
    })
    .join('');

const can = (x, label) =>
  G(
    x,
    64,
    1,
    R(34, 0, 32, 22, 6, '#2b2350') +
      L('M72 18h28v34', '#1270b8', 12) +
      R(0, 24, 104, 136, 20, '#1f9bf0') +
      R(0, 126, 104, 34, 18, '#1270b8') +
      P('M10 74q20 -12 42 0t42 0v66q0 10 -10 10H20q-10 0 -10 -10z', '#9fe6ff') +
      T(52, 122, 34, label),
  );
const bao = (x, label) =>
  G(
    x,
    64,
    1,
    P('M20 30Q-12 90 4 146Q8 162 26 162H80Q98 162 102 146Q116 90 84 30z', '#e2b26a') +
      P('M80 30Q112 90 98 146Q94 162 80 162H66Q90 100 70 30z', '#c89245') +
      P('M24 30Q12 6 26 4Q52 16 78 4Q92 6 80 30z', '#e2b26a') +
      L('M22 31H82', '#c22f2c', 9) +
      T(52, 112, 31, label),
  );
const things = { can, bao };

/** Hai can nước hoặc hai bao gạo có ghi số, ở giữa là dấu phép tính. */
const do_vat = ({ thing, labels, sign }) =>
  sheet +
  E(200, 230, 170, 12, '#d9bd84') +
  things[thing](48, labels[0]) +
  things[thing](248, labels[1]) +
  T(200, 166, 56, sign, 'style="fill:#ff5a4e"');

/** Đồng hồ số, có mặt trời hoặc mặt trăng. */
const gio_ngay = ({ hour }) => {
  const night = hour >= 19;
  const sky = night
    ? C(86, 72, 28, '#fff3b0') +
      C(98, 64, 24, '#2b2568') +
      [140, 250, 330].map((x, i) => C(x, 50 + i * 14, 4, '#fff')).join('')
    : C(86, 72, 30, '#ffe14d') + E(300, 70, 44, 16, '#fff');
  return (
    board(6, 6, 388, 272, night ? '#2b2568' : '#9fe6ff', night ? '#17133f' : '#5bb8dc') +
    sky +
    R(80, 122, 240, 112, 26, '#2b2350') +
    R(92, 134, 216, 88, 16, '#17133f') +
    T(200, 200, 62, `${hour}:00`, 'style="fill:#ffc928"')
  );
};

/** Cân đĩa đang thăng bằng để đọc cân nặng. */
const can_dia = ({ weights }) => sheet + scale({ weights, tilt: 0 });

export const pictures = { que_tinh, the_chu, do_vat, gio_ngay, can_dia };

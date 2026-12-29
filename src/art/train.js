/* Đoàn tàu chở quả: mỗi toa một nhóm quả bằng nhau. empty = toa trống chờ bé xếp quả. */
import { P, C, E, R, L, S, G } from './svg.js';
import { fruit } from './props.js';
export const train = (q, empty) => {
  const w = 112,
    W = q.n * w + 178,
    cols = ['#ff5a4e', '#1f9bf0', '#a457e8', '#f07b1d', '#22b573'];
  const wh = (x, y, r) =>
    `<g class="wh">${C(x, y, r, '#2b2350')}${C(x, y, r * 0.55, '#ffc928')}${L(`M${x - r * 0.5} ${y}h${r}M${x} ${y - r * 0.5}v${r}`, '#2b2350', 3)}</g>`;
  let s = '';
  for (let i = 0; i < q.n; i++) {
    const f = fruit[q.fruit],
      pos = (
        q.base == 2
          ? [
              [28, 60],
              [70, 60],
            ]
          : [
              [18, 66],
              [49, 66],
              [80, 66],
              [33, 43],
              [65, 43],
            ]
      ).slice(0, q.base);
    s += `<g class="wag ${empty ? 'empty' : ''}" ${empty ? `data-tap="wagon" data-value="${i}"` : ''} ${empty ? `role="button" tabindex="0" aria-label="Toa ${i + 1}"` : ''}><g transform="translate(${i * w + 6} 24)">${R(-4, -24, 106, 150, 0, 'transparent')}${R(96, 98, 18, 8, 2, '#2b2350')}<g class="fruits">${pos.map(([x, y]) => G(x, y, q.base == 2 ? 1.05 : 1.06, f())).join('')}</g><rect class="box" x="0" y="72" width="98" height="42" rx="9" fill="${cols[i % 5]}"/>${R(0, 100, 98, 14, 7, '#0003')}${R(7, 78, 84, 6, 3, '#fff6')}${wh(22, 118, 14)}${wh(76, 118, 14)}<g class="sum">${C(49, 4, 24, '#fff')}${C(49, 4, 20, '#2b2350')}<text x="49" y="13" text-anchor="middle" font-size="26" font-weight="800" fill="#ffc928">${(i + 1) * q.base}</text></g></g></g>`;
  }
  const x = q.n * w + 8;
  s += `<g transform="translate(${x} 24)">${C(114, -2, 12, '#fff', 'class="puff"')}${R(6, 22, 62, 92, 9, '#ffc928')}${R(48, 22, 20, 92, 9, '#eda200')}${R(0, 12, 76, 16, 8, '#c22f2c')}${R(17, 38, 34, 30, 6, '#bff0ff')}${R(60, 62, 86, 52, 14, '#ff5a4e')}${R(60, 94, 86, 20, 8, '#c22f2c')}${R(102, 24, 24, 42, 4, '#2b2350')}${R(96, 18, 36, 12, 5, '#ffc928')}${C(146, 84, 10, '#ffe37a')}${E(98, 82, 7, 9, '#fff')}${E(122, 82, 7, 9, '#fff')}${C(100, 84, 4, '#2b2350')}${C(124, 84, 4, '#2b2350')}${P('M146 114h18l-10-20h-8z', '#2b2350')}${wh(30, 116, 18)}${wh(84, 120, 13)}${wh(120, 120, 13)}</g>`;
  return S(W, 158, s, `style="width:min(94vw,${W * 1.25}px,${((W / 158) * 31).toFixed(1)}vh)"`);
};

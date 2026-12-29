/* Nét vẽ SVG cơ bản: P đường khép, C tròn, E elip, R chữ nhật, L nét, T chữ, G nhóm, S tranh. */
export const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`,
  C = (x, y, r, f, a = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`,
  E = (x, y, a, b, f, z = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${z}/>`,
  R = (x, y, w, h, r, f, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`,
  L = (d, s, w, a = '') =>
    `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`,
  S = (w, h, b, a = '') => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" ${a}>${b}</svg>`,
  G = (x, y, s, b) => `<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
export const T = (x, y, z, t, a = '') => `<text x="${x}" y="${y}" font-size="${z}" ${a}>${t}</text>`;
/** Khung bảng gỗ dùng chung cho các sân chơi. */
export const board = (x, y, w, h, f = '#fff8e3', e = '#d9bd84') => R(x, y + 8, w, h, 24, e) + R(x, y, w, h, 24, f);
/** Đặt một tranh <svg> trọn vẹn vào trong tranh khác với cỡ cho trước. */
export const nest = (s, w, h) => s.replace('<svg', `<svg width="${w}" height="${h}"`);

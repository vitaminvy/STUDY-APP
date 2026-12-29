/* Tìm mọi tam giác, tứ giác trong một hình vẽ bằng các đoạn thẳng.
   figure: { points: [[x, y]], lines: [[số thứ tự các điểm nằm trên cùng một đoạn thẳng]] } */

const turn = ([ax, ay], [bx, by], [cx, cy]) => (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);

export const shapesIn = ({ points, lines }) => {
  const joined = (a, b) => lines.some((line) => line.includes(a) && line.includes(b));
  const corner = (a, b, c) => Math.abs(turn(points[a], points[b], points[c])) > 1;
  const all = points.map((_, i) => i);
  const tam_giac = [];
  const tu_giac = [];
  for (const a of all)
    for (const b of all.slice(a + 1))
      for (const c of all.slice(b + 1))
        if (joined(a, b) && joined(b, c) && joined(a, c) && corner(a, b, c)) tam_giac.push([a, b, c]);
  // Bốn đỉnh đi vòng a, b, c, d. Bắt đầu từ đỉnh nhỏ nhất và giữ b < d để mỗi hình chỉ đếm một lần.
  for (const a of all)
    for (const b of all.slice(a + 1))
      for (const c of all.slice(a + 1))
        for (const d of all.slice(b + 1)) {
          if (c === b || c === d) continue;
          if (
            ![
              [a, b],
              [b, c],
              [c, d],
              [d, a],
            ].every((side) => joined(...side))
          )
            continue;
          const turns = [
            [a, b, c],
            [b, c, d],
            [c, d, a],
            [d, a, b],
          ].map((t) => turn(...t.map((i) => points[i])));
          // Hình lồi: bốn góc cùng rẽ về một phía.
          if (turns.every((t) => t > 1) || turns.every((t) => t < -1)) tu_giac.push([a, b, c, d]);
        }
  return { tam_giac, tu_giac };
};

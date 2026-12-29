/** So nội dung bài, bỏ qua mã câu, thứ tự nút, cách lật hình hay đổi tên nhân vật. */
export const questionKey = ({ game_template, data, label }) => {
  if (data.id) return data.id;
  if (data.points) return JSON.stringify(data.points.map((p) => p.map(Math.round)));
  if (data.items) return data.target + data.items.map((item) => item.kind).join();
  if (data.picture?.lengths) return [...data.picture.lengths].sort().join();
  if (data.picture?.weights) return [...data.picture.weights].sort().join();
  if (game_template === 'SO_DO_DOAN_THANG') return `${data.a} ${data.less ? '−' : '+'} ${data.d}`;
  if (data.sign === '+') return [data.a, data.b].sort().join('+');
  return label;
};

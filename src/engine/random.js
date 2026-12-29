/** Bộ sinh số ngẫu nhiên. Truyền hàm random riêng vào để kiểm thử lặp lại được. */
export const makeRng = (random = Math.random) => {
  const int = (a, b) => a + Math.floor(random() * (b - a + 1));
  const mix = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = int(0, i);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  return { int, mix, chance: (p) => random() < p, pick: (list) => list[int(0, list.length - 1)] };
};

/** Gọi make(lượt) tới khi đủ n câu khác nhau. make trả null thì bỏ lượt đó. */
export const unique = (n, make, key) => {
  const found = new Map();
  for (let t = 0; found.size < n && t < 2000; t++) {
    const q = make(t);
    if (q) found.set(key(q), q);
  }
  if (found.size < n) throw new Error(`Chỉ sinh được ${found.size}/${n} câu khác nhau`);
  return [...found.values()];
};

/** 4 đáp án: đáp án đúng, rồi các đáp án nhiễu dương, không trùng. */
export const optionsNear = (answer, wrong, rng) => {
  const set = new Set([answer]);
  for (const v of [...wrong, answer + 1, answer + 2, answer + 3]) if (v > 0 && set.size < 4) set.add(v);
  return rng.mix([...set]);
};

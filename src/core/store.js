/* Tiến độ của bé, lưu ngay trên máy. Khi có máy chủ, chỉ cần thay load và persist. */
import { config } from '../data/index.js';

const KEY = 'toan-2:v1';
const fresh = () => ({
  coins: 15,
  owned: [],
  wear: '',
  sound: true,
  character: config.character,
  results: {}, // results[skill_id][mode] = { plays, right, total, best, wrong, last }
});

const load = () => {
  try {
    return { ...fresh(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return fresh();
  }
};
const persist = (state) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* Trình duyệt chặn lưu thì vẫn chơi được, chỉ mất tiến độ khi đóng trang. */
  }
};

/** Bản hiện tại. Không sửa trực tiếp, luôn đổi qua update(). */
export let state = load();

const listeners = new Set();
/** Báo cho giao diện mỗi khi tiến độ đổi. Trả về hàm để thôi nghe. */
export const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const update = (change) => {
  state = { ...state, ...change };
  persist(state);
  listeners.forEach((listener) => listener());
};

/** Ghi kết quả một lượt chơi. Đây là nguồn số liệu cho báo cáo trong Góc Phụ Huynh. */
export const saveResult = (skillId, modeId, { right, total, wrong }) => {
  const bySkill = state.results[skillId] || {};
  const old = bySkill[modeId] || { plays: 0, right: 0, total: 0, best: 0 };
  const entry = {
    plays: old.plays + 1,
    right: old.right + right,
    total: old.total + total,
    best: Math.max(old.best, right / total),
    wrong,
    last: new Date().toISOString(),
  };
  update({ results: { ...state.results, [skillId]: { ...bySkill, [modeId]: entry } } });
};

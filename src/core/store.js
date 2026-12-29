/* Tiến độ của bé, lưu ngay trên máy. Khi có máy chủ, chỉ cần thay load và persist. */
import { config, exams, rulesOf } from '../data/index.js';
import { bossPlaysLeft } from '../engine/access.js';

const KEY = 'toan-2:v1';
const fresh = () => ({
  coins: 15,
  owned: [],
  wear: '',
  sound: true,
  character: config.character,
  sets: {}, // sets[skill_id][số đề][mode] = { done, best } (điểm thang 10)
  reviews: [], // Một lượt Ôn dở cho mỗi cặp kĩ năng và đề, mới nhất trước.
  bossPlays: 0, // chỉ tính trận kết thúc trong thời gian giới hạn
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

const otherReviews = (skillId, set) => state.reviews.filter((r) => r.skillId !== skillId || r.set !== set);

export const saveReview = (skillId, set, progress) =>
  update({ reviews: [{ skillId, set, progress }, ...otherReviews(skillId, set)] });

/** Ghi kết quả một lượt chơi. Đây là nguồn số liệu cho báo cáo trong Góc Phụ Huynh. */
export const saveResult = (skillId, modeId, { right, total, wrong, set }, access = config.free) => {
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
  const change = { results: { ...state.results, [skillId]: { ...bySkill, [modeId]: entry } } };
  // Mục 'boss' là thống kê từng kĩ năng trong một trận, không phát thêm phần thưởng.
  if (modeId === 'boss') return update(change);
  const rules = rulesOf(skillId, modeId);
  let coin = rules.coin;
  if (set != null) {
    // Xóa lượt dở cùng lần lưu kết quả, trước khi cho mở rương.
    if (modeId === 'on') change.reviews = otherReviews(skillId, set);
    const sets = state.sets[skillId] ?? {};
    const progress = sets[set] ?? {};
    const prev = progress[modeId];
    if (prev?.done) coin = rules.replay_coin;
    const best = Math.max(prev?.best ?? 0, Math.round((10 * right) / total));
    change.sets = {
      ...state.sets,
      [skillId]: {
        ...sets,
        [set]: { ...progress, [modeId]: { done: true, best } },
      },
    };
  }
  if (exams[skillId] && Number.isFinite(bossPlaysLeft(state.bossPlays, access))) change.bossPlays = state.bossPlays + 1;
  update(change);
  return coin;
};

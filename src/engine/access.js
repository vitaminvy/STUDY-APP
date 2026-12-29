import { lands, setNumbers } from '../data/index.js';

export const canPlaySet = (number, access) => setNumbers.includes(number) && (access === null || number <= access.sets);

export const bossPlaysLeft = (used, access) => (access === null ? Infinity : Math.max(0, access.boss_plays - used));

export const isSetDone = (progress) => Boolean(progress?.on?.done || progress?.thi?.done);

export const firstOpenSet = (progress, access) => {
  const open = setNumbers.filter((n) => canPlaySet(n, access));
  return open.find((n) => !isSetDone(progress[n])) ?? open[0];
};

/** Chỉ đi tiếp sau một đề đủ số. Hết đề mới chuyển sang Boss của bản đồ hiện tại. */
export const nextPlay = (skillId, mode, set, used, access) => {
  if (!setNumbers.includes(set) || !['on', 'thi'].includes(mode)) return null;
  if (set !== setNumbers.at(-1)) return canPlaySet(set + 1, access) ? { skillId, mode, set: set + 1 } : null;
  const boss = lands.find((land) => land.exam)?.exam;
  return boss && bossPlaysLeft(used, access) > 0 ? { skillId: boss, mode: 'thi' } : null;
};

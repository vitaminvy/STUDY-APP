import { setNumbers } from '../data/index.js';

export const canPlaySet = (number, access) => setNumbers.includes(number) && (access === null || number <= access.sets);

export const bossPlaysLeft = (used, access) => (access === null ? Infinity : Math.max(0, access.boss_plays - used));

export const isSetDone = (progress) => Boolean(progress?.on?.done || progress?.thi?.done);

export const firstOpenSet = (progress, access) => {
  const open = setNumbers.filter((n) => canPlaySet(n, access));
  return open.find((n) => !isSetDone(progress[n])) ?? open[0];
};

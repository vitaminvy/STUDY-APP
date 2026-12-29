import { hasSets, rulesOf } from '../data/index.js';
import * as sets from '../data/sets/index.js';
import { buildQuestions } from './questions.js';
import { makeRng } from './random.js';

export const fixedSet = (skillId, number) => sets[skillId]?.[number - 1];

/** Chỉ xáo các nút trả lời. Giữ nguyên dữ liệu tranh, thứ tự bước tính và file đề gốc. */
export const questionsFor = (skillId, mode, number, rng = makeRng()) => {
  if (mode === 'hoc' || !hasSets(skillId)) return buildQuestions(skillId, mode, rulesOf(skillId, mode).count, rng);
  const list = fixedSet(skillId, number);
  if (!list) throw new Error(`Thiếu Đề ${number} của ${skillId}`);
  return rng.mix(structuredClone(list)).map((q) => {
    if (q.options) q.options = rng.mix(q.options);
    for (const step of q.data.steps ?? []) step.options = rng.mix(step.options);
    return q;
  });
};

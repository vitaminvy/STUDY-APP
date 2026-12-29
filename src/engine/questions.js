/* Ghép kho tĩnh và câu tự sinh thành một lượt chơi. Mọi câu ra khỏi đây có cùng một dạng, xem README. */
import { ruleOf, staticOf, skills } from '../data/index.js';
import { generators } from '../generators/index.js';
import { makeRng } from './random.js';

const fromStatic = (item) => {
  const { answer, options, ...data } = item.answer_data;
  return {
    game_template: item.game_template,
    question_text: item.question_text,
    audio_text: item.audio_text,
    keywords_highlight: item.keywords_highlight,
    label: item.label || item.question_text,
    answer,
    options,
    data,
  };
};

export const buildQuestions = (skillId, modeId, count, rng = makeRng()) => {
  const rule = ruleOf(skillId);
  if (!rule) throw new Error(`Chưa có câu hỏi cho ${skillId}`);
  // Chế độ Học luôn dùng số tự sinh dễ; Ôn và Kiểm tra lấy tối đa một nửa từ kho tĩnh.
  const fixed = modeId === 'hoc' ? [] : rng.mix(staticOf(skillId)).slice(0, Math.floor(count / 2));
  const made = generators[rule.generator](rule.params, count - fixed.length, { mode: modeId, rng });
  return rng
    .mix([...fixed.map(fromStatic), ...made.map((q) => ({ game_template: rule.game_template, ...q }))])
    .map((q) => ({ ...q, skill_id: skillId, quick_tip: skills[skillId].quick_tip }));
};

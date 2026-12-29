/* Ghép kho tĩnh và câu tự sinh thành một lượt chơi. Mọi câu ra khỏi đây có cùng một dạng, xem README. */
import { exams, ruleOf, staticOf, skills } from '../data/index.js';
import { generators } from '../generators/index.js';
import { makeRng } from './random.js';

const fromStatic = (item) => {
  const { answer, options, ...data } = item.answer_data;
  return {
    source_id: item.id,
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

/** Trận Boss: trộn câu của nhiều kĩ năng. Sinh dư rồi chọn, để mỗi trận gặp một kiểu câu khác nhau. */
const buildExam = ({ parts }, modeId, rng) =>
  rng.mix(
    Object.entries(parts).flatMap(([skillId, count]) =>
      rng.mix(buildQuestions(skillId, modeId, Math.max(count, 6), rng)).slice(0, count),
    ),
  );

export const buildQuestions = (skillId, modeId, count, rng = makeRng()) => {
  if (exams[skillId]) return buildExam(exams[skillId], modeId, rng);
  const rule = ruleOf(skillId);
  if (!rule) throw new Error(`Chưa có câu hỏi cho ${skillId}`);
  // Chế độ Học luôn dùng số tự sinh dễ; Ôn và Kiểm tra lấy tối đa một nửa từ kho tĩnh.
  const fixed = modeId === 'hoc' ? [] : rng.mix(staticOf(skillId)).slice(0, Math.floor(count / 2));
  const made = generators[rule.generator](rule.params, count - fixed.length, { mode: modeId, rng });
  const all = [...fixed.map(fromStatic), ...made.map((q) => ({ game_template: rule.game_template, ...q }))];
  // Chế độ Học giữ nguyên thứ tự, vì mỗi câu đi với một lời dạy.
  return (modeId === 'hoc' ? all : rng.mix(all)).map((q) => ({
    ...q,
    skill_id: skillId,
    quick_tip: skills[skillId].quick_tip,
  }));
};

/* LỚP 2: DỮ LIỆU. Gộp các file JSON và trả lời câu hỏi "kĩ năng này thuộc bài nào, đảo nào, có câu hỏi chưa". */
import books from './book_curriculum.json' with { type: 'json' };
import topics from './topics.json' with { type: 'json' };
import skills from './skills.json' with { type: 'json' };
import dynamicRules from './exercises/dynamic_rules.json' with { type: 'json' };
import staticBank from './exercises/static_bank.json' with { type: 'json' };
import figures from './exercises/figures.json' with { type: 'json' };
import lands from './lands.json' with { type: 'json' };
import modes from './modes.json' with { type: 'json' };
import shop from './shop.json' with { type: 'json' };
import config from './config.json' with { type: 'json' };

export { books, topics, skills, dynamicRules, staticBank, figures, lands, modes, shop, config };

const lessons = books.find((b) => b.id === config.book).lessons;

export const ruleOf = (skillId) => dynamicRules.find((r) => r.skill_id === skillId);
export const staticOf = (skillId) => staticBank.filter((q) => q.skill_id === skillId);

/** Chơi được khi có quy tắc tự sinh. Kho tĩnh chỉ trộn thêm vào, vì một mình nó có thể thiếu câu. */
export const isPlayable = (skillId) => Boolean(ruleOf(skillId));

/** Bài dạy kĩ năng này: theo `lesson` nếu có ghi, không thì bài đầu tiên trong sách đang dùng. */
export const lessonOf = (skillId) => skills[skillId].lesson ?? lessons.find((l) => l.skills.includes(skillId))?.lesson;

/** Tên trên nút chọn. Chỉ ghi số bài khi bài đó thuộc học kì đang ôn (config.semester). */
export const titleOf = (skillId) => {
  const lesson = lessons.find((l) => l.lesson === lessonOf(skillId));
  const { short } = skills[skillId];
  return lesson?.semester === config.semester ? `Bài ${lesson.lesson}: ${short}` : short;
};

export const landOf = (skillId) => topics.find((t) => t.id === skills[skillId].topic).land;

/** Các kĩ năng chơi được trên một đảo. Đảo không có kĩ năng nào thì tự khóa. */
export const playableOn = (landId) => Object.keys(skills).filter((id) => isPlayable(id) && landOf(id) === landId);

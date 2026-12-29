/* LỚP 2: DỮ LIỆU. Gộp các file JSON và trả lời câu hỏi "kĩ năng này thuộc bài nào, đảo nào, có câu hỏi chưa". */
import books from './book_curriculum.json' with { type: 'json' };
import topics from './topics.json' with { type: 'json' };
import skills from './skills.json' with { type: 'json' };
import dynamicRules from './exercises/dynamic_rules.json' with { type: 'json' };
import staticBank from './exercises/static_bank.json' with { type: 'json' };
import figures from './exercises/figures.json' with { type: 'json' };
import maps from './lands.json' with { type: 'json' };
import exams from './exams.json' with { type: 'json' };
import modes from './modes.json' with { type: 'json' };
import shop from './shop.json' with { type: 'json' };
import config from './config.json' with { type: 'json' };

export { books, topics, skills, dynamicRules, staticBank, figures, maps, exams, modes, shop, config };

/** Học kì đang ôn. Thêm ?hoc-ki=2 vào địa chỉ để xem thử bản đồ học kì kia mà không phải sửa config. */
export const semester =
  Number(new URLSearchParams(globalThis.location?.search).get('hoc-ki')) === 2 ? 2 : config.semester;
export const lands = maps[semester];
export const firstSkill = config.first_skill[semester];

const lessons = books.find((b) => b.id === config.book).lessons;

export const ruleOf = (skillId) => dynamicRules.find((r) => r.skill_id === skillId);
export const staticOf = (skillId) => staticBank.filter((q) => q.skill_id === skillId);

/** Chơi được khi có quy tắc tự sinh. Kho tĩnh chỉ trộn thêm vào, vì một mình nó có thể thiếu câu. */
export const isPlayable = (skillId) => Boolean(ruleOf(skillId));

/** Bài dạy kĩ năng này: theo `lesson` nếu có ghi, không thì bài đầu tiên trong sách đang dùng. */
export const lessonOf = (skillId) => skills[skillId].lesson ?? lessons.find((l) => l.skills.includes(skillId))?.lesson;

/** Tên trên nút chọn. Chỉ ghi số bài khi bài đó thuộc học kì đang ôn (semester). */
export const titleOf = (skillId) => {
  const lesson = lessons.find((l) => l.lesson === lessonOf(skillId));
  const { short } = skills[skillId];
  return lesson?.semester === semester ? `Bài ${lesson.lesson}: ${short}` : short;
};

/** Bản đồ học kì 1 chỉ có kĩ năng được dạy ở học kì 1, hoặc có ghi also_semester. Học kì 2 ôn lại được tất cả. */
const inSemester = (skillId, of) =>
  of === 2 ||
  skills[skillId].also_semester === of ||
  lessons.some((l) => l.semester === of && l.skills.includes(skillId));

/** Đảo của một kĩ năng, hoặc của một trận Boss. Không có trên bản đồ học kì này thì trả về undefined. */
export const landOf = (id, of = semester) =>
  maps[of].find((land) => (exams[id] ? land.exam === id : land.topics.includes(skills[id].topic) && inSemester(id, of)))
    ?.id;

/** Những gì chơi được trên một đảo: các kĩ năng, hoặc một trận Boss. Đảo trống thì tự khóa. */
export const playableOn = (landId, of = semester) => {
  const { exam } = maps[of].find((land) => land.id === landId);
  return exam ? [exam] : Object.keys(skills).filter((id) => isPlayable(id) && landOf(id, of) === landId);
};

export const setNumbers = [1, 2, 3, 4];
export const setSize = 10;
export const hasSets = (id) => !exams[id] && isPlayable(id) && Boolean(landOf(id, 1));

/** Luật của một lượt chơi. Trận Boss là chế độ Kiểm tra với số câu, giờ và xu riêng. */
export const rulesOf = (id, modeId) => ({
  ...modes[modeId],
  ...(hasSets(id) && modeId !== 'hoc' ? { count: setSize } : {}),
  ...exams[id],
});

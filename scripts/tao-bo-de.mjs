/* Chạy khi thêm trò. Muốn thay một bộ đã phát hành phải chỉ rõ mã kĩ năng. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dynamicRules, hasSets, setNumbers, setSize, staticOf } from '../src/data/index.js';
import { buildQuestions } from '../src/engine/questions.js';
import { questionKey } from '../src/engine/question-key.js';

const ids = dynamicRules.map((r) => r.skill_id).filter(hasSets);
const args = process.argv.slice(2);
const replace = args[1];
if (args.length && (args.length !== 2 || args[0] !== '--ghi-de' || !ids.includes(replace)))
  throw new Error('Cách dùng: npm run tao-bo-de [-- --ghi-de <skill_id học kì 1>]');

const makeSets = (id) => {
  const seen = new Set();
  const sets = setNumbers.map(() => []);
  // Sinh dư để lọc cả câu đã gặp ở độ khó trước. Chia đều câu soạn sẵn và các dạng tranh giữa hai đề.
  for (const [mode, first] of [
    ['on', 0],
    ['thi', 2],
  ]) {
    const pair = sets.slice(first, first + 2);
    for (let attempt = 0; attempt < 10 && pair[1].length < setSize; attempt++) {
      const pool = buildQuestions(id, mode, setNumbers.length * setSize);
      const groups = Map.groupBy(pool, (q) => (q.source_id ? 'static' : q.data.figure ? 'joined' : q.game_template));
      const take = (list, dest) => {
        while (list.length && dest.length < setSize) {
          const q = list.pop();
          const key = questionKey(q);
          if (seen.has(key) || q.options?.some((o) => parseInt(o) > 100)) continue;
          seen.add(key);
          dest.push(q);
          break;
        }
      };
      // Ưu tiên câu soạn sẵn, rồi lần lượt lấy mỗi dạng một câu cho mỗi đề.
      const fixed = groups.get('static') ?? [];
      groups.delete('static');
      while (fixed.length && pair[1].length < setSize) for (const dest of pair) take(fixed, dest);
      while (groups.size && pair[1].length < setSize) {
        for (const [kind, list] of groups) {
          for (const dest of pair) take(list, dest);
          if (!list.length) groups.delete(kind);
        }
      }
    }
    if (pair[1].length !== setSize) throw new Error(`${id} thiếu câu khác nhau ở mức ${mode}`);
  }
  for (const item of staticOf(id))
    if (!sets.flat().some((q) => q.source_id === item.id)) throw new Error(`Chưa xếp câu ${item.id}`);
  return sets.map((list, i) =>
    list.map((q, j) => ({
      id: `${id}-D${i + 1}-${String(j + 1).padStart(2, '0')}`,
      ...q,
    })),
  );
};

const dir = new URL('../src/data/sets/', import.meta.url);
mkdirSync(dir, { recursive: true });
for (const id of ids) {
  const file = new URL(`${id}.json`, dir);
  if (replace && replace !== id) continue;
  if (!replace && existsSync(file)) {
    console.log('Giữ nguyên', id);
    continue;
  }
  const body = makeSets(id).map((list) => '  [\n    ' + list.map((q) => JSON.stringify(q)).join(',\n    ') + '\n  ]');
  writeFileSync(file, '[\n' + body.join(',\n') + '\n]\n', { flag: replace ? 'w' : 'wx' });
  console.log('Đã tạo', id);
}

// Cả Node và Vite dùng cùng danh sách import tĩnh.
const index = new URL('index.js', dir);
const imports = ids
  .filter((id) => existsSync(new URL(`${id}.json`, dir)))
  .map((id) => `export { default as ${id} } from './${id}.json' with { type: 'json' };`);
const content = ['// Tự tạo bằng npm run tao-bo-de.', ...imports, ''].join('\n');
if (!existsSync(index) || readFileSync(index, 'utf8') !== content) writeFileSync(index, content);

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import * as data from '../src/data/index.js';
import { generators } from '../src/generators/index.js';

// Đọc tên khuôn từ mã nguồn vì file khuôn cần trình duyệt mới chạy được.
const templateIds = readFileSync(new URL('../src/templates/index.js', import.meta.url), 'utf8')
  .match(/export const templates = \{([^}]*)\}/)[1]
  .match(/[A-Z_]+/g);

test('bài học chỉ trỏ tới skill_id có trong danh mục', () => {
  for (const book of data.books)
    for (const l of book.lessons) for (const id of l.skills) assert.ok(data.skills[id], `Bài ${l.lesson}: ${id}`);
});

test('đủ Bài 37 đến 75 và bài nào cũng có tên', () => {
  const lessons = data.books[0].lessons.filter((l) => l.semester === 2);
  assert.deepEqual(
    lessons.map((l) => l.lesson),
    Array.from({ length: 39 }, (_, i) => i + 37),
  );
  assert.ok(lessons.every((l) => l.title));
});

test('kĩ năng nào cũng thuộc một mạch, mạch nào cũng thuộc một đảo học kì 2', () => {
  for (const [id, s] of Object.entries(data.skills)) {
    const topic = data.topics.find((t) => t.id === s.topic);
    assert.ok(topic, id);
    assert.ok(
      data.maps[2].some((l) => l.topics.includes(topic.id)),
      topic.id,
    );
  }
});

test('kĩ năng chơi được có đủ chữ cho cả 3 chế độ', () => {
  for (const { skill_id: id, game_template, generator } of data.dynamicRules) {
    const s = data.skills[id];
    assert.ok(s.short && s.quick_tip && s.quick_tip_audio, id);
    assert.equal(s.lesson_script.length, data.modes.hoc.count, id);
    assert.ok(s.allowed_games.includes(game_template), id);
    assert.ok(templateIds.includes(game_template), game_template);
    assert.ok(generators[generator], generator);
    assert.ok(data.lessonOf(id), id);
  }
});

test('câu trong kho tĩnh đủ trường, id không trùng, đáp án nằm trong 4 lựa chọn', () => {
  const ids = data.staticBank.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const q of data.staticBank) {
    assert.ok(data.isPlayable(q.skill_id), q.id);
    assert.ok(templateIds.includes(q.game_template), q.id);
    assert.ok(q.question_text && q.audio_text, q.id);
    for (const word of q.keywords_highlight) assert.ok(q.question_text.includes(word), q.id);
    const { answer, options } = q.answer_data;
    assert.equal(new Set(options).size, 4, q.id);
    assert.ok(options.includes(answer), q.id);
  }
});

test('câu lời văn nhiều hơn, ít hơn trong kho tĩnh tính đúng', () => {
  for (const { id, answer_data: d } of data.staticBank.filter((q) => q.game_template === 'SO_DO_DOAN_THANG'))
    assert.equal(d.answer, d.less ? d.a - d.d : d.a + d.d, id);
});

test('bản đồ học kì 1: có đủ kĩ năng học kì 1, ẩn bảng nhân, đảo nào cũng chơi được', () => {
  for (const land of data.maps[1]) assert.ok(data.playableOn(land.id, 1).length, land.id);
  const shown = data.maps[1].flatMap((land) => data.playableOn(land.id, 1)).filter((id) => data.skills[id]);
  const hidden = data.dynamicRules.map((r) => r.skill_id).filter((id) => !shown.includes(id));
  assert.deepEqual(hidden, ['T2_BANG_NHAN_2', 'T2_BANG_NHAN_5']);
  for (const [of, id] of Object.entries(data.config.first_skill)) assert.ok(data.landOf(id, Number(of)), id);
});

test('trận Boss: tổng số câu khớp, kĩ năng nào cũng chơi được', () => {
  for (const [id, exam] of Object.entries(data.exams)) {
    assert.equal(
      Object.values(exam.parts).reduce((a, b) => a + b),
      exam.count,
      id,
    );
    for (const skillId of Object.keys(exam.parts)) assert.ok(data.isPlayable(skillId), skillId);
  }
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dynamicRules, modes } from '../src/data/index.js';
import { buildQuestions } from '../src/engine/questions.js';
import { generators } from '../src/generators/index.js';
import { makeRng } from '../src/engine/random.js';

const rng = makeRng();
const ROUNDS = 200;

test('mọi kĩ năng, mọi chế độ: đủ số câu, không lặp câu, có chữ để đọc', () => {
  for (const { skill_id } of dynamicRules)
    for (const [mode, { count }] of Object.entries(modes))
      for (let i = 0; i < ROUNDS; i++) {
        const list = buildQuestions(skill_id, mode, count);
        assert.equal(list.length, count);
        const keys = list.map((q) => q.question_text + q.label + JSON.stringify(q.data));
        assert.equal(new Set(keys).size, count, `${skill_id} ${mode} bị lặp câu`);
        for (const q of list) {
          assert.ok(q.audio_text && q.label && q.game_template);
          if (!q.options) continue;
          assert.equal(new Set(q.options).size, 4);
          assert.ok(q.options.includes(q.answer));
          assert.ok(q.options.every((o) => typeof o === 'string' || o > 0));
        }
      }
});

const many = (name, check) => {
  const { params } = dynamicRules.find((r) => r.generator === name);
  for (let i = 0; i < ROUNDS; i++) generators[name](params, 5, { mode: 'on', rng }).forEach(check);
};

test('cộng có nhớ: đơn vị luôn đủ 10, tổng không quá 99', () =>
  many('cong_co_nho_100', ({ data: { a, b }, answer }) => {
    assert.ok((a % 10) + (b % 10) >= 10 && answer < 100 && a > 9 && b > 9);
    assert.equal(answer, a + b);
  }));

test('trừ có nhớ: đơn vị luôn phải mượn, hiệu còn hàng chục', () =>
  many('tru_co_nho_100', ({ data: { a, b }, answer }) => {
    assert.ok(a % 10 < b % 10 && a < 100 && b > 9 && answer > 9);
    assert.equal(answer, a - b);
  }));

test('lịch: đáp án nằm trong tháng, hôm qua và ngày mai cùng hàng với hôm nay', () =>
  many('lich', ({ data: { day, move, offset }, answer }) => {
    assert.ok(answer >= 1 && answer <= 31);
    const row = (d) => Math.floor((d - 1 + offset) / 7);
    if (Math.abs(move) === 1) assert.equal(row(answer), row(day));
  }));

test('ba điểm: chỉ đúng một bộ ba thẳng hàng', () =>
  many('ba_diem', ({ data: { points }, answer }) => {
    const height = ([a, b, c]) => {
      const [p, q, r] = [a, b, c].map((i) => points[i]);
      const area = Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1]));
      const side = Math.max(
        Math.hypot(q[0] - p[0], q[1] - p[1]),
        Math.hypot(r[0] - p[0], r[1] - p[1]),
        Math.hypot(r[0] - q[0], r[1] - q[1]),
      );
      return area / side;
    };
    for (const trio of [
      [0, 1, 2],
      [0, 1, 3],
      [0, 2, 3],
      [1, 2, 3],
    ]) {
      const right = trio.every((i) => answer.includes(i));
      assert.ok(right ? height(trio) < 0.01 : height(trio) > 15, `${trio}: ${height(trio)}`);
    }
    for (const [x, y] of points) assert.ok(x >= 30 && x <= 370 && y >= 30 && y <= 300);
  }));

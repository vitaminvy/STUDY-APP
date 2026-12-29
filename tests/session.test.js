import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSession } from '../src/engine/session.js';
import { toSpeech } from '../src/core/speech.js';

test('Ôn: câu sai được làm lại một lần ở vòng Phục thù', () => {
  const s = createSession({ redo_wrong: true }, ['a', 'b']);
  s.markWrong();
  s.markWrong();
  s.markRight();
  assert.equal(s.advance(), 'next');
  s.markRight();
  assert.equal(s.advance(), 'redo');
  assert.equal(s.current, 'a');
  s.markWrong();
  s.markRight();
  assert.equal(s.advance(), 'done');
  assert.equal(s.state.right, 1);
  assert.deepEqual(s.state.wrong, ['a']);
});

test('Kiểm tra: không có Phục thù, điểm thang 10, hết giờ thì báo', () => {
  const s = createSession({ minutes: 1 }, Array(10).fill('x'));
  for (let i = 0; i < 10; i++) {
    i < 3 ? s.markWrong() : s.markRight();
    assert.equal(s.advance(), i < 9 ? 'next' : 'done');
  }
  assert.equal(s.score, 7);
  for (let i = 0; i < 59; i++) assert.equal(s.tick(), false);
  assert.equal(s.tick(), true);
});

test('kí hiệu toán được đổi sang chữ trước khi đọc', () => {
  assert.equal(toSpeech('2 × 5 = 10'), '2 nhân 5 bằng 10');
  assert.equal(toSpeech('3 dm = 30 cm'), '3 đề xi mét bằng 30 xăng ti mét');
  assert.equal(toSpeech('25 − 8'), '25 trừ 8');
});

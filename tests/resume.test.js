import test from 'node:test';
import assert from 'node:assert/strict';
import { modes } from '../src/data/index.js';
import * as sets from '../src/data/sets/index.js';
import { fixedSet, questionsFor } from '../src/engine/sets.js';
import { createSession, restoreSession } from '../src/engine/session.js';
import { nextPlay } from '../src/engine/access.js';
import { saveResult, saveReview, state } from '../src/core/store.js';

const roundTrip = (s) => JSON.parse(JSON.stringify(s.snapshot()));
const id = 'T2_XEM_GIO';
const play = (s, wrong = false) => {
  if (wrong) s.markWrong();
  s.markRight();
  return s.advance();
};

test('Ôn cả 44 đề: tải lại ở câu 6 giữ thứ tự câu, lựa chọn, điểm và câu sai chờ Phục thù', () => {
  for (const [skillId, bank] of Object.entries(sets)) {
    for (const [index, source] of bank.entries()) {
      const questions = questionsFor(skillId, 'on', index + 1);
      const session = createSession(modes.on, questions);
      for (let i = 0; i < 5; i++) play(session, i === 1 || i === 3);
      const saved = roundTrip(session);
      const resumed = restoreSession(modes.on, source, saved);
      assert.deepEqual(resumed.state, session.state, skillId);
      assert.deepEqual(resumed.current, questions[5]);
      assert.equal(resumed.state.right, 3);
      for (let i = 5; i < 10; i++) {
        assert.deepEqual(resumed.current, questions[i]);
        assert.equal(play(resumed), i === 9 ? 'redo' : 'next');
      }
      assert.deepEqual(resumed.current, questions[1]);
      assert.equal(play(resumed), 'next');
      const again = restoreSession(modes.on, source, roundTrip(resumed));
      assert.deepEqual(again.state, resumed.state);
      assert.deepEqual(again.current, questions[3]);
      assert.equal(play(again, true), 'done');
      assert.equal(again.score, 8);
      assert.equal(again.state.bySkill[skillId].total, 10);
    }
  }
});

test('Ôn: tải lại ngay khi sai vẫn chỉ tính một lần, không tăng điểm khi sửa', () => {
  const set = fixedSet(id, 1);
  let s = createSession(modes.on, questionsFor(id, 'on', 1));
  for (let i = 0; i < 5; i++) play(s);
  const sixth = s.current;
  s.markWrong();
  s = restoreSession(modes.on, set, roundTrip(s));
  assert.deepEqual(s.current, sixth);
  assert.equal(s.state.missed, true);
  play(s, true);
  for (let i = 6; i < 10; i++) play(s);
  assert.deepEqual(s.state.list, [sixth]);
  assert.equal(play(s), 'done');
  assert.equal(s.score, 9);
});

test('Không khôi phục ở Kiểm tra, khi khác đề, sai số câu hoặc lựa chọn đã đổi', () => {
  const set = fixedSet(id, 1);
  const saved = roundTrip(createSession(modes.on, questionsFor(id, 'on', 1)));
  assert.equal(restoreSession(modes.thi, set, saved), null);
  assert.equal(restoreSession(modes.on, fixedSet(id, 2), saved), null);
  assert.equal(restoreSession(modes.on, set, { ...saved, index: 10 }), null);
  saved.order.find((q) => q.options).options[0] = 'không có trong đề';
  assert.equal(restoreSession(modes.on, set, saved), null);
});

test('Mỗi đề Ôn dở có một bản lưu, chỉ lượt Ôn hoàn tất mới xóa đúng bản đó', () => {
  const other = 'T2_XEM_LICH';
  const draft = (skillId, set) => createSession(modes.on, questionsFor(skillId, 'on', set)).snapshot();
  const result = { right: 9, total: 10, wrong: [], set: 1 };
  const coins = state.coins;
  saveReview(id, 1, draft(id, 1));
  saveReview(id, 2, draft(id, 2));
  saveReview(other, 1, draft(other, 1));
  const latest = draft(id, 1);
  saveReview(id, 1, latest);
  assert.equal(state.reviews.length, 3);
  assert.deepEqual(state.reviews[0].progress, latest);
  saveResult(id, 'thi', result);
  assert.equal(state.reviews.length, 3);
  assert.equal(saveResult(id, 'on', result), 20);
  assert.deepEqual(
    state.reviews.map((r) => [r.skillId, r.set]),
    [
      [other, 1],
      [id, 2],
    ],
  );
  assert.equal(state.results[id].on.plays, 1);
  assert.equal(state.coins, coins);
});

test('Đề tiếp theo giữ chế độ, không vượt khóa và chỉ vào Boss khi còn lượt', () => {
  for (const mode of ['on', 'thi']) {
    for (const set of [1, 2, 3])
      assert.deepEqual(nextPlay(id, mode, set, 0, null), { skillId: id, mode, set: set + 1 });
    assert.equal(nextPlay(id, mode, 3, 0, { sets: 3, boss_plays: 3 }), null);
    assert.deepEqual(nextPlay(id, mode, 4, 99, null), { skillId: 'BO1', mode: 'thi' });
    assert.deepEqual(nextPlay(id, mode, 4, 2, { sets: 4, boss_plays: 3 }), { skillId: 'BO1', mode: 'thi' });
    assert.equal(nextPlay(id, mode, 4, 3, { sets: 4, boss_plays: 3 }), null);
  }
  assert.equal(nextPlay(id, 'hoc', undefined, 0, null), null);
  assert.equal(nextPlay('BO1', 'thi', undefined, 0, null), null);
});

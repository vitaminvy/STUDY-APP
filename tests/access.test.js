import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bossPlaysLeft, canPlaySet, firstOpenSet } from '../src/engine/access.js';

const free = { sets: 3, boss_plays: 3 };
const id = 'T2_XEM_GIO';

test('mở hết: đủ 4 đề và Boss không giới hạn', () => {
  for (const n of [1, 2, 3, 4]) assert.equal(canPlaySet(n, null), true);
  assert.equal(canPlaySet(5, null), false);
  assert.equal(bossPlaysLeft(99, null), Infinity);
});
test('bản giới hạn: đề và trận Boss lấy đúng hạn mức cấu hình', () => {
  for (const n of [1, 2, 3]) assert.ok(canPlaySet(n, free));
  assert.equal(canPlaySet(4, free), false);
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((n) => bossPlaysLeft(n, free)),
    [3, 2, 1, 0, 0],
  );
  assert.equal(canPlaySet(3, { sets: 2 }), false);
  assert.equal(bossPlaysLeft(1, { boss_plays: 5 }), 4);
});
test('chọn đề đầu tiên chưa xong và được mở, hết đề thì quay về đề 1', () => {
  const done = { done: true, best: 0 };
  const progress = { 1: { on: done }, 3: { thi: done } };
  assert.equal(firstOpenSet(progress, null), 2);
  progress[2] = { thi: done };
  assert.equal(firstOpenSet(progress, null), 4);
  assert.equal(firstOpenSet(progress, free), 1);
  assert.equal(firstOpenSet({}, { sets: 0 }), undefined);
});

test('giữ dữ liệu cũ, điểm cao nhất và xu từng đề tách theo chế độ, Boss chỉ tính trận có giới hạn', async (t) => {
  const old = {
    coins: 87,
    owned: ['non'],
    wear: 'non',
    results: { BO1: { thi: { plays: 40, right: 360, total: 400, best: 1 } } },
  };
  let stored = JSON.stringify(old);
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem(key) {
        assert.equal(key, 'toan-2:v1');
        return stored;
      },
      setItem(key, value) {
        assert.equal(key, 'toan-2:v1');
        stored = value;
      },
    },
  });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else delete globalThis.localStorage;
  });
  const store = await import('../src/core/store.js');
  assert.deepEqual(store.state.results, old.results);
  assert.equal(store.state.bossPlays, 0);
  const finish = (mode, set, right) => store.saveResult(id, mode, { set, right, total: 10, wrong: [] });
  assert.equal(finish('on', 1, 7), 20);
  assert.equal(finish('on', 1, 9), 5);
  assert.equal(finish('on', 1, 6), 5);
  assert.equal(finish('thi', 1, 0), 50);
  assert.equal(finish('thi', 1, 8), 10);
  assert.equal(finish('on', 2, 4), 20);
  assert.equal(store.saveResult(id, 'hoc', { right: 3, total: 3, wrong: [] }), 10);
  const boss = (access, right) => store.saveResult('BO1', 'thi', { right, total: 10, wrong: [] }, access);
  assert.equal(boss(null, 10), 100);
  assert.equal(store.state.bossPlays, 0);
  boss(free, 10);
  boss(null, 10);
  assert.equal(store.state.bossPlays, 1);
  boss(free, 0);
  const saved = JSON.parse(stored);
  assert.equal(saved.bossPlays, 2);
  assert.equal(saved.results.BO1.thi.plays, 44);
  assert.equal(saved.coins, old.coins);
  assert.deepEqual(saved.owned, old.owned);
  assert.equal(saved.wear, old.wear);
  assert.deepEqual(saved.sets[id], {
    1: { on: { done: true, best: 9 }, thi: { done: true, best: 8 } },
    2: { on: { done: true, best: 4 } },
  });
});

/* Tự chơi hết mọi kĩ năng ở cả 3 chế độ trên trình duyệt thật. Cần `npm run dev` đang chạy.
   Cố ý trả lời sai câu đầu để kiểm tra mẹo, vòng Phục thù và điểm. ANH=thư-mục để lưu ảnh chụp. */
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { checkResume } from './choi-tiep.mjs';
import { checkSheet } from './bang-chon.mjs';
import { canPlaySet } from '../src/engine/access.js';
import * as sets from '../src/data/sets/index.js';
import { config, dynamicRules, exams, landOf, modes, rulesOf } from '../src/data/index.js';

const URL = process.env.URL || 'http://localhost:5173';
const shots = process.env.ANH;
const SIZES = { 'dien-thoai': { width: 390, height: 780 }, 'ipad-ngang': { width: 1180, height: 820 } };

const browser = await chromium.launch(
  process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' },
);

const tapValue = (page, tap, value) =>
  page.locator(`[data-tap="${tap}"][data-value="${value}"]`).click({ force: true });
const read = (page) => page.evaluate(() => (({ q, busy, mode }) => ({ q, busy, mode }))(window.__game()));

/** Cách trả lời đúng (hoặc sai) cho từng khuôn game. */
const play = {
  async DOAN_TAU(page, { q, mode }, wrong) {
    if (mode !== 'thi') await page.locator('#train:not(.move)').waitFor();
    if (mode === 'hoc')
      while (await page.locator('.wag.empty').count()) await page.locator('.wag.empty').first().click({ force: true });
    await page.locator('.dock [data-tap=answer]').first().waitFor();
    await tapValue(page, 'answer', wrong ? q.options.find((o) => o !== q.answer) : q.answer);
  },
  async DAT_TINH_DOC(page, { q }, wrong) {
    const units = q.answer % 10;
    if (wrong) return tapValue(page, 'digit', (units + 1) % 10);
    await tapValue(page, 'digit', units);
    await page.locator('#cell-carry').click({ force: true });
    await tapValue(page, 'digit', Math.floor(q.answer / 10));
  },
  XEM_LICH: (page, { q }, wrong) => tapValue(page, 'day', wrong ? 1 : q.answer),
  async DIEM_THANG_HANG(page, { q }, wrong) {
    const odd = [0, 1, 2, 3].find((i) => !q.answer.includes(i));
    for (const i of wrong ? [odd, ...q.answer.slice(0, 2)] : q.answer) await tapValue(page, 'point', i);
    if (wrong) await page.waitForTimeout(1000);
  },
  async SO_DO_DOAN_THANG(page, { q }, wrong) {
    const sign = q.data.less ? '−' : '+';
    if (wrong) return tapValue(page, 'operation', q.data.less ? '+' : '−');
    await tapValue(page, 'operation', sign);
    await tapValue(page, 'answer', q.answer);
  },
  CAU_THUOC: (page, { q }, wrong) => tapValue(page, 'answer', wrong ? q.options.find((o) => o !== q.answer) : q.answer),
  TRAC_NGHIEM: (page, { q }, wrong) =>
    tapValue(page, 'answer', wrong ? q.options.find((o) => o !== q.answer) : q.answer),
  async XEP_THU_TU(page, { q }, wrong) {
    for (const n of wrong ? q.answer.slice(-1) : q.answer) await tapValue(page, 'card', n);
  },
  async MUI_TEN(page, { q }, wrong) {
    const [first] = q.data.steps;
    if (wrong)
      return tapValue(
        page,
        'answer',
        first.options.find((o) => o !== first.result),
      );
    for (const { result } of q.data.steps) await tapValue(page, 'answer', result);
  },
  async DONG_HO(page, { q }, wrong) {
    if (!q.data.set) return play.TRAC_NGHIEM(page, { q }, wrong);
    const { hour, minute } = q.data;
    if (wrong) return tapValue(page, 'number', (hour % 12) + 1);
    await tapValue(page, 'number', hour);
    await tapValue(page, 'number', minute / 5 || 12);
  },
  async CAN_DIA(page, { q, mode }, wrong) {
    // Quá tay ở quả cuối là sai; phần đã đặt đúng vẫn còn trên đĩa.
    const list = [];
    let left = q.answer;
    for (const kg of [10, 5, 2, 1]) while (kg <= left && list.push(kg)) left -= kg;
    if (wrong)
      for (const kg of q.answer < 10 ? [10] : q.answer === 10 ? [5, 10] : [10, 10]) await tapValue(page, 'weight', kg);
    else {
      left = await page.evaluate(() => window.__left ?? null);
      if (left && q.answer > 10) list.shift();
      if (left && q.answer === 10) list.splice(0, 1, 5);
      for (const kg of list) await tapValue(page, 'weight', kg);
    }
    await page.evaluate((x) => (window.__left = x), wrong && mode !== 'thi');
  },
  async DEM_HINH(page, { q }, wrong) {
    if (!q.data.items) return play.TRAC_NGHIEM(page, { q }, wrong);
    const { items, target } = q.data;
    const mine = items.flatMap((x, i) => ((x.kind === target) !== wrong ? [i] : []));
    for (const i of wrong ? mine.slice(0, 1) : mine) await tapValue(page, 'shape', i);
  },
};

const run = async (skillId, mode, number, sizeName) => {
  const name = `${skillId} ${mode} ${number ? 'Đề ' + number : ''} ${sizeName}`;
  const expected = sets[skillId]?.[number - 1];
  const seen = [];
  const context = await browser.newContext({ viewport: SIZES[sizeName], deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.addInitScript(() => localStorage['toan-2:v1'] || localStorage.setItem('toan-2:v1', '{"sound":false}'));
  // Kĩ năng đang ẩn ở học kì 1 thì chơi trên bản đồ học kì 2.
  const semester = landOf(skillId, 1) ? 1 : 2;
  await page.goto(`${URL}/?hoc-ki=${semester}`);
  await page.locator(`[data-do=land][data-arg=${landOf(skillId, semester)}]`).click();
  if (!exams[skillId]) await page.locator(`[data-do=skill][data-arg=${skillId}]`).click();
  assert.equal(await page.locator('[data-do=set]').count(), sets[skillId] ? 4 : 0, name);
  if (number) await page.locator(`[data-do=set][data-arg="${number}"]`).click();
  await page.locator(`[data-do=start][data-arg=${mode}]`).click();

  const { count, coin } = rulesOf(skillId, mode);
  const turns = count + (modes[mode].redo_wrong ? 1 : 0);
  for (let i = 0; i < turns; i++) {
    await page.waitForFunction(
      (last) => window.__game().q !== last.q && !window.__game().busy,
      await page.evaluateHandle(() => window.__last || {}),
    );
    await page.evaluate(() => (window.__last = { q: window.__game().q }));
    const game = await read(page);
    if (expected && i < count) seen.push(game.q.id);
    const solve = play[game.q.game_template];
    if (i === 0) {
      if (shots) {
        await page.waitForTimeout(1100);
        await page.screenshot({ path: `${shots}/${skillId}-${mode}${number ?? ''}-${sizeName}.png` });
      }
      const spill = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(spill <= 0, `${name}: trang bị tràn ngang ${spill}px`);
      await solve(page, game, true);
      if (mode === 'thi') continue;
      if (shots) await page.screenshot({ path: `${shots}/${skillId}-${mode}${number ?? ''}-${sizeName}-sai.png` });
    }
    await solve(page, game, false);
  }
  await page.locator('#win.on .chest').waitFor({ timeout: 15000 });
  const saved = await page.evaluate(() => JSON.parse(localStorage['toan-2:v1']));
  const result = saved.results[skillId][mode];
  assert.deepEqual([result.plays, result.right, result.total], [1, count - 1, count], name);
  if (expected) {
    assert.deepEqual(seen.sort(), expected.map((q) => q.id).sort(), name);
    assert.deepEqual(saved.sets[skillId][number][mode], { done: true, best: 9 }, name);
  } else assert.deepEqual(saved.sets, {}, name);
  if (exams[skillId]) {
    assert.equal(saved.bossPlays, config.free === null ? 0 : 1);
    const parts = Object.entries(exams[skillId].parts).map(([id, n]) => [id, n, saved.results[id].boss]);
    for (const [id, n, result] of parts) assert.equal(result.total, n, id);
    assert.equal(
      parts.reduce((sum, [, , result]) => sum + result.right, 0),
      count - 1,
    );
  }
  if (mode === 'thi') assert.match(await page.locator('#win h2').innerText(), /^9 điểm/, name);
  assert.equal(await page.locator('[data-do=next]').count(), 0, name);
  await page.locator('#loot [data-do=chest]').click();
  const next = page.locator('[data-do=next]');
  if (!number) assert.equal(await next.count(), 0, name);
  else if (number === 4) assert.equal(await next.innerText(), 'Đánh Boss', name);
  else if (canPlaySet(number + 1, config.free))
    assert.equal(await next.getAttribute('data-arg'), String(number + 1), name);
  else assert.equal(await next.count(), 0, name);
  if (shots) await page.screenshot({ path: `${shots}/${skillId}-${mode}${number ?? ''}-${sizeName}-ruong.png` });
  const coins = await page.evaluate(() => JSON.parse(localStorage['toan-2:v1']).coins);
  assert.equal(coins, 15 + coin, name);
  await page.locator('#loot [data-do=home]').click();
  await page.locator('[data-do=buy][data-arg=non]').click();
  await page.locator('[data-do=map]').click();
  await page.locator('#map.on .isle').first().waitFor();
  assert.deepEqual(errors, [], name);
  await context.close();
  console.log('✓', name);
};

const only = process.argv[2];
const plays = [
  ...dynamicRules.flatMap(({ skill_id: id }) =>
    Object.keys(modes).flatMap((mode) => {
      const numbers = !sets[id] || mode === 'hoc' ? [null] : id === 'T2_XEM_GIO' ? [1, 2, 3, 4] : [1];
      return numbers.filter((n) => !n || canPlaySet(n, config.free)).map((n) => [id, mode, n]);
    }),
  ),
  ...Object.keys(exams).map((id) => [id, 'thi', null]),
];
const jobs = plays
  .flatMap((job) => Object.keys(SIZES).map((s) => [...job, s]))
  .filter((job) => !only || job.join(' ').includes(only));
let failed = 0;
const worker = async () => {
  for (let job; (job = jobs.shift());)
    await run(...job).catch((e) => {
      failed++;
      console.log('✗', job.join(' '), '\n ', e.message);
    });
};
await Promise.all(Array.from({ length: Number(process.env.LUONG) || 14 }, worker));
if (!only || only === 'bang-chon') {
  for (const [size, viewport] of Object.entries(SIZES))
    for (const limited of [false, true])
      await checkSheet(browser, URL, viewport, size, limited, process.env.ANH_BANG_CHON ?? shots).catch((e) => {
        failed++;
        console.log('✗ Bảng chọn', size, limited, e.message);
      });
}
if (!only || only === 'choi-tiep') {
  for (const [size, viewport] of Object.entries(SIZES))
    await checkResume(browser, URL, viewport, size, process.env.ANH_CHOI_TIEP ?? shots).catch((e) => {
      failed++;
      console.log('✗ Chơi tiếp', size, e.stack);
    });
}
await browser.close();
if (failed) process.exit(1);

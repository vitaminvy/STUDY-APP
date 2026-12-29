/* Kiểm tra lượt Ôn qua nhiều lần tải lại trên Chrome. Đồng hồ giả chỉ rút ngắn thời gian chờ hiệu ứng. */
import assert from 'node:assert/strict';
import { config } from '../src/data/index.js';

export async function checkResume(browser, url, viewport, size, shots) {
  const page = await browser.newPage({ viewport });
  page.setDefaultTimeout(9000);
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  const id = 'T2_DOI_DON_VI_DO_DAI';
  const button = (action, arg) => page.locator(`[data-do="${action}"]${arg ? `[data-arg="${arg}"]` : ''}`);
  const click = (action, arg) => button(action, arg).click();
  const saved = () => page.evaluate(() => JSON.parse(localStorage['toan-2:v1']));
  const question = async () => {
    await page.locator('#play').waitFor();
    return page.evaluate(() => window.__game().q);
  };
  const answer = async (wrong = false) => {
    const q = await question();
    const value = wrong ? q.options.find((o) => o !== q.answer) : q.answer;
    await page.locator(`[data-tap=answer][data-value="${value}"]`).click();
    if (!wrong) await page.clock.runFor(3800);
  };
  const shot = async (name) => {
    const overflow = await page
      .locator('dialog[open], .screen.on')
      .evaluateAll((els) => els.map((el) => el.scrollWidth - el.clientWidth));
    assert.ok(
      overflow.every((n) => n === 0),
      name,
    );
    if (shots) {
      // Đợi sao và pháo giấy bay hết để không che số câu, đề bài hay nút trả lời.
      await page.locator('.fx').first().waitFor({ state: 'detached' });
      await page.waitForTimeout(350);
      await page.screenshot({ path: `${shots}/${name}-${size}.png` });
    }
  };
  try {
    await page.clock.install();
    await page.addInitScript(() => {
      if (!localStorage['toan-2:v1']) localStorage.setItem('toan-2:v1', '{"sound":false,"coins":37}');
    });
    // Mở đủ đề để thử cả nút Đánh Boss, kể cả sau này đổi cấu hình mặc định.
    await page.route(/\/src\/data\/config\.json(\?|$)/, (route) =>
      route.fulfill({
        contentType: 'text/javascript',
        body: `export default ${JSON.stringify({ ...config, free: null })};`,
      }),
    );
    await page.goto(url);
    await click('land', 'do');
    await click('skill', id);
    await click('start', 'on');
    const first = await question();
    await answer(true);
    for (let i = 0; i < 5; i++) await answer();
    const sixth = await question();
    assert.equal(await page.locator('.steps b').innerText(), '6 / 10');
    await shot('cau-6-truoc');
    await click('map');
    const draft = (await saved()).reviews[0];
    assert.equal(draft.progress.right, 4);
    assert.deepEqual(draft.progress.wrong, [first.id]);
    await page.reload();
    await page.locator('.resume-badge').waitFor();
    await shot('ban-do');
    await click('land', 'do');
    assert.match(await page.locator('.review-place').innerText(), /Đề 1 · Câu 6\/10/);
    await shot('choi-tiep');
    await click('resume');
    assert.deepEqual(await question(), sixth);
    await shot('cau-6-sau');
    for (let i = 5; i < 10; i++) {
      assert.equal((await question()).id, draft.progress.order[i].id);
      await answer();
    }
    assert.equal(await page.locator('.steps b').innerText(), 'Phục thù');
    assert.deepEqual(await question(), first);
    await page.reload();
    await click('land', 'do');
    await click('resume');
    assert.deepEqual(await question(), first);
    await shot('phuc-thu');
    await answer();
    await page.locator('#win').waitFor();
    assert.deepEqual((await saved()).reviews, []);
    assert.equal((await saved()).coins, 37);
    assert.equal(await button('next').count(), 0);
    await page.locator('.chest').dblclick();
    await page.clock.runFor(1600);
    await shot('de-tiep-theo');
    const result = (await saved()).results[id].on;
    assert.deepEqual([result.plays, result.right, result.total, result.wrong], [1, 9, 10, [first.label]]);
    assert.equal((await saved()).coins, 57);
    await click('next');
    assert.match((await question()).id, /-D2-/);
    assert.equal(await page.evaluate(() => window.__game().mode), 'on');
    await answer(true);
    await answer();
    await click('map');
    await click('land', 'do');
    await click('restart');
    await question();
    const fresh = (await saved()).reviews[0].progress;
    assert.deepEqual([fresh.index, fresh.right, fresh.wrong], [0, 0, []]);
    await click('map');
    await page.reload();
    await click('land', 'do');
    await click('choose');
    await click('set', 4);
    await click('start', 'thi');
    const timed = await question();
    await click('map');
    await shot('bo-bai');
    await click('stay');
    assert.deepEqual(await question(), timed);
    await click('map');
    await click('quit');
    assert.equal((await saved()).coins, 57);
    assert.equal((await saved()).reviews.length, 1);
    assert.deepEqual((await saved()).reviews[0].progress, fresh);
    await click('land', 'do');
    await click('choose');
    await click('set', 4);
    await click('start', 'thi');
    for (let i = 0; i < 10; i++) await answer();
    await page.locator('#loot [data-do=chest]').click();
    await page.clock.runFor(1600);
    await shot('danh-boss');
    await click('next');
    await page.locator('#play').waitFor();
    assert.equal(await page.evaluate(() => window.__game().mode), 'thi');
    assert.equal((await question()).id, undefined);
    await click('map');
    await click('quit');
    assert.equal((await saved()).coins, 107);
    assert.deepEqual((await saved()).reviews[0].progress, fresh);
    assert.deepEqual(errors, []);
    console.log('✓ Chơi tiếp, Phục thù, xu, đề kế và Boss', size);
  } finally {
    await page.close();
  }
}

/* Thử hai cấu hình trong các phiên Chrome riêng, không sửa file hoặc tiến độ của bé. */
import assert from 'node:assert/strict';
import { config } from '../src/data/index.js';

export async function checkSheet(browser, url, viewport, size, limited, shots) {
  const page = await browser.newPage({ viewport });
  page.setDefaultTimeout(10000);
  try {
    const free = limited ? { sets: 3, boss_plays: 3 } : null;
    await page.route(/\/src\/data\/config\.json(\?|$)/, (route) =>
      route.fulfill({
        contentType: 'text/javascript',
        body: `export default ${JSON.stringify({ ...config, free })};`,
      }),
    );
    await page.addInitScript(() => {
      if (!localStorage['toan-2:v1'])
        localStorage.setItem(
          'toan-2:v1',
          JSON.stringify({
            sound: false,
            bossPlays: 2,
            sets: { T2_XEM_GIO: { 1: { on: { done: true, best: 9 } } } },
          }),
        );
    });
    const shot = async (name) => {
      const overflow = await page
        .locator('dialog')
        .evaluate((d) => [d.scrollWidth - d.clientWidth, d.scrollHeight - d.clientHeight]);
      assert.deepEqual(overflow, [0, 0], name);
      if (shots) await page.screenshot({ path: `${shots}/${name}-${size}.png` });
    };
    const click = (action, arg) => page.locator(`[data-do="${action}"]${arg ? `[data-arg="${arg}"]` : ''}`).click();
    const selected = () => page.locator('[data-do=set][aria-pressed=true]').getAttribute('data-arg');
    const message = async () => assert.equal(await page.locator('.lock-note').innerText(), 'Nhờ bố mẹ mở nhé!');
    await page.goto(url);
    await click('land', 'do');
    await click('skill', 'T2_XEM_GIO');
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await selected(), '2');
    assert.equal(await page.locator('[data-do=set].locked').count(), limited ? 1 : 0);
    assert.equal(await page.locator('[data-do=set][data-arg="1"] svg').count(), 1);
    await shot(limited ? 'co-khoa' : 'mo-het');
    await click('set', 4);
    if (limited) {
      await message();
      assert.equal(await selected(), '2');
      await shot('cham-khoa');
      await click('set', 3);
    }
    await click('start', 'on');
    await page.locator('#play').waitFor();
    assert.match(await page.evaluate(() => window.__game().q.id), limited ? /-D3-/ : /-D4-/);
    await click('map');
    await click('land', 'boss');
    assert.equal(await page.locator('[data-do=set]').count(), 0);
    if (limited) assert.equal(await page.locator('.boss-left').innerText(), 'Còn 1 trận');
    else assert.equal(await page.locator('.boss-left').count(), 0);
    await shot(limited ? 'boss-con-luot' : 'boss-mo-het');
    await click('start', 'thi');
    await click('map');
    await click('quit');
    await click('land', 'boss');
    if (limited) {
      assert.equal(await page.locator('.boss-left').innerText(), 'Còn 1 trận');
      await page.clock.install();
      await click('start', 'thi');
      await page.locator('#play').waitFor();
      await page.clock.runFor(900000);
      await page.locator('#win').waitFor();
      assert.doesNotMatch(await page.locator('#win').innerText(), /đúng hết/);
      assert.equal(await page.evaluate(() => JSON.parse(localStorage['toan-2:v1']).bossPlays), 3);
      await page.reload();
      await click('land', 'boss');
      assert.equal(await page.locator('.boss-left').innerText(), 'Còn 0 trận');
      await click('start', 'thi');
      await message();
      assert.equal(await page.locator('#play').count(), 0);
      await shot('boss-het-luot');
    }
    console.log('✓ Bảng chọn và Boss', size, limited ? 'có khóa' : 'mở hết');
  } finally {
    await page.close();
  }
}

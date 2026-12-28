// Example Playwright tests for The Olive Hen.
// Run: npm init playwright@latest, then set baseURL in playwright.config.ts to your Pages URL.
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('lab.html?bugs=off');
  await page.getByTestId('reset-all').click();
});

test('basket applies OLIVE10 only once and shows 6% VAT included', async ({ page }) => {
  await page.goto('shop.html');
  await page.getByTestId('qty-marans').fill('12');
  await page.getByTestId('add-marans').click();
  await page.getByTestId('add-araucana').click();          // 6 eggs by default
  await page.goto('basket.html');
  await expect(page.getByTestId('subtotal')).toHaveText('€39.00');
  for (let i = 0; i < 2; i++) {
    await page.getByTestId('coupon-input').fill('OLIVE10');
    await page.getByTestId('coupon-apply').click();
  }
  await expect(page.getByTestId('coupon-msg')).toHaveText('This code is already applied.');
  await expect(page.getByTestId('total')).toHaveText('€35.10');
  await expect(page.getByTestId('vat')).toHaveText('€1.99');
});

test('checkout needs login and completes an order', async ({ page }) => {
  await page.goto('shop.html');
  await page.getByTestId('add-welsummer').click();
  await page.goto('checkout.html');
  await expect(page).toHaveURL(/login\.html\?next=checkout/);
  await page.getByTestId('login-email').fill('tester@olivehen.test');
  await page.getByTestId('login-password').fill('Olive2027!');
  await page.getByTestId('login-submit').click();
  await page.getByTestId('co-street').fill('Kerkstraat 1');
  await page.getByTestId('co-postcode').fill('3000');
  await page.getByTestId('co-city').fill('Leuven');
  await page.getByTestId('co-card').fill('4111 1111 1111 1111');
  await page.getByTestId('co-exp').fill('12/29');
  await page.getByTestId('co-cvc').fill('123');
  await page.getByTestId('co-terms').check();
  await page.getByTestId('place-order').click();
  await expect(page.getByTestId('order-number')).toHaveText(/^OH-\d{8}-\d{4}$/);
});

test('egg colour tool: dark-egg rooster gives darker olive than the reverse', async ({ page }) => {
  await page.goto('cross.html?rooster=marans&hen=araucana');
  await expect(page.getByTestId('outcome-0')).toHaveAttribute('data-color', '#96A46A');
  await expect(page.getByTestId('reverse-diff')).toContainText('Slightly lighter');
});

test('quiz movie: egg colour at a frozen frame (pixel check)', async ({ page }) => {
  await page.goto('quiz.html?mode=movie&t=23&paused=1');
  const stage = page.getByTestId('quiz-stage');
  const box = (await stage.boundingBox())!;
  const png = await page.screenshot({ clip: { x: box.x + box.width * 480 / 960, y: box.y + box.height * 330 / 540, width: 1, height: 1 } });
  const expected = await page.evaluate(() => (window as any).eggQuiz.scenes[2].eggs[0].hex);
  // Decode the 1×1 PNG with your favourite library (e.g. pngjs) and compare with `expected`,
  // or use visual comparison:
  await expect(stage).toHaveScreenshot('quiz-q2-egg.png', { maxDiffPixelRatio: 0.01 });
  expect(expected).toBe('#96A46A');
});

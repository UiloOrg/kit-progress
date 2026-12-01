import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('progress：确定、不确定、条纹与格式化', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  await expect(basic.locator('.u-progress')).toHaveCount(3);
  const bars = basic.locator('[role="progressbar"]');
  await expect(bars.nth(0)).toHaveAttribute('aria-valuenow', '60');
  await expect(bars.nth(0)).toHaveAttribute('aria-valuetext', '60%');
  await expect(bars.nth(1)).not.toHaveAttribute('aria-valuenow');
  await expect(bars.nth(1)).toHaveAttribute('aria-busy', 'true');
  await expect(basic.locator('.u-progress.is-striped-flow')).toHaveCount(1);
  await expect(basic.locator('.u-progress__bar.is-striped')).toHaveCount(1);
  await captureStep(page, testInfo, '01-basic');

  const features = page.locator('#features');
  await expect(features.locator('.u-progress')).toHaveCount(1);
  await expect(features.locator('.u-progress__label')).toHaveText('60%');
  await expect(features.locator('[role="progressbar"]')).toHaveAttribute('aria-valuetext', '60%');
  await captureStep(page, testInfo, '02-features');

  expect(errors).toEqual([]);
});

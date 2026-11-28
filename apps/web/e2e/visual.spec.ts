import { expect, test } from '@playwright/test';

/**
 * Visual regression for the homepage. The first run writes the baseline (run once with --update-snapshots).
 * Later runs fail when more than 2% of pixels change, which catches layout and styling regressions.
 */
test('homepage matches its visual baseline', async ({ page }) => {
  await page.goto('/');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page).toHaveScreenshot('homepage.png', { fullPage: true, maxDiffPixelRatio: 0.02 });
});

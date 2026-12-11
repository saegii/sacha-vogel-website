import { test, expect } from '@playwright/test';

const homePage = new URL('../site/index.html', import.meta.url).href;

test('draws the scene of the station in view', async ({ page }) => {
  await page.goto(homePage);
  await expect(page.locator('#scene-0')).toHaveClass(/on/);
  await page.getByRole('heading', { name: 'Und ausserhalb' }).scrollIntoViewIfNeeded();
  await expect(page.locator('#scene-4')).toHaveClass(/on/);
  await expect(page.locator('#scene-0')).not.toHaveClass(/on/);
});

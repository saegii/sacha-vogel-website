import { test, expect } from '@playwright/test';

const homePage = new URL('../site/index.html', import.meta.url).href;

test.beforeEach(async ({ page }) => {
  await page.goto(homePage);
});

test('shows four projects with their artwork', async ({ page }) => {
  for (const name of ['SignBench', 'Natural Language Processing', 'watts-my-time', 'Carbon Emissions']) {
    await expect(page.getByRole('heading', { name })).toBeVisible();
  }
  await expect(page.locator('.art svg > *').first()).toBeAttached();
});

test('calculates the charging time', async ({ page }) => {
  await expect(page.locator('#charge-time')).toHaveText('3 h 16 min');
  await page.locator('#power').fill('22');
  await expect(page.locator('#power-value')).toHaveText('22 kW');
  await expect(page.locator('#charge-time')).toHaveText('1 h 38 min');
});

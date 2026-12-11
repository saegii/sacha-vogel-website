import { test, expect } from '@playwright/test';

const homePage = new URL('../site/index.html', import.meta.url).href;

test.beforeEach(async ({ page }) => {
  await page.goto(homePage);
});

test('shows the name as title', async ({ page }) => {
  await expect(page).toHaveTitle('Sacha Vogel');
});

test('shows the name as heading', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Sacha Vogel' })).toBeVisible();
});

test('greets the visitor', async ({ page }) => {
  await expect(page.getByText('Hallo, schön, dass du da bist.')).toBeVisible();
});

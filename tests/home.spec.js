import { test, expect } from '@playwright/test';

const homePage = new URL('../site/index.html', import.meta.url).href;

test.beforeEach(async ({ page }) => {
  await page.goto(homePage);
});

test('shows the name as title', async ({ page }) => {
  await expect(page).toHaveTitle('Sacha Vogel');
});

test('shows the statement as main heading', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software Engineer mit einer Schwäche für KI.');
});

test('shows the portrait', async ({ page }) => {
  await expect(page.getByRole('img', { name: 'Portrait von Sacha Vogel' })).toBeVisible();
  const loaded = await page.evaluate(() => new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image.naturalWidth > 0);
    image.onerror = () => resolve(false);
    image.src = 'img/portrait.jpg';
  }));
  expect(loaded).toBe(true);
});

test('links to every section', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Abschnitte' });
  for (const name of ['Werke', 'Was ich tue', 'Weg', 'Draussen', 'Kontakt']) {
    await expect(nav.getByRole('link', { name })).toBeVisible();
  }
});

test('invites to say hello', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Hallo sagen.' })).toHaveAttribute('href', 'https://github.com/saegii');
});

test('links to LinkedIn', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/sacha-vogel-78aa10246/');
});

test('has the bird as favicon', async ({ page }) => {
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', 'logo.svg');
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0F6B68');
});

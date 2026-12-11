import { test, expect } from '@playwright/test';

const homePage = new URL('../site/index.html', import.meta.url).href;

test('the bird opens and closes the game', async ({ page }) => {
  await page.goto(homePage);
  const game = page.getByRole('dialog', { name: 'Vogel-Spiel' });
  await page.getByRole('button', { name: 'Vogel-Spiel starten' }).click();
  await expect(game).toBeVisible();
  await expect(page.locator('#score')).toContainText('Zeit: 20 s');
  await page.keyboard.press('Escape');
  await expect(game).toBeHidden();
});

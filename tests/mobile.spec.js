import { test, expect } from '@playwright/test';

const homePage = new URL('../site/index.html', import.meta.url).href;

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

test.beforeEach(async ({ page }) => {
  await page.goto(homePage);
});

test('buttons, links and sliders are big enough to tap', async ({ page }) => {
  const targets = ['#bird', '.links a', '.contact-row a', '.calc input'];
  for (const selector of targets) {
    for (const element of await page.locator(selector).all()) {
      await element.scrollIntoViewIfNeeded();
      const height = await element.evaluate(el => {
        const box = el.getBoundingClientRect();
        const hitArea = getComputedStyle(el, '::before');
        const extra = hitArea.content === 'none' ? 0 : -2 * parseFloat(hitArea.top);
        return box.height + extra;
      });
      expect(height, selector).toBeGreaterThanOrEqual(44);
    }
  }
});

test('a project turns pink when scrolled into view', async ({ page }) => {
  const project = page.locator('.work').first();
  await project.scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const work = document.querySelector('.work');
    scrollTo(0, work.offsetTop - innerHeight / 2 + work.offsetHeight / 2);
  });
  await expect(project).toHaveClass(/in-view/);
});

test('the journey drawing stays faint behind the text', async ({ page }) => {
  await expect(page.locator('.stage')).toHaveCSS('opacity', '0.2');
  await expect(page.locator('.stage')).toHaveCSS('pointer-events', 'none');
});

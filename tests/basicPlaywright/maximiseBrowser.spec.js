// @ts-check
import { test, expect } from '@playwright/test';

test('Maximise the browser window', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await page.setViewportSize({ width: 1366, height: 720 });
    await expect(page).toHaveTitle(/Playwright/);
    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
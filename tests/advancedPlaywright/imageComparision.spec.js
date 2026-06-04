// @ts-check
import { test, expect } from '@playwright/test';

test('Image comparision', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    await page.screenshot({ path: 'screenshot.png' });
    // Before entering text - PASS
    await expect(page).toHaveScreenshot('screenshot.png');

    await page.locator('#name').fill('Test Name');
    // after entering text - FAIL
    await expect(page).toHaveScreenshot('screenshot.png');
    

    

});
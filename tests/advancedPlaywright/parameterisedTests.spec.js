// @ts-check
import { test, expect } from '@playwright/test';

const searchWords = ['Playwright Testing', 'Playwright Tutorial', 'Playwright Automation'];
for (const word of searchWords) {
    
    test(`Parameterised Tests with word : ${word} `, async ({ page }) => {

        await page.goto('https://www.youtube.com/')
        await page.waitForTimeout(2000);
        
    await page.getByPlaceholder('Search').click();
    await page.getByPlaceholder('Search').fill(word);
    await page.getByPlaceholder('Search').press('Enter');
    await page.waitForTimeout(2000);
    

    });
}
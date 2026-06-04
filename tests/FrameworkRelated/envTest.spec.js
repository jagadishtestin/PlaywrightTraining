// @ts-check
import { test, expect } from '@playwright/test';

test('Env vars work in subfolders', async ({ page }) => {
    const targetURL = process.env.URL;
    if (!targetURL) throw new Error('Environment variable URL is not defined');
    
    console.log('URL from .env:', targetURL);
    console.log('TEXT from .env:', process.env.TEXT);
    console.log('ENV from .env:', process.env.ENV);
    
    await page.goto(targetURL);
    await page.waitForTimeout(2000);
    
    const title = await page.title();
    console.log('Page title:', title);
});

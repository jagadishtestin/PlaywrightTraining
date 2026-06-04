// @ts-check
import { test, expect } from '@playwright/test';
import testData from '../../test-data/qa/automationpractice.json';
// import {paramsTestData} from '../../test-data/qa/automationpractice.json';

for (const [key,value] of Object.entries(testData.paramsTestData)) {
    test(`Data Driven testing using JSON file - ${value}`, async ({ page }) => {

// test('Data Driven testing using JSON file', async ({ page }) => {
        
        const targetURL = process.env.URL;
        if (!targetURL) throw new Error('Environment variable URL is not defined');
        await page.goto(targetURL);
        
        
        await page.locator('#name').fill(value);
        await page.locator('#email').fill(testData.editboxTestData.email);
        await page.locator('#phone').fill(testData.editboxTestData.phone);
        await page.waitForTimeout(2000);
    });
}
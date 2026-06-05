// @ts-check
import { test, expect } from '@playwright/test';
import qaData from '../../test-data/qa/automationpractice.json';
import stageData from '../../test-data/stage/automationpractice.json';


let testData = qaData; 
//defining initial value to avoid null or undefined value, which will be updated in beforeAll hook based on ENV variable
testData = process.env.ENV === 'stage' ? stageData : qaData;

test.beforeAll('Running before All tests', async()=>{

    console.log('Running before ALL tests');
    testData = process.env.ENV === 'stage' ? stageData : qaData;
    

});




for (const [key,value] of Object.entries(testData.MyTestData)) {
    test(`Data Driven testing using JSON file - ${value}`, async ({ page }) => {

// test('Data Driven testing using JSON file', async ({ page }) => {
        
        const targetURL = process.env.URL;
        if (!targetURL) throw new Error('Environment variable URL is not defined');
        await page.goto(targetURL);
              
        await page.locator('#name').fill(testData.MyTestData.name);
        await page.locator('#email').fill(testData.MyTestData.email);
        await page.locator('#phone').fill(testData.MyTestData.phone);
        await page.waitForTimeout(2000);
    });
}
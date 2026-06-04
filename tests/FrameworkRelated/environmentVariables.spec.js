// install below to use environment variables in Playwright tests
// create .env file under the project folder
// C:\PlayWright_Projects\PW_Training> npm install dotenv --save

// added 1 package, and audited 7 packages in 2s

// 1 package is looking for funding
//   run `npm fund` for details

// found 0 vulnerabilities
// PS C:\PlayWright_Projects\PW_Training> 

//****this file should be run from the root folder so that the .env file is accessible */

// @ts-check
import { test, expect } from '@playwright/test';

test('Reading ENV file', async ({ page }) => {

    // await page.goto(process.env.URL);
    const targetURL = process.env.URL;
    if (!targetURL) throw new Error('Environment variable URL is not defined');
    await page.goto(targetURL);
    await page.waitForTimeout(2000);
    
    
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    const textValue = process.env.TEXT;
    if (!textValue) throw new Error('Environment variable TEXT is not defined');
    await page.locator('#name').fill(textValue);
    await page.waitForTimeout(2000);
    
    

});
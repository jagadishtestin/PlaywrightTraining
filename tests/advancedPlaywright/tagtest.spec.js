// @ts-check
import { test, expect } from '@playwright/test';


//executing tagged tests can bedone from terminal using command "npx playwright test --grep @Tag1" or "npx playwright test --grep @Tag2" to execute tests with specific tags. This is useful when we want to execute only a subset of tests based on certain criteria, such as the type of test (e.g., smoke, regression) or the feature being tested.
 test('Tagging Test-1 @Tag1', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});

test('Tagging Test-2 @Tag1', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});

test('Tagging Test-3 @Tag2', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});

test('Tagging Test-4 @Tag2', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});
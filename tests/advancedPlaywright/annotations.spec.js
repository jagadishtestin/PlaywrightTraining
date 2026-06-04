// @ts-check
import { test, expect } from '@playwright/test';

test('Annotations Test-1', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});

// this test will get skipped when there is NO only test
test.skip('Annotations Test-2', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});

test('Annotations Test-3', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});

// only this test will run
test.only('Annotations Test-4', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});
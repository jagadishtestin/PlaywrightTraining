// @ts-check
import { test, expect } from '@playwright/test';

//Sanity test Suite
test.describe('Sanity', () => {

    test('Grouping Test-1', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});

test('Grouping Test-2', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});

test('Grouping Test-3', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});

});


//Regression test Suite
test.describe('Regression', () => {

    test('Grouping Test-4', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});

test('Grouping Test-5', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    
    await page.waitForTimeout(2000); 

});

});




// @ts-check
import { test, expect } from '@playwright/test';

test('DropDown lists', async ({ page }) => {

    await page.goto('https://www.facebook.com')
    await page.getByLabel('Create new account').click();
    //await page.locator('//*[@aria-label="Select day"]').click();
    //await page.locator('//*[@aria-label="Select day"]').click();

    await page.getByLabel('Select day').locator('div').filter({ hasText: /^Day$/ }).click();
    //await page.getByLabel('Select day').locator('div').filter({ hasText: /^Day$/ }).selectOption('2');
    await page.getByText('31', { exact: true }).click();
    await page.getByLabel('Select month').locator('div').filter({ hasText: /^Month$/ }).click();
    await page.getByText('December').click();
    await page.getByLabel('Select year').locator('div').filter({ hasText: /^Year$/ }).click();
    //await page.locator('div').filter({ hasText: /^2024$/ }).nth(1).click();
    await page.locator('div').filter({ hasText: /^2015$/ }).first().click();

    // await expect(page.locator('//*[@aria-label="Select day"]/../div[2]/div[1]')).toBeVisible();
    // await page.locator('//*[@aria-label="Select day"]/../div[2]/div[1]').selectOption('1');
    // await page.locator('#_r_4_').selectOption('5');
    // await page.getByText('Select month').selectOption('Aug');
    //await page.getByText('Select year').selectOption('5');
   
    // await page.getByRole('combobox', { name: 'Day' }).selectOption('10');
    // await page.getByRole('combobox', { name: 'Month' }).selectOption('5');
    // await page.getByRole('combobox', { name: 'Year' }).selectOption('1990');
    

});
// @ts-check
import { test, expect } from '@playwright/test';

test('datepickers - 3 types', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(2000);
    
    // calender with only left and right arrows to move months
    await page.locator('#datepicker').click();
    await page.locator('#datepicker').fill('12/25/2024');
    await page.locator('#datepicker').press('Enter');
    await page.waitForTimeout(2000);

    // calender with month and year as drop downs
    await page.locator('#txtDate').click();
    await page.getByLabel('Select year').click();
    await page.getByLabel('Select year').selectOption('2017');
    await page.waitForTimeout(2000);
    await page.getByLabel('Select month').click();
    await page.getByLabel('Select month').selectOption('Oct');
    await page.waitForTimeout(2000);
    // await page.locator('#ui-datepicker-div').locator('a', { hasText: '8', hasNotText: '18'}).first().click();
    await page.locator('#ui-datepicker-div').getByText('6', { exact: true }).click();
    await page.waitForTimeout(2000);

    //Date range calender
    await page.getByPlaceholder('Start Date').fill('2020-10-08');
    await page.getByPlaceholder('End Date').fill('2021-12-31');
    await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
    //*[@class="date-picker-box"]//button
    //*[@class="submit-btn"]
    await page.waitForTimeout(2000);
    await page.screenshot({ path: 'datepicker.png' });

});
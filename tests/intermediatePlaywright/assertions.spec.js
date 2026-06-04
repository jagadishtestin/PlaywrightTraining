// @ts-check
import { test, expect } from '@playwright/test';

test('Types of assertions- all soft and one hard assertion', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000);
    
    //intentionally failed few assertions see in results, to show the difference between soft and hard assertions. Hard assertion will stop the execution of test if it fails, while soft assertion will continue the execution of test even if it fails and will report all the failed assertions at the end of the test.
    // soft assertions
    await expect.soft(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect.soft(page).toHaveTitle('Automation Testing Practice');
    await expect.soft(page.locator('#name')).toBeVisible();
    await expect.soft(page.locator('#name')).toBeEnabled();
    await expect.soft(page.locator('#name')).toBeDisabled();
    await expect.soft(page.locator('#name')).toBeEditable();
    await expect.soft(page.locator('#name')).toHaveAttribute('placeholder', 'Enter Name');
    await expect.soft(page.locator('#name')).toHaveClass(/form-control/);
    await expect.soft(page.locator('#name')).toHaveId('name');
    await expect.soft(page.locator('#name')).toHaveCount(1);
    await expect.soft(page.locator('#name')).toHaveCSS('color', 'rgb(73, 80, 87)');
    await expect.soft(page.locator('#name')).not.toBeEmpty();
    await page.locator('#name').getAttribute('placeholder').then(value => {
        expect.soft(value).toBe('Enter Name');
    });
    await page.locator('#name').fill('SomeText');
    await page.waitForTimeout(2000);
    await expect.soft(page.getByText('Name:')).toHaveText('Name');
    await expect.soft(page.locator('#name')).toHaveText('');
    await page.locator('#name').fill('Test Name');

    // hard assertion
    await expect(page.locator('#name')).toHaveValue('Test NameX');
    

});
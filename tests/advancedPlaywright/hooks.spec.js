// @ts-check
import { test, expect } from '@playwright/test';
// Annotate entire file as serial.
test.describe.configure({ mode: 'serial' });

test.beforeAll('Running before All tests', async()=>{

    console.log('Running before ALL tests');
    

});

test.beforeEach('Running before each test', async({page})=>{

    console.log('Running before each test');
    await page.goto('https://youtube.com');

});

test.afterEach('Running after Each test', async()=>{

    console.log('Running after Each test');
    

});

test.afterAll('Running After All tests', async()=>{

    console.log('Running After ALL tests');
    

});



test('Hooks- Test1', async ({ page }) => {

    await page.goto('https://youtube.com')
    await page.getByPlaceholder('Search').click();
    await page.getByPlaceholder('Search').fill('cypress by testers talk');
    await expect(page.getByRole('button',{name:'Search',exact:true})).toBeEnabled();
    await page.getByRole('button',{name:'Search',exact:true}).click();
    await page.waitForTimeout(5000);
    await page.getByRole('link', {name:'Cypress by Testers Talk☑️'}).first().click();
    //intentionally making title check fail to see the screentshot, which is configured in config file
    await expect(page).toHaveTitle('Cypress Tutorial Full Course | Cypress Automation | Learn Cypress in 5 Hrs - YouTube')


});

test('Hooks- Test2', async ({ page }) => {

    await page.goto('https://youtube.com')
    await page.getByPlaceholder('Search').click();
    await page.getByPlaceholder('Search').fill('cypress by testers talk');
    await expect(page.getByRole('button',{name:'Search',exact:true})).toBeEnabled();
    await page.getByRole('button',{name:'Search',exact:true}).click();
    await page.waitForTimeout(5000);
    await page.getByRole('link', {name:'Cypress by Testers Talk☑️'}).first().click();
    //intentionally making title check fail to see the screentshot, which is configured in config file
    await expect(page).toHaveTitle('Cypress Tutorial Full Course | Cypress Automation | Learn Cypress in 5 Hrs - YouTube')


});

test('Hooks- Test3', async ({ page }) => {

    await page.goto('https://youtube.com')
    await page.getByPlaceholder('Search').click();
    await page.getByPlaceholder('Search').fill('cypress by testers talk');
    await expect(page.getByRole('button',{name:'Search',exact:true})).toBeEnabled();
    await page.getByRole('button',{name:'Search',exact:true}).click();
    await page.waitForTimeout(5000);
    await page.getByRole('link', {name:'Cypress by Testers Talk☑️'}).first().click();
    //intentionally making title check fail to see the screentshot, which is configured in config file
    await expect(page).toHaveTitle('Cypress Tutorial Full Course | Cypress Automation | Learn Cypress in 10 Hrs - YouTube')


});
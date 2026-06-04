// @ts-check
import { test, expect } from '@playwright/test';

test('Screen shots', async ({ page }) => {

    //await page.goto('https://www.youtube.com/@testerstalk');

    // elememt
    //await page.locator("//*[@id='page-header']").screenshot({path:'./screenshots/elementSnap.png'});

    //page
    //await page.screenshot({path:'./screenshots/PageSnap.png'});

    //full page
    //await page.screenshot({path:'./screenshots/FullPageSnap.png', fullPage:true });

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
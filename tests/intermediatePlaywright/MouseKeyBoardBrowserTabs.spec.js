// @ts-check
import { test, expect } from '@playwright/test';

test('mouse actions, Keyboard actions, Browser tabs', async ({ page }) => {

    await page.goto('http://www.bing.com/');
    await page.getByLabel('Search using voice').hover();
    await page.waitForTimeout(2000);
     await page.getByLabel('Search using an image').first().hover();
    await page.waitForTimeout(2000);
    await page.getByTitle('open Copilot').hover();
    await page.waitForTimeout(2000);

    await page.locator('#sb_form_q').click();
    // keyboard actions
    await page.locator('#sb_form_q').fill('Testers Talk');
    await page.locator('#sb_form_q').press('Enter');
    await page.waitForTimeout(2000);

    const page1Promise = page.waitForEvent('popup');
    const page2Promise = page.waitForEvent('popup');
    // await page.getByRole('link', { name: 'Testers Talk - YouTube' }).click();
    await page.getByText('Testers Talk - YouTube').first().dblclick();
    await page.waitForTimeout(2000);
    const page1 = await page1Promise;
    const page2 = await page2Promise;
    // await page2.close();
    await page.waitForTimeout(2000);
    await page1.waitForLoadState();
   
    // Navigate between tabs
    const context = await page.context();
    const allPages = context.pages();
    console.log(`Total open tabs: ${allPages.length}`);
    for (let i = 0; i < allPages.length; i++) {
        await allPages[i].bringToFront();
        console.log(`Switched to Tab ${i + 1}:`, await allPages[i].title());
        await page.waitForTimeout(1000);
    }
    await page.waitForTimeout(2000);
    await page1.getByRole('button', { name: 'Subscribe' }).click({ button: 'right'});

//   // Assume clicking a link opens a new tab
//   const context = await page.context();
//   const [Page2] = await Promise.all([
//     context.waitForEvent('page'), // Wait for new tab
//     page.click('a[target="_blank"]') // Action that opens it
//   ]);
 
//   await Page2.waitForLoadState();
//   console.log('New page title:', await Page2.title());


    await page2.bringToFront();
    
    await page2.getByText('Subscribe').first().click({button: 'right'});
    await await allPages[2].locator('//*[@name="search_query"]').click();
    await page2.locator('//*[@name="search_query"]').press('Escape');
    await page.waitForTimeout(1000);
    
    
    

});
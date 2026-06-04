// @ts-check
import { test, expect } from '@playwright/test';

test('All Locators', async ({ page }) => {
 // await page.goto('https://www.google.com/search?q=cypress+by+testers+talk');
  //await page.waitForTimeout(15000);
  
  // getbyrole
  //await page.getByRole('link',{name:'Videos'}).first().click();

  //getbylabel
//   await page.getByLabel('Search', {exact:true}).first().click();
//   await page.getByLabel('Search', {exact:true}).first().press('Control+a');
//   await page.getByLabel('Search', {exact:true}).first().press('Delete');
//   await page.getByLabel('Search',{exact:true}).first().fill('api testing by testers talk');
//   await page.getByLabel('Search',{exact:true}).first().press('Enter');

//GETBYALTtEXT
//await page.goto('https://github.com/bakkappaN');
//await page.getByAltText('View BakkappaN\'s full-sized avatar').click();

//getbyTestID: add the attribute in the configuration file then use it in here for testID
//await page.goto('https://github.com/login');
//await page.getByTestId('username').fill('abc1234');

//getbyText- partial or full text
//await page.goto('https://www.youtube.com/results?search_query=cypress+by+testers+talk')
//await page.getByText('Cypress by').first().click();  //--partial text
//await page.getByText('Cypress by Testers Talk').click();  //--full text
//await page.waitForTimeout(5000);

//getByTitle
//await page.getByTitle('Cypress by Testers Talk').click();

//xpath - 2 ways
//await page.locator("//span[contains(text(),'Cypress by Testers Talk☑️')]").click();

//await page.locator('//*[@id="center"]/yt-searchbox/div[1]/div/form/input').click()

await page.goto('https://www.youtube.com/');
//await page.locator("xpath=//*[@name='search_query']").click();

//CSS - 2 ways
// await page.locator("[name='search_query']").fill('abcdef123');
await page.locator("css=[name='search_query']").fill('abcdef123');
  
});

//include playwright module
//const {test, expect} = require('@playwright/test');
import { test, expect } from '@playwright/test';

    //write a test
    test('validate youtube title', async({page}) =>{

        //goto url
        await page.goto('https://www.youtube.com')
        //search with keyword
        await page.getByRole('combobox', { name: 'Search' }).click();
        await page.getByRole('combobox', { name: 'Search' }).fill('cypress by testers talk');
        
        //await page.waitForTimeout(5000) - 5secs

        //await page.getByRole('button', { name: 'Search', description: 'Search', exact: true }).click
        await page.getByRole('combobox', { name: 'Search' }).press('Enter');
        await page.waitForTimeout(5000);
        //click on playlist
        
        //await expect(page.locator('ytd-section-list-renderer')).toContainText('Cypress by Testers Talk Testers Talk - Playlist');
        //await expect(page.getByRole('link', { name: 'Cypress by Testers Talk.*' })).toBeVisible();

        
        await expect(page.getByRole('link', { name: 'Cypress by Testers Talk☑️' })).toBeVisible();
        await expect(page.locator('ytd-section-list-renderer')).toContainText('Cypress by Testers Talk☑️');
        //await page.goto('https://www.youtube.com/watch?v=oJV5whmzfZI&list=PLUeDIlio4THEbdE2jWyBBxkWqjk4JmHHq');
        //await page.getByRole('link', { name: 'Cypress by Testers Talk☑️' }).dblclick
        //await page.getByRole('link', { href: '/watch?v=oJV5whmzfZI&list=PLUeDIlio4THEbdE2jWyBBxkWqjk4JmHHq' }).click();
        //await page.getByRole('link', { href: '/watch?v=oJV5whmzfZI&list=PLUeDIlio4THEbdE2jWyBBxkWqjk4JmHHq' }).highlight;
        await page.getByText('Cypress by Testers Talk').click();



        //await page.getByRole('link', { name: 'Cypress by Testers Talk Testers Talk - Playlist' }).click
        await page.waitForTimeout(5000)
        //validate title
        await expect(page).toHaveTitle('Cypress Tutorial Full Course | Cypress Automation | Learn Cypress in 5 Hrs - YouTube')
    })
        
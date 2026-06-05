// @ts-check
import { test, expect } from '@playwright/test';
import { HomePage } from '../../Pages/homepage';
import { ResultPage } from '../../Pages/resultpage';
import { PlayListPage } from '../../Pages/playlistpage';   



    test(`End-to-End Testing using Page Object Model`, async ({ page }) => {

        const homePage = new HomePage(page);
        const resultPage = new ResultPage(page);
        const playListPage = new PlayListPage(page);
        await homePage.goto();
        await homePage.searchForText('playwright tutorials');
        await page.waitForTimeout(2000);
        await resultPage.clickonYoutubeLink();
        await page.waitForTimeout(2000);
        await playListPage.clickonPlayLink();
        await page.waitForTimeout(2000);
    });

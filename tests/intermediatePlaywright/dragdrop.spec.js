// @ts-check
import { test, expect } from '@playwright/test';

test('iFrame Drag and Drop', async ({ page }) => {

    await page.goto('https://jqueryui.com/droppable/');
    await page.waitForTimeout(2000);
    //page.frameLocator('demo-frame').getByText('Drag me to my target').dragTo(page.frameLocator('demo-frame').getByText('Drop here'));
    const frame = page.frameLocator('.demo-frame');
    await frame.getByText('Drag me to my target').dragTo(frame.getByText('Drop here'));
    await page.waitForTimeout(2000);
    

});
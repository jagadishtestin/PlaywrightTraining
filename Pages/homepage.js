//Include playwright module
const {expect} = require('@playwright/test');

//Create a class for the HomePage
exports.HomePage = class HomePage {

    //to use all the page object methods
    /**
     * 
     * @param {import ('@playwright/test ').Page} page 
     */

    constructor(page) {
        //add all object locators here
        this.page = page;
        this.searchBox = page.locator('#sb_form_q');
    }


    //add all the methods to be performed on the page here
    async goto() {
        await this.page.goto(process.env.URLBING);
    }

    async searchForText(text) {
        await expect(this.searchBox).toBeVisible();
        await this.searchBox.click();
        await this.page.waitForTimeout(2000);
        await this.searchBox.fill(text);
        await this.searchBox.press('Enter');
    }
}
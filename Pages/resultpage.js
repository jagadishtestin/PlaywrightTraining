//Include playwright module
const {expect} = require('@playwright/test');

//Create a class for the ResultPage
exports.ResultPage = class ResultPage {

    //to use all the page object methods
    /**
     * 
     * @param {import ('@playwright/test ').Page} page 
     */

    constructor(page) {
        //add all object locators here
        this.page = page;
        this.youtubeLink = page.getByRole('link', { name: 'Playwright Tutorial Series | End-to-End Automation Testing' });
    }


    //add all the methods to be performed on the page here
    
    async clickonYoutubeLink() {
        await expect(this.youtubeLink).toBeEnabled();
        await this.youtubeLink.click();
    }
}
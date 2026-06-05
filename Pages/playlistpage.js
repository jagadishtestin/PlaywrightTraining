//Include playwright module
const {expect} = require('@playwright/test');

//Create a class for the PlayListPage
exports.PlayListPage = class PlayListPage {

    //to use all the page object methods
    /**
     * 
     * @param {import ('@playwright/test ').Page} page 
     */

    constructor(page) {
        //add all object locators here
        this.page = page;
        this.playLink = page.getByLabel('Play' );
    }


    //add all the methods to be performed on the page here
    
    async clickonPlayLink() {
        await expect((this.playLink).first()).toBeEnabled();
        await this.playLink.first().click();
    }
}
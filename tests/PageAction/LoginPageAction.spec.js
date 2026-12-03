
const { LoginPage } = require('../../tests/PageObjects/LoginPageObject.spec.js');

class LoginAction extends LoginPage {
    /**
     * @param {import('@playwright/test').Page} page
     * @param {import('@playwright/test').Expect} expect
     */
    constructor(page, expect) {
        super(page, expect);
    }

    async enterusername(username) {
        await this.username.fill(username);
    }


    async enterpassword(password) {
        await this.password.fill(password);
    }

    async clickloginbutton() {
        await this.login_button.click();
    }

    // async waitforsometime(seconds) {
    //     await this.page.waitForTimeout(seconds * 1000);
    // }
}

module.exports = { LoginAction };

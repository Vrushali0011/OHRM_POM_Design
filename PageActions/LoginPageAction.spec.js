const { LoginPage } = require('../tests/PageObjects/LoginPageObject.spec.js');

class LoginAction extends LoginPage {
  constructor(page, expect) {
    super(page, expect);
  }

  async enterusername(username) {
    await this.username.fill(username);
  }

  async enterpassword(password) {
    await this.password.fill(password);
  }

  async clickonlogin() {
    await this.login.click();
  }

  async clickonloginbutton() {
    await this.clickonlogin();
  }

  async waitforsometime(seconds) {
    await this.page.waitForTimeout(seconds);
  }
}

module.exports = { LoginAction };


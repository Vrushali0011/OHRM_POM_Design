const { AdminPageObject } = require('../tests/PageObjects/AdminPageObject.spec.js');

class AdminPageAction extends AdminPageObject {
  async navigateToAdmin() {
    await this.adminTab.click();
    await this.usernameInput.waitFor({ state: 'visible' });
  }

  async searchByUsername(username) {
    await this.usernameInput.fill(username);
  }

  async selectUserRole(role) {
    await this.userRoleDropdown.click();
    await this.userRoleOption(role).click();
  }

  async clickSearch() {
    await this.searchButton.click();
  }
}

module.exports = { AdminPageAction };

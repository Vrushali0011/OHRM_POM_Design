const { AdminPage } = require('../tests/PageObjects/AdminPageObject.spec.js');

class AdminAction extends AdminPage {
  constructor(page, expect) {
    super(page, expect);
  }

  async navigateToAdmin() {
    await this.adminMenuLink.click();
    await this.expect(this.page).toHaveURL(/admin\/viewSystemUsers/);
    await this.username.waitFor({ state: 'visible' });
  }

  async searchByUsername(username) {
    await this.username.fill(username);
  }

  async selectUserRole(role) {
    await this.userRoleDropdown.click();
    await this.dropdownOption(role).click();
  }
  async selectstatus(status) {
    await this.statusDropdown.click();
    await this.dropdownOption(status).click();
  }

  async searchByEmployeeName(employeeName) {
    await this.employeeName.fill(employeeName);
  }

  async selectStatus(status) {
    await this.statusDropdown.click();
    await this.dropdownOption(status).click();
  }

  async clickSearch() {
    await this.searchButton.click();
  }
}

module.exports = { AdminAction };

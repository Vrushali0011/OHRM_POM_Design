const { BaseClass } = require('../../tests/BaseLibrary/BaseClass.spec.js');

class AdminPageObject extends BaseClass {
  constructor(page, expect) {
    super(page, expect);

    this.adminTab = this.page.getByRole('link', { name: 'Admin', exact: true });
    this.usernameInput = this.page.locator(
      "//label[normalize-space()='Username']/ancestor::div[contains(@class,'oxd-input-group')]//input"
    );
    this.userRoleDropdown = this.page.locator(
      "//label[normalize-space()='User Role']/ancestor::div[contains(@class,'oxd-input-group')]//i[contains(@class,'oxd-select-text--arrow')]"
    );
    this.searchButton = this.page.getByRole('button', { name: 'Search', exact: true });
  }

  userRoleOption(role) {
    return this.page.getByRole('option', { name: role, exact: true });
  }
}

module.exports = { AdminPageObject };

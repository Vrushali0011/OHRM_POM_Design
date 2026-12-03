const { AdminPageCheckBoxObject } = require('../../tests/PageObjects/AdminPageCheckBoxObject.spec.js');

class AdminPageCheckBoxAction extends AdminPageCheckBoxObject {
  constructor(page, expect) {
    super(page, expect);
  }

  async clickAdmin() {
    await this.AdminTab.click();
  }

  async enterUsername(username) {
    await this.EnterUsername.fill(username);
  }

  async clickSearch() {
    await this.search.click();
  }

  async selectCheckbox() {
    await this.checkbox.click();
  }

  async clickDelete() {
    await this.deleteSelected.click();
  }

  async clickConfirmDelete() {
    await this.confirmDelete.click();
  }

  async verifyDeleteSuccess() {
    await this.expect(this.delete).toBeVisible();
  }
}

module.exports = { AdminPageCheckBoxAction };
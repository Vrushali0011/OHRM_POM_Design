const { BaseClass } = require('../../tests/BaseLibrary/BaseClass.spec.js');

class AdminPageCheckBoxObject extends BaseClass {
  constructor(page, expect) {
    super(page, expect);

    this.AdminTab = this.page.locator("//span[text()='Admin']//parent::a");
    this.EnterUsername = this.page.locator("//label[normalize-space()='Username']/parent::div/following-sibling::div//input");
    this.search = this.page.locator("//button[contains(normalize-space(),'Search')]");
    this.checkbox = this.page.locator("//div[@class='oxd-table-header']//div[@class='oxd-checkbox-wrapper']//label");
    this.deleteSelected = this.page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--label-danger orangehrm-horizontal-margin']");
    this.confirmDelete = this.page.locator("//button[normalize-space()='Yes, Delete']");
    this.delete = this.page.locator("//p[contains(normalize-space(),'Successfully Deleted')]");
  }

}

module.exports = { AdminPageCheckBoxObject };

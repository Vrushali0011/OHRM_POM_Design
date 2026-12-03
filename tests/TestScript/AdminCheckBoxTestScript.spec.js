const { test, expect } = require('@playwright/test');
const { LoginAction } = require('../../tests/PageAction/LoginPageAction.spec.js');
const { AdminPageCheckBoxAction } = require('../../tests/PageAction/AdminPageCheckBoxAction.spec.js');

const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';


test('Delete the selected Admin user', async ({ page }) => {
  const login = new LoginAction(page, expect);
  const admin = new AdminPageCheckBoxAction(page, expect);

  await login.launchbrowserandgotourl(loginUrl);
  await login.enterusername('Admin');
  await login.enterpassword('admin123');
  await login.clickloginbutton();
  await admin.clickAdmin();
  await admin.enterUsername('Vrushali');
  await admin.clickSearch();
  await admin.selectCheckbox();
  await admin.clickDelete();
  await admin.clickConfirmDelete();
  await admin.verifyDeleteSuccess();
});
const { test, expect } = require('@playwright/test');
const { LoginAction } = require('../../tests/PageAction/LoginPageAction.spec.js');
const { AdminPageAction } = require('../../tests/PageAction/AdminPageAction.spec.js');

const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

test('Search for an administrator by username and role', async ({ page }) => {
  const login = new LoginAction(page, expect);
  const adminPage = new AdminPageAction(page, expect);

  await login.launchbrowserandgotourl(loginUrl);
  await login.enterusername('Admin');
  await login.enterpassword('admin123');
  await login.clickloginbutton();

  await adminPage.navigateToAdmin();
  await adminPage.searchByUsername('Admin');
  await adminPage.selectUserRole('Admin');
  await adminPage.clickSearch();

  await expect(page.getByRole('row').filter({ hasText: 'Admin' })).toBeVisible();
});

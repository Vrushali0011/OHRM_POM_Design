const { test, expect } = require('@playwright/test');
const { LoginAction } = require('../../tests/PageAction/LoginPageAction.spec.js');
const { AdminPageAction } = require('../../tests/PageAction/AdminPageAction.spec.js');

const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

test('Search for an administrator by username', async ({ page }) => {
  const login = new LoginAction(page, expect);
  const adminPage = new AdminPageAction(page, expect);

  await login.launchbrowserandgotourl(loginUrl);
  await login.enterusername('Admin');
  await login.enterpassword('admin123');
  await login.clickloginbutton();

  await adminPage.navigateToAdmin();
  await adminPage.searchByUsername('Admin');
  await adminPage.clickSearch();

  const adminUserRow = page.getByRole('row').filter({
    has: page.getByRole('cell').nth(1).getByText('Admin', { exact: true }),
  });
  await expect(adminUserRow).toHaveCount(1);
  await expect(adminUserRow).toBeVisible();
});

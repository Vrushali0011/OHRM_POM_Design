
const { test, expect } = require('@playwright/test');

const { LoginAction } = require('../../tests/PageAction/LoginPageAction.spec.js');
const { MyInfoAction } = require('../../tests/PageAction/MyInfoPageActions.spec.js');


test.describe('Login Tests', () => {

    // Test Case 1: Update My Info Personal Details

    test('Enter data in my info page fields', async ({ page }) => {

        const loginActionRef = new LoginAction(page, expect);
        const myInfoActionRef = new MyInfoAction(page, expect);

        await loginActionRef.launchbrowserandgotourl(
            'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );

        await loginActionRef.enterusername('Admin');
        await loginActionRef.enterpassword('admin123');
        await loginActionRef.clickloginbutton();

        await myInfoActionRef.clickmyinfo();

        await myInfoActionRef.enterfirstname('Rushikesh');
        await myInfoActionRef.entermiddlename('Ajay');
        await myInfoActionRef.enterlastname('Chaudhari');

        await myInfoActionRef.selectnationality();
        await myInfoActionRef.selectmarriedstatus();

        await myInfoActionRef.clicksavebutton();
        await myInfoActionRef.verifyupdatesuccessmessage();

    });


    // Test Case 2: Verify Required Field Validation

    test('Verify Required Fields', async ({ page }) => {

        const loginActionRef = new LoginAction(page, expect);
        const myInfoActionRef = new MyInfoAction(page, expect);

        await loginActionRef.launchbrowserandgotourl(
            'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );

        await loginActionRef.enterusername('Admin');
        await loginActionRef.enterpassword('admin123');
        await loginActionRef.clickloginbutton();

        await myInfoActionRef.clickmyinfo();

        await myInfoActionRef.verifyrequiredfields();

    });

});

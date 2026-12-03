
const { test, expect } = require('@playwright/test');
const { LoginAction } = require('../../tests/PageAction/LoginPageAction.spec.js');
const { MyInfoAction } = require('../../tests/PageAction/MyInfoPageAction.spec.js');

test("Update My Info Personal Details", async ({ page }) => {

    const loginActionRef = new LoginAction(page, expect);
    const myinfo = new MyInfoAction(page, expect);

    await loginActionRef.launchbrowserandgotourl(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    await loginActionRef.enterusername('Admin');
    await loginActionRef.enterpassword('admin123');
    await loginActionRef.clickloginbutton();
    await expect(page).toHaveURL(/dashboard/);
    await myinfo.clickmyinfo();
    await myinfo.enterfirstname("Vrushali");
    await myinfo.entermiddlename("Rahul");
    await myinfo.enterlastname("Deshmukh");

    await myinfo.enteremployeeid("1234567");
    await myinfo.enterotherid("VRUSHALI");
    await myinfo.enterdriverslicense("V3231231");
    await myinfo.selectnationality("Indian");
    await myinfo.selectmaritalstatus("Single");
    await myinfo.selectmale();
    await myinfo.clicksavebutton();

});


const { MyInfoPage } = require('../../tests/PageObjects/MyInfoPageObjects.spec.js');
const fs = require('fs');
const path = require('path');

// Create screenshots folder automatically
const screenshotFolder = path.join(process.cwd(), 'screenshots');

fs.mkdirSync(screenshotFolder, { recursive: true });


class MyInfoAction extends MyInfoPage {

    /**
     * @param {import('@playwright/test').Page} page
     * @param {import('@playwright/test').Expect} expect
     */

    constructor(page, expect) {
        super(page, expect);
    }

    // Click My Info Tab

    async clickmyinfo() {

        await this.myinfotab.scrollIntoViewIfNeeded();
        await this.myinfotab.click();

        console.log("Clicked My Info");
    }

    // Enter First Name

    async enterfirstname(firstname) {

        await this.firstname.scrollIntoViewIfNeeded();

        await this.firstname.screenshot({
            path: path.join(screenshotFolder, 'firstnamebeforeclear.png')
        });

        await this.firstname.clear();

        await this.firstname.fill(firstname);

        await this.firstname.screenshot({
            path: path.join(screenshotFolder, 'firstnameafterfill.png')
        });

        console.log("First Name Entered");
    }


    // Enter Middle Name

    async entermiddlename(middlename) {

        await this.middlename.scrollIntoViewIfNeeded();

        await this.middlename.fill(middlename);

        console.log("Middle Name Entered");
    }


    // Enter Last Name

    async enterlastname(lastname) {

        await this.lastname.scrollIntoViewIfNeeded();

        await this.lastname.fill(lastname);

        console.log("Last Name Entered");
    }


    // Select Nationality

    async selectnationality() {

        await this.nationalitydropdownarrow.scrollIntoViewIfNeeded();

        await this.nationalitydropdownarrow.click();

        await this.nationalitydropdownvalue.scrollIntoViewIfNeeded();

        await this.nationalitydropdownvalue.click();

        console.log("Nationality Selected");
    }


    

    async selectmarriedstatus() {

        await this.marriedstatusdropdownarrow.scrollIntoViewIfNeeded();

        await this.marriedstatusdropdownarrow.click();

        await this.marriedstatusdropdownvalue.scrollIntoViewIfNeeded();

        await this.marriedstatusdropdownvalue.click();

        console.log("Marital Status Selected");
    }


    // Click Save Button

    async clicksavebutton() {

        await this.savebutton.scrollIntoViewIfNeeded();

        await this.savebutton.click();

        console.log("Clicked Save");
    }


    // Verify Update Success Message

    async verifyupdatesuccessmessage() {

        await this.expect(this.successmessage).toBeVisible();

        await this.expect(this.successmessage).toContainText(
            "Successfully Updated"
        );

        console.log("Details Saved");
    }


    

    async verifyrequiredfields() {

        await this.firstname.scrollIntoViewIfNeeded();

        await this.firstname.fill('');

        await this.lastname.fill('');

        await this.savebutton.scrollIntoViewIfNeeded();

        await this.savebutton.click();

        await this.expect(this.firstnamerequired).toBeVisible();

        await this.expect(this.lastnamerequired).toBeVisible();

        console.log("Required Message Checked");
    }

}

module.exports = { MyInfoAction };

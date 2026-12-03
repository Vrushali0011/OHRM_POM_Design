
const { MyInfoPage } = require('../tests/PageObjects/MyInfoPageObject.spec.js');

class MyInfoAction extends MyInfoPage {

    constructor(page, expect) {
        super(page, expect);
    }
    async clickmyinfo() {
        await this.myinfo_menu.click();
    }

    async enterfirstname(firstname) {
        await this.firstname.fill(firstname);
    }

    async entermiddlename(middlename) {
        await this.middlename.fill(middlename);
    }

    async enterlastname(lastname) {
        await this.lastname.fill(lastname);
    }

    async enteremployeeid(employeeid) {
        await this.employee_id.fill(employeeid);
    }

    async enterotherid(otherid) {
        await this.other_id.fill(otherid);
    }

    async enterdriverslicense(licensenumber) {
        await this.drivers_license.fill(licensenumber);
    }

    async selectnationality(nationality) {
        await this.nationality_dropdown.click();
        await this.page.getByRole('option', { name: nationality }).click();
    }

    async selectmaritalstatus(status) {
        await this.marital_status_dropdown.click();
        await this.page.getByRole('option', { name: status }).click();
    }

    async selectmale() {
        await this.male_radio.click();
    }

    async selectfemale() {
        await this.female_radio.click();
    }

    async clicksavebutton() {
        await this.save_button.click();
    }
}

module.exports = { MyInfoAction };

class BaseClass {
  constructor(page, expect) {
    this.page = page;
    this.expect = expect;
  }

  async launchbrowsergotourl(url) {
    await this.page.goto(url);
  }

  async closebrowser() {
    await this.page.close();
  }

  async waitforsometime(seconds) {
    await this.page.waitForTimeout(seconds);
  }
}

module.exports = { BaseClass };

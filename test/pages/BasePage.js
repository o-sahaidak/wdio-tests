class BasePage {
  async open(path = "/") {
    await browser.url(path);
  }

  async clickElement(selector) {
    const el = await $(selector);
    await el.waitForDisplayed({ timeout: 10000 });
    await el.click();
  }

  async getText(selector) {
    const el = await $(selector);
    await el.waitForDisplayed({ timeout: 10000 });
    return el.getText();
  }

  async getTitle() {
    return browser.getTitle();
  }

  async getUrl() {
    return browser.getUrl();
  }
}

module.exports = BasePage;

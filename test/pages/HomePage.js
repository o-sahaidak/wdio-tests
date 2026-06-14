const BasePage = require("./BasePage");

class HomePage extends BasePage {
  get heroTitle() {
    return $("h1");
  }
  get signUpButton() {
    return $('a[href="/sign-up"]');
  }
  get loginButton() {
    return $('a[href*="portal.telnyx.com"]');
  }
  get exploreButton() {
    return $('a[href="#full-stack-detail"]');
  }
  get talkButton() {
    return $('a[href="/contact-us"]');
  }
  get navItems() {
    return $$("nav a");
  }

  async open() {
    await super.open("/");
  }
}

module.exports = new HomePage();

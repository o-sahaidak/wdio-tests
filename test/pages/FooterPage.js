const BasePage = require("./BasePage");

class FooterPage extends BasePage {
  get linkedInLink() {
    return $('a[href*="linkedin.com"]');
  }
  get xLink() {
    return $('a[href*="x.com"]');
  }
  get facebookLink() {
    return $('a[href*="facebook.com"]');
  }
  get privacyPolicyLink() {
    return $("a*=Privacy Policy");
  }
  get copyright() {
    return $("*=Telnyx LLC");
  }
}

module.exports = new FooterPage();

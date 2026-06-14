const BasePage = require("./BasePage");

class PricingPage extends BasePage {
  get pricingNavButton() {
    return $("button=Pricing");
  }
  get voiceAICard() {
    return $('a[href="/pricing/conversational-ai"]');
  }
  get voiceAPICard() {
    return $('a[href="/pricing/voice-api"]');
  }
  get jumpToCategoryBtn() {
    return $("button*=Jump to category");
  }
  get communicationsHeading() {
    return $("h2*=Communications");
  }

  async openDropdown() {
    await this.pricingNavButton.click();
  }

  async open() {
    await super.open("/pricing");
  }
}

module.exports = new PricingPage();

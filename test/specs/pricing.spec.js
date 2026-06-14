const PricingPage = require("../pages/PricingPage");

describe("Pricing", () => {
  beforeEach(async () => {
    await browser.url("/");
  });

  it("TC12 - Pricing дропдаун відкривається при кліку", async () => {
    await PricingPage.openDropdown();
    await browser.pause(1000);
    const voiceAI = await PricingPage.voiceAICard;
    await expect(voiceAI).toExist();
  });

  it("TC13 - в дропдауні є Voice AI", async () => {
    await PricingPage.openDropdown();
    await browser.pause(1000);
    const card = await PricingPage.voiceAICard;
    await expect(card).toExist();
  });

  it("TC14 - в дропдауні є Voice API", async () => {
    await PricingPage.openDropdown();
    await browser.pause(1000);
    const card = await PricingPage.voiceAPICard;
    await expect(card).toExist();
  });

  it("TC15 - сторінка /pricing має секцію Communications", async () => {
    await PricingPage.open();
    const heading = await PricingPage.communicationsHeading;
    await expect(heading).toBeDisplayed();
  });
});

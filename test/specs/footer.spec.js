const FooterPage = require("../pages/FooterPage");

describe("Футер", () => {
  beforeEach(async () => {
    await browser.url("/");
  });

  it("TC16 - футер існує на сторінці", async () => {
    const footer = await $("footer");
    await expect(footer).toExist();
  });

  it("TC17 - є посилання на LinkedIn", async () => {
    await expect(FooterPage.linkedInLink).toExist();
  });

  it("TC18 - є посилання на X (Twitter)", async () => {
    await expect(FooterPage.xLink).toExist();
  });

  it("TC19 - є посилання на Facebook", async () => {
    await expect(FooterPage.facebookLink).toExist();
  });

  it("TC20 - є посилання Privacy Policy", async () => {
    await expect(FooterPage.privacyPolicyLink).toExist();
  });
});

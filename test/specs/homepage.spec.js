const HomePage = require("../pages/HomePage");

describe("Головна сторінка", () => {
  beforeEach(async () => {
    await HomePage.open();
  });

  it("TC1 - заголовок вкладки містить Telnyx", async () => {
    const title = await HomePage.getTitle();
    expect(title).toContain("Telnyx");
  });

  it("TC2 - H1 містить правильний текст", async () => {
    const h1 = await HomePage.heroTitle;
    await expect(h1).toBeDisplayed();
    const text = await h1.getText();
    expect(text).toContain("Infrastructure");
  });

  it("TC3 - кнопка Sign Up є на сторінці", async () => {
    await expect(HomePage.signUpButton).toExist();
  });

  it("TC4 - кнопка Log In є на сторінці", async () => {
    await expect(HomePage.loginButton).toExist();
  });

  it("TC5 - кнопка Explore the Stack є на сторінці", async () => {
    await expect(HomePage.exploreButton).toExist();
  });

  it("TC6 - кнопка Talk to an Expert є на сторінці", async () => {
    await expect(HomePage.talkButton).toExist();
  });

  it("TC7 - навігація містить посилання", async () => {
    const links = await HomePage.navItems;
    expect(links.length).toBeGreaterThan(0);
  });
});

describe("Навігація", () => {
  beforeEach(async () => {
    await browser.url("/");
  });

  it("TC8 - Sign Up веде на /sign-up", async () => {
    const btn = await $('a[href="/sign-up"]');
    await btn.click();
    const url = await browser.getUrl();
    expect(url).toContain("sign-up");
  });

  it("TC9 - Log In посилання веде на portal.telnyx.com", async () => {
    const btn = await $('a[href="https://portal.telnyx.com"]');
    const href = await btn.getAttribute("href");
    expect(href).toContain("portal.telnyx.com");
  });

  it("TC10 - клік на лого повертає на головну", async () => {
    await browser.url("/pricing");
    const logo = await $('a[href="/"]');
    await logo.click();
    const url = await browser.getUrl();
    expect(url).toMatch(/telnyx\.com\/?$/);
  });

  it("TC11 - 404 сторінка відображається для неіснуючого URL", async () => {
    await browser.url("/dfqdfq");
    const body = await $("body");
    const text = await body.getText();
    expect(text).toContain("404");
  });
});

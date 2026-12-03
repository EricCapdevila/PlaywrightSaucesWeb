
export class GooglePage {
  constructor(page) {
    this.page = page;

    // Selectors
    this.rejectCookiesButton = page.getbyID//page.locator('button:has-text("Rechazar")');
    this.searchBox = page.locator('textarea[name="q"]');
  }

  async goto() {
    await this.page.goto('https://www.google.com/?hl=es');
  }

  async rejectCookiesIfVisible() {
    if (await this.rejectCookiesButton.isVisible()) {
      await this.rejectCookiesButton.click();
    }
  }

  async search(text) {
    await this.searchBox.fill(text);
    await this.page.keyboard.press('Enter');
  }
}

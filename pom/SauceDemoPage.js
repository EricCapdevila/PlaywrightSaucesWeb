
import { expect } from '@playwright/test';

export class SauceDemoPage {

  constructor(page) {
    this.page = page;

    // Selectors 
    this.usernameBox = page.getByTestId("username");
    this.passwordBox = page.getByTestId("password");
    this.loginButton = page.getByTestId("login-button");
    this.error = page.getByTestId("error");

  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com');
  }

  async fillLoginCredentials(username, password) {
      await this.usernameBox.fill(username);
      await this.passwordBox.fill(password);
  }

  async doLogin() {
    await this.loginButton.click();
  }

}

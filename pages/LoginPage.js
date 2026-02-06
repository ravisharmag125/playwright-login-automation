const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;

    this.usernameInput = '#username';
    this.passwordInput = '#password';
    this.submitButton = '#submit';
    this.successMessage = '//div[text()="Logged In Successfully"]';
    this.errorMessage = '#error';
  }

  async navigate() {
    await this.page.goto('/practice-test-login/');
  }

  async login(username, password) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.submitButton);
  }

  async verifySuccessfulLogin() {
    await expect(this.page.locator(this.successMessage)).toBeVisible();
  }

  async verifyErrorMessage(expectedText) {
    await expect(this.page.locator(this.errorMessage)).toContainText(expectedText);
  }
}

module.exports = LoginPage;
const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const credentials = require('../test-data/credentials');

test.describe('Login Page Tests', () => {

  test('To verify When user enters valid username and password then sucess message should be display', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(
      credentials.validUser.username,
      credentials.validUser.password
    );
    await loginPage.verifySuccessfulLogin();
  });

  test('To verify When user enters invalid username and valid password then proper error message should be display', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(
      credentials.invalidUser.username,
      credentials.validUser.password
    );
    await loginPage.verifyErrorMessage('Your username is invalid!');
  });

  test('To verify When user enters valid username and invalid password then proper error message should be display', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(
      credentials.validUser.username,
      credentials.invalidUser.password
    );
    await loginPage.verifyErrorMessage('Your password is invalid!');
  });

  test('To verify When user leave the username and password fields empty then proper error message should be display', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('', '');
    await loginPage.verifyErrorMessage('Your username is invalid!');
  });

});
const { expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/login/LoginPage');
const { FRAMEWORK_CONSTANTS } = require('../../constants/frameworkConstants');
const { logger } = require('../../utils/logger');

class LoginActions {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
  }

  async navigateToLoginPage(baseURL) {
    const target = `${baseURL}${FRAMEWORK_CONSTANTS.APP.LOGIN_PATH}`;
    logger.info('Navigating to login page.', { target });
    await this.page.goto(target, { waitUntil: 'domcontentloaded' });
  }

  async login(username, password) {
    logger.info('Performing login action.', { username });
    await this.loginPage.usernameInput.fill(username);
    await this.loginPage.passwordInput.fill(password);
    await this.loginPage.submitButton.click();
  }

  async getFailureMessageOrNull() {
    if (await this.loginPage.errorMessage.isVisible()) {
      const errorText = await this.loginPage.errorMessage.innerText();
      logger.warn('Login failed and error text captured.', { errorText });
      return errorText.trim();
    }
    return null;
  }

  async assertSuccessfulLogin(baseURL) {
    await expect(this.page).toHaveURL(`${baseURL}${FRAMEWORK_CONSTANTS.APP.SUCCESS_PATH}`);
    await expect(this.loginPage.successHeading).toHaveText('Logged In Successfully');
    logger.info('Successful login assertions completed.');
  }
}

module.exports = { LoginActions };

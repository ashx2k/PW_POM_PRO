const { test, expect } = require('@playwright/test');
const { LoginActions } = require('../../actions/login/LoginActions');
const { FRAMEWORK_CONSTANTS } = require('../../constants/frameworkConstants');
const { logger } = require('../../utils/logger');

test.describe('Login regression suite', () => {
  test(`${FRAMEWORK_CONSTANTS.TAGS.REGRESSION} ${FRAMEWORK_CONSTANTS.TAGS.LOGIN} Valid login should navigate to success page`, async ({ page, baseURL }, testInfo) => {
    const loginActions = new LoginActions(page);

    try {
      await loginActions.navigateToLoginPage(baseURL);
      await loginActions.login(
        FRAMEWORK_CONSTANTS.CREDENTIALS.VALID_USERNAME,
        FRAMEWORK_CONSTANTS.CREDENTIALS.VALID_PASSWORD
      );
      await loginActions.assertSuccessfulLogin(baseURL);

      await expect(page.locator('h1.post-title')).toBeVisible();
    } catch (error) {
      const capturedErrorText = await loginActions.getFailureMessageOrNull();
      logger.error('Login flow failed.', {
        test: testInfo.title,
        error: error.message,
        capturedErrorText
      });

      if (capturedErrorText) {
        await testInfo.attach('ui-error-text', {
          body: capturedErrorText,
          contentType: 'text/plain'
        });
      }

      await testInfo.attach('automation-log-file', {
        path: logger.getCurrentLogFile(),
        contentType: 'text/plain'
      });
      throw error;
    }
  });
});

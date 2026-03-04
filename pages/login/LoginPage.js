class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('#submit');
    this.successHeading = page.locator('h1.post-title');
    this.errorMessage = page.locator('#error');
    this.logoutButton = page.locator('a.wp-block-button__link');
  }
}

module.exports = { LoginPage };

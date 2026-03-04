const path = require('path');

const FRAMEWORK_CONSTANTS = Object.freeze({
  APP: {
    NAME: 'PW_POM_PRO',
    BASE_URLS: {
      dev: 'https://practicetestautomation.com',
      qa: 'https://practicetestautomation.com',
      prod: 'https://practicetestautomation.com'
    },
    LOGIN_PATH: '/practice-test-login/',
    SUCCESS_PATH: '/logged-in-successfully/'
  },
  CREDENTIALS: {
    VALID_USERNAME: 'student',
    VALID_PASSWORD: 'Password123'
  },
  EXECUTION: {
    DEFAULT_ENV: 'qa',
    DEFAULT_TIMEOUT: 45000,
    DEFAULT_EXPECT_TIMEOUT: 10000,
    DEFAULT_RETRY_COUNT: Number(process.env.RETRY_COUNT || 1),
    DEFAULT_WORKERS: Number(process.env.WORKERS || 2),
    HEADLESS: process.env.HEADLESS !== 'false',
    FULLY_PARALLEL: process.env.FULLY_PARALLEL !== 'false',
    VIEWPORTS: {
      desktopLarge: { width: 1920, height: 1080 },
      desktopStandard: { width: 1366, height: 768 },
      tablet: { width: 1024, height: 768 }
    },
    DEFAULT_VIEWPORT: process.env.VIEWPORT || 'desktopStandard'
  },
  BROWSERS: {
    chromium: 'Desktop Chromium',
    firefox: 'Desktop Firefox',
    webkit: 'Desktop WebKit'
  },
  REPORTING: {
    RESULTS_DIR: 'allure-results',
    REPORT_DIR: 'allure-report',
    SCREENSHOT_DIR: path.join('test-results', 'screenshots'),
    LOGS_DIR: path.join('test-results', 'logs'),
    TIMESTAMP_FORMAT: 'YYYY-MM-DD_HH-mm-ss',
    RETENTION_DAYS: 60,
    GITHUB_PAGES_BASE_URL: process.env.GITHUB_PAGES_BASE_URL || 'https://your-org.github.io/qa-automation-reports',
    GITHUB_REPORT_REPO: process.env.GITHUB_REPORT_REPO || 'your-org/qa-automation-reports',
    GITHUB_BRANCH: process.env.GITHUB_REPORT_BRANCH || 'main',
    GITHUB_TOKEN: process.env.GITHUB_TOKEN || '',
    REPORT_ROOT_FOLDER: 'playwright-allure-reports'
  },
  EMAIL: {
    SMTP_HOST: 'smtp.gmail.com',
    SMTP_PORT: 465,
    SMTP_SECURE: true,
    SENDER: process.env.EMAIL_SENDER || 'qa.automation.bot@gmail.com',
    APP_PASSWORD: process.env.EMAIL_APP_PASSWORD || '',
    RECIPIENTS: (process.env.EMAIL_RECIPIENTS || 'qa.team@example.com').split(','),
    EXECUTION_SUMMARY_SUBJECT: 'Playwright Automation Execution Summary'
  },
  TAGS: {
    SMOKE: '@smoke',
    REGRESSION: '@regression',
    LOGIN: '@login'
  }
});

module.exports = { FRAMEWORK_CONSTANTS };

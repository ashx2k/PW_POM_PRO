const { defineConfig, devices } = require('@playwright/test');
const path = require('path');
const { resolveEnvironment } = require('./environment');
const { FRAMEWORK_CONSTANTS } = require('../constants/frameworkConstants');

const env = resolveEnvironment();
const selectedTag = process.env.TEST_TAG;

module.exports = defineConfig({
  testDir: path.join(__dirname, '..', 'tests'),
  timeout: FRAMEWORK_CONSTANTS.EXECUTION.DEFAULT_TIMEOUT,
  expect: {
    timeout: FRAMEWORK_CONSTANTS.EXECUTION.DEFAULT_EXPECT_TIMEOUT
  },
  fullyParallel: FRAMEWORK_CONSTANTS.EXECUTION.FULLY_PARALLEL,
  workers: env.workers,
  retries: env.retries,
  grep: selectedTag ? new RegExp(selectedTag) : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['allure-playwright', {
      detail: true,
      outputFolder: FRAMEWORK_CONSTANTS.REPORTING.RESULTS_DIR,
      suiteTitle: false
    }],
    ['json', { outputFile: 'test-results/results.json' }]
  ],
  use: {
    baseURL: env.baseURL,
    headless: FRAMEWORK_CONSTANTS.EXECUTION.HEADLESS,
    viewport: env.viewport,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000
  },
  globalSetup: require.resolve('../hooks/playwrightGlobalSetup'),
  globalTeardown: require.resolve('../hooks/playwrightGlobalTeardown'),
  projects: [
    {
      name: FRAMEWORK_CONSTANTS.BROWSERS.chromium,
      use: { ...devices['Desktop Chrome'], browserName: 'chromium' }
    },
    {
      name: FRAMEWORK_CONSTANTS.BROWSERS.firefox,
      use: { ...devices['Desktop Firefox'], browserName: 'firefox' }
    },
    {
      name: FRAMEWORK_CONSTANTS.BROWSERS.webkit,
      use: { ...devices['Desktop Safari'], browserName: 'webkit' }
    }
  ]
});

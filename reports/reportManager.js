const { execSync } = require('child_process');
const fs = require('fs-extra');
const path = require('path');
const { logger } = require('../utils/logger');
const { uploadAllureReport } = require('./githubUploader');
const { sendExecutionEmail } = require('../utils/emailUtil');
const { FRAMEWORK_CONSTANTS } = require('../constants/frameworkConstants');

function parsePlaywrightSummary() {
  const jsonPath = path.join(process.cwd(), 'test-results', 'results.json');
  if (!fs.existsSync(jsonPath)) {
    return { total: 0, passed: 0, failed: 0, browser: 'matrix', environment: process.env.TEST_ENV || 'qa' };
  }

  const data = fs.readJsonSync(jsonPath);
  return {
    total: data?.stats?.expected || 0,
    passed: data?.stats?.expected - data?.stats?.unexpected || 0,
    failed: data?.stats?.unexpected || 0,
    browser: process.env.BROWSER || 'matrix',
    environment: process.env.TEST_ENV || FRAMEWORK_CONSTANTS.EXECUTION.DEFAULT_ENV
  };
}

async function run() {
  try {
    execSync('npx allure generate allure-results --clean -o allure-report', { stdio: 'inherit' });
    const upload = await uploadAllureReport();
    const summary = parsePlaywrightSummary();
    await sendExecutionEmail({ ...summary, publicUrl: upload.publicUrl });
  } catch (error) {
    logger.error('Post-execution report manager failed.', { error: error.message });
    process.exitCode = 1;
  }
}

run();

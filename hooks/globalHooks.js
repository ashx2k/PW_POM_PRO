const fs = require('fs-extra');
const path = require('path');
const { logger } = require('../utils/logger');
const { FRAMEWORK_CONSTANTS } = require('../constants/frameworkConstants');

async function beforeSuite() {
  fs.ensureDirSync(FRAMEWORK_CONSTANTS.REPORTING.SCREENSHOT_DIR);
  fs.ensureDirSync(FRAMEWORK_CONSTANTS.REPORTING.LOGS_DIR);
  logger.info('Global beforeSuite hook executed.');
}

async function afterSuite() {
  logger.info('Global afterSuite hook executed.', {
    logFile: path.resolve(logger.getCurrentLogFile())
  });
}

module.exports = { beforeSuite, afterSuite };

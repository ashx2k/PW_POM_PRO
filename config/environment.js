const { FRAMEWORK_CONSTANTS } = require('../constants/frameworkConstants');

function resolveEnvironment() {
  const selectedEnv = (process.env.TEST_ENV || FRAMEWORK_CONSTANTS.EXECUTION.DEFAULT_ENV).toLowerCase();
  const baseURL = FRAMEWORK_CONSTANTS.APP.BASE_URLS[selectedEnv];

  if (!baseURL) {
    throw new Error(`Unsupported TEST_ENV: ${selectedEnv}. Allowed: ${Object.keys(FRAMEWORK_CONSTANTS.APP.BASE_URLS).join(', ')}`);
  }

  const viewport = FRAMEWORK_CONSTANTS.EXECUTION.VIEWPORTS[FRAMEWORK_CONSTANTS.EXECUTION.DEFAULT_VIEWPORT]
    || FRAMEWORK_CONSTANTS.EXECUTION.VIEWPORTS.desktopStandard;

  return {
    selectedEnv,
    baseURL,
    viewport,
    headed: !FRAMEWORK_CONSTANTS.EXECUTION.HEADLESS,
    retries: FRAMEWORK_CONSTANTS.EXECUTION.DEFAULT_RETRY_COUNT,
    workers: FRAMEWORK_CONSTANTS.EXECUTION.DEFAULT_WORKERS
  };
}

module.exports = { resolveEnvironment };

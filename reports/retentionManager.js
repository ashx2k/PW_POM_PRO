const fs = require('fs-extra');
const path = require('path');
const dayjs = require('dayjs');
const { FRAMEWORK_CONSTANTS } = require('../constants/frameworkConstants');
const { logger } = require('../utils/logger');

async function pruneOldReports(baseFolder) {
  if (!fs.existsSync(baseFolder)) return;

  const entries = await fs.readdir(baseFolder);
  const threshold = dayjs().subtract(FRAMEWORK_CONSTANTS.REPORTING.RETENTION_DAYS, 'day');

  await Promise.all(entries.map(async (entry) => {
    const folderPath = path.join(baseFolder, entry);
    const stats = await fs.stat(folderPath);

    if (stats.isDirectory() && dayjs(stats.birthtime).isBefore(threshold)) {
      await fs.remove(folderPath);
      logger.info('Deleted old report folder based on retention policy.', { folderPath });
    }
  }));
}

module.exports = { pruneOldReports };

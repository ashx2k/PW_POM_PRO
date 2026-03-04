const path = require('path');
const fs = require('fs-extra');
const simpleGit = require('simple-git');
const dayjs = require('dayjs');
const { FRAMEWORK_CONSTANTS } = require('../constants/frameworkConstants');
const { logger } = require('../utils/logger');
const { pruneOldReports } = require('./retentionManager');

async function uploadAllureReport() {
  const {
    GITHUB_REPORT_REPO,
    GITHUB_TOKEN,
    GITHUB_BRANCH,
    REPORT_ROOT_FOLDER,
    GITHUB_PAGES_BASE_URL
  } = FRAMEWORK_CONSTANTS.REPORTING;

  if (!GITHUB_TOKEN) {
    logger.warn('Skipping GitHub report upload because GITHUB_TOKEN is not configured.');
    return { publicUrl: 'N/A' };
  }

  const timestamp = dayjs().format(FRAMEWORK_CONSTANTS.REPORTING.TIMESTAMP_FORMAT);
  const tempDir = path.join(process.cwd(), '.tmp-report-repo');
  const reportSource = path.join(process.cwd(), FRAMEWORK_CONSTANTS.REPORTING.REPORT_DIR);
  const reportDestination = path.join(tempDir, REPORT_ROOT_FOLDER, timestamp);

  await fs.remove(tempDir);
  await simpleGit().clone(
    `https://${GITHUB_TOKEN}@github.com/${GITHUB_REPORT_REPO}.git`,
    tempDir,
    ['--branch', GITHUB_BRANCH]
  );

  await fs.ensureDir(path.dirname(reportDestination));
  await fs.copy(reportSource, reportDestination);
  await pruneOldReports(path.join(tempDir, REPORT_ROOT_FOLDER));

  const latestReportReference = path.join(tempDir, 'index.html');
  const publicUrl = `${GITHUB_PAGES_BASE_URL}/${REPORT_ROOT_FOLDER}/${timestamp}/index.html`;

  await fs.writeFile(
    latestReportReference,
    `<meta http-equiv="refresh" content="0; url=${publicUrl}" />\nLatest report: <a href="${publicUrl}">${publicUrl}</a>`
  );

  const git = simpleGit(tempDir);
  await git.add('./*');
  await git.commit(`chore: upload playwright allure report (${timestamp})`);
  await git.push('origin', GITHUB_BRANCH);

  await fs.remove(tempDir);
  logger.info('Allure report uploaded to GitHub Pages repository.', { publicUrl });
  return { publicUrl };
}

module.exports = { uploadAllureReport };

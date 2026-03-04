const nodemailer = require('nodemailer');
const dayjs = require('dayjs');
const { FRAMEWORK_CONSTANTS } = require('../constants/frameworkConstants');
const { logger } = require('./logger');

function createTransporter() {
  return nodemailer.createTransport({
    host: FRAMEWORK_CONSTANTS.EMAIL.SMTP_HOST,
    port: FRAMEWORK_CONSTANTS.EMAIL.SMTP_PORT,
    secure: FRAMEWORK_CONSTANTS.EMAIL.SMTP_SECURE,
    auth: {
      user: FRAMEWORK_CONSTANTS.EMAIL.SENDER,
      pass: FRAMEWORK_CONSTANTS.EMAIL.APP_PASSWORD
    }
  });
}

async function sendExecutionEmail(summary) {
  if (!FRAMEWORK_CONSTANTS.EMAIL.APP_PASSWORD) {
    logger.warn('Skipping email dispatch because EMAIL_APP_PASSWORD is not configured.');
    return;
  }

  const transporter = createTransporter();
  const executionDate = dayjs().format('YYYY-MM-DD HH:mm:ss');

  const html = `
    <h2>Playwright Execution Summary</h2>
    <p><b>Execution Date:</b> ${executionDate}</p>
    <p><b>Environment:</b> ${summary.environment}</p>
    <p><b>Browser:</b> ${summary.browser}</p>
    <p><b>Total Tests:</b> ${summary.total}</p>
    <p><b>Passed:</b> ${summary.passed}</p>
    <p><b>Failed:</b> ${summary.failed}</p>
    <p><b>Public Report URL:</b> <a href="${summary.publicUrl}">${summary.publicUrl}</a></p>
  `;

  await transporter.sendMail({
    from: FRAMEWORK_CONSTANTS.EMAIL.SENDER,
    to: FRAMEWORK_CONSTANTS.EMAIL.RECIPIENTS,
    subject: FRAMEWORK_CONSTANTS.EMAIL.EXECUTION_SUMMARY_SUBJECT,
    html
  });

  logger.info('Execution summary email sent successfully.');
}

module.exports = { sendExecutionEmail };

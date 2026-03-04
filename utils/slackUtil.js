// const axios = require('axios');
// const { logger } = require('./logger');
//
// async function sendSlackNotification(payload) {
//   try {
//     await axios.post(process.env.SLACK_WEBHOOK_URL, payload);
//     logger.info('Slack notification sent successfully.');
//   } catch (error) {
//     logger.error('Failed to send Slack notification.', { error: error.message });
//   }
// }
//
// module.exports = { sendSlackNotification };

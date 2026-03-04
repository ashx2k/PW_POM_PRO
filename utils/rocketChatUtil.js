// const axios = require('axios');
// const { logger } = require('./logger');
//
// async function sendRocketChatNotification(payload) {
//   try {
//     await axios.post(process.env.ROCKETCHAT_WEBHOOK_URL, payload);
//     logger.info('Rocket.Chat notification sent successfully.');
//   } catch (error) {
//     logger.error('Failed to send Rocket.Chat notification.', { error: error.message });
//   }
// }
//
// module.exports = { sendRocketChatNotification };

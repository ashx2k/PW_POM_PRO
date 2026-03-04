const { afterSuite } = require('./globalHooks');

module.exports = async () => {
  await afterSuite();
};

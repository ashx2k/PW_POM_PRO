const { beforeSuite } = require('./globalHooks');

module.exports = async () => {
  await beforeSuite();
};

const tokens = require('./lib/tokens-data.cjs');
const tailwindPreset = require('./lib/tailwind-preset.cjs');

const api = {
  ...tokens,
  tokens,
  tailwindPreset,
};

module.exports = api;
module.exports.default = api;

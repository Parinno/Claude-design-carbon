import tokens from './lib/tokens-data.cjs';
import tailwindPreset from './lib/tailwind-preset.cjs';

export const { primitives, semantic, themes, themeNames } = tokens;
export { tailwindPreset };

const api = {
  ...tokens,
  tokens,
  tailwindPreset,
};

export default api;

#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const repoRoot = path.resolve(__dirname, '..', '..');
const packageJsonPath = path.join(repoRoot, 'package.json');
const cssPath = path.join(repoRoot, 'colors_and_type.css');

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function main() {
  const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  const tokens = require(path.join(repoRoot, 'tokens.js'));
  const api = require(path.join(repoRoot, 'index.js'));
  const tailwindPreset = require(path.join(repoRoot, 'tailwind-preset.js'));
  const css = fs.readFileSync(cssPath, 'utf8');
  const esmApi = await import(pathToFileURL(path.join(repoRoot, 'index.mjs')).href);
  const esmTokens = await import(pathToFileURL(path.join(repoRoot, 'tokens.mjs')).href);
  const esmTailwindPreset = await import(pathToFileURL(path.join(repoRoot, 'tailwind-preset.mjs')).href);

  assert(pkg.name === 'claude-design-carbon', 'Package name must stay claude-design-carbon.');
  assert(pkg.exports['./styles.css'] === './colors_and_type.css', 'The public CSS export must point at colors_and_type.css.');
  assert(pkg.exports['./tokens'], 'Missing ./tokens export.');
  assert(pkg.exports['./tailwind-preset'], 'Missing ./tailwind-preset export.');

  assert(Array.isArray(tokens.themeNames), 'themeNames must be an array.');
  assert(tokens.themeNames.includes('white'), 'Missing white theme in public API.');
  assert(tokens.themeNames.includes('g100'), 'Missing g100 theme in public API.');
  assert(tokens.primitives.colors.blue['60'].value === '#0f62fe', 'Unexpected blue 60 token in public API.');

  assert(api.tokens === tokens, 'Root export should expose the token module.');
  assert(api.tailwindPreset === tailwindPreset, 'Root export should expose the Tailwind preset.');
  assert(tailwindPreset.theme.extend.colors.cds.background === 'var(--cds-background)', 'Tailwind preset must map to CSS variables.');
  assert(Array.isArray(esmApi.default.themeNames), 'ESM root export must expose themeNames.');
  assert(esmApi.default.themeNames.includes('white'), 'ESM root export is missing the white theme.');
  assert(esmTokens.default.primitives.colors.blue['60'].value === '#0f62fe', 'ESM token export must expose primitive colors.');
  assert(esmTailwindPreset.default.theme.extend.colors.cds.background === 'var(--cds-background)', 'ESM Tailwind preset must map to CSS variables.');

  assert(css.includes('[data-carbon-theme="white"]'), 'Generated CSS is missing the scoped white theme selector.');
  assert(css.includes('[data-carbon-theme="g100"]'), 'Generated CSS is missing the scoped g100 theme selector.');

  console.log('Public API validation passed.');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');

const repoRoot = path.resolve(__dirname, '..', '..');
const tokensRoot = path.join(repoRoot, 'tokens');
const outputCssPath = path.join(repoRoot, 'colors_and_type.css');
const utilityFragmentPath = path.join(tokensRoot, 'fragments', 'typography-utilities.css');

function readJson(relativePath) {
  const filePath = path.join(repoRoot, relativePath);
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function readText(filePath) {
  return fs.readFileSync(filePath, 'utf8').trim();
}

function toCssVarName(key) {
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/\./g, '-')
    .toLowerCase();
}

function toAlias(value) {
  return value.replace(/\{([^}]+)\}/g, (_, ref) => `var(--cds-${toCssVarName(ref.replace(/^primitive\./, '').replace(/^color\./, ''))})`);
}

function formatValue(value) {
  if (typeof value === 'number') return String(value);
  if (typeof value === 'string' && value.includes('{')) return toAlias(value);
  return value;
}

function emitDeclarations(lines, entries, comment) {
  if (comment) {
    lines.push(`  ${comment}`);
  }
  for (const entry of entries) {
    lines.push(`  ${entry.name}: ${entry.value};`);
  }
  lines.push('');
}

function primitiveEntriesFromScale(baseName, scale) {
  return Object.entries(scale).map(([key, token]) => ({
    name: `--cds-${baseName}-${key}`,
    value: formatValue(token.value),
  }));
}

function loadSources() {
  return {
    primitives: {
      colors: readJson('tokens/primitives/colors.json').primitive.color,
      typography: readJson('tokens/primitives/typography.json').primitive.font,
      spacing: readJson('tokens/primitives/spacing.json').primitive,
      radius: readJson('tokens/primitives/radius.json').primitive.radius,
      motion: readJson('tokens/primitives/motion.json').primitive.motion,
    },
    whiteTheme: readJson('tokens/themes/white.json').theme.color,
    g100Theme: readJson('tokens/themes/g100.json').theme.color,
    utilityFragment: readText(utilityFragmentPath),
  };
}

function buildRootSection({ primitives, whiteTheme }) {
  const lines = [];
  lines.push(':root {');

  emitDeclarations(lines, [
    { name: '--cds-white', value: primitives.colors.white.value },
    { name: '--cds-white-hover', value: primitives.colors.whiteHover.value },
    { name: '--cds-black', value: primitives.colors.black.value },
    { name: '--cds-black-hover', value: primitives.colors.blackHover.value },
  ], '/* ───── Raw color scales ───── */');

  emitDeclarations(lines, primitiveEntriesFromScale('gray', primitives.colors.gray), '/* Gray (neutral) */');
  emitDeclarations(lines, primitiveEntriesFromScale('blue', primitives.colors.blue), '/* Blue — IBM primary accent */');
  emitDeclarations(lines, primitiveEntriesFromScale('red', primitives.colors.red), '/* Red — error */');
  emitDeclarations(lines, primitiveEntriesFromScale('green', primitives.colors.green), '/* Green — success */');
  emitDeclarations(lines, primitiveEntriesFromScale('yellow', primitives.colors.yellow), '/* Yellow — warning */');
  emitDeclarations(lines, primitiveEntriesFromScale('orange', primitives.colors.orange), '/* Orange — caution major */');
  emitDeclarations(lines, primitiveEntriesFromScale('purple', primitives.colors.purple), '/* Purple — visited link / AI */');

  emitDeclarations(lines, [
    { name: '--cds-teal-60', value: primitives.colors.teal['60'].value },
    { name: '--cds-cyan-60', value: primitives.colors.cyan['60'].value },
    { name: '--cds-cyan-70', value: primitives.colors.cyan['70'].value },
    { name: '--cds-magenta-60', value: primitives.colors.magenta['60'].value },
  ], '/* Teal / Cyan / Magenta (data viz + tags) */');

  emitDeclarations(lines, [
    { name: '--cds-cool-gray-60', value: primitives.colors.coolGray['60'].value },
    { name: '--cds-cool-gray-80', value: primitives.colors.coolGray['80'].value },
    { name: '--cds-warm-gray-60', value: primitives.colors.warmGray['60'].value },
  ], '/* Cool / Warm gray — used in data viz + select components */');

  emitDeclarations(lines, [
    { name: '--cds-background', value: formatValue(whiteTheme.background.value) },
    { name: '--cds-background-hover', value: formatValue(whiteTheme.backgroundHover.value) },
    { name: '--cds-background-active', value: formatValue(whiteTheme.backgroundActive.value) },
    { name: '--cds-background-selected', value: formatValue(whiteTheme.backgroundSelected.value) },
    { name: '--cds-background-selected-hover', value: formatValue(whiteTheme.backgroundSelectedHover.value) },
    { name: '--cds-background-inverse', value: formatValue(whiteTheme.backgroundInverse.value) },
    { name: '--cds-background-inverse-hover', value: formatValue(whiteTheme.backgroundInverseHover.value) },
    { name: '--cds-background-brand', value: formatValue(whiteTheme.backgroundBrand.value) },
  ], '/* ───── Semantic tokens — White theme (default) ───── */\n  /* Backgrounds */');

  emitDeclarations(lines, [
    { name: '--cds-layer-01', value: formatValue(whiteTheme.layer01.value) },
    { name: '--cds-layer-02', value: formatValue(whiteTheme.layer02.value) },
    { name: '--cds-layer-03', value: formatValue(whiteTheme.layer03.value) },
    { name: '--cds-layer-hover-01', value: formatValue(whiteTheme.layerHover01.value) },
    { name: '--cds-layer-hover-02', value: formatValue(whiteTheme.layerHover02.value) },
    { name: '--cds-layer-selected-01', value: formatValue(whiteTheme.layerSelected01.value) },
    { name: '--cds-layer-selected-02', value: formatValue(whiteTheme.layerSelected02.value) },
    { name: '--cds-layer-selected-inverse', value: formatValue(whiteTheme.layerSelectedInverse.value) },
    { name: '--cds-layer-accent-01', value: formatValue(whiteTheme.layerAccent01.value) },
    { name: '--cds-layer-accent-02', value: formatValue(whiteTheme.layerAccent02.value) },
  ], '/* Layers — stack order */');

  emitDeclarations(lines, [
    { name: '--cds-field-01', value: formatValue(whiteTheme.field01.value) },
    { name: '--cds-field-02', value: formatValue(whiteTheme.field02.value) },
    { name: '--cds-field-hover-01', value: formatValue(whiteTheme.fieldHover01.value) },
    { name: '--cds-field-hover-02', value: formatValue(whiteTheme.fieldHover02.value) },
  ], '/* Fields (inputs) */');

  emitDeclarations(lines, [
    { name: '--cds-border-subtle-00', value: formatValue(whiteTheme.borderSubtle00.value) },
    { name: '--cds-border-subtle-01', value: formatValue(whiteTheme.borderSubtle01.value) },
    { name: '--cds-border-subtle-02', value: formatValue(whiteTheme.borderSubtle02.value) },
    { name: '--cds-border-strong-01', value: formatValue(whiteTheme.borderStrong01.value) },
    { name: '--cds-border-strong-02', value: formatValue(whiteTheme.borderStrong02.value) },
    { name: '--cds-border-tile-01', value: formatValue(whiteTheme.borderTile01.value) },
    { name: '--cds-border-interactive', value: formatValue(whiteTheme.borderInteractive.value) },
    { name: '--cds-border-inverse', value: formatValue(whiteTheme.borderInverse.value) },
    { name: '--cds-border-disabled', value: formatValue(whiteTheme.borderDisabled.value) },
  ], '/* Borders */');

  emitDeclarations(lines, [
    { name: '--cds-text-primary', value: formatValue(whiteTheme.textPrimary.value) },
    { name: '--cds-text-secondary', value: formatValue(whiteTheme.textSecondary.value) },
    { name: '--cds-text-placeholder', value: formatValue(whiteTheme.textPlaceholder.value) },
    { name: '--cds-text-helper', value: formatValue(whiteTheme.textHelper.value) },
    { name: '--cds-text-error', value: formatValue(whiteTheme.textError.value) },
    { name: '--cds-text-inverse', value: formatValue(whiteTheme.textInverse.value) },
    { name: '--cds-text-on-color', value: formatValue(whiteTheme.textOnColor.value) },
    { name: '--cds-text-on-color-disabled', value: formatValue(whiteTheme.textOnColorDisabled.value) },
    { name: '--cds-text-disabled', value: formatValue(whiteTheme.textDisabled.value) },
  ], '/* Text */');

  emitDeclarations(lines, [
    { name: '--cds-link-primary', value: formatValue(whiteTheme.linkPrimary.value) },
    { name: '--cds-link-primary-hover', value: formatValue(whiteTheme.linkPrimaryHover.value) },
    { name: '--cds-link-secondary', value: formatValue(whiteTheme.linkSecondary.value) },
    { name: '--cds-link-inverse', value: formatValue(whiteTheme.linkInverse.value) },
    { name: '--cds-link-visited', value: formatValue(whiteTheme.linkVisited.value) },
  ], '/* Link */');

  emitDeclarations(lines, [
    { name: '--cds-icon-primary', value: formatValue(whiteTheme.iconPrimary.value) },
    { name: '--cds-icon-secondary', value: formatValue(whiteTheme.iconSecondary.value) },
    { name: '--cds-icon-inverse', value: formatValue(whiteTheme.iconInverse.value) },
    { name: '--cds-icon-on-color', value: formatValue(whiteTheme.iconOnColor.value) },
    { name: '--cds-icon-interactive', value: formatValue(whiteTheme.iconInteractive.value) },
    { name: '--cds-icon-disabled', value: formatValue(whiteTheme.iconDisabled.value) },
  ], '/* Icon */');

  emitDeclarations(lines, [
    { name: '--cds-support-error', value: formatValue(whiteTheme.supportError.value) },
    { name: '--cds-support-success', value: formatValue(whiteTheme.supportSuccess.value) },
    { name: '--cds-support-warning', value: formatValue(whiteTheme.supportWarning.value) },
    { name: '--cds-support-info', value: formatValue(whiteTheme.supportInfo.value) },
    { name: '--cds-support-caution-minor', value: formatValue(whiteTheme.supportCautionMinor.value) },
    { name: '--cds-support-caution-major', value: formatValue(whiteTheme.supportCautionMajor.value) },
  ], '/* Support (status) */');

  emitDeclarations(lines, [
    { name: '--cds-focus', value: formatValue(whiteTheme.focus.value) },
    { name: '--cds-focus-inset', value: formatValue(whiteTheme.focusInset.value) },
    { name: '--cds-focus-inverse', value: formatValue(whiteTheme.focusInverse.value) },
  ], '/* Focus */');

  emitDeclarations(lines, [
    { name: '--cds-interactive', value: formatValue(whiteTheme.interactive.value) },
    { name: '--cds-highlight', value: formatValue(whiteTheme.highlight.value) },
    { name: '--cds-overlay', value: formatValue(whiteTheme.overlay.value) },
    { name: '--cds-toggle-off', value: formatValue(whiteTheme.toggleOff.value) },
    { name: '--cds-shadow', value: formatValue(whiteTheme.shadow.value) },
  ], '/* Misc */');

  emitDeclarations(lines, [
    { name: '--cds-ai-inner-shadow', value: formatValue(whiteTheme.aiInnerShadow.value) },
    { name: '--cds-ai-aura-start', value: formatValue(whiteTheme.aiAuraStart.value) },
    { name: '--cds-ai-aura-start-sm', value: formatValue(whiteTheme.aiAuraStartSm.value) },
    { name: '--cds-ai-aura-end', value: formatValue(whiteTheme.aiAuraEnd.value) },
    { name: '--cds-ai-border-strong', value: formatValue(whiteTheme.aiBorderStrong.value) },
    { name: '--cds-ai-border-start', value: formatValue(whiteTheme.aiBorderStart.value) },
    { name: '--cds-ai-border-end', value: formatValue(whiteTheme.aiBorderEnd.value) },
    { name: '--cds-ai-drop-shadow', value: formatValue(whiteTheme.aiDropShadow.value) },
  ], '/* AI experimental — blue aura */');

  emitDeclarations(lines, [
    { name: '--cds-font-sans', value: primitives.typography.family.sans.value },
    { name: '--cds-font-mono', value: primitives.typography.family.mono.value },
    { name: '--cds-font-serif', value: primitives.typography.family.serif.value },
  ], '/* ───── Type families ───── */');

  emitDeclarations(lines, Object.entries(primitives.typography.size).map(([key, token]) => ({
    name: `--cds-t-${key}`,
    value: token.value,
  })), '/* Type scale (rem) — matches @carbon/type scale[] */');

  emitDeclarations(lines, Object.entries(primitives.typography.weight).map(([key, token]) => ({
    name: `--cds-w-${key}`,
    value: String(token.value),
  })), '/* Weights */');

  emitDeclarations(lines, Object.entries(primitives.spacing.space).map(([key, token]) => ({
    name: `--cds-sp-${key}`,
    value: token.value,
  })), '/* ───── Spacing scale (rem; px in comments) ───── */');

  emitDeclarations(lines, [
    { name: '--cds-icon-size-01', value: primitives.spacing.size.icon['01'].value },
    { name: '--cds-icon-size-02', value: primitives.spacing.size.icon['02'].value },
  ], '/* Icon sizes */');

  emitDeclarations(lines, [
    { name: '--cds-radius-0', value: primitives.radius['0'].value },
    { name: '--cds-radius-sm', value: primitives.radius.sm.value },
    { name: '--cds-radius-pill', value: primitives.radius.pill.value },
  ], '/* Radii — Carbon is almost all sharp. These cover the exceptions. */');

  emitDeclarations(lines, [
    { name: '--cds-dur-fast-01', value: primitives.motion.duration.fast01.value },
    { name: '--cds-dur-fast-02', value: primitives.motion.duration.fast02.value },
    { name: '--cds-dur-mod-01', value: primitives.motion.duration.moderate01.value },
    { name: '--cds-dur-mod-02', value: primitives.motion.duration.moderate02.value },
    { name: '--cds-dur-slow-01', value: primitives.motion.duration.slow01.value },
    { name: '--cds-dur-slow-02', value: primitives.motion.duration.slow02.value },
    { name: '--cds-ease-productive', value: primitives.motion.easing.productive.value },
    { name: '--cds-ease-expressive', value: primitives.motion.easing.expressive.value },
    { name: '--cds-ease-entrance', value: primitives.motion.easing.entrance.value },
    { name: '--cds-ease-exit', value: primitives.motion.easing.exit.value },
  ], '/* Motion */');

  lines.push('}');
  return lines.join('\n');
}

function buildThemeSection(g100Theme) {
  const lines = [];
  lines.push('/* Gray 100 dark theme — apply on <body data-carbon-theme="g100"> or .cds-theme-g100 */');
  lines.push('[data-carbon-theme="g100"],');
  lines.push('.cds-theme-g100 {');

  const order = [
    'background',
    'backgroundHover',
    'backgroundActive',
    'backgroundSelected',
    'backgroundSelectedHover',
    'backgroundInverse',
    'backgroundInverseHover',
    'layer01',
    'layer02',
    'layer03',
    'layerHover01',
    'layerHover02',
    'layerSelected01',
    'layerSelected02',
    'layerAccent01',
    'layerAccent02',
    'field01',
    'field02',
    'fieldHover01',
    'fieldHover02',
    'borderSubtle00',
    'borderSubtle01',
    'borderSubtle02',
    'borderStrong01',
    'borderTile01',
    'borderInverse',
    'textPrimary',
    'textSecondary',
    'textPlaceholder',
    'textHelper',
    'textError',
    'textInverse',
    'textOnColor',
    'textOnColorDisabled',
    'textDisabled',
    'linkPrimary',
    'linkPrimaryHover',
    'linkSecondary',
    'linkVisited',
    'iconPrimary',
    'iconSecondary',
    'iconInverse',
    'supportError',
    'supportSuccess',
    'supportWarning',
    'supportInfo',
    'focus',
    'focusInset',
    'overlay',
  ];

  for (const key of order) {
    const token = g100Theme[key];
    lines.push(`  --cds-${toCssVarName(key)}: ${formatValue(token.value)};`);
  }

  lines.push('}');
  return lines.join('\n');
}

function buildCss(sources) {
  return [
    '/* Carbon Design System — condensed tokens for design work.',
    ' * Source: tokens/primitives, tokens/themes, and tokens/fragments',
    ' * Generated by build/scripts/generate-tokens.js. Do not edit this file directly.',
    ' */',
    '',
    '/* ───── Webfonts ───── */',
    '@import url("https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Serif:wght@300;400;600&display=swap");',
    '',
    buildRootSection(sources),
    '',
    buildThemeSection(sources.g100Theme),
    '',
    sources.utilityFragment,
    '',
  ].join('\n');
}

function main() {
  const sources = loadSources();
  const css = buildCss(sources);
  fs.writeFileSync(outputCssPath, css);
  console.log(`Generated ${path.relative(repoRoot, outputCssPath)} from tokens/`);
}

main();

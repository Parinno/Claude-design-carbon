const primitiveColorsFile = require('../tokens/primitives/colors.json');
const primitiveTypographyFile = require('../tokens/primitives/typography.json');
const primitiveSpacingFile = require('../tokens/primitives/spacing.json');
const primitiveRadiusFile = require('../tokens/primitives/radius.json');
const primitiveMotionFile = require('../tokens/primitives/motion.json');
const semanticColorFile = require('../tokens/semantic/color.json');
const whiteThemeFile = require('../tokens/themes/white.json');
const g100ThemeFile = require('../tokens/themes/g100.json');

const primitives = Object.freeze({
  colors: primitiveColorsFile.primitive.color,
  typography: primitiveTypographyFile.primitive.font,
  spacing: primitiveSpacingFile.primitive,
  radius: primitiveRadiusFile.primitive.radius,
  motion: primitiveMotionFile.primitive.motion,
});

const semantic = Object.freeze({
  color: semanticColorFile.semantic.color,
});

const themes = Object.freeze({
  white: whiteThemeFile.theme.color,
  g100: g100ThemeFile.theme.color,
});

const tokens = Object.freeze({
  primitives,
  semantic,
  themes,
  themeNames: Object.freeze(Object.keys(themes)),
});

module.exports = tokens;

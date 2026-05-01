# Token Source

This directory is the first migration step away from the single-file token setup in `colors_and_type.css`.

Current intent:

- `primitives/` stores raw design decisions such as palette values, type scale, spacing, radius, and motion.
- `semantic/` stores the role registry for tokens that components should consume.
- `themes/` stores per-theme semantic mappings back to primitives or preserved literals.

Current limitations:

- `colors_and_type.css` is now a generated runtime stylesheet, built from the JSON token files plus CSS fragments in this directory.
- `.cds-*` utility classes now live in `fragments/typography-utilities.css` and are appended during CSS generation.
- JSX components in `ui_kits/carbon/` still hardcode many design values and do not consume these JSON files yet.
- The generator lives at `build/scripts/generate-tokens.js` and currently writes `colors_and_type.css`.

Conventions in this folder:

- Primitive tokens live under the `primitive` root.
- Semantic token names live under the `semantic` root.
- Theme mappings live under the `theme` root.
- Reference syntax uses `{...}` so a later generator can resolve aliases.

Practical reading order:

1. `primitives/*.json`
2. `semantic/color.json`
3. `themes/white.json`
4. `themes/g100.json`
5. `fragments/typography-utilities.css`

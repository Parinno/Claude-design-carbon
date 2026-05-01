---
name: carbon-design-system
description: Use this skill to generate well-branded interfaces and assets for IBM's Carbon Design System, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. Include `colors_and_type.css` in every HTML file and use CSS variables (`--cds-*`) rather than hard-coded colors. Reference SVG icons from `assets/icons/` or pull more from `https://unpkg.com/@carbon/icons/svg/{16|20|24|32}/{name}.svg`.

If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand. Carbon ships as `@carbon/react`, `@carbon/styles`, `@carbon/colors`, `@carbon/type`, `@carbon/layout`, `@carbon/icons-react`.

Key rules to enforce:
- Sharp corners (0 radius) everywhere except Tags (pill) and Tooltips (2 px).
- IBM Plex Sans is the default; Plex Mono for code/data; Plex Serif only for `quotation-*`.
- Blue 60 `#0f62fe` is the single interactive accent. Do not introduce new brand colors.
- Use semantic tokens (`$text-primary`, `$layer-01`, `$border-subtle-01`) — never raw grays in product UI.
- No emoji, no decorative gradients, no shadows on cards. Elevation comes from layer tokens.
- Sentence case for all UI copy. Direct, neutral, instructional tone.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

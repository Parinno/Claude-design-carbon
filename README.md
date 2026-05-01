# Carbon Design System

IBM's open-source design system for digital products and experiences. This folder is a condensed, designer-focused extract of the Carbon v11 design language — tokens, type, iconography, and ready-to-use UI kit components — ready to drop into mocks, slides, and prototypes.

## Sources

- **Figma file:** *(v11) Carbon Design System (Community)* — mounted as a read-only VFS. 52 pages covering Color, Effects, Spacing, AI-label/layer, and every component (Button, Data-table, Tile, UI-shell, etc.).
- **Codebase:** [`carbon-design-system/carbon`](https://github.com/carbon-design-system/carbon) — primary source of truth for tokens, type, and semantic mappings. Pulled `packages/colors`, `packages/themes`, `packages/type`.
- **Guidelines site:** https://carbon.designsystem.com / https://www.ibm.com/design/language

## Index

- `tokens/` — JSON token source split into primitives, semantic roles, theme mappings, and CSS fragments. Edit here first.
- `colors_and_type.css` — generated runtime CSS artifact built from `tokens/` by `build/scripts/generate-tokens.js`.
- `assets/` — IBM logos, Carbon brand mark, illustrations, placeholder imagery.
- `preview/` — design-system preview cards (registered in the Design System tab).
- `ui_kits/carbon/` — React/JSX recreations of Carbon components + a representative application screen.
- `SKILL.md` — Agent-skill entrypoint for this brand.
- `fonts/` — IBM Plex webfont references (loaded via CDN; see notes).

## Token Workflow

- Edit token source in `tokens/primitives/*.json`, `tokens/semantic/*.json`, or `tokens/themes/*.json`.
- Run `node build/scripts/generate-tokens.js`.
- Validate with `node build/scripts/validate-tokens.js`.
- Treat `colors_and_type.css` as generated output, not a hand-edited source file.

## Downstream consumption

This repository is intended to be the canonical UI source of truth for downstream apps. Consumers should depend on this repo as a package and import its public entrypoints instead of copying token values or recreating Carbon styles locally.

Recommended model:

- Install this repo as a package dependency from a workspace, private registry, or Git reference.
- Import runtime theme variables from `claude-design-carbon/styles.css`.
- Import build-time tokens from `claude-design-carbon` or `claude-design-carbon/tokens`.
- Import the optional Tailwind bridge from `claude-design-carbon/tailwind-preset`.

Public API:

- `claude-design-carbon` — aggregate JS API for `primitives`, `semantic`, `themes`, `themeNames`, and `tailwindPreset`.
- `claude-design-carbon/tokens` — JS token API only.
- `claude-design-carbon/tokens/*` — stable raw JSON token files for primitives, semantic tokens, and themes.
- `claude-design-carbon/styles.css` — generated CSS variables, scoped theme selectors, and typography utility classes.
- `claude-design-carbon/tailwind-preset` — optional Tailwind preset that maps utilities to this package's CSS variables.

Internal-only:

- `preview/` — preview pages.
- `ui_kits/` — demo UI kit and example app shell.
- `build/scripts/` — generation and validation internals.
- `assets/` and `fonts/` — local repo assets, not part of the supported consumer API.
- `colors_and_type.css` as a file path — public consumers should use the exported subpath `claude-design-carbon/styles.css` instead.

Consumer documentation:

- See [docs/consuming.md](docs/consuming.md) for install patterns, exact import examples, Tailwind integration, `ui-ford-reference` guidance, and the downstream update workflow.

## What Carbon is

Carbon is a system for *software products*, not marketing. It's optimized for density, information hierarchy, and accessibility in enterprise contexts — data tables, dashboards, admin UIs, developer tools. The visual language is functional, sharp-cornered, and typographically disciplined. Think: **IBM Cloud, IBM watsonx, IBM Security** — not "playful SaaS marketing site."

Four named themes ship together: **White** (default light), **Gray 10** (softer light), **Gray 90** (dark), **Gray 100** (darkest). Every semantic token (`$background`, `$text-primary`, `$border-subtle-01`, …) resolves to a different raw value per theme. This pack ships White + Gray 100 as the two primary themes.

---

## CONTENT FUNDAMENTALS

Carbon's writing style is **plain, instructive, and honest**. It sounds like clear technical documentation — not a brand voice. It explains things; it does not persuade.

**Tone**
- Neutral, direct, and slightly formal. No exclamation points. No winks. No "we" unless attributing a team. No emoji.
- Speaks to "you" (the designer/developer), referring to IBM/Carbon as "Carbon" or by product name. Rare first-person plural ("we recommend", "we are deprecating") only in changelogs and migration notes.
- Assumes an expert reader. Uses the vocabulary of the craft — *token, component, variant, breakpoint, contrast ratio, WCAG, mode, anchor* — without defining basics.

**Casing**
- **Sentence case** everywhere: headlines, buttons, table columns, menu items. *"Edit profile"*, *"Delete item"*, *"Create workspace"* — never *"Edit Profile"*.
- Capitalize the component name when used as a proper noun (*"Use a Notification to surface system status"*).
- Token names are lowercase, kebab-cased, and prefixed with `$`: `$text-primary`, `$layer-accent-01`.

**Voice examples (from the Figma file & Carbon docs)**
- *"The primary goal of this product or file"*
- *"Support the adoption of Figma across IBM by creating a living library of IBM Design Language patterns and Carbon components."*
- *"We are deprecating the theme files for Gray 10, 90, and 100 in the Figma organization. All themes going forward will be consolidated into one file."*
- Button labels: *"Primary action"*, *"Cancel"*, *"Save"*, *"Delete"*, *"Submit"*
- Empty states: *"No items to display."*, *"Start by adding a resource."*
- Errors: *"Required"*, *"Invalid format"*, *"File size exceeds 10 MB limit."*

**No emoji, ever.** Carbon's vocabulary is icons from `@carbon/icons` — never 🎉 or ✨. Unicode symbols only where technically required (e.g. `→`, `•`, `—`, `©`).

**Numerals**
- Use digits for all numbers, including 1–9 in product UI. *"3 items selected"*, *"Page 1 of 12"*.
- Data is right-aligned in tables; labels are left-aligned.
- Units are spaced from the number: `10 MB`, `32 px`, `50 %` — with a narrow exception for percentages which may be written `50%` inline.

---

## VISUAL FOUNDATIONS

Carbon's visuals are defined by **restraint and structure**. Almost everything is a rectangle aligned to an 8 px grid, with sharp corners, functional type, and a spare palette dominated by grays and a single blue accent.

**Color**
- Neutral spine: **Gray 10 `#f4f4f4`**, **Gray 20 `#e0e0e0`**, **Gray 70 `#525252`**, **Gray 100 `#161616`**. These handle ~80% of all surfaces, borders, and text.
- One primary accent: **Blue 60 `#0f62fe`** (IBM Blue). It's the interactive color — links, focus rings, primary buttons, selected rows.
- Semantic colors: **Red 60 `#da1e28`** (error/danger), **Green 50 `#24a148`** (success), **Yellow 30 `#f1c21b`** (warning), **Blue 70 `#0043ce`** (info).
- Extended palette (Purple, Magenta, Cyan, Teal, Orange, Warm Gray, Cool Gray) exists for data viz, tags, and status-group visuals — each with 10 steps (10 → 100) and matching `*Hover` variants.
- No gradients in product UI. Exception: the *AI experimental* tokens include a subtle blue aura (`aiAuraStart` → `aiAuraEnd`) used behind AI-generated content panels.

**Typography**
- **IBM Plex Sans** is the workhorse: UI chrome, body, buttons, labels.
- **IBM Plex Mono** for code, tokens, and fixed-width data.
- **IBM Plex Serif** only for `quotation-01/02` — editorial/expressive pull-quotes.
- Weights in active use: Light (300), Regular (400), SemiBold (600). Bold appears but is rare.
- Type scale is precise: 12 / 14 / 16 / 18 / 20 / 24 / 28 / 32 / 36 / 42 / 48 / 54 / 60 / 68 / 76 / 84 / 92 / 102 px. 14 px is the default UI body size.
- Line-heights are tight (1.25–1.5); letter-spacing is near zero for display sizes and slightly positive (+0.16/+0.32 px) for small UI text.

**Spacing**
- 8 px grid. Tokens: `$spacing-01` (2) · `-02` (4) · `-03` (8) · `-04` (12) · `-05` (16) · `-06` (24) · `-07` (32) · `-08` (40) · `-09` (48) · `-10` (64) · `-11` (80) · `-12` (96) · `-13` (160).
- Dense layouts are preferred. Default component height is **40 px** (Medium) with tighter 32 px (Small) and 48 px (Large) variants for dashboards and marketing respectively.

**Corners**
- **0 px radius** is the rule. Everything is sharp-cornered. The only exceptions: **Tags** (pill-shaped, fully rounded), **Tooltips** (2 px), **Chat bubbles** (rounded in expressive/AI contexts).

**Borders**
- Carbon uses `inset box-shadow: 0 0 0 1px <color>` rather than `border` for most components — it keeps layout math clean and preserves 40 px heights on 1 px borders. The `--cds-border-*` tokens map to subtle grays (`$border-subtle-01` = Gray 20/30 depending on layer) and strong grays (`$border-strong-01` = Gray 50).
- Interactive borders use Blue 60. Focus uses a 2 px inset Blue 60 ring plus a 2 px inset white ring (`$focus` + `$focus-inset`) — this double-ring is a Carbon signature.

**Shadows & elevation**
- Carbon uses **three** shadow tokens — all very subtle, no colored or dramatic drops.
  - Menu/Tooltip/Popover: `0 2px 6px rgba(0,0,0,0.2)`
  - Modal overlay: full-screen `rgba(0,0,0,0.5)` scrim.
  - AI popover: `0 24px 40px rgba(0,67,206,0.06), 0 4px 4px rgba(0,0,0,0.04)` (one of the only tinted shadows).
- Elevation is signaled more often by **layer tokens** (`$layer-01` / `$layer-02` / `$layer-03`) than by shadows. Stacking white surfaces onto gray-10 surfaces is the primary depth mechanic.

**Backgrounds & imagery**
- Product UI is flat: solid neutrals, no textures or patterns.
- Marketing / brand contexts use **full-bleed photography** (often IBM-commissioned, warm but de-saturated, human-centered) paired with a black or Gray-100 overlay for text legibility.
- No hand-drawn illustrations. IBM uses photographic imagery and the occasional **isometric/geometric 3D render** for abstract concepts (AI, quantum, cloud).
- `Rectangle-1` image assets from the Figma file are a mix of flat diagrams and product screenshots; no decorative imagery.

**Animation**
- Carbon motion is **functional and fast**. Two productive easing curves:
  - `$productive-standard`: `cubic-bezier(0.2, 0, 0.38, 0.9)` — 110 ms
  - `$expressive-standard`: `cubic-bezier(0.4, 0.14, 0.3, 1)` — 240 ms
- Durations: `$duration-fast-01` 70 ms, `$duration-fast-02` 110 ms, `$duration-moderate-01` 150 ms, `$duration-moderate-02` 240 ms, `$duration-slow-01` 400 ms, `$duration-slow-02` 700 ms.
- No bounces. No parallax. Hover transitions are ≤110 ms; panel slide-ins are 240 ms. Skeletons use a 1 s shimmer.

**Hover states**
- Every `$*-hover` token is a small perceptual step darker (or lighter, in dark theme) — usually 4–8% lightness.
- Buttons, tiles, list rows, table rows all get a subtle background fill on hover — never an outline change.
- Links get an underline on hover, never on rest.

**Press / active states**
- `$*-active` is a larger step again (Gray 50 @ 50% for `$background-active`). Buttons compress no geometry — the color just changes.
- No scale transforms in Carbon; components never shrink on press.

**Transparency & blur**
- Transparency is used semantically:
  - Selection: `Gray 50 @ 20%` over surfaces.
  - Scrims: `black @ 60%` behind modals.
  - Disabled text: `$text-primary @ 25%`.
- Blur (`backdrop-filter`) is **not** part of core Carbon — it is avoided because it harms perf on dense dashboards.

**Layout rules**
- **Fixed 2 rem (32 px) global header** (UI Shell); fixed **256 px left panel** when present.
- **16-column grid** with 1 rem (16 px) gutter at `lg`+; condenses to 8-col / 4-col at smaller breakpoints.
- Content aligns to the grid, not centered — a Carbon page has a flush-left feel.
- Buttons span the full width of narrow containers (login, modal footers); floating "pill" buttons are not Carbon.

**Cards / tiles**
- **Tile** is Carbon's card: white/layer-01 surface, 1 px subtle border, 0 radius, no shadow by default. Content is left-aligned with `$spacing-05` (16 px) padding. Tiles can be Clickable, Expandable, Selectable.
- No colored left-border accents. No rounded-corner cards with gradient backgrounds.

**The AI experimental tokens** introduce a subtle blue aura + border on AI-generated surfaces — the *only* place in Carbon where decorative gradient/shadow is sanctioned.

---

## ICONOGRAPHY

Carbon ships a large **SVG icon font / React package**: `@carbon/icons`. There are ~2,000 icons, available in four pixel-perfect sizes: **16, 20, 24, 32 px**. They share a consistent 2 px stroke weight at 32 px (scaling down linearly), hard corners, filled where meaning is conveyed by fill, outlined otherwise.

- **Never emoji. Never Unicode.** Carbon has no emoji policy — it is strictly excluded from product and marketing surfaces. Unicode glyphs are only used for `→` (link arrow), `—` (em dash separator), `•` (list bullet), `©` (copyright), and mathematical symbols.
- Icons are delivered as **inline SVG** via the React package; each icon is a React component that accepts `size`, `fill`, and `aria-label`. CDN-available via `https://unpkg.com/@carbon/icons/svg/{size}/{name}.svg`.
- This pack uses the **CDN-loaded Carbon SVG icons** in examples (see `ui_kits/carbon/`). A handful of the most common icons are pre-copied into `assets/icons/` for offline use.
- Logos: the **IBM 8-bar wordmark** and the **Carbon "C" cube** are the only brand marks. Both are black-on-transparent PNG/SVG; do not tint, rotate, or apply effects.

---

# Consuming `claude-design-carbon`

This repository is the canonical source of truth for Carbon-derived UI tokens and theme styling in downstream apps. Consumers should depend on this repo directly and import the supported package entrypoints. They should not copy token values, duplicate CSS variables, or recreate the Tailwind mapping locally.

## Recommended consumption model

Use package-style consumption with explicit exports.

Recommended options:

- Private registry package if you publish internal versions.
- Git dependency pinned to a tag or commit when you want repo-based distribution.
- Workspace or `file:` dependency if the consuming app and this repo live on the same machine or in the same larger workspace.

Submodule consumption is a fallback only. If you use a submodule, still consume it through this repo's `package.json` exports rather than deep relative imports into internal folders.

## Public API surface

Supported import paths:

- `claude-design-carbon`
- `claude-design-carbon/tokens`
- `claude-design-carbon/tokens/primitives/colors.json`
- `claude-design-carbon/tokens/primitives/typography.json`
- `claude-design-carbon/tokens/primitives/spacing.json`
- `claude-design-carbon/tokens/primitives/radius.json`
- `claude-design-carbon/tokens/primitives/motion.json`
- `claude-design-carbon/tokens/semantic/color.json`
- `claude-design-carbon/tokens/themes/white.json`
- `claude-design-carbon/tokens/themes/g100.json`
- `claude-design-carbon/styles.css`
- `claude-design-carbon/tailwind-preset`

What each export provides:

- `claude-design-carbon`
  Exports `primitives`, `semantic`, `themes`, `themeNames`, `tokens`, and `tailwindPreset`.
- `claude-design-carbon/tokens`
  Exports the same token objects without the Tailwind helper.
- `claude-design-carbon/tokens/*`
  Exports raw JSON source files for consumers that want file-level access.
- `claude-design-carbon/styles.css`
  Exports generated CSS variables, typography utility classes, and theme selectors for `white` and `g100`.
- `claude-design-carbon/tailwind-preset`
  Exports an optional Tailwind preset that maps utilities to the CSS variables from `styles.css`.

## Internal boundaries

Downstream apps should not import:

- `preview/*`
- `ui_kits/*`
- `build/scripts/*`
- `assets/*`
- `fonts/*`
- `colors_and_type.css` by repo-relative path

Those files exist for preview, maintenance, or local authoring. They are not a supported API surface.

## Install or reference this repo

Registry-style example:

```bash
pnpm add claude-design-carbon
```

Workspace or local path example:

```json
{
  "dependencies": {
    "claude-design-carbon": "file:../Claude-design-carbon"
  }
}
```

Git dependency example:

```json
{
  "dependencies": {
    "claude-design-carbon": "git+ssh://<git-host>/<org>/claude-design-carbon.git#<tag-or-commit>"
  }
}
```

Pin to a tag or commit so downstream apps opt into updates deliberately.

## Exact import examples

Runtime CSS and theme variables:

```ts
import 'claude-design-carbon/styles.css';
```

Build-time token access from the aggregate JS API:

```ts
import carbon from 'claude-design-carbon';

const primaryAction = carbon.themes.white.interactive.value;
const darkText = carbon.themes.g100.textPrimary.value;
const spacing05 = carbon.primitives.spacing.space['05'].value;
```

Token-only import:

```ts
import tokens from 'claude-design-carbon/tokens';

const fontSans = tokens.primitives.typography.family.sans.value;
const themeNames = tokens.themeNames;
```

Raw JSON import when your toolchain supports JSON modules:

```ts
import whiteTheme from 'claude-design-carbon/tokens/themes/white.json' with { type: 'json' };

const inverseBackground = whiteTheme.theme.color.backgroundInverse.value;
```

Theme scoping in the DOM:

```tsx
import 'claude-design-carbon/styles.css';

export function AppFrame() {
  return (
    <main data-carbon-theme="g100">
      <section className="cds-body-01">Dark themed content</section>
    </main>
  );
}
```

## Tailwind integration

The Tailwind preset is optional. It maps utilities to this package's CSS variables so the consuming app does not duplicate token values. You still need to import `claude-design-carbon/styles.css` somewhere in the app for the variables to exist at runtime.

Tailwind config example:

```ts
import carbonPreset from 'claude-design-carbon/tailwind-preset';

export default {
  presets: [carbonPreset],
};
```

Usage example:

```tsx
import 'claude-design-carbon/styles.css';

export function ResourceTile() {
  return (
    <article className="bg-cds-layer-02 text-cds-text-primary shadow-cds-border-subtle-01 p-cds-05">
      <h2 className="font-cds-sans text-cds-20">Services</h2>
      <p className="text-cds-text-secondary">Runtime values come from the design-system package.</p>
      <button className="bg-cds-interactive text-cds-text-on-color px-cds-05 py-cds-03 transition duration-cds-fast-02 ease-cds-productive">
        Primary action
      </button>
    </article>
  );
}
```

## `ui-ford-reference` integration guidance

Recommended approach for `ui-ford-reference`:

1. Add this repository as a dependency named `claude-design-carbon`.
2. Remove any locally duplicated Carbon token constants and theme variable files.
3. Import `claude-design-carbon/styles.css` once near the top of the app.
4. Replace local token references with imports from `claude-design-carbon` or `claude-design-carbon/tokens`.
5. If Tailwind is already in use, add `claude-design-carbon/tailwind-preset` instead of maintaining a local Carbon mapping.

Token import example for `ui-ford-reference`:

```ts
import carbon from 'claude-design-carbon';

export const resourcePanelTokens = {
  border: carbon.themes.white.borderSubtle01.value,
  surface: carbon.themes.white.layer02.value,
  heading: carbon.themes.white.textPrimary.value,
};
```

Global CSS import example for `ui-ford-reference`:

```ts
import 'claude-design-carbon/styles.css';
```

Optional Tailwind integration example for `ui-ford-reference`:

```ts
import carbonPreset from 'claude-design-carbon/tailwind-preset';

export default {
  presets: [carbonPreset],
};
```

Migration note for `ui-ford-reference` if it currently keeps local tokens:

- Replace local token objects with imports from `claude-design-carbon`.
- Replace local CSS variable declarations with `import 'claude-design-carbon/styles.css';`.
- Replace local Tailwind color and spacing copies with the preset or direct `var(--cds-*)` usage.
- Keep only app-specific composition in `ui-ford-reference`; keep all shared design values here.

## Update workflow

This is what "source of truth" means operationally:

1. Change tokens, theme mappings, or shared styling primitives in this repository.
2. Run this repo's build and validation commands.
3. Commit and tag or release the change from this repository.
4. Bump the dependency version or Git ref in the downstream app.
5. The downstream app receives the updated tokens, CSS, and Tailwind mapping through that dependency update.

Downstream apps should never patch copied token values after the fact. If a shared design value needs to change, change it here and flow the update through dependency management.

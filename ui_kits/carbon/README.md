# Carbon — UI Kit

A high-fidelity recreation of the Carbon v11 component vocabulary in React/JSX, rendered through inline Babel. Files:

- `index.html` — entry; loads React, the design tokens, and the three JSX scripts.
- `Primitives.jsx` — `CdsIcon`, `CdsButton`, `CdsTag`, `CdsTextInput`, `CdsNotification`.
- `Shell.jsx` — `UIShell` (fixed 48 px black header), `SideNav` (256 px left panel), `DataTable`, `Tile`, `Modal`, `Breadcrumb`.
- `App.jsx` — *IBM Cloud / Workloads* mock: page header, summary tiles, services data table, feature tile grid, "New resource" modal with form validation.

The app demonstrates Carbon's core patterns:
- Black UI-shell + white content area on Gray 10 background.
- 40/48 px component heights on an 8 px grid.
- Sharp corners everywhere (0 radius) except Tags (pill).
- Blue 60 as the single interactive accent.
- Inline notifications with 4 px colored left-bar + tinted background.
- Modal with stacked black/blue action buttons (full-height, left-aligned label).

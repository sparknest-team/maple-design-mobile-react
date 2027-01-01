# @maple-design/ui-react

## 1.0.0

### Major Changes

- [#29](https://github.com/sparknest-team/maple-design-mobile-react/pull/29) [`cc07263`](https://github.com/sparknest-team/maple-design-mobile-react/commit/cc0726379c734d45091c28a8d45d1b82c67f5a63) Thanks [@sparknest-team](https://github.com/sparknest-team)! - feat(ui): release Maple Design Mobile React 1.0.0 with unified `@sparknest/map-core` Map engine, 6 built-in locales, `Themes.firefly` & 16-option `Themes.fromSeed`, and full 4-library isomorphic API contracts (`0`-based `index`, `before*` async guards, `resolveUrl`, `Upload` `request`)

## 0.5.1

### Patch Changes

- [#27](https://github.com/sparknest-team/maple-design-mobile-react/pull/27) [`239bf2d`](https://github.com/sparknest-team/maple-design-mobile-react/commit/239bf2da17eefc249f216ab817a53982b89b8ace) Thanks [@sparknest-team](https://github.com/sparknest-team)! - docs(ui): add mainstream bundler on-demand configuration (Vite, Rsbuild, Rspack, Webpack 5, Rollup, Next.js) and platform compatibility / Webpack 4 integration guide

## 0.5.0

### Minor Changes

- [#25](https://github.com/sparknest-team/maple-design-mobile-react/pull/25) [`a059dd1`](https://github.com/sparknest-team/maple-design-mobile-react/commit/a059dd1a40dd68cb22330ad62191b91f33828af1) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade `@sparknest/*-react` to `^1.2.0`, remove legacy `--mp-color-*` pseudo-semantic CSS variable aliases in favor of canonical `--mp-sys-color-*` tokens, standardize component & internal CSS variables to zero-abbreviation and property-before-state suffix ordering, emit W3C DTCG `$description` comments in `system.less`, and reorganize documentation sidebar navigation into "Themes and Foundations" and "Utilities and Atomic CSS".

## 0.4.2

### Patch Changes

- [#22](https://github.com/sparknest-team/maple-design-mobile-react/pull/22) [`f3bd754`](https://github.com/sparknest-team/maple-design-mobile-react/commit/f3bd7544598478139d111af0f68be7f22f953deb) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align popup field editors, AutoComplete/SelectMenu presentation, readPretty classes, DateWheel styles, on-demand CSS bundles, and 11-scenario practice demos with Vue upstream and `@sparknest/*-react` 1.1.2.

- [#24](https://github.com/sparknest-team/maple-design-mobile-react/pull/24) [`2e512e3`](https://github.com/sparknest-team/maple-design-mobile-react/commit/2e512e3f56968661240d5eee79d1b99e5adb2230) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align temporal picker presentations, synced upstream component styles, touch-emulator core entry, alignment & AI tooling documentation, MCP server & snapshot tooling, and upgrade `@sparknest/*-react` to `^1.1.4`.

## 0.4.1

### Patch Changes

- [#20](https://github.com/sparknest-team/maple-design-mobile-react/pull/20) [`6f2822a`](https://github.com/sparknest-team/maple-design-mobile-react/commit/6f2822a681143d4b35b7c1e3fa9af5d41ab00983) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Pre-reserve root scrollbar padding before applying overflow hidden to prevent scroll position jumps.

## 0.4.0

### Minor Changes

- [#12](https://github.com/sparknest-team/maple-design-mobile-react/pull/12) [`b8c8ef2`](https://github.com/sparknest-team/maple-design-mobile-react/commit/b8c8ef2d419adffb39a0cc8bd93771bb8fc92b3e) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade CSS tokens to W3C DTCG 2025.10 with OKLCH `Themes.fromSeed()`, retire bare RGB channel tokens, and refactor multi-axis components (`Button`, `Alert`, `NoticeBar`, `Tag`, `Badge`, `Message`, `Switch`, `Section`, `Progress`, `ProgressGroup`, `InputFeedback`) to explicit prefixed BEM modifiers and orthogonal internal custom property registers.

- [#14](https://github.com/sparknest-team/maple-design-mobile-react/pull/14) [`fee75fd`](https://github.com/sparknest-team/maple-design-mobile-react/commit/fee75fde21cc69263fde9f6b495e352341c1efab) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Enforce strict zero-abbreviation CSS variable naming across all component tokens and internal registers (`-background-color`, `-border-radius`, `-padding-horizontal`/`-padding-vertical`, property-suffix ordering, full-word internal registers) and bump `@sparknest/*` tooling dependencies to `^1.1.0`.

## 0.3.1

### Patch Changes

- [#9](https://github.com/sparknest-team/maple-design-mobile-react/pull/9) [`3e5870e`](https://github.com/sparknest-team/maple-design-mobile-react/commit/3e5870e3fc268e4806cb562b2b3942fddd76adb2) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Document npm installation in README and verify automated OIDC trusted publishing.

## 0.3.0

### Minor Changes

- [#6](https://github.com/sparknest-team/maple-design-mobile-react/pull/6) [`9d6e4a0`](https://github.com/sparknest-team/maple-design-mobile-react/commit/9d6e4a08f32a60ff0d8fc58214adb6e904fd9d6e) Thanks [@sparknest-team](https://github.com/sparknest-team)! - **Breaking Change:** Remove legacy boolean `error` prop and `'error'` validation status across form and field components in favor of semantic `status="danger"`, and establish 1:1 style syncing from `maple-design-mobile` via `pnpm sync:styles`.

### Patch Changes

- [#7](https://github.com/sparknest-team/maple-design-mobile-react/pull/7) [`d3e0746`](https://github.com/sparknest-team/maple-design-mobile-react/commit/d3e074624bab744ea3c4ca0de42e85cadb24d95b) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Fix docs navigation drawer, search index items, and exclude style topic pages from additional component examples.

## 0.2.0

### Minor Changes

- [#3](https://github.com/sparknest-team/maple-design-mobile-react/pull/3) [`d1d7f89`](https://github.com/sparknest-team/maple-design-mobile-react/commit/d1d7f8924235fac5db4f7166a49d8d2d337f28aa) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Unify `shape` geometry props, Naive UI-style dual-border-overlay collapsing across `Button` / `ButtonGroup` / `SplitButton` / `InputGroup` / `FieldDecorator` / `VerificationCode` / `Tabs` / `Collapse` / `Table` / `Cell` / `NumberKeyboard`, add `variant="outline"` to `Radio` and `Checkbox`, retire legacy brand skin presets, align `InputGroup` inheritance, and isolate popup draft form status.

### Patch Changes

- [#1](https://github.com/sparknest-team/maple-design-mobile-react/pull/1) [`7fdef2f`](https://github.com/sparknest-team/maple-design-mobile-react/commit/7fdef2f8112efa7e9d3382446ddfc67b3f961895) Thanks [@sparknest-team](https://github.com/sparknest-team)! - DateRange and TimeRange display each endpoint label above its value in endpoint mode. In the paired time view, captions show both draft times. Focusing or operating a wheel sets the endpoint used by Now. DateRangePicker and TimeRangePicker examples are available from their field documentation pages.

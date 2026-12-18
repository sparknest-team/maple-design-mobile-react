# @maple-design/ui-react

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

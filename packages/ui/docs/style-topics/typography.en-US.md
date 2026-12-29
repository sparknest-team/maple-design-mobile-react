Desktop Cedar ships a dedicated typography utility pack (alignment, type scale recipes, size, family, weight, and line-height with prefix `c-`). Mobile Maple **does not** duplicate that fixed bundle: mobile typography is governed by components and `--mp-sys-font-size-*` / `--mp-font-size-*` tokens, paired with [Atomic CSS](/en-US/guide/style/atomic-css/) UnoCSS / Tailwind presets (`mp-text-xs` … `mp-text-lg`, `mp-font-semibold`, `mp-truncate`) when atomic classes are needed.

Shared semantic text-color utilities remain in the built-in Utilities stylesheet: `mp-content-primary`, `mp-content-secondary`, `mp-content-tertiary`, `mp-content-decorative`, and `mp-content-disabled` (mapped to `--mp-sys-color-content-*`).

### Typography token reference

| Category | Variable | Default |
| --- | --- | --- |
| Font family | `--mp-sys-font-family` | `initial` (inherits host font stack) |
| Font size | `--mp-sys-font-size-xs / sm / md / lg / xl` | `12px / 13px / 14px / 16px / 18px` |
| Font weight | `--mp-sys-font-weight-regular / medium / semibold` | `400 / 500 / 600` |

### Related guides

- [Utilities Overview](/en-US/guide/style/utilities/)
- [Atomic CSS](/en-US/guide/style/atomic-css/)
- [Design Tokens and CSS Variables](/en-US/guide/design-tokens/)

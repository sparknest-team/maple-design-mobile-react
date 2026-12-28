## API

Import `Link` from `@maple-design/ui-react/link` and its stylesheet from `@maple-design/ui-react/link/style`.

### Link Props

While `disabled` or `loading` is `true`, `Link` suppresses navigation and `onClick`, leaves the `Tab` order (`tabIndex={-1}`), and strips active `href`, `target`, and `rel` attributes until re-enabled.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `href` | Destination URL. | `string` | - |
| `target` | Browsing context target forwarded to the native `<a>` element. | `AnchorHTMLAttributes<HTMLAnchorElement>["target"]` | - |
| `rel` | Relationship attribute forwarded to the native `<a>` element. | `string` | - |
| `download` | Download attribute forwarded to the native `<a>` element. | `AnchorHTMLAttributes<HTMLAnchorElement>["download"]` | - |
| `size` | Link font and icon size. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `status` | Semantic status color. | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `"default"` |
| `underline` | Underline display mode. | `"always" \| "hover" \| "none"` | `"none"` |
| `hoverable` | Adds a hover background highlight when `true`. | `boolean` | `false` |
| `loading` | Displays a leading spinner and blocks activation. | `boolean` | `false` |
| `disabled` | Disables the link and blocks activation. | `boolean` | `false` |

### Link Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `boolean \| ReactNode` | Pass `true` for the built-in link glyph or a custom decorative `ReactNode`. |
| `children` | `ReactNode` | Link label or inner content. |

### Link Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLAnchorElement>) => void` | Fired when an enabled, non-loading link is activated. |

### Link Methods

`ref` (`LinkInstance`) forwards to the native `HTMLAnchorElement`.

## Types

```ts
import {
  linkUnderlines,
  Link,
  type LinkInstance,
  type LinkProps,
  type LinkSize,
  type LinkUnderline,
} from '@maple-design/ui-react'
```

```ts
export type LinkUnderline = (typeof linkUnderlines)[number]
export type LinkSize = ComponentSize
export type LinkInstance = HTMLAnchorElement
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-link-background-color-active` | `var(--mp-sys-color-fill-default)` | `background-color` |
| `--mp-link-background-color-hover` | `var(--mp-sys-color-fill-subtle)` | `background-color` |
| `--mp-link-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-link-danger-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-link-default-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-link-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-link-color-focus` | `currentColor` | Component styling |
| `--mp-link-focus-offset` | `2px` | Component styling |
| `--mp-link-focus-opacity` | `0.8` | Component styling |
| `--mp-link-focus-width` | `2px` | Component styling |
| `--mp-link-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-link-icon-size` | `1em` | `font-size` |
| `--mp-link-info-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-link-line-height` | `1.5` | `line-height` |
| `--mp-link-margin-icon-right` | `0.25em` | `margin-inline-end` |
| `--mp-link-padding-horizontal` | `0.25em` | `padding` |
| `--mp-link-padding-vertical` | `1px` | `padding` |
| `--mp-link-primary-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-link-secondary-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-link-icon-size` | `var(--mp-link-icon-size)` | `font-size` |
| `--mp-link-size-lg-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-link-size-md-font-size` | `var(--mp-link-font-size)` | `font-size` |
| `--mp-link-size-sm-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-link-size-xl-font-size` | `var(--mp-sys-font-size-xl)` | `font-size` |
| `--mp-link-size-xs-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-link-spin-duration` | `1s` | `animation` |
| `--mp-link-success-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-link-tertiary-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-link-text-color` | `var(--mp-link-primary-color)` | `color` |
| `--mp-link-text-color-active` | `var(--mp-link-text-color)` | `color` |
| `--mp-link-text-color-default` | `var(--mp-link-default-color)` | `color` |
| `--mp-link-text-color-disabled` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-error` | `var(--mp-link-danger-color)` | `color` |
| `--mp-link-text-color-error-active` | `var(--mp-link-text-color-error)` | `color` |
| `--mp-link-text-color-error-disabled` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-error-hover` | `var(--mp-link-text-color-error)` | `color` |
| `--mp-link-text-color-error-loading` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-hover` | `var(--mp-link-text-color)` | `color` |
| `--mp-link-text-color-info` | `var(--mp-link-info-color)` | `color` |
| `--mp-link-text-color-loading` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-primary` | `var(--mp-link-primary-color)` | `color` |
| `--mp-link-text-color-secondary` | `var(--mp-link-secondary-color)` | `color` |
| `--mp-link-text-color-success` | `var(--mp-link-success-color)` | `color` |
| `--mp-link-text-color-success-active` | `var(--mp-link-text-color-success)` | `color` |
| `--mp-link-text-color-success-disabled` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-success-hover` | `var(--mp-link-text-color-success)` | `color` |
| `--mp-link-text-color-success-loading` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-tertiary` | `var(--mp-link-tertiary-color)` | `color` |
| `--mp-link-text-color-warning` | `var(--mp-link-warning-color)` | `color` |
| `--mp-link-text-color-warning-active` | `var(--mp-link-text-color-warning)` | `color` |
| `--mp-link-text-color-warning-disabled` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-warning-hover` | `var(--mp-link-text-color-warning)` | `color` |
| `--mp-link-text-color-warning-loading` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-transition-duration` | `0.15s` | `transition` |
| `--mp-link-warning-color` | `var(--mp-sys-color-content-warning)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-link-border-radius: var(--mp-sys-radius-md);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Custom styling

Customize colors, icons and focus appearance through `--mp-link-*` CSS variables.

Text colors match Button text variants: default uses content-primary; secondary/tertiary use content-secondary; colored statuses use their semantic content colors; disabled/loading use content-disabled. Both brands inherit these in light/dark modes.

Size variables: `--mp-link-size-xs-font-size`, `--mp-link-size-sm-font-size`, `--mp-link-size-md-font-size`, `--mp-link-size-lg-font-size`, `--mp-link-size-xl-font-size`. Defaults 12/13/14/16/18px. md references `--mp-link-font-size`; icons/loading icons use 1em.

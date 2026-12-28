## API

Import `TabBar` (with `TabBar.Item`), named export `TabBarItem`, and types `TabBarProps`, `TabBarItemProps`, `TabBarBeforeChange`, `TabBarVariant`, `TabBarInstance`, `TabBarItemInstance` from `@maple-design/ui-react/tab-bar` (also exported from the package root). Load `@maple-design/ui-react/tab-bar/style` when using on-demand styles.

### TabBar Props

`TabBar`'s `ref` (typed as `TabBarInstance`) points to the root `HTMLDivElement`. When `fab` is supplied, an even item count centers the floating action button while an odd count places it at the reading-direction end.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled active item key (`name` or zero-based index). | `string \| number` | `undefined` |
| `defaultValue` | Initial active item key in uncontrolled mode. | `string \| number` | `0` |
| `variant` | Visual bar variant. | `'standard' \| 'pill'` | `'standard'` |
| `fixed` | Fixes the bar at the bottom of the viewport. | `boolean` | `false` |
| `placeholder` | Reserves the bar's measured height in document flow when `fixed` is enabled. | `boolean` | `false` |
| `safeArea` | Adds bottom safe-area inset padding. | `boolean` | `false` |
| `border` | Shows the top border separator line. | `boolean` | `false` |
| `zIndex` | Custom `z-index` stacking order. | `number \| string` | - |
| `activeColor` | Overrides selected item icon and label color. | `string` | - |
| `inactiveColor` | Overrides unselected item icon and label color. | `string` | - |
| `loading` | Shows pending feedback and disables tab switching while active. | `boolean` | `false` |
| `beforeChange` | Guard function or array of guards receiving the target `active` key; switching proceeds only when all results are truthy, and a newer request supersedes an earlier in-flight request. | `TabBarBeforeChange \| readonly TabBarBeforeChange[]` | `undefined` |
| `fabProps` | `Button` props forwarded to the floating action button. | `ButtonProps` | - |

### TabBar Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `TabBar.Item` (or `TabBarItem`) buttons. |
| `fab` | `ReactNode` | Floating action button content node. |

### TabBar Events

When a switch is accepted, `onValueChange` runs first, followed by `onChange`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(active: string \| number) => void` | First callback invoked with the accepted active item key. |
| `onChange` | `(active: string \| number) => void` | Invoked after `onValueChange` when the active item changes. |
| `onGuardError` | `(error: unknown, target: string \| number) => void` | Reports errors thrown or rejected by `beforeChange` for the current request. |
| `onFabClick` | `() => void` | Fired when the floating action button is clicked. |

### TabBarItem Props

`TabBar.Item` (`TabBarItem`) exposes selection state via `aria-pressed`, and its `ref` (typed as `TabBarItemInstance`) points to the underlying `HTMLButtonElement`. String and numeric `name` values have distinct identities.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Explicit item key; defaults to its zero-based position when omitted. | `string \| number` | - |
| `label` | Visible text label (replaced by `children` when provided). | `string` | - |
| `icon` | Registered built-in icon name. | `string` | - |
| `badge` | Pass `true` for a dot indicator or a `BadgeProps` object for a configured badge. | `boolean \| BadgeProps` | `false` |
| `disabled` | Disables activating this item. | `boolean` | `false` |

### TabBarItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { active: boolean }) => ReactNode)` | Custom item label node or render function of `{ active }`; overrides `label`. |
| `renderIcon` | `ReactNode \| ((scope: { active: boolean }) => ReactNode)` | Custom icon node or render function of `{ active }`; overrides `icon`. |

### TabBarItem Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(value: string \| number) => void` | Fired with the item's `name` or zero-based index on click (including clicking the already active item). |

## Types

```ts
import {
  TabBarItem,
  TabBar,
  type TabBarBeforeChange,
  type TabBarInstance,
  type TabBarItemInstance,
  type TabBarItemProps,
  type TabBarProps,
  type TabBarVariant,
} from '@maple-design/ui-react'
```

```ts
export type TabBarVariant = "standard" | "pill"
export type TabBarBeforeChange = (active: Name) => unknown
export type TabBarInstance = HTMLDivElement
export type TabBarItemInstance = HTMLButtonElement
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

When `z-index` is omitted, the component consumes `--mp-tab-bar-z-index`. An explicit number or CSS string takes precedence. The default visual stacking level is `1`.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-tab-bar-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-tab-bar-border-color` | `var(--mp-sys-color-border-default)` | `border-top` |
| `--mp-tab-bar-fab-border-radius` | `50%` | `border-radius` |
| `--mp-tab-bar-fab-offset` | `4px` | `inset-inline-end`, `margin-inline-end` |
| `--mp-tab-bar-height` | `50px` | `height`, `inset-inline-end`, `margin-inline-end`, `margin-inline-start`, `width` |
| `--mp-tab-bar-item-background-color-active` | `transparent` | `background-color` |
| `--mp-tab-bar-item-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-tab-bar-item-color-focus` | `currentColor` | Component styling |
| `--mp-tab-bar-item-focus-offset` | `-2px` | Component styling |
| `--mp-tab-bar-item-focus-width` | `2px` | Component styling |
| `--mp-tab-bar-item-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-tab-bar-item-icon-margin-bottom` | `5px` | `margin-top` |
| `--mp-tab-bar-item-icon-size` | `22px` | `font-size` |
| `--mp-tab-bar-item-inactive-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tab-bar-item-line-height` | `1` | `line-height` |
| `--mp-tab-bar-item-variant-background-color-active` | `color-mix(in srgb, var(--mp-sys-color-action-primary) 14%, var(--mp-tab-bar-background-color))` | `background-color` |
| `--mp-tab-bar-item-variant-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-tab-bar-item-variant-icon-container-border-radius` | `100px` | `border-radius` |
| `--mp-tab-bar-item-variant-icon-container-height` | `30px` | `height` |
| `--mp-tab-bar-item-variant-icon-container-max-width` | `58px` | `max-width` |
| `--mp-tab-bar-variant-height` | `66px` | `height` |
| `--mp-tab-bar-z-index` | `1` | Component styling |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-tab-bar-background-color: var(--mp-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

## TabBar API

Import `TabBar` (with `TabBar.Item`), named export `TabBarItem`, and types `TabBarProps`, `TabBarItemProps`, `TabBarBeforeChange`, `TabBarVariant`, `TabBarInstance`, `TabBarItemInstance` from `@maple-design/ui-react/tab-bar` (also exported from the package root). Load `@maple-design/ui-react/tab-bar/style` when using on-demand styles.

### TabBar Props

`TabBar`'s `ref` (typed as `TabBarInstance`) points to the root `HTMLDivElement`. When `fab` is supplied, an even item count centers the floating action button while an odd count places it at the reading-direction end.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| number` | `undefined` | Controlled active item key (`name` or zero-based index). |
| `defaultValue` | `string \| number` | `0` | Initial active item key in uncontrolled mode. |
| `variant` | `'standard' \| 'pill'` | `'standard'` | Visual bar variant. |
| `fixed` | `boolean` | `false` | Fixes the bar at the bottom of the viewport. |
| `placeholder` | `boolean` | `false` | Reserves the bar's measured height in document flow when `fixed` is enabled. |
| `safeArea` | `boolean` | `false` | Adds bottom safe-area inset padding. |
| `border` | `boolean` | `false` | Shows the top border separator line. |
| `zIndex` | `number \| string` | - | Custom `z-index` stacking order. |
| `activeColor` | `string` | - | Overrides selected item icon and label color. |
| `inactiveColor` | `string` | - | Overrides unselected item icon and label color. |
| `loading` | `boolean` | `false` | Shows pending feedback and disables tab switching while active. |
| `beforeChange` | `TabBarBeforeChange \| readonly TabBarBeforeChange[]` | `undefined` | Guard function or array of guards receiving the target `active` key; switching proceeds only when all results are truthy, and a newer request supersedes an earlier in-flight request. |
| `fabProps` | `ButtonProps` | - | `Button` props forwarded to the floating action button. |

### TabBar Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `TabBar.Item` (or `TabBarItem`) buttons. |
| `fab` | `ReactNode` | Floating action button content node. |

### TabBar Event Callbacks

When a switch is accepted, `onValueChange` runs first, followed by `onChange`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(active: string \| number) => void` | First callback invoked with the accepted active item key. |
| `onChange` | `(active: string \| number) => void` | Invoked after `onValueChange` when the active item changes. |
| `onGuardError` | `(error: unknown, target: string \| number) => void` | Reports errors thrown or rejected by `beforeChange` for the current request. |
| `onFabClick` | `() => void` | Fired when the floating action button is clicked. |

### TabBar.Item Props

`TabBar.Item` (`TabBarItem`) exposes selection state via `aria-pressed`, and its `ref` (typed as `TabBarItemInstance`) points to the underlying `HTMLButtonElement`. String and numeric `name` values have distinct identities.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string \| number` | - | Explicit item key; defaults to its zero-based position when omitted. |
| `label` | `string` | - | Visible text label (replaced by `children` when provided). |
| `icon` | `string` | - | Registered built-in icon name. |
| `badge` | `boolean \| BadgeProps` | `false` | Pass `true` for a dot indicator or a `BadgeProps` object for a configured badge. |
| `disabled` | `boolean` | `false` | Disables activating this item. |

### TabBar.Item Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { active: boolean }) => ReactNode)` | Custom item label node or render function of `{ active }`; overrides `label`. |
| `renderIcon` | `ReactNode \| ((scope: { active: boolean }) => ReactNode)` | Custom icon node or render function of `{ active }`; overrides `icon`. |

### TabBar.Item Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(value: string \| number) => void` | Fired with the item's `name` or zero-based index on click (including clicking the already active item). |

### CSS Variables

| Variable | Description |
| --- | --- |
| `--mp-tab-bar-height` | Bar height in the `standard` variant. |
| `--mp-tab-bar-variant-height` | Bar height in the `pill` variant. |
| `--mp-tab-bar-z-index` | Default stacking order. |
| `--mp-tab-bar-background-color` | Bar surface background color. |
| `--mp-tab-bar-border-color` | Upper border separator color. |
| `--mp-tab-bar-item-active-color` | Active item label and icon color. |
| `--mp-tab-bar-item-inactive-color` | Inactive item label and icon color. |
| `--mp-tab-bar-item-variant-active-background-color` | Active pill highlight background color. |
| `--mp-tab-bar-item-font-size` | Item label font size. |
| `--mp-tab-bar-item-icon-size` | Item icon size. |
| `--mp-tab-bar-item-focus-color` | Focus ring outline color. |

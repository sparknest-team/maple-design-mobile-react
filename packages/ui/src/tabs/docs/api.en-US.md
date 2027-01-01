## API

Import `Tabs`, `TabPane`, `TabNav`, `TabsNavs`, `TabItem`, `TabsItems` and their types from `@maple-design/ui-react/tabs`. The stylesheet is `@maple-design/ui-react/tabs/style`.

### Tabs Props

A disabled native `fieldset` prevents tab activation and editing and discards any touch swipe that finishes while disabled. When `swipeable` is enabled, a horizontal swipe completed by the initiating touch contact selects the next enabled tab in that direction. `Tabs`'s `ref` (typed as `TabsInstance`) points to the root `HTMLDivElement`.

For unsaved-draft prompts, async permission checks, or confirmation dialogs before leaving the active tab, use the pre-switch guard `beforeChange(name, previousName)` separately from pure post-switch `onChange` notifications: without `beforeChange`, switching stays completely synchronous; when `beforeChange` returns a `Promise`, the root `.mp-tabs` sets `aria-busy="true"`, ignores duplicate requests targeting the same pending tab, lets a newer target supersede an older pending request, and cancels pending requests on controlled `value` / `beforeChange` changes or unmount. Returning `false` or rejecting aborts the switch without updating uncontrolled state or firing `onChange`, keeping analytics accurate.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled active tab `name`. | `string \| number` | `undefined` |
| `defaultValue` | Initial active tab `name` in uncontrolled mode. | `string \| number` | - |
| `variant` | Visual tab bar style variant. | `'line' \| 'card' \| 'outline' \| 'plain' \| 'capsule' \| 'enclosed'` | `'line'` |
| `size` | Tab size scale. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `orientation` | Tab list orientation. | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `indicatorPosition` | Places the active indicator on the normal or opposite edge. | `'normal' \| 'reverse'` | `'normal'` |
| `justify` | Stretches tabs evenly across the available bar width. | `boolean` | `false` |
| `activationMode` | Keyboard focus behavior: `'automatic'` selects a tab when focus reaches it (callers may cancel default key handling). | `'manual' \| 'automatic'` | `'automatic'` |
| `trigger` | Pointer gesture used to activate tabs. | `'click' \| 'hover'` | `'click'` |
| `tabListAriaLabel` | Accessible label for the `role="tablist"` element. | `string` | - |
| `scrollPosition` | Alignment target or numeric pixel offset when scrolling the active tab into view. | `'start' \| 'end' \| 'center' \| 'auto' \| number` | `'auto'` |
| `scrollButtons` | Controls overflow scroll buttons on the navigation bar. | `boolean \| 'auto'` | `'auto'` |
| `editable` | Enables tab closing and editing controls (the owner updates its list in response to callbacks). | `boolean` | `false` |
| `showAddButton` | Displays the add-tab button in the navigation bar. | `boolean` | `false` |
| `autoSwitch` | Selects the last enabled tab automatically after handling an `onAdd` action. | `boolean` | `false` |
| `lazyLoad` | Defers mounting inactive panels until first selected. | `boolean` | `false` |
| `destroyOnHide` | Unmounts panel content whenever a tab becomes inactive. | `boolean` | `false` |
| `hideContent` | Hides the panel container when using `Tabs` purely for navigation. | `boolean` | `false` |
| `animation` | Enables panel slide transitions. | `boolean` | `false` |
| `swipeable` | Enables horizontal touch swipe navigation across panels. | `boolean` | `false` |
| `flush` | Removes default panel content padding (can be overridden per panel). | `boolean` | `false` |
| `beforeChange` | Sync or async guard run before switching tabs with `(name, previousName)`; sets `aria-busy="true"` and deduplicates same-target clicks while pending, and aborts switching (suppressing `onChange`) when returning `false` or rejecting. | `(name: TabsName, previousName: TabsName \| undefined) => boolean \| void \| Promise<boolean \| void>` | - |
| `tabClass` | Class name applied to every tab button. | `string` | - |
| `tabStyle` | Inline style applied to every tab button. | `CSSProperties` | - |
| `itemClass` | Class name applied to every tab panel. | `string` | - |
| `itemStyle` | Inline style applied to every tab panel. | `CSSProperties` | - |
| `itemWrapperClass` | Class name applied to the outer panel wrapper. | `string` | - |
| `itemWrapperStyle` | Inline style applied to the outer panel wrapper. | `CSSProperties` | - |

### Tabs Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `TabPane` elements, or split `TabsNavs` and `TabsItems` containers. |

### Tabs Events

Activating a tab invokes `onChange` with the proposed tab name before `onChange`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(name: string \| number) => void` | Invoked when the active tab changes. |
| `onTabClick` | `(name: string \| number, event: Event) => void` | Invoked with the tab name and native event when a tab is clicked. |
| `onAdd` | `(event: Event) => void` | Invoked when the add-tab button is activated. |
| `onDelete` | `(name: string \| number, event: Event) => void` | Invoked when closing or deleting a tab in `editable` mode. |

### TabPane / TabNav / TabItem Props

`TabPane` declares a tab and its panel together; in split layouts, pair `TabNav` and `TabItem` using matching `name` values. Their `ref` props each forward their root `HTMLDivElement`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Required key matching the tab to its panel. | `string \| number` | - |
| `disabled` | Disables activating the tab (`TabPane` and `TabNav`). | `boolean` | `false` |
| `closable` | Controls whether the close button appears in `editable` mode (`TabPane` and `TabNav`). | `boolean` | - |
| `itemVertical` | Stacks the tab icon and label vertically (`TabPane` and `TabNav`). | `boolean` | `false` |
| `lazyLoad` | Overrides `Tabs`'s `lazyLoad` setting for this panel (`TabPane` and `TabItem`). | `boolean` | - |
| `destroyOnHide` | Overrides `Tabs`'s `destroyOnHide` setting for this panel (`TabPane` and `TabItem`). | `boolean` | - |
| `flush` | Overrides `Tabs`'s `flush` setting for this panel (`TabPane` and `TabItem`). | `boolean` | - |

### TabPane / TabNav / TabItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Tab label content (`TabPane` and `TabNav`). |
| `icon` | `ReactNode` | Leading tab icon node (`TabPane` and `TabNav`). |
| `children` | `ReactNode` | Panel body content on `TabPane` / `TabItem`, or fallback label content on `TabNav`. |

### TabsNavs / TabsItems Slots

`TabsNavs` and `TabsItems` group `TabNav` and `TabItem` elements in split layouts (`TabsItems`'s `ref` forwards its root `HTMLDivElement`).

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `TabNav` children inside `TabsNavs`, or `TabItem` children inside `TabsItems`. |
| `prefix` | `ReactNode` | Leading slot rendered before tabs in `TabsNavs`. |
| `suffix` | `ReactNode` | Trailing slot rendered after tabs in `TabsNavs`. |
| `addIcon` | `ReactNode` | Custom icon for the add-tab button in `TabsNavs`. |

### TabsNavs Methods

`TabsNavs`'s `ref` exposes `TabsNavsInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `resize` | `() => void` | Remeasures navigation geometry and updates the active indicator and scroll buttons. |

## Types

```ts
import {
  TabNav,
  TabItem,
  TabPane,
  TabsItems,
  TabsNavs,
  Tabs,
  type TabItemInstance,
  type TabItemProps,
  type TabItemSlots,
  type TabNavInstance,
  type TabNavProps,
  type TabNavSlots,
  type TabPaneInstance,
  type TabPaneProps,
  type TabPaneSlots,
  type TabsEmits,
  type TabsInstance,
  type TabsItemsInstance,
  type TabsItemsProps,
  type TabsItemsSlots,
  type TabsName,
  type TabsNavsExpose,
  type TabsNavsInstance,
  type TabsNavsProps,
  type TabsNavsSlots,
  type TabsProps,
  type TabsSlots,
  type TabsVariant,
} from '@maple-design/ui-react'
```

```ts
export type TabsName = string | number
export type TabsVariant = "line" | "card" | "outline" | "plain" | "capsule" | "enclosed"
export type TabPaneSlots = TabNavSlots
export type TabItemSlots = TabsSlots
export type TabsItemsSlots = TabsSlots
export type TabsInstance = HTMLDivElement
export type TabNavInstance = HTMLDivElement
export type TabPaneInstance = HTMLDivElement
export type TabItemInstance = HTMLDivElement
export type TabsItemsInstance = HTMLDivElement
export type TabsNavsInstance = TabsNavsExpose
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-tabs-active-font-weight` | `var(--mp-sys-font-weight-semibold)` | `font-weight` |
| `--mp-tabs-active-shadow` | `none` | `box-shadow` |
| `--mp-tabs-animation-duration` | `var(--mp-sys-motion-duration-standard)` | `animation` |
| `--mp-tabs-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-tabs-border-color` | `var(--mp-sys-color-border-default)` | `background`, `border-color` |
| `--mp-tabs-border-width` | `var(--mp-sys-border-width)` | `border`, `bottom`, `height`, `margin-inline-start` |
| `--mp-tabs-capsule-border-radius` | `var(--mp-sys-radius-lg)` | `border-radius` |
| `--mp-tabs-content-padding` | `var(--mp-sys-space-5)` | `padding-block`, `padding-inline-start` |
| `--mp-tabs-control-height` | `var(--mp-sys-control-height-xs)` | `min-height`, `min-width` |
| `--mp-tabs-focus-offset` | `-3px` | Component styling |
| `--mp-tabs-focus-width` | `2px` | Component styling |
| `--mp-tabs-group-padding` | `var(--mp-sys-space-2)` | `padding` |
| `--mp-tabs-header-padding` | `var(--mp-sys-space-4)` | `padding-inline` |
| `--mp-tabs-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-tabs-icon-gap` | `var(--mp-sys-space-3)` | `gap` |
| `--mp-tabs-indicator-border-radius` | `1px` | `border-radius` |
| `--mp-tabs-indicator-size` | `2px` | `height`, `width` |
| `--mp-tabs-muted-background-color` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-tabs-nav-gap` | `var(--mp-sys-space-2)` | `gap` |
| `--mp-tabs-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-tabs-size-lg-tab-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-tabs-size-lg-tab-height` | `var(--mp-sys-control-height-lg)` | `min-height` |
| `--mp-tabs-size-lg-tab-padding` | `10px var(--mp-sys-space-7)` | `padding` |
| `--mp-tabs-size-md-tab-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-tabs-size-md-tab-height` | `var(--mp-sys-control-height-md)` | `min-height` |
| `--mp-tabs-size-md-tab-padding` | `var(--mp-sys-space-4) var(--mp-sys-space-6)` | `padding` |
| `--mp-tabs-size-sm-tab-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-tabs-size-sm-tab-height` | `var(--mp-sys-control-height-sm)` | `min-height` |
| `--mp-tabs-size-sm-tab-padding` | `var(--mp-sys-space-3) var(--mp-sys-space-5)` | `padding` |
| `--mp-tabs-size-xl-tab-font-size` | `var(--mp-sys-font-size-xl)` | `font-size` |
| `--mp-tabs-size-xl-tab-height` | `var(--mp-sys-control-height-xl)` | `min-height` |
| `--mp-tabs-size-xl-tab-padding` | `var(--mp-sys-space-5) var(--mp-sys-space-8)` | `padding` |
| `--mp-tabs-size-xs-tab-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-tabs-size-xs-tab-height` | `var(--mp-sys-control-height-xs)` | `min-height` |
| `--mp-tabs-size-xs-tab-padding` | `var(--mp-sys-space-2) var(--mp-sys-space-4)` | `padding` |
| `--mp-tabs-tab-gap` | `var(--mp-sys-space-2)` | `gap`, `margin-inline-start` |
| `--mp-tabs-title-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tabs-title-text-color-active` | `var(--mp-sys-color-content-accent)` | `background`, `border-bottom-color`, `color` |
| `--mp-tabs-title-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-tabs-touch-target` | `var(--mp-sys-control-touch-target)` | `min-height`, `min-width` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-tabs-background-color: var(--mp-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

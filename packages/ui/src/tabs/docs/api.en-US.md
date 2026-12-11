## Tabs API

Import `Tabs`, `TabPane`, `TabNav`, `TabsNavs`, `TabItem`, `TabsItems` and their types from `@maple-design/ui-react/tabs`. The stylesheet is `@maple-design/ui-react/tabs/style`.

### Tabs Props

A disabled native `fieldset` prevents tab activation and editing and discards any touch swipe that finishes while disabled. When `swipeable` is enabled, a horizontal swipe completed by the initiating touch contact selects the next enabled tab in that direction. `Tabs`'s `ref` (typed as `TabsInstance`) points to the root `HTMLDivElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| number` | `undefined` | Controlled active tab `name`. |
| `defaultValue` | `string \| number` | - | Initial active tab `name` in uncontrolled mode. |
| `variant` | `'line' \| 'card' \| 'outline' \| 'plain' \| 'capsule' \| 'enclosed'` | `'line'` | Visual tab bar style variant. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Tab size scale. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Tab list orientation. |
| `indicatorPosition` | `'normal' \| 'reverse'` | `'normal'` | Places the active indicator on the normal or opposite edge. |
| `justify` | `boolean` | `false` | Stretches tabs evenly across the available bar width. |
| `activationMode` | `'manual' \| 'automatic'` | `'automatic'` | Keyboard focus behavior: `'automatic'` selects a tab when focus reaches it (callers may cancel default key handling). |
| `trigger` | `'click' \| 'hover'` | `'click'` | Pointer gesture used to activate tabs. |
| `tabListAriaLabel` | `string` | - | Accessible label for the `role="tablist"` element. |
| `scrollPosition` | `'start' \| 'end' \| 'center' \| 'auto' \| number` | `'auto'` | Alignment target or numeric pixel offset when scrolling the active tab into view. |
| `scrollButtons` | `boolean \| 'auto'` | `'auto'` | Controls overflow scroll buttons on the navigation bar. |
| `editable` | `boolean` | `false` | Enables tab closing and editing controls (the owner updates its list in response to callbacks). |
| `showAddButton` | `boolean` | `false` | Displays the add-tab button in the navigation bar. |
| `autoSwitch` | `boolean` | `false` | Selects the last enabled tab automatically after handling an `onAdd` action. |
| `lazyLoad` | `boolean` | `false` | Defers mounting inactive panels until first selected. |
| `destroyOnHide` | `boolean` | `false` | Unmounts panel content whenever a tab becomes inactive. |
| `hideContent` | `boolean` | `false` | Hides the panel container when using `Tabs` purely for navigation. |
| `animation` | `boolean` | `false` | Enables panel slide transitions. |
| `swipeable` | `boolean` | `false` | Enables horizontal touch swipe navigation across panels. |
| `tabClass` | `string` | - | Class name applied to every tab button. |
| `tabStyle` | `CSSProperties` | - | Inline style applied to every tab button. |
| `itemClass` | `string` | - | Class name applied to every tab panel. |
| `itemStyle` | `CSSProperties` | - | Inline style applied to every tab panel. |
| `itemWrapperClass` | `string` | - | Class name applied to the outer panel wrapper. |
| `itemWrapperStyle` | `CSSProperties` | - | Inline style applied to the outer panel wrapper. |

### Tabs Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `TabPane` elements, or split `TabsNavs` and `TabsItems` containers. |

### Tabs Event Callbacks

Activating a tab invokes `onValueChange` with the proposed tab name before `onChange`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(name: string \| number) => void` | First callback invoked with the proposed active tab name. |
| `onChange` | `(name: string \| number) => void` | Invoked after `onValueChange` when the active tab changes. |
| `onTabClick` | `(name: string \| number, event: Event) => void` | Invoked with the tab name and native event when a tab is clicked. |
| `onAdd` | `(event: Event) => void` | Invoked when the add-tab button is activated. |
| `onDelete` | `(name: string \| number, event: Event) => void` | Invoked when closing or deleting a tab in `editable` mode. |

### TabPane, TabNav and TabItem Props

`TabPane` declares a tab and its panel together; in split layouts, pair `TabNav` and `TabItem` using matching `name` values. Their `ref` props each forward their root `HTMLDivElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string \| number` | - | Required key matching the tab to its panel. |
| `disabled` | `boolean` | `false` | Disables activating the tab (`TabPane` and `TabNav`). |
| `closable` | `boolean` | - | Controls whether the close button appears in `editable` mode (`TabPane` and `TabNav`). |
| `itemVertical` | `boolean` | `false` | Stacks the tab icon and label vertically (`TabPane` and `TabNav`). |
| `lazyLoad` | `boolean` | - | Overrides `Tabs`'s `lazyLoad` setting for this panel (`TabPane` and `TabItem`). |
| `destroyOnHide` | `boolean` | - | Overrides `Tabs`'s `destroyOnHide` setting for this panel (`TabPane` and `TabItem`). |

### TabPane, TabNav and TabItem Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Tab label content (`TabPane` and `TabNav`). |
| `icon` | `ReactNode` | Leading tab icon node (`TabPane` and `TabNav`). |
| `children` | `ReactNode` | Panel body content on `TabPane` / `TabItem`, or fallback label content on `TabNav`. |

### TabsNavs and TabsItems Render Props

`TabsNavs` and `TabsItems` group `TabNav` and `TabItem` elements in split layouts (`TabsItems`'s `ref` forwards its root `HTMLDivElement`).

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `TabNav` children inside `TabsNavs`, or `TabItem` children inside `TabsItems`. |
| `prefix` | `ReactNode` | Leading slot rendered before tabs in `TabsNavs`. |
| `suffix` | `ReactNode` | Trailing slot rendered after tabs in `TabsNavs`. |
| `addIcon` | `ReactNode` | Custom icon for the add-tab button in `TabsNavs`. |

### TabsNavs Instance Methods

`TabsNavs`'s `ref` exposes `TabsNavsInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `resize` | `() => void` | Remeasures navigation geometry and updates the active indicator and scroll buttons. |

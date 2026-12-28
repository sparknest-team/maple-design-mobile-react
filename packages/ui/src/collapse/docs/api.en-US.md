## API

Import `Collapse` and `CollapseItem` (or `Collapse.Item`) from `@maple-design/ui-react/collapse`, and its stylesheet from `@maple-design/ui-react/collapse/style`.

### Collapse Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled list of expanded item `name` identifiers. | `(string \| number)[]` | - |
| `defaultValue` | Initial list of expanded item `name` identifiers in uncontrolled mode. | `(string \| number)[]` | `[]` |
| `accordion` | Allows at most one panel to remain expanded at a time. | `boolean` | `false` |
| `showExpandIcon` | Controls whether expand icons are shown (can be overridden per item). | `boolean` | `true` |
| `expandIconPosition` | Placement of the expand icon relative to the header title. | `"left" \| "right"` | `"left"` |
| `bordered` | Renders an outer border around the collapse container. | `boolean` | `true` |
| `divider` | Renders dividers between collapse items. | `boolean` | `true` |
| `offset` | Adds vertical offset spacing around expanded items. | `boolean` | `false` |
| `destroyOnHide` | Unmounts panel content after the collapse exit transition finishes (can be overridden per item). | `boolean` | `false` |
| `flush` | Removes panel content padding while preserving header insets (can be overridden per item). | `boolean` | `false` |

### Collapse Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: "left" \| "right" }) => ReactNode` | Group-level custom expand icon renderer; overridden by an item's own `expandIcon`. |
| `children` | `ReactNode` | `Collapse.Item` children. |

### Collapse Events

On each toggle, `onValueChange` runs first with the proposed list of expanded names, followed immediately by `onChange` with the same proposal and its triggering event.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(names: (string \| number)[]) => void` | Fired with the proposed array of expanded panel names. |
| `onChange` | `(names: (string \| number)[], event: Event) => void` | Fired with the proposed array of expanded panel names and the originating `Event`. |

### Collapse Methods

Access `CollapseInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `toggleAll` | `(options: { expand: boolean \| "inverse"; skipDisabled?: boolean }) => void` | Expands (`true`), collapses (`false`), or inverts (`"inverse"`) all registered panels using the current configuration; `skipDisabled` preserves the state of disabled panels. No-op when `accordion` is `true`. |

### CollapseItem Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Unique identifier for the panel item (required). | `string \| number` | - |
| `headingLevel` | Wraps the item header in a semantic heading level (`<h1>`–`<h6>`). | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - |
| `region` | Exposes the collapsible body as a named ARIA `region` landmark. | `boolean` | `true` |
| `disabled` | Disables toggling from the item header. | `boolean` | `false` |
| `showExpandIcon` | Shows or hides the expand icon on this item. | `boolean` | `true` |
| `destroyOnHide` | Unmounts this item's body content once its collapse transition finishes. | `boolean` | `false` |
| `flush` | Overrides `Collapse`'s `flush` setting for this item's body content padding. | `boolean` | - |

### CollapseItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Header title content. |
| `extra` | `ReactNode` | Trailing header content for actions independent of the title toggle. |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: "left" \| "right" }) => ReactNode` | Per-item custom expand icon renderer taking precedence over the group `expandIcon`. |
| `children` | `ReactNode` | Collapsible body content of the panel. |

### CollapseItem Methods

`ref` (`CollapseItemInstance`) forwards to the item's root native `HTMLDivElement`.

## Types

```ts
import {
  CollapseItem,
  Collapse,
  type CollapseActiveNames,
  type CollapseExpandIconPosition,
  type CollapseExpandIconSlotProps,
  type CollapseInstance,
  type CollapseItemInstance,
  type CollapseItemProps,
  type CollapseItemSlots,
  type CollapseName,
  type CollapseProps,
  type CollapseSlots,
  type CollapseToggleAllOptions,
} from '@maple-design/ui-react'
```

```ts
export type CollapseName = string | number
export type CollapseActiveNames = CollapseName[]
export type CollapseExpandIconPosition = "left" | "right"
export type CollapseItemInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-collapse-border-color` | `var(--mp-sys-surface-card-border-color)` | `border` |
| `--mp-collapse-border-radius` | `var(--mp-sys-surface-card-border-radius)` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--mp-collapse-border-width` | `var(--mp-sys-surface-card-border-width)` | `border`, `margin-top` |
| `--mp-collapse-box-shadow` | `var(--mp-sys-surface-card-shadow)` | `box-shadow` |
| `--mp-collapse-content-background-color` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-collapse-content-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-collapse-content-padding-vertical` | `10px` | `padding` |
| `--mp-collapse-content-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-collapse-content-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-collapse-expand-icon` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-collapse-expand-icon-active-transform` | `rotate(-180deg)` | `transform` |
| `--mp-collapse-expand-icon-right-active-transform` | `rotate(-180deg)` | `transform` |
| `--mp-collapse-expand-icon-right-transform` | `rotate(0deg)` | `transform` |
| `--mp-collapse-expand-icon-size` | `16px` | `font-size` |
| `--mp-collapse-expand-icon-spacing-text` | `8px` | `gap` |
| `--mp-collapse-expand-icon-transform` | `rotate(0deg)` | `transform` |
| `--mp-collapse-color-focus` | `currentColor` | Component styling |
| `--mp-collapse-focus-offset` | `-2px` | Component styling |
| `--mp-collapse-focus-width` | `2px` | Component styling |
| `--mp-collapse-item-border-color` | `var(--mp-sys-color-border-default)` | `border-bottom` |
| `--mp-collapse-item-border-width` | `1px` | `border-bottom` |
| `--mp-collapse-item-margin-top` | `16px` | `margin-top` |
| `--mp-collapse-line-height` | `1.5` | `line-height` |
| `--mp-collapse-motion-duration` | `0.25s` | `transition` |
| `--mp-collapse-motion-easing` | `ease` | `transition` |
| `--mp-collapse-title-background-color` | `var(--mp-sys-color-surface-default)` | `background`, `background-color` |
| `--mp-collapse-title-background-color-active` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-collapse-title-background-color-disabled` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-collapse-title-font-size` | `var(--mp-font-size-lg)` | `font-size` |
| `--mp-collapse-title-font-weight-active` | `500` | `font-weight` |
| `--mp-collapse-title-line-height` | `24px` | `line-height` |
| `--mp-collapse-title-padding-horizontal` | `16px` | `padding` |
| `--mp-collapse-title-padding-vertical` | `10px` | `padding` |
| `--mp-collapse-title-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-collapse-title-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-collapse-border-color: var(--mp-sys-surface-card-border-color);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Colors

Collapse public color variables use system semantics consistently in Maple/Cedar:

| Variable | Default semantic value |
| --- | --- |
| `--mp-collapse-border-color` | `--mp-sys-color-border-default` |
| `--mp-collapse-title-background-color` | `--mp-sys-color-surface-default` |
| `--mp-collapse-title-background-color-active` | `--mp-sys-color-surface-default` |
| `--mp-collapse-title-background-color-disabled` | `--mp-sys-color-surface-default` |
| `--mp-collapse-title-text-color` | `--mp-sys-color-content-primary` |
| `--mp-collapse-title-text-color-disabled` | `--mp-sys-color-content-disabled` |
| `--mp-collapse-content-text-color` | `--mp-sys-color-content-primary` |
| `--mp-collapse-content-text-color-disabled` | `--mp-sys-color-content-disabled` |
| `--mp-collapse-content-background-color` | `--mp-sys-color-surface-muted` |
| `--mp-collapse-expand-icon` | `var(--mp-sys-color-content-secondary)` |
| `--mp-collapse-item-border-color` | `--mp-sys-color-border-default` |

#### Reduced motion

Built-in CSS transitions follow `prefers-reduced-motion: reduce`. Removing transitions does not change final visibility, selected/expanded state or event semantics. Applications control custom animations inside slots.

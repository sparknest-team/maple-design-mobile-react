## API

Import `Menu`, `MenuOption`, `MenuProps` and `MenuInstance` from `@maple-design/ui-react/menu`. The stylesheet is `@maple-design/ui-react/menu/style`.

### Menu Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `options` | Array of item (`type: 'item'`), group (`type: 'group'`) or divider (`type: 'divider'`) records. | `MenuOptionData[]` | `[]` |
| `fieldNames` | Maps `label`, `value`, `children` and `disabled` to custom application keys. | `MenuFieldNames` | - |
| `modelValue` | Controlled selected value. | `MenuValue` | `undefined` |
| `defaultValue` | Initial selected value in uncontrolled mode. | `MenuValue` | `undefined` |
| `size` | Menu size scale. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `submenuTrigger` | Trigger gesture used to open nested submenus. | `'click' \| 'hover'` | `'click'` |
| `hideOnSelect` | Closes the menu automatically when an option is selected. If a selection callback closes and reopens the menu, the new opening remains visible. | `boolean` | `true` |
| `disabled` | Disables opening and menu interaction. | `boolean` | `false` |
| `trigger` | Trigger events such as click, hover or `'context-menu'`. | `TriggerEvent \| readonly TriggerEvent[]` | `'click'` |
| `open` | Controlled popup visibility. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `unmountOnClose` | Unmounts the menu panel DOM after closing. | `boolean` | `false` |
| `placement` | Popup placement relative to the reference element. | `MenuPlacement` | `'bottom'` |
| `reference` | External anchor element or CSS selector. | `HTMLElement \| SVGElement \| string` | `undefined` |
| `strategy` | CSS positioning strategy for the popup panel. | `'absolute' \| 'fixed'` | `'absolute'` |
| `popupContainer` | Mount container for the popup; pass `false` to render inline. | `string \| HTMLElement \| false` | - |
| `popupClass` | Additional class names applied to the popup container. | `PopupClassValue` | - |
| `offsetX` | Horizontal positioning offset. | `number \| string` | `0` |
| `offsetY` | Vertical positioning offset. | `number \| string` | `0` |
| `popupMaxHeight` | Constrains the maximum panel height; the panel scrolls when constrained. | `boolean \| number` | `true` |
| `autoFitPopupWidth` | Matches the popup width to the reference element width. | `boolean` | `false` |
| `mouseEnterDelay` | Hover open delay in milliseconds. | `number` | `100` |
| `mouseLeaveDelay` | Hover close delay in milliseconds. | `number` | `100` |
| `closeOnClickReference` | Closes an open menu when clicking the reference element again. | `boolean` | `false` |
| `cover` | Overlays the popup panel over the reference element. | `boolean` | `false` |
| `alignPoint` | Aligns the popup to the pointer coordinates. | `boolean` | `false` |
| `elevation` | Elevation level for the menu panel, or `false` to disable elevation shadow. | `number \| boolean` | `true` |

### Menu Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Single child element used as the menu trigger. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer; spread the bindings from `scope.bindReference()` onto the rendered trigger element. |
| `optionLabel` | `(context: MenuRenderContext) => ReactNode` | Customizes option labels from `{ option, active, level }`. |
| `optionIcon` | `(context: MenuRenderContext) => ReactNode` | Customizes leading option icons from `{ option, active, level }`. |
| `optionExtra` | `(context: MenuRenderContext) => ReactNode` | Customizes trailing option extras from `{ option, active, level }`. |
| `content` | `ReactNode` | Custom menu body content (for example declarative `MenuOption` items). |
| `footer` | `ReactNode` | Custom menu footer content. |
| `empty` | `ReactNode` | Placeholder content shown when there are no visible options. |

### Menu Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onModelValueChange` | `(value: MenuValue) => void` | Fired when the selected value updates, before `onSelect` runs. |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: MouseEvent<HTMLElement>) => void` | Fired after the model update when an option is selected. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the menu requests to open or close. |
| `onOpen` | `() => void` | Fired when the enter transition starts. |
| `onOpened` | `() => void` | Fired when the enter transition completes. |
| `onClose` | `() => void` | Fired when the exit transition starts. |
| `onClosed` | `() => void` | Fired when the exit transition completes. |
| `onKeyEscape` | `() => void` | Fired when Escape is handled by the open menu. |

### Menu Methods

`ref` exposes `MenuInstance`. In addition to the methods below, a saved instance exposes readonly `computedOpen` (whether the menu is currently open), `panel` (`HTMLDivElement | null`) and `menu` (`TriggerInstance | null`).

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Opens the menu. |
| `close` | `() => void` | Closes the menu. |
| `resize` | `() => void` | Recomputes the popup position and layout. |
| `focusReference` | `() => void` | Returns focus to the reference element. |
| `setReference` | `(reference?: TriggerReference) => void` | Dynamically updates the external reference element. |

### MenuOption Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Identity value of the standalone menu option. | `MenuValue` | `undefined` |
| `disabled` | Disables selecting or activating the option. | `boolean` | `false` |
| `highlight` | Highlights the option regardless of the menu model value. | `boolean` | `false` |
| `ripple` | Enables the press ripple effect. | `boolean` | `true` |
| `option` | Backing option record passed to `onSelect`. | `MenuOptionData` | `undefined` |
| `childrenTrigger` | Marks the option as a submenu trigger item. | `boolean` | `false` |
| `uninjectContext` | Detaches the option from an ancestor `Menu` context when `true`. | `boolean` | `false` |

### MenuOption Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | Primary option content; takes precedence over `label`. |
| `label` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | Option label content. |
| `icon` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | Leading option icon. |
| `suffix` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | Trailing suffix content. |

### MenuOption Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Fired when the option button is clicked; call `event.preventDefault()` to veto `Menu` selection. |

### MenuOption Methods

`ref` exposes `MenuOptionInstance` (extending the underlying button with readonly `root`, `isFocusing` and `optionSelected`).

| Method | Signature | Description |
| --- | --- | --- |
| `handleClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Programmatically runs the option button click handler. |
| `handleSelect` | `(event: MouseEvent<HTMLButtonElement>) => void` | Programmatically runs the option selection handler. |

## Types

```ts
import {
  MenuOption,
  Menu,
  type MenuContent,
  type MenuFieldNames,
  type MenuInstance,
  type MenuOptionData,
  type MenuOptionInstance,
  type MenuOptionLabel,
  type MenuOptionLabelRender,
  type MenuOptionProps,
  type MenuOptionSlots,
  type MenuPlacement,
  type MenuProps,
  type MenuReference,
  type MenuRenderContext,
  type MenuSize,
  type MenuSlots,
  type MenuStrategy,
  type MenuSubmenuTrigger,
  type MenuValue,
} from '@maple-design/ui-react'
```

```ts
export type MenuPlacement = TriggerPlacement
export type MenuReference = TriggerReference
export type MenuSize = ComponentSize
export type MenuStrategy = NonNullable<TriggerProps["strategy"]>
export type MenuSubmenuTrigger = "click" | "hover"
export type MenuValue = string | number | boolean | object | undefined
export type MenuOptionLabelRender = (context:MenuRenderContext) => ReactNode
export type MenuContent = ReactNode | MenuOptionLabelRender
export type MenuOptionLabel = MenuContent
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-menu-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-menu-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-menu-border-color` | `var(--mp-sys-color-fill-default)` | `background-color`, `border`, `border-top` |
| `--mp-menu-border-radius` | `var(--mp-sys-popup-border-radius)` | `border-radius` |
| `--mp-menu-border-width` | `var(--mp-sys-popup-border-width)` | `border` |
| `--mp-menu-box-shadow` | `var(--mp-sys-popup-shadow)` | `box-shadow` |
| `--mp-menu-group-title-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-menu-group-title-height` | `20px` | `line-height` |
| `--mp-menu-group-title-padding` | `4px 12px` | `padding` |
| `--mp-menu-group-title-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-menu-max-height` | `278px` | `max-height` |
| `--mp-menu-option-arrow-icon-size` | `18px` | `font-size` |
| `--mp-menu-option-arrow-padding` | `0 6px 0 8px` | `padding` |
| `--mp-menu-option-background-color-disabled` | `transparent` | `background` |
| `--mp-menu-option-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-menu-option-background-color-selected-hover` | `var(--mp-menu-option-background-color-selected)` | `background-color` |
| `--mp-menu-option-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-menu-option-icon-margin-right` | `8px` | `margin-inline-end` |
| `--mp-menu-option-lg-font-size` | `var(--mp-font-size-lg)` | `font-size` |
| `--mp-menu-option-lg-height` | `46px` | `height` |
| `--mp-menu-option-md-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-menu-option-md-height` | `38px` | `height` |
| `--mp-menu-option-padding` | `0 12px` | `padding` |
| `--mp-menu-option-background-color-selected` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-menu-option-text-color-selected` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-menu-option-sm-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-menu-option-sm-height` | `30px` | `height` |
| `--mp-menu-option-suffix-margin-left` | `16px` | `margin-inline-start` |
| `--mp-menu-option-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-menu-option-xl-font-size` | `var(--mp-font-size-lg)` | `font-size` |
| `--mp-menu-option-xl-height` | `54px` | `height` |
| `--mp-menu-option-xs-font-size` | `var(--mp-font-size-xs)` | `font-size` |
| `--mp-menu-option-xs-height` | `24px` | `height` |
| `--mp-menu-padding` | `4px 0` | `margin`, `padding` |
| `--mp-menu-padding-vertical` | `4px` | `margin-top` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-menu-background-color: var(--mp-sys-color-surface-overlay);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Option state colors

Use `--mp-menu-option-background-color-selected` for selected rows and `--mp-menu-option-background-color-selected-hover` for their hover background. Disabled colors take precedence over selected, hover and focus styles.

### Group styles

Use `--mp-menu-group-title-height` for group-title line height and the component’s group-title padding variables for spacing. The first group has no extra group gap.

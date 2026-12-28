## API

Import `NavMenu`, `NavMenuItem`, `NavMenuProps` and `NavMenuInstance` from `@maple-design/ui-react/nav-menu`. The stylesheet is `@maple-design/ui-react/nav-menu/style`.

### NavMenu Props

The active business entry (`activeItem`), each entry's selected option value and its panel open state are independent. Switching entries reuses the shared backdrop; server-rendered inline panels also share a single backdrop before hydration.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `activeItem` | Controlled key of the active `NavMenu.Item` entry. | `NavMenuKey \| null` | `undefined` |
| `defaultActiveItem` | Initial active entry key in uncontrolled mode. | `NavMenuKey \| null` | `null` |
| `mode` | Bar layout orientation. | `'horizontal'` | `'horizontal'` |
| `size` | Navigation bar size scale. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `disabled` | Disables all entries in the navigation bar. | `boolean` | `false` |
| `popupContainer` | Default mount target for item panels; pass `false` to render inline. | `string \| HTMLElement \| false` | - |
| `popupClass` | Additional class name applied to dropdown panels. | `string` | - |
| `overlay` | Renders a shared backdrop behind open panels. | `boolean` | `true` |
| `overlayClosable` | Requests closing open panels in the group when clicking the backdrop. | `boolean` | `true` |
| `lockScroll` | Locks background scrolling while a panel is open. | `boolean` | `true` |
| `escToClose` | Requests closing open panels in the group when pressing Escape. | `boolean` | `true` |
| `zIndex` | Custom stacking order for the shared backdrop and panels. | `number` | - |

### NavMenu Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `NavMenu.Item` (or `NavMenuItem`) entries rendered inside the bar. |

### NavMenu Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onActiveItemChange` | `(key: NavMenuKey \| null) => void` | Fired when the active business entry changes. |

### NavMenu Methods

| Method | Signature | Description |
| --- | --- | --- |
| `close` | `() => void` | Closes all open entry panels in the group. |
| `resize` | `() => void` | Recomputes bar bounds and updates panel positioning. |
| `setActiveItem` | `(key: NavMenuKey \| null) => void` | Programmatically sets the active business entry. |

### NavMenuItem Props

The first open entry supplies the mount target for the group. Backdrop clicks and Escape request closing all open panels in that group.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Unique identifier matching `NavMenu`'s `activeItem`. | `NavMenuKey` | - |
| `value` | Controlled selected option key inside this entry. | `NavMenuKey \| null` | `undefined` |
| `defaultValue` | Initial selected option key in uncontrolled mode. | `NavMenuKey \| null` | `null` |
| `options` | Option, group or divider records rendered in the panel. | `NavMenuOption[]` | `[]` |
| `fieldNames` | Maps `key`, `label`, `children` and `disabled` to custom record fields. | `NavMenuFieldNames` | - |
| `highlight` | Highlights the entry trigger button visually. | `boolean` | `undefined` |
| `disabled` | Disables this entry; inherits `NavMenu`'s `disabled` when omitted. | `boolean` | `undefined` |
| `open` | Controlled visibility of this entry's dropdown panel. | `boolean` | `undefined` |
| `defaultOpen` | Initial panel visibility in uncontrolled mode. | `boolean` | `false` |
| `hideOnSelect` | Closes the panel automatically after selecting an option. | `boolean` | `true` |
| `unmountOnClose` | Unmounts panel content when closed. | `boolean` | `false` |
| `popupLayout` | Panel layout mode (`'full-width'` or `'full'` viewport height below the bar). | `'full-width' \| 'full'` | `'full-width'` |
| `optionsMode` | Layout direction of options inside the panel. | `'vertical' \| 'horizontal'` | `'vertical'` |
| `popupContainer` | Overrides the mount container for this entry's panel. | `string \| HTMLElement \| false` | - |
| `popupClass` | Additional class name for this entry's panel. | `string` | - |
| `popupStyle` | Inline styles applied to this entry's panel. | `CSSProperties` | - |

### NavMenuItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `label` | `ReactNode \| ((context: NavMenuRenderContext) => ReactNode)` | Entry button label content. |
| `children` | `ReactNode \| ((scope: NavMenuItemSlotProps) => ReactNode)` | Custom trigger content or render function receiving `{ value, selectedOption, active, open, select, close }`. |
| `renderLabel` | `(scope: NavMenuItemSlotProps) => ReactNode` | Customizes the entry button label from the item slot context. |
| `renderIcon` | `(scope: NavMenuItemSlotProps) => ReactNode` | Customizes the trailing indicator icon from the item slot context. |
| `renderContent` | `(scope: NavMenuItemSlotProps) => ReactNode` | Renders custom panel content; use `scope.select` and `scope.close` to commit and dismiss. |
| `renderOptionLabel` | `(scope: NavMenuRenderContext) => ReactNode` | Customizes option labels from `{ option, active, expanded, level }`. |
| `renderOptionIcon` | `(scope: NavMenuRenderContext) => ReactNode` | Customizes leading option icons from `{ option, active, expanded, level }`. |
| `renderOptionExtra` | `(scope: NavMenuRenderContext) => ReactNode` | Customizes trailing option extras from `{ option, active, expanded, level }`. |

### NavMenuItem Events

Selecting an option invokes `onValueChange`, then `onChange`, and finally `onSelect`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: NavMenuKey \| null) => void` | First callback fired with the proposed selected key. |
| `onChange` | `(value: NavMenuKey \| null) => void` | Fired with the proposed selected key after `onValueChange` and before `onSelect`. |
| `onSelect` | `(value: NavMenuKey \| null, option?: NavMenuOption, event?: Event) => void` | Fired when an option is selected, receiving its key, original option record when present and activation event. |
| `onOpenChange` | `(open: boolean) => void` | Fired when panel visibility requests an update. |

### NavMenuItem Methods

| Method | Signature | Description |
| --- | --- | --- |
| `select` | `(key: NavMenuKey \| null, event?: Event) => void` | Programmatically selects an option key on this entry. |
| `close` | `() => void` | Closes this entry's panel. |
| `setOpen` | `(open: boolean) => void` | Opens or closes this entry's panel. |

## Types

```ts
import {
  NavMenu,
  NavMenuItem,
  type NavMenuContent,
  type NavMenuExpose,
  type NavMenuFieldNames,
  type NavMenuInstance,
  type NavMenuItemExpose,
  type NavMenuItemInstance,
  type NavMenuItemProps,
  type NavMenuItemSlotProps,
  type NavMenuKey,
  type NavMenuMode,
  type NavMenuOption,
  type NavMenuPopupLayout,
  type NavMenuProps,
  type NavMenuRenderContext,
} from '@maple-design/ui-react'
```

`NavMenuKey` is `string | number`. `NavMenuOption` accepts `key`, `label`, `icon`, `extra`, `children`, `disabled`, `show`, and `props`, with `type` set to `'item' | 'group' | 'divider'`; `label`, `icon`, and `extra` each accept a `ReactNode` or a `(context: NavMenuRenderContext) => ReactNode` render function. Numeric `0` and empty strings (`""`) are valid keys; missing or duplicate keys on `'item'` entries throw an error. `disabled` is inherited by descendants, and hidden items (`show: false`) along with their subtrees are omitted. All types are exported from `@maple-design/ui-react`.

## Reading direction and keyboard interaction

`NavMenu` inherits the nearest native `dir` (or `LocaleProvider` direction), supporting runtime changes and local overrides. Across the navigation bar, `ArrowLeft` / `ArrowRight` moves focus in reading direction, while `Home` / `End` focuses the first or last enabled entry; `ArrowDown` opens the option panel, and `Escape` closes it and restores focus to the trigger button. Inside the option panel, horizontal arrow keys adapt to reading direction while `ArrowUp` / `ArrowDown` preserves vertical order. Portal-mounted panels inherit the trigger's direction, and changing direction does not clear active filters or selections.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-nav-menu-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-nav-menu-arrow-size` | `6px` | `height`, `width` |
| `--mp-nav-menu-background-color` | `var(--mp-sys-color-surface-overlay)` | `background` |
| `--mp-nav-menu-border-color` | `var(--mp-sys-color-border-default)` | `border-top` |
| `--mp-nav-menu-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-nav-menu-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-nav-menu-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-nav-menu-gap` | `8px` | `gap` |
| `--mp-nav-menu-height` | `48px` | `inset`, `min-height` |
| `--mp-nav-menu-padding` | `12px 16px` | `padding` |
| `--mp-nav-menu-panel-padding` | `12px` | `padding`, `padding-bottom` |
| `--mp-nav-menu-size-lg-height` | `56px` | `inset`, `min-height` |
| `--mp-nav-menu-size-sm-height` | `40px` | `inset`, `min-height` |
| `--mp-nav-menu-size-xl-height` | `64px` | `inset`, `min-height` |
| `--mp-nav-menu-size-xs-height` | `32px` | `inset`, `min-height` |
| `--mp-nav-menu-transition-duration` | `200ms` | `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-nav-menu-color-active: var(--mp-sys-color-action-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

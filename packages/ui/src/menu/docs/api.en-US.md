## Menu API

Import `Menu`, `MenuOption`, `MenuProps` and `MenuInstance` from `@maple-design/ui-react/menu`. The stylesheet is `@maple-design/ui-react/menu/style`.

### Menu Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `MenuOptionData[]` | `[]` | Array of item (`type: 'item'`), group (`type: 'group'`) or divider (`type: 'divider'`) records. |
| `fieldNames` | `MenuFieldNames` | - | Maps `label`, `value`, `children` and `disabled` to custom application keys. |
| `modelValue` | `MenuValue` | `undefined` | Controlled selected value. |
| `defaultValue` | `MenuValue` | `undefined` | Initial selected value in uncontrolled mode. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Menu size scale. |
| `submenuTrigger` | `'click' \| 'hover'` | `'click'` | Trigger gesture used to open nested submenus. |
| `hideOnSelect` | `boolean` | `true` | Closes the menu automatically when an option is selected. If a selection callback closes and reopens the menu, the new opening remains visible. |
| `disabled` | `boolean` | `false` | Disables opening and menu interaction. |
| `trigger` | `TriggerEvent \| readonly TriggerEvent[]` | `'click'` | Trigger events such as click, hover or `'context-menu'`. |
| `open` | `boolean` | `undefined` | Controlled popup visibility. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `unmountOnClose` | `boolean` | `false` | Unmounts the menu panel DOM after closing. |
| `placement` | `MenuPlacement` | `'bottom'` | Popup placement relative to the reference element. |
| `reference` | `HTMLElement \| SVGElement \| string` | `undefined` | External anchor element or CSS selector. |
| `strategy` | `'absolute' \| 'fixed'` | `'absolute'` | CSS positioning strategy for the popup panel. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount container for the popup; pass `false` to render inline. |
| `popupClass` | `PopupClassValue` | - | Additional class names applied to the popup container. |
| `offsetX` | `number \| string` | `0` | Horizontal positioning offset. |
| `offsetY` | `number \| string` | `0` | Vertical positioning offset. |
| `popupMaxHeight` | `boolean \| number` | `true` | Constrains the maximum panel height; the panel scrolls when constrained. |
| `autoFitPopupWidth` | `boolean` | `false` | Matches the popup width to the reference element width. |
| `mouseEnterDelay` | `number` | `100` | Hover open delay in milliseconds. |
| `mouseLeaveDelay` | `number` | `100` | Hover close delay in milliseconds. |
| `closeOnClickReference` | `boolean` | `false` | Closes an open menu when clicking the reference element again. |
| `cover` | `boolean` | `false` | Overlays the popup panel over the reference element. |
| `alignPoint` | `boolean` | `false` | Aligns the popup to the pointer coordinates. |
| `elevation` | `number \| boolean` | `true` | Elevation level for the menu panel, or `false` to disable elevation shadow. |

### Menu Render Props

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

### Menu Event Callbacks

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

### Menu Instance Methods

`ref` exposes `MenuInstance`. In addition to the methods below, a saved instance exposes readonly `computedOpen` (whether the menu is currently open), `panel` (`HTMLDivElement | null`) and `menu` (`TriggerInstance | null`).

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Opens the menu. |
| `close` | `() => void` | Closes the menu. |
| `resize` | `() => void` | Recomputes the popup position and layout. |
| `focusReference` | `() => void` | Returns focus to the reference element. |
| `setReference` | `(reference?: TriggerReference) => void` | Dynamically updates the external reference element. |

### MenuOption Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `MenuValue` | `undefined` | Identity value of the standalone menu option. |
| `disabled` | `boolean` | `false` | Disables selecting or activating the option. |
| `highlight` | `boolean` | `false` | Highlights the option regardless of the menu model value. |
| `ripple` | `boolean` | `true` | Enables the press ripple effect. |
| `option` | `MenuOptionData` | `undefined` | Backing option record passed to `onSelect`. |
| `childrenTrigger` | `boolean` | `false` | Marks the option as a submenu trigger item. |
| `uninjectContext` | `boolean` | `false` | Detaches the option from an ancestor `Menu` context when `true`. |

### MenuOption Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | Primary option content; takes precedence over `label`. |
| `label` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | Option label content. |
| `icon` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | Leading option icon. |
| `suffix` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | Trailing suffix content. |

### MenuOption Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Fired when the option button is clicked; call `event.preventDefault()` to veto `Menu` selection. |

### MenuOption Instance Methods

`ref` exposes `MenuOptionInstance` (extending the underlying button with readonly `root`, `isFocusing` and `optionSelected`).

| Method | Signature | Description |
| --- | --- | --- |
| `handleClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Programmatically runs the option button click handler. |
| `handleSelect` | `(event: MouseEvent<HTMLButtonElement>) => void` | Programmatically runs the option selection handler. |

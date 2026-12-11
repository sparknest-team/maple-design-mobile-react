## NavMenu API

Import `NavMenu`, `NavMenuItem`, `NavMenuProps` and `NavMenuInstance` from `@maple-design/ui-react/nav-menu`. The stylesheet is `@maple-design/ui-react/nav-menu/style`.

### NavMenu Props

The active business entry (`activeItem`), each entry's selected option value and its panel open state are independent. Switching entries reuses the shared backdrop; server-rendered inline panels also share a single backdrop before hydration.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activeItem` | `NavMenuKey \| null` | `undefined` | Controlled key of the active `NavMenu.Item` entry. |
| `defaultActiveItem` | `NavMenuKey \| null` | `null` | Initial active entry key in uncontrolled mode. |
| `mode` | `'horizontal'` | `'horizontal'` | Bar layout orientation. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Navigation bar size scale. |
| `disabled` | `boolean` | `false` | Disables all entries in the navigation bar. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Default mount target for item panels; pass `false` to render inline. |
| `popupClass` | `string` | - | Additional class name applied to dropdown panels. |
| `overlay` | `boolean` | `true` | Renders a shared backdrop behind open panels. |
| `overlayClosable` | `boolean` | `true` | Requests closing open panels in the group when clicking the backdrop. |
| `lockScroll` | `boolean` | `true` | Locks background scrolling while a panel is open. |
| `escToClose` | `boolean` | `true` | Requests closing open panels in the group when pressing Escape. |
| `zIndex` | `number` | - | Custom stacking order for the shared backdrop and panels. |

### NavMenu Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `NavMenu.Item` (or `NavMenuItem`) entries rendered inside the bar. |

### NavMenu Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onActiveItemChange` | `(key: NavMenuKey \| null) => void` | Fired when the active business entry changes. |

### NavMenu Instance Methods

| Method | Signature | Description |
| --- | --- | --- |
| `close` | `() => void` | Closes all open entry panels in the group. |
| `resize` | `() => void` | Recomputes bar bounds and updates panel positioning. |
| `setActiveItem` | `(key: NavMenuKey \| null) => void` | Programmatically sets the active business entry. |

### NavMenuItem Props

The first open entry supplies the mount target for the group. Backdrop clicks and Escape request closing all open panels in that group.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `NavMenuKey` | - | Unique identifier matching `NavMenu`'s `activeItem`. |
| `value` | `NavMenuKey \| null` | `undefined` | Controlled selected option key inside this entry. |
| `defaultValue` | `NavMenuKey \| null` | `null` | Initial selected option key in uncontrolled mode. |
| `options` | `NavMenuOption[]` | `[]` | Option, group or divider records rendered in the panel. |
| `fieldNames` | `NavMenuFieldNames` | - | Maps `key`, `label`, `children` and `disabled` to custom record fields. |
| `highlight` | `boolean` | `undefined` | Highlights the entry trigger button visually. |
| `disabled` | `boolean` | `undefined` | Disables this entry; inherits `NavMenu`'s `disabled` when omitted. |
| `open` | `boolean` | `undefined` | Controlled visibility of this entry's dropdown panel. |
| `defaultOpen` | `boolean` | `false` | Initial panel visibility in uncontrolled mode. |
| `hideOnSelect` | `boolean` | `true` | Closes the panel automatically after selecting an option. |
| `unmountOnClose` | `boolean` | `false` | Unmounts panel content when closed. |
| `popupLayout` | `'full-width' \| 'full'` | `'full-width'` | Panel layout mode (`'full-width'` or `'full'` viewport height below the bar). |
| `optionsMode` | `'vertical' \| 'horizontal'` | `'vertical'` | Layout direction of options inside the panel. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Overrides the mount container for this entry's panel. |
| `popupClass` | `string` | - | Additional class name for this entry's panel. |
| `popupStyle` | `CSSProperties` | - | Inline styles applied to this entry's panel. |

### NavMenuItem Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `label` | `ReactNode \| ((context: NavMenuRenderContext) => ReactNode)` | Entry button label content. |
| `children` | `ReactNode \| ((scope: NavMenuItemSlotContext) => ReactNode)` | Custom trigger content or render function receiving `{ value, selectedOption, active, open, select, close }`. |
| `renderLabel` | `(scope: NavMenuItemSlotContext) => ReactNode` | Customizes the entry button label from the item slot context. |
| `renderIcon` | `(scope: NavMenuItemSlotContext) => ReactNode` | Customizes the trailing indicator icon from the item slot context. |
| `renderContent` | `(scope: NavMenuItemSlotContext) => ReactNode` | Renders custom panel content; use `scope.select` and `scope.close` to commit and dismiss. |
| `renderOptionLabel` | `(scope: NavMenuRenderContext) => ReactNode` | Customizes option labels from `{ option, active, expanded, level }`. |
| `renderOptionIcon` | `(scope: NavMenuRenderContext) => ReactNode` | Customizes leading option icons from `{ option, active, expanded, level }`. |
| `renderOptionExtra` | `(scope: NavMenuRenderContext) => ReactNode` | Customizes trailing option extras from `{ option, active, expanded, level }`. |

### NavMenuItem Event Callbacks

Selecting an option invokes `onValueChange`, then `onChange`, and finally `onSelect`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: NavMenuKey \| null) => void` | First callback fired with the proposed selected key. |
| `onChange` | `(value: NavMenuKey \| null) => void` | Fired with the proposed selected key after `onValueChange` and before `onSelect`. |
| `onSelect` | `(value: NavMenuKey \| null, option?: NavMenuOption, event?: Event) => void` | Fired when an option is selected, receiving its key, original option record when present and activation event. |
| `onOpenChange` | `(open: boolean) => void` | Fired when panel visibility requests an update. |

### NavMenuItem Instance Methods

| Method | Signature | Description |
| --- | --- | --- |
| `select` | `(key: NavMenuKey \| null, event?: Event) => void` | Programmatically selects an option key on this entry. |
| `close` | `() => void` | Closes this entry's panel. |
| `setOpen` | `(open: boolean) => void` | Opens or closes this entry's panel. |

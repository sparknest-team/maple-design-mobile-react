## SplitButton API

Import `SplitButton`, `SplitButtonProps` and `SplitButtonInstance` from `@maple-design/ui-react/split-button`, and load its stylesheet from `@maple-design/ui-react/split-button/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Disables both the primary action button and the menu trigger button. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Shared size scale for the split button group. |
| `variant` | `ButtonGroupProps['variant']` | `'outline'` | Shared visual variant for the button group. |
| `shape` | `ButtonGroupProps['shape']` | `'default'` | Outer corner shape for the split button group. |
| `status` | `ButtonGroupProps['status']` | - | Semantic status palette for the button group. |
| `color` | `string` | - | Custom button color override. |
| `textColor` | `string` | - | Custom button text color override. |
| `elevation` | `boolean \| number` | - | Elevation level applied to the button group. |
| `buttonProps` | `ButtonProps` | - | Individual `Button` props forwarded to the primary action button. |
| `triggerButtonProps` | `ButtonProps` | - | Individual `Button` props forwarded to the menu trigger button (including `aria-label` to customize its accessible name). |
| `open` | `boolean` | `undefined` | Controlled menu visibility. |
| `defaultOpen` | `boolean` | `false` | Initial menu visibility in uncontrolled mode. |
| `trigger` | `MenuProps['trigger']` | `'click'` | Trigger gesture mode for opening the secondary menu. |
| `hideOnSelect` | `boolean` | `true` | Closes the menu automatically when a menu option is selected. |
| `placement` | `MenuProps['placement']` | `'bottom'` | Popup placement relative to the trigger button. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount container for the dropdown menu. |
| `popupMaxHeight` | `boolean \| number` | `true` | Maximum height constraint for the dropdown menu panel. |
| `popupClass` | `MenuProps['popupClass']` | - | Additional class name applied to the menu popup. |
| `offsetX` | `number \| string` | `0` | Horizontal positioning offset. |
| `offsetY` | `number \| string` | `0` | Vertical positioning offset. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Label content of the primary action button. |
| `content` | `ReactNode` | Secondary menu content, typically composed of `MenuOption` items. |
| `icon` | `ReactNode \| ((open: boolean) => ReactNode)` | Custom icon node or render function of `open` for the menu trigger button. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<ButtonInstance>) => void` | Fired when the primary action button is clicked. |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: MouseEvent<HTMLElement>) => void` | Fired when a secondary `MenuOption` is selected. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the secondary menu requests a visibility change. |

### Instance Methods

`ref` exposes `SplitButtonInstance`. A retained `open()` call checks the menu trigger button's current disabled state before opening.

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Opens the secondary menu when the trigger button is enabled. |
| `close` | `() => void` | Closes the secondary menu. |
| `resize` | `() => void` | Remeasures and repositions the open menu. |

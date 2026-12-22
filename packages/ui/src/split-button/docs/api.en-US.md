## API

Import `SplitButton`, `SplitButtonProps` and `SplitButtonInstance` from `@maple-design/ui-react/split-button`, and load its stylesheet from `@maple-design/ui-react/split-button/style`.

### SplitButton Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `disabled` | Disables both the primary action button and the menu trigger button. | `boolean` | `false` |
| `size` | Shared size scale for the split button group. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Shared visual variant for the button group. | `ButtonGroupProps['variant']` | `'outline'` |
| `shape` | Outer corner shape for the split button group. | `ButtonGroupProps['shape']` | `'default'` |
| `status` | Semantic status palette for the button group. | `ButtonGroupProps['status']` | - |
| `color` | Custom button color override. | `string` | - |
| `textColor` | Custom button text color override. | `string` | - |
| `elevation` | Elevation level applied to the button group. | `boolean \| number` | - |
| `buttonProps` | Individual `Button` props forwarded to the primary action button. | `ButtonProps` | - |
| `triggerButtonProps` | Individual `Button` props forwarded to the menu trigger button (including `aria-label` to customize its accessible name). | `ButtonProps` | - |
| `open` | Controlled menu visibility. | `boolean` | `undefined` |
| `defaultOpen` | Initial menu visibility in uncontrolled mode. | `boolean` | `false` |
| `trigger` | Trigger gesture mode for opening the secondary menu. | `MenuProps['trigger']` | `'click'` |
| `hideOnSelect` | Closes the menu automatically when a menu option is selected. | `boolean` | `true` |
| `placement` | Popup placement relative to the trigger button. | `MenuProps['placement']` | `'bottom'` |
| `popupContainer` | Portal mount container for the dropdown menu. | `string \| HTMLElement \| false` | - |
| `popupMaxHeight` | Maximum height constraint for the dropdown menu panel. | `boolean \| number` | `true` |
| `popupClass` | Additional class name applied to the menu popup. | `MenuProps['popupClass']` | - |
| `offsetX` | Horizontal positioning offset. | `number \| string` | `0` |
| `offsetY` | Vertical positioning offset. | `number \| string` | `0` |

### SplitButton Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Label content of the primary action button. |
| `content` | `ReactNode` | Secondary menu content, typically composed of `MenuOption` items. |
| `icon` | `ReactNode \| ((open: boolean) => ReactNode)` | Custom icon node or render function of `open` for the menu trigger button. |

### SplitButton Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<ButtonInstance>) => void` | Fired when the primary action button is clicked. |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: MouseEvent<HTMLElement>) => void` | Fired when a secondary `MenuOption` is selected. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the secondary menu requests a visibility change. |

### SplitButton Methods

`ref` exposes `SplitButtonInstance`. A retained `open()` call checks the menu trigger button's current disabled state before opening.

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Opens the secondary menu when the trigger button is enabled. |
| `close` | `() => void` | Closes the secondary menu. |
| `resize` | `() => void` | Remeasures and repositions the open menu. |

## Types

```ts
import {
  SplitButton,
  type SplitButtonActionProps,
  type SplitButtonInstance,
  type SplitButtonProps,
} from '@maple-design/ui-react'
```

```ts
export type SplitButtonActionProps = ButtonProps
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page. The appearance of composed controls follows the public variables of `button`, `menu`; a shared variable can affect other controls in the same DOM subtree.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->

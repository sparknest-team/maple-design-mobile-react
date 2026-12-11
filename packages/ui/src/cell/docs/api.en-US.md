## API

Import `Cell` and its public types from `@maple-design/ui-react/cell`, and load `@maple-design/ui-react/cell/style` when using on-demand styles.

### Props

Setting `role="button"` on the root element delegates activation directly to the root (combine with `tabIndex={0}` for keyboard focus). Otherwise, setting `clickable` (or enabling `ripple` while `clickable` is omitted) renders an internal focusable action surface activated by `Enter` and `Space`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | - | Plain-text title; replaced by `children` when `children` is provided, while keeping the description area. |
| `description` | `string` | - | Plain-text description below the title; `descriptionContent` takes precedence when supplied. |
| `icon` | `string` | - | Registered icon name; `iconContent` takes precedence when supplied. |
| `iconClass` | `string` | - | Custom class name on the icon wrapper. |
| `titleClass` | `string` | - | Custom class name on the title wrapper. |
| `descriptionClass` | `string` | - | Custom class name on the description wrapper. |
| `extraClass` | `string` | - | Custom class name on the trailing extra wrapper. |
| `border` | `boolean` | `false` | Shows the bottom separator line. |
| `borderOffset` | `number \| string` | - | Horizontal inset on both sides of the bottom separator; numbers are treated as pixels and CSS length strings are accepted. |
| `clickable` | `boolean` | - | Enables the focusable main action surface; when omitted, `ripple` also enables it. |
| `ripple` | `boolean` | `false` | Enables touch/click ripple feedback. |
| `actionAriaLabel` | `string` | - | Accessible name for the internal action button; falls back to the root `aria-label`. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom primary content replacing `title` while preserving the description area. |
| `descriptionContent` | `ReactNode` | Custom React description content taking precedence over `description`. |
| `iconContent` | `ReactNode` | Custom leading icon node taking precedence over `icon`. |
| `extra` | `ReactNode` | Trailing content rendered outside the main action area; stop click propagation if an embedded trailing control should act independently. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Native root click handler; `Enter` and `Space` also trigger activation on the focusable main action. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | Runs before keyboard activation; call `event.preventDefault()` to suppress the synthesized click for that key press. |

### Ref

`ref` (`CellInstance`) forwards to the root native `HTMLDivElement`.

### Types

| Type | Description |
| --- | --- |
| `CellProps` | Props interface for `Cell`. |
| `CellSlots` | Custom content render prop subset for `Cell`. |
| `CellEmits` | Event signature map for `Cell`. |
| `CellInstance` | Root native `HTMLDivElement` ref type. |

### CSS Variables

| Variable | Description |
| --- | --- |
| `--mp-cell-color` | Primary content text color. |
| `--mp-cell-font-size` | Primary content font size. |
| `--mp-cell-padding` | Cell padding. |
| `--mp-cell-min-height` | Minimum cell height. |
| `--mp-cell-description-color` | Description text color. |
| `--mp-cell-description-font-size` | Description font size. |
| `--mp-cell-description-margin-top` | Top spacing above the description. |
| `--mp-cell-border-color` | Bottom separator color. |
| `--mp-cell-border-left` | Left inset of the bottom separator. |
| `--mp-cell-border-right` | Right inset of the bottom separator. |
| `--mp-cell-icon-right` | Gap between the leading icon and main content. |
| `--mp-cell-extra-left` | Gap between the main content and trailing extra area. |

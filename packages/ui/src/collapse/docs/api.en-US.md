## Collapse API

Import `Collapse` and `CollapseItem` (or `Collapse.Item`) from `@maple-design/ui-react/collapse`, and its stylesheet from `@maple-design/ui-react/collapse/style`.

### Collapse Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `(string \| number)[]` | - | Controlled list of expanded item `name` identifiers. |
| `defaultValue` | `(string \| number)[]` | `[]` | Initial list of expanded item `name` identifiers in uncontrolled mode. |
| `accordion` | `boolean` | `false` | Allows at most one panel to remain expanded at a time. |
| `showExpandIcon` | `boolean` | `true` | Controls whether expand icons are shown (can be overridden per item). |
| `expandIconPosition` | `"left" \| "right"` | `"left"` | Placement of the expand icon relative to the header title. |
| `bordered` | `boolean` | `true` | Renders an outer border around the collapse container. |
| `divider` | `boolean` | `true` | Renders dividers between collapse items. |
| `offset` | `boolean` | `false` | Adds vertical offset spacing around expanded items. |
| `destroyOnHide` | `boolean` | `false` | Unmounts panel content after the collapse exit transition finishes (can be overridden per item). |

### Collapse Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: "left" \| "right" }) => ReactNode` | Group-level custom expand icon renderer; overridden by an item's own `expandIcon`. |
| `children` | `ReactNode` | `Collapse.Item` children. |

### Collapse Event Callbacks

On each toggle, `onValueChange` runs first with the proposed list of expanded names, followed immediately by `onChange` with the same proposal and its triggering event.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(names: (string \| number)[]) => void` | Fired with the proposed array of expanded panel names. |
| `onChange` | `(names: (string \| number)[], event: Event) => void` | Fired with the proposed array of expanded panel names and the originating `Event`. |

### Collapse Instance Methods

Access `CollapseInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `toggleAll` | `(options: { expand: boolean \| "inverse"; skipDisabled?: boolean }) => void` | Expands (`true`), collapses (`false`), or inverts (`"inverse"`) all registered panels using the current configuration; `skipDisabled` preserves the state of disabled panels. No-op when `accordion` is `true`. |

### Collapse.Item Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string \| number` | - | Unique identifier for the panel item (required). |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | Wraps the item header in a semantic heading level (`<h1>`–`<h6>`). |
| `region` | `boolean` | `true` | Exposes the collapsible body as a named ARIA `region` landmark. |
| `disabled` | `boolean` | `false` | Disables toggling from the item header. |
| `showExpandIcon` | `boolean` | `true` | Shows or hides the expand icon on this item. |
| `destroyOnHide` | `boolean` | `false` | Unmounts this item's body content once its collapse transition finishes. |

### Collapse.Item Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Header title content. |
| `extra` | `ReactNode` | Trailing header content for actions independent of the title toggle. |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: "left" \| "right" }) => ReactNode` | Per-item custom expand icon renderer taking precedence over the group `expandIcon`. |
| `children` | `ReactNode` | Collapsible body content of the panel. |

### Collapse.Item Ref

`ref` (`CollapseItemInstance`) forwards to the item's root native `HTMLDivElement`.

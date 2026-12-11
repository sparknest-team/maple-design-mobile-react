## List API

Import `List` and `ListItem` (or `List.Item`) from `@maple-design/ui-react/list`, and its stylesheet from `@maple-design/ui-react/list/style`.

### List Props

Supply rows declaratively via `List.Item` `children` or render `data` records with `renderItem` (`children` takes precedence when both are present).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly T[]` | - | Data array rendered via `renderItem` (and optionally virtualized via `virtualListProps`). |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | List item density and padding size. |
| `bordered` | `boolean` | `true` | Renders an outer border around the list. |
| `split` | `boolean` | `true` | Renders dividers between list items. |
| `loading` | `boolean` | `false` | Displays a loading overlay and sets `aria-busy` on the list container. |
| `maxHeight` | `number \| string` | `0` | Maximum viewport height before vertical scrolling engages. |
| `scrollbar` | `boolean \| ListScrollbarProps` | `true` | Customizes the scrollbar or passes `false` for native browser scrolling. |
| `virtualListProps` | `ListVirtualListProps<T>` | - | Enables the virtual viewport for `data` rows (`{ height, estimatedSize, fixedSize, threshold, buffer, itemKey, component }`); provide a stable `itemKey` when rows can reorder. |

### List Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `List.Item` elements, taking precedence over `data`. |
| `renderItem` | `(scope: { item: T; index: number }) => ReactNode` | Row renderer invoked for each entry in `data`. |
| `header` | `ReactNode` | Custom header content rendered above the items. |
| `footer` | `ReactNode` | Custom footer content rendered below the items. |
| `empty` | `ReactNode` | Custom empty state rendered when `data` is empty, `children` is omitted, and `loading` is `false`. |

### List Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onScroll` | `(event: Event) => void` | Fired with the native scroll `Event` when the list viewport scrolls. |

### List Instance Methods

Access `ListExpose` (`ListInstance`) via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `scrollIntoView` | `(options: { index?: number; key?: number \| string; align?: "auto" \| "top" \| "bottom" }) => void` | Scrolls a virtualized `data` row into view by `index` or `key`. Offscreen targets scroll to an estimated offset first and refine alignment to the actual measured row once mounted. |

### List.Item Render Props

`List.Item` (`ListItem`) forwards standard `HTMLDivElement` attributes and provides the following content slots:

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Primary row content. |
| `prefix` | `ReactNode` | Leading content rendered before the primary slot. |
| `suffix` | `ReactNode` | Trailing content rendered after the primary slot. |

### List.Item Ref

`ref` forwards to the row's root native `HTMLDivElement`.

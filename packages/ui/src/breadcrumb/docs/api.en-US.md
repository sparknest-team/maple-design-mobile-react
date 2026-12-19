## Breadcrumb API

Import `Breadcrumb` and `BreadcrumbItem` (or `Breadcrumb.Item`) from `@maple-design/ui-react/breadcrumb`, and its stylesheet from `@maple-design/ui-react/breadcrumb/style`.

### Breadcrumb Props

Render trails either declaratively with `Breadcrumb.Item` children or from a `routes` array. By default, the last item carries `aria-current="page"`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `routes` | `BreadcrumbRoute[]` | - | Route records used to generate breadcrumb items and nested dropdown menus. |
| `maxCount` | `number` | `0` | Maximum number of directly visible items before middle items collapse into an overflow indicator (`0` disables collapsing; minimum effective cap is `2`). |

### Breadcrumb Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `separator` | `ReactNode` | Custom separator rendered between items; defaults to `"/"`. |
| `itemRender` | `(scope: { route: BreadcrumbRoute; routes: BreadcrumbRoute[]; paths: string[] }) => ReactNode` | Custom renderer for each item or router link when using `routes`. |
| `moreIcon` | `(scope: BreadcrumbMoreIconSlotProps) => ReactNode` | Custom icon renderer for the collapsed middle-items indicator, receiving `{ omittedItems, count, start, end }`. |
| `children` | `ReactNode` | Declarative `Breadcrumb.Item` elements used when `routes` is omitted. |

### Breadcrumb Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | Fired when an option is selected from a route dropdown menu; `route` preserves the original `label` and `path`. |

### Breadcrumb Ref

`ref` (`BreadcrumbInstance`) forwards to the root navigation `HTMLDivElement`.

### Breadcrumb.Item Props

When a `Breadcrumb.Item` combines `href` with a dropdown (`droplist` or `dropdownContent`), it renders the primary link and a separate accessible menu trigger button side by side.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | - | Link URL; renders the primary element as a native `<a>` tag. |
| `index` | `number` | - | Explicit zero-based item index (automatically supplied by `Breadcrumb`). |
| `droplist` | `BreadcrumbRoute[]` | - | Dropdown route options attached to this item. |
| `dropdownProps` | `Omit<MenuProps, "children" \| "content">` | - | Extra props forwarded to the underlying `Menu` component. |

### Breadcrumb.Item Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `separator` | `ReactNode` | Per-item separator overriding the parent `Breadcrumb` `separator`. |
| `dropdownContent` | `ReactNode` | Custom dropdown menu content rendered inside the item's `Menu`. |
| `children` | `ReactNode` | Label or custom content of the breadcrumb item. |

### Breadcrumb.Item Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | Fired when a route from `droplist` is selected. |
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | Fired when the primary item element is clicked (ignored on the collapsed overflow placeholder). |

### Breadcrumb.Item Ref

`ref` (`BreadcrumbItemInstance`) forwards to the primary item element (`HTMLAnchorElement`, `HTMLButtonElement`, or `HTMLDivElement`).

### BreadcrumbRoute Fields

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | - | Display label of the route (required). |
| `path` | `string` | - | Route path identifier (required). |
| `children` | `BreadcrumbRoute[]` | - | Optional nested route options rendered as a dropdown menu. |

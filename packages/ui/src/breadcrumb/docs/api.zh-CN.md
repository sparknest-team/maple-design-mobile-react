## 面包屑 API

从 `@maple-design/ui-react/breadcrumb` 导入 `Breadcrumb` 与 `BreadcrumbItem`（或使用 `Breadcrumb.Item`），从 `@maple-design/ui-react/breadcrumb/style` 导入样式。

### Breadcrumb 属性

既可通过 `routes` 配置式生成路径，也可在 `children` 中声明式组合 `Breadcrumb.Item`；默认将最后一项标记为当前页（`aria-current="page"`）。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `routes` | `BreadcrumbRoute[]` | - | 路由数据数组；传入非空数组时优先按 `routes` 渲染路径及嵌套子菜单。 |
| `maxCount` | `number` | `0` | 最多直接展示的路径项数量（启用时至少保留首尾两项），`0` 表示不折叠中间项。 |

### Breadcrumb 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `separator` | `ReactNode` | 各项之间的全局自定义分隔符，默认为 `"/"`。 |
| `itemRender` | `(scope: { route: BreadcrumbRoute; routes: BreadcrumbRoute[]; paths: string[] }) => ReactNode` | 使用 `routes` 模式时自定义每一项的节点或路由链接渲染。 |
| `moreIcon` | `(scope: BreadcrumbMoreIconSlotProps) => ReactNode` | 自定义中间折叠省略项图标，回调接收 `{ omittedItems, count, start, end }`。 |
| `children` | `ReactNode` | 未传入 `routes` 时声明式放置的 `Breadcrumb.Item` 子节点。 |

### Breadcrumb 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | 从路由项的嵌套下拉菜单中选择某项时触发，`route` 包含原始 `label` 与 `path`。 |

### Breadcrumb 实例引用

`ref`（类型 `BreadcrumbInstance`）指向面包屑导航根部原生 `HTMLDivElement`。

### Breadcrumb.Item 属性

当同一个 `Breadcrumb.Item` 同时配置了 `href` 链接和下拉菜单（`droplist` 或 `dropdownContent`）时，组件会将主链接与右侧下拉触发按钮拆分为两个独立的可交互控件。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `href` | `string` | - | 链接跳转地址；传入时渲染为原生 `<a>` 元素。 |
| `index` | `number` | - | 显式指定当前项在面包屑中的位置索引（通常由 `Breadcrumb` 自动注入）。 |
| `droplist` | `BreadcrumbRoute[]` | - | 当前节点关联的下拉路由候选项列表。 |
| `dropdownProps` | `Omit<MenuProps, "children" \| "content">` | - | 透传给内部下拉 `Menu` 组件的配置属性。 |

### Breadcrumb.Item 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `separator` | `ReactNode` | 覆盖当前项右侧的分隔符，未传时继承外层 `Breadcrumb` 的 `separator`。 |
| `dropdownContent` | `ReactNode` | 自定义下拉弹层内容，可替代或配合 `droplist` 使用。 |
| `children` | `ReactNode` | 面包屑项显示内容。 |

### Breadcrumb.Item 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | 从当前项的 `droplist` 下拉菜单中选择路由时触发。 |
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | 点击当前面包屑项主控件时触发（折叠省略项不触发）。 |

### Breadcrumb.Item 实例引用

`ref`（类型 `BreadcrumbItemInstance`）指向当前项主控件原生 DOM 元素（`HTMLAnchorElement`、`HTMLButtonElement` 或 `HTMLDivElement`）。

### BreadcrumbRoute 数据结构

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | - | 路由项显示文本（必填）。 |
| `path` | `string` | - | 路由路径标识（必填）。 |
| `children` | `BreadcrumbRoute[]` | - | 可选的同级/子级下拉路由列表。 |

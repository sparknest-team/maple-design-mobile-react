## 列表 API

从 `@maple-design/ui-react/list` 导入 `List` 与 `ListItem`（或使用 `List.Item`），从 `@maple-design/ui-react/list/style` 导入样式。

### List 属性

既可在 `children` 中直接传入 `List.Item` 子项，也可通过 `data` 搭配 `renderItem` 渲染数据行（同时传入时 `children` 优先）。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data` | `readonly T[]` | - | 数据源数组，配合 `renderItem` 及可选的 `virtualListProps` 渲染列表行。 |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 列表内边距与行高尺寸。 |
| `bordered` | `boolean` | `true` | 是否显示列表外边框。 |
| `split` | `boolean` | `true` | 是否显示列表项之间的分隔线。 |
| `loading` | `boolean` | `false` | 是否显示加载遮罩并将列表容器标记为无障碍忙碌态（`aria-busy`）。 |
| `maxHeight` | `number \| string` | `0` | 限制列表视口的最大高度（大于 `0` 时启用内部纵向滚动）。 |
| `scrollbar` | `boolean \| ListScrollbarProps` | `true` | 是否启用自定义滚动条或传入滚动条配置对象；传 `false` 时使用浏览器原生滚动条。 |
| `virtualListProps` | `ListVirtualListProps<T>` | - | 为 `data` 数据行启用虚拟滚动视口，支持 `{ height, estimatedSize, fixedSize, threshold, buffer, itemKey, component }`；当数据行会重排移动时请通过 `itemKey` 提供稳定键。 |

### List 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明式 `List.Item` 子项，优先级高于 `data`。 |
| `renderItem` | `(scope: { item: T; index: number }) => ReactNode` | 根据 `data` 数组渲染每一行内容。 |
| `header` | `ReactNode` | 自定义列表头部区域内容。 |
| `footer` | `ReactNode` | 自定义列表尾部区域内容。 |
| `empty` | `ReactNode` | `data` 为空且无 `children`、非加载态时的自定义空状态节点。 |

### List 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onScroll` | `(event: Event) => void` | 列表滚动视口发生滚动时触发，接收原生滚动事件。 |

### List 实例方法

通过 `ref` 获取 `ListExpose`（`ListInstance`）实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollIntoView` | `(options: { index?: number; key?: number \| string; align?: "auto" \| "top" \| "bottom" }) => void` | 在虚拟列表视口中将指定 `index` 或 `key` 对应的数据行滚动至可见位置；目标行位于当前挂载视口外时先按估算位置跳转，待该行挂载后再按实际几何位置精确对齐。 |

### List.Item 渲染属性

`List.Item`（`ListItem`）除支持原生 `HTMLDivElement` 属性外，提供以下自定义内容插槽属性：

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 列表行主体内容。 |
| `prefix` | `ReactNode` | 列表行前置区域内容。 |
| `suffix` | `ReactNode` | 列表行后置区域内容。 |

### List.Item 实例引用

`ref` 指向该列表行根部原生 `HTMLDivElement`。

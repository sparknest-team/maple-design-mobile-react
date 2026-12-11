## 网格 API

从 `@maple-design/ui-react/grid` 导入 `Grid` 与 `GridItem`（或使用 `Grid.Item`），从 `@maple-design/ui-react/grid/style` 导入样式。

### Grid 属性

响应式配置对象 `ResponsiveValue` 支持断点键 `xs`（`>= 0px`）、`sm`（`>= 576px`）、`md`（`>= 768px`）、`lg`（`>= 992px`）、`xl`（`>= 1200px`）与 `xxl`（`>= 1600px`）；`Grid` 读取其实际挂载文档的视口宽度，并采用当前匹配且有值的最高断点。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `cols` | `number \| Partial<Record<Breakpoint, number>>` | `24` | 网格总列数（数字或按断点配置的响应式对象）。 |
| `colGap` | `number \| Partial<Record<Breakpoint, number>>` | `0` | 列与列之间的水平间距（单位 px，支持响应式对象）。 |
| `rowGap` | `number \| Partial<Record<Breakpoint, number>>` | `0` | 行与行之间的垂直间距（单位 px，支持响应式对象）。 |
| `collapsed` | `boolean` | `false` | 是否开启行数折叠，超出 `collapsedRows` 的普通子项会被隐藏，并为 `suffix` 后缀子项预留末尾空间。 |
| `collapsedRows` | `number` | `1` | 开启 `collapsed` 时保留展示的最大行数。 |

### Grid 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 一组 `Grid.Item` 网格子项。 |

### Grid 实例引用

`ref`（类型 `GridInstance`）指向网格容器根部原生 `HTMLDivElement`。

### Grid.Item 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `span` | `number \| Partial<Record<Breakpoint, number>>` | `1` | 当前子项占用的列跨度（数字或响应式对象）；跨度解析为 `0` 时隐藏该子项。 |
| `offset` | `number \| Partial<Record<Breakpoint, number>>` | `0` | 当前子项逻辑起始侧偏移的列数（数字或响应式对象）。 |
| `suffix` | `boolean` | `false` | 是否作为固定在最后可见行末尾的后缀项（在 `collapsed` 折叠布局下会自动为其预留位置）。 |

### Grid.Item 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { overflow: boolean }) => ReactNode)` | 网格子项内容；传入函数时接收 `{ overflow }`，用于判断折叠布局当前是否隐藏了其他溢出的子项。 |

### Grid.Item 实例引用

`ref`（类型 `GridItemInstance`）指向当前网格子项根部原生 `HTMLDivElement`。

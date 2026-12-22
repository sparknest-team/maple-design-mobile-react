## API

从 `@maple-design/ui-react/grid` 导入 `Grid` 与 `GridItem`（或使用 `Grid.Item`），从 `@maple-design/ui-react/grid/style` 导入样式。

### Grid Props

响应式配置对象 `ResponsiveValue` 支持断点键 `xs`（`>= 0px`）、`sm`（`>= 576px`）、`md`（`>= 768px`）、`lg`（`>= 992px`）、`xl`（`>= 1200px`）与 `xxl`（`>= 1600px`）；`Grid` 读取其实际挂载文档的视口宽度，并采用当前匹配且有值的最高断点。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `cols` | 网格总列数（数字或按断点配置的响应式对象）。 | `number \| Partial<Record<Breakpoint, number>>` | `24` |
| `colGap` | 列与列之间的水平间距（单位 px，支持响应式对象）。 | `number \| Partial<Record<Breakpoint, number>>` | `0` |
| `rowGap` | 行与行之间的垂直间距（单位 px，支持响应式对象）。 | `number \| Partial<Record<Breakpoint, number>>` | `0` |
| `collapsed` | 是否开启行数折叠，超出 `collapsedRows` 的普通子项会被隐藏，并为 `suffix` 后缀子项预留末尾空间。 | `boolean` | `false` |
| `collapsedRows` | 开启 `collapsed` 时保留展示的最大行数。 | `number` | `1` |

### Grid Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 一组 `Grid.Item` 网格子项。 |

### Grid Methods

`ref`（类型 `GridInstance`）指向网格容器根部原生 `HTMLDivElement`。

### GridItem Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `span` | 当前子项占用的列跨度（数字或响应式对象）；跨度解析为 `0` 时隐藏该子项。 | `number \| Partial<Record<Breakpoint, number>>` | `1` |
| `offset` | 当前子项逻辑起始侧偏移的列数（数字或响应式对象）。 | `number \| Partial<Record<Breakpoint, number>>` | `0` |
| `suffix` | 是否作为固定在最后可见行末尾的后缀项（在 `collapsed` 折叠布局下会自动为其预留位置）。 | `boolean` | `false` |

### GridItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { overflow: boolean }) => ReactNode)` | 网格子项内容；传入函数时接收 `{ overflow }`，用于判断折叠布局当前是否隐藏了其他溢出的子项。 |

### GridItem Methods

`ref`（类型 `GridItemInstance`）指向当前网格子项根部原生 `HTMLDivElement`。

## Types

```ts
import {
  GridItem,
  Grid,
  type GridInstance,
  type GridItemData,
  type GridItemInstance,
  type GridItemProps,
  type GridProps,
  type ResponsiveValue,
} from '@maple-design/ui-react'
```

```ts
export type GridInstance = HTMLDivElement
export type GridItemInstance = HTMLDivElement
export type ResponsiveValue = Partial<Record<Breakpoint, number>>
```

`Row`、`Col` 可从 `@maple-design/ui-react` 根入口或各自子入口导入；`Grid.Item`（或 `GridItem`）专用于作为 `Grid` 的子项。

## 数值和折叠预算

所有数值属性必须为有限数字（`Number.isFinite`）。有限数值沿用既有归一化规则：`cols` 向下取整且至少为 `1`；`collapsedRows` 向下取整且至少为 `1`；负数的间距（`colGap`、`rowGap`）与 `offset` 归零；非正数的 `span` 隐藏该子项。非有限值或畸形输入回退至对应属性默认值：`cols = 24`、`collapsedRows = 1`、`span = 1`，间距及 `offset = 0`。响应式对象仅接受六个断点键（`xs`、`sm`、`md`、`lg`、`xl`、`xxl`）并保留有效有限字段，`undefined` 视为省略；开发环境通过属性校验器给出警告提示。

折叠预算（`collapsed` 配合 `collapsedRows`）严格按实际 DOM 顺序计算。`suffix` 后缀项可位于开头、中间或末尾，计算过程不会移动内容节点。后缀项固定定位在所在行的逻辑末端，因此位于其后的普通项可能换入下一行。折叠时普通项保留能够容纳的连续前缀，所有 `suffix` 后缀项始终保留可见；若后缀项自身已超出 `collapsedRows` 行数预算，保留后缀项优先于限制总行数。视觉网格定位不会改变 DOM 顺序、键盘 Tab 顺序或辅助技术的阅读顺序。

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->

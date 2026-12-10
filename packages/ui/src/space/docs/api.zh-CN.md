## 间距 API

从 `@maple-design/ui-react/space` 导入 `Space` 及类型 `SpaceProps`、`SpaceSize`、`SpaceDirection`、`SpaceAlign`、`SpaceJustify`、`SpaceInstance`，从 `@maple-design/ui-react/space/style` 导入样式。

### 属性

横向排列（`direction="row"`）的起点遵循当前原生阅读方向（LTR / RTL）。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string \| [number \| string, number \| string]` | `'md'` | 间距尺寸：支持预设档位、像素数值、CSS 长度，或按 `[行间距, 列间距]` 传入长度二元组。 |
| `direction` | `'row' \| 'column'` | `'row'` | 主轴排列方向：横向按行或纵向按列。 |
| `align` | `SpaceAlign` | 横排 `'center'`，竖排 `'stretch'` | 交叉轴对齐方式。 |
| `justify` | `SpaceJustify` | `'flex-start'` | 主轴对齐方式。 |
| `wrap` | `boolean` | `false` | 是否允许子项在空间不足时换行。 |
| `block` | `boolean` | `true` | 是否占满整行宽度；设为 `false` 时切换为行内（`inline-flex`）布局。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 需要统一间距排列的子项列表。 |
| `split` | `ReactNode` | 插入在相邻有效子项之间的分隔节点（最后一项之后不插入分隔节点，空 Fragment 或纯空白不生成分隔符）。 |

### 实例引用

通过 `ref`（类型 `SpaceInstance`）获取外层间距容器 `HTMLDivElement`。

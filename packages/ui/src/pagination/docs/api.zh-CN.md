## 分页 API

从 `@maple-design/ui-react/pagination` 导入 `Pagination` 及类型 `PaginationProps`、`PaginationPageSizeProps`、`PaginationInstance`，从 `@maple-design/ui-react/pagination/style` 导入样式。

### 属性

`autoAdjust` 默认开启：切换每页条数后尽量保留原首条可见记录，总记录缩减时自动将页码限制在有效范围内；同一批次同时调整每页条数并指定页码时，跳页计算使用当时已接受的每页条数。跳页框按 Enter 或失焦时提交修改；响应式布局暂时移除输入框时保留未提交草稿，当前页变化后清除旧草稿。若已聚焦的省略号按钮在跳页后消失，焦点会自动移到实际选中的页码按钮。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `total` | `number` | - | 数据总记录条数（必填，非负安全整数）。 |
| `modelValue` | `number` | `undefined` | 受控当前页码，从 `1` 开始。 |
| `defaultValue` | `number` | `1` | 非受控初始页码，从 `1` 开始。 |
| `pageSize` | `number` | `undefined` | 受控每页显示条数。 |
| `defaultPageSize` | `number` | `10` | 非受控初始每页显示条数。 |
| `autoAdjust` | `boolean` | `true` | 每页条数或总数变化时是否自动校正当前页码。 |
| `disabled` | `boolean` | `false` | 是否禁用所有分页交互控件。 |
| `hideOnSinglePage` | `boolean` | `false` | 总页数不超过 1 页时是否隐藏分页导航。 |
| `simple` | `boolean` | `false` | 是否启用简洁分页布局。 |
| `responsive` | `boolean` | `true` | 容器宽度低于断点时是否自动切换为紧凑简洁布局。 |
| `compactBreakpoint` | `number` | `480` | 响应式切换为紧凑布局的容器宽度断点（单位 px）。 |
| `showTotal` | `boolean` | `false` | 是否显示总记录数文案。 |
| `showMore` | `boolean` | `false` | 是否允许展示与操作快速跳转省略号按钮。 |
| `showJumper` | `boolean` | `false` | 是否显示跳页输入框。 |
| `showPageSize` | `boolean` | `false` | 是否显示每页条数选择器。 |
| `pageSizeOptions` | `readonly number[]` | `[10, 20, 30, 40, 50]` | 每页条数选择器的候选数值列表。 |
| `pageSizeProps` | `PaginationPageSizeProps` | - | 每页条数选择器附加配置（支持 `disabled`、`placement`、`popupContainer`、`className`、`style`）。 |
| `baseSize` | `number` | `6` | 触发省略折叠前的基准页码窗口大小（`1–201`）。 |
| `bufferSize` | `number` | `2` | 当前页码左右两侧保留的相邻页码数量（`0–100`）。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 分页控件尺寸。 |
| `elevation` | `boolean \| number` | `false` | 页码按钮阴影等级。 |
| `pageItemStyle` | `CSSProperties` | - | 普通页码项自定义内联样式。 |
| `activePageItemStyle` | `CSSProperties` | - | 当前激活页码项自定义内联样式。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderTotal` | `(scope: { total: number }) => ReactNode` | 自定义总数区域展示内容。 |
| `renderPageItem` | `(scope: { page: number }) => ReactNode` | 自定义单个数字页码项内容。 |
| `renderPageItemStep` | `(scope: { type: 'previous' \| 'next' }) => ReactNode` | 自定义上一页（`'previous'`）和下一页（`'next'`）翻页控件内容。 |
| `renderPageItemEllipsis` | `() => ReactNode` | 自定义省略号跳转项内容。 |
| `jumperPrepend` | `ReactNode` | 完整布局下跳页输入框前置内容。 |
| `jumperAppend` | `ReactNode` | 完整布局下跳页输入框后置内容。 |

### 事件回调

翻页或自动校正页码时先调用 `onModelValueChange`，再调用 `onChange`；切换每页条数时先调用 `onPageSizeUpdate`，再调用 `onPageSizeChange`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onModelValueChange` | `(page: number) => void` | 当前页码请求更新时首先触发。 |
| `onChange` | `(page: number) => void` | 当前页码变更通知，在 `onModelValueChange` 之后触发。 |
| `onPageSizeUpdate` | `(size: number) => void` | 每页条数请求更新时首先触发。 |
| `onPageSizeChange` | `(size: number) => void` | 每页条数变更通知，在 `onPageSizeUpdate` 之后触发。 |

### 实例引用

通过 `ref`（类型 `PaginationInstance`）获取分页根容器 `HTMLElement`。

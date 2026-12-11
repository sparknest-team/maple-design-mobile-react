# Table 表格

[React API 参考](./api.zh-CN.md)

## 表格事件

通过 `onRowDoubleClick`、`onRowContextMenu`、`onRowTouchStart`、`onRowTouchEnd` 和 `onRowTouchCancel` 获取原始行数据及事件，触摸回调接收浏览器原生 `TouchEvent`。`onCellDoubleClick`、`onCellContextMenu`、`onCellMouseEnter` 和 `onCellMouseLeave` 还会提供列配置。`onHeaderClick` 接收列配置及点击事件。自定义行或单元格时，将渲染参数中的 props 传给原生元素即可保留事件。

使用 `renderSummaryCell` 自定义合计行的内容。回调接收合计记录、所在列和合计行索引。[本页合计示例](../example/demos/CustomCell.zh-CN.tsx)。

使用 `renderHead` 自定义可见的 `<thead>`。展开传入的属性可保留生成的表头行和吸顶行为，返回 `null` 可使用默认表头。

使用 `renderHeaderCellElement` 自定义原生列表头。展开传入的 `props` 可保留生成的 ID、合并范围、排序及列宽调整控件。返回 `null` 可用默认表头。[自定义表头示例](../example/demos/CustomHeader.zh-CN.tsx)。

使用 `renderCellElement` 自定义数据或合计单元格的原生 `<td>`。展开传入的 `props` 可保留内容、合并范围、事件与表头关联。显式指定 `headers` 时，请引用同一张表中的表头 ID。[自定义单元格示例](../example/demos/CustomCell.zh-CN.tsx)。

使用 `renderRow` 的 `record`、`rowIndex` 和 `props` 自定义数据行、子行与合计行。将传入的属性展开到原生 `<tr>` 上，以保留单元格与表格事件。设置后，虚拟表格省略自动生成的行位置。[自定义行示例](../example/demos/CustomRow.zh-CN.tsx)。

使用 `renderBody` 可自定义普通和虚拟表格生成的 `<tbody>`。将参数展开到原生 `<tbody>` 上，保留子行、测量和斑马纹所需的属性。虚拟表格会为每个已挂载的行组调用渲染函数。使用自定义表体时，组件省略自动生成的虚拟行数与行索引，单元格仍关联同一表格中的表头。[自定义表体示例](../example/demos/CustomBody.zh-CN.tsx)。

从 `@maple-design/ui-react/table` 导入 Table，从 `@maple-design/ui-react/table/style` 导入样式。

`columns` 描述表头，`children` 创建列分组。`dataIndex` 支持嵌套字段和数组下标。使用 `rowKey` 指定稳定的行标识。`Table.Column` 可以声明列，`renderCell` 接收原始记录、列和当前页的行索引。

`rowNumber` 是保留配置。需要显示序号时，可以声明一列并在 `renderCell` 里使用 `rowIndex + 1` 显示当前页行号。

分页默认开启。`pagination.defaultPageSize` 设置初始每页行数，`pagination={false}` 显示全部数据。示例通过 `renderPagination` 提供上一页和下一页按钮。

用 `defineTableConfig<业务行类型>(配置)` 校验行键和列字段。列支持嵌套路径与数组下标，排序和筛选回调接收业务行。用 `rowClass(record, rowIndex)` 根据原始记录与当前页行号设置样式。

启用 `summary` 后，首列显示 `summaryText`，数值列汇总筛选、排序后的当前页数据。可传入函数返回自定义合计记录，通过 `renderSummaryCell` 渲染合计内容，通过 `summarySpanMethod` 合并合计单元格。

通过 `spanMethod` 返回 `{ rowspan, colspan }` 可以合并正文单元格。默认从第一列业务数据开始计数，设置 `spanAll` 后，选择列和展开列也参与计数与合并。虚拟滚动仅挂载当前窗口及与它相交的完整跨行合并区域。重叠的合并区域使用同一个原生行组。

通过 `renderActions({ column, dataIndex })` 为业务叶子列提供表头按钮。分组表头、选择列和额外操作列使用各自的表头。按钮可更新调用方的筛选状态，点击时不会触发列排序。

`stickyHeader` 使整组表头在页面或最近的外层滚动容器内吸顶。传入数字可设置顶部偏移（像素），例如 `stickyHeader={12}`。虚拟列表内部滚动时仍可查看表头。

设置 `draggable={{ type: "row" }}` 可从整行开始拖动，`type: "handle"` 使用独立手柄列，支持 `title`、`width` 和 `fixed`。同一父节点内可预览新顺序。松开时 `onChange(currentPage, extra, sorted)` 中的 `extra.type` 为 `"drag"`，`extra.dragTarget` 指向原始拖动记录；`currentPage` 只包含当前页，`sorted` 包含完整筛选排序结果。由调用方保存新顺序。

通过 `components.operations({ dragHandle, expand, selection })` 返回操作列数组。可以重排或省略已启用的内置列，也可以添加自己的列。为自定义列提供唯一的 `name`、表头 `title` 和 `render(record)`。渲染函数接收原始业务记录，汇总行会保留相应的空单元格。

## 行操作列

设置 `extraColumn` 可以添加固定操作列，默认位于右侧，宽 28px。用 `renderExtraHeader(column)` 定义表头，用 `renderExtraCell(({ record }) => …)` 渲染每行操作。可通过 `{ fixed: "left", width: 64, align: "center" }` 调整位置、宽度和对齐。操作列与业务列使用相同的 `dataIndex` 时，排序仍作用于业务数据。

## 排序与筛选

`sortable.sortDirections` 决定点击表头或按 Enter、空格时的排序顺序，再次切换可清除排序。`defaultSortOrder` 设置默认值，`sortOrder` 控制显示顺序。自定义比较器接收原始行和排序方向。设置 `sorter: true` 交给服务端排序。

移动端可用业务控件更新列的 `filterable.filteredValue`。表格先筛选，再排序、分页。实例方法 `clearFilters` 和 `resetFilters` 支持指定一个或多个字段，`clearSorters` 和 `resetSorters` 清除或恢复排序。`onChange` 提供当前页原始数据、变更原因与有效状态，以及分页前的全部结果。

如果使用自己的表格界面，从 `@maple-design/ui-react/table/features/filter` 和 `@maple-design/ui-react/table/features/sort` 导入 `useTableFilters` 和 `useTableSorting` 管理状态。从对应的 `/client` 入口导入 `filterTableData` 和 `sortTableData` 处理本地数据。两个函数返回新数组并保留原始行对象。设置 `sorter: true` 的列由服务端排序。[自定义筛选与排序示例](../example/demos/HeadlessTableDemo.zh-CN.tsx)。

## 行选择

传入 `rowSelection={{ showCheckedAll: true }}` 显示行复选框与表头全选框。全选作用于当前页的可用行，默认保留其他页的选择。`rowSelection.onlyCurrent` 可在翻页时清空选择，`type: "radio"` 切换为单选。

使用 `selectedKeys` 和 `onSelectedKeysChange` 控制选择。数字与字符串标识分别保存。实例方法 `select(key, checked?)` 和 `selectAll(checked?)` 也会通知选择变化。

## 树形行与详情

在行数据的 `children` 中提供子行。分页按顶层行计数，展开子行后仍在同一页。通过 `expandedKeys` 和 `onExpandedKeysChange` 控制展开状态，或使用 `defaultExpandedKeys` 设置初始状态。展开按钮的操作会触发 `onExpand(key, record)`。

设置 `expandable` 可添加详情列。行的 `expand` 可以是文本或渲染函数，也可以通过 `expandable.expandedRowRender` 为多行提供渲染函数。按需加载子行时传入 `loadMore(record, done)`，加载完成后调用 `done(children)`，并给已知叶子行设置 `isLeaf: true`。

## 列宽与布局

出库清单示例为仓库列设置了 160px 的最小宽度，数量列固定为 88px。默认的 `fit` 会将剩余空间按最小宽度的比例分给弹性列；设置 `fit={false}` 后，显式宽度列也按比例参与分配。容器宽度小于各列最小宽度之和时可以横向滚动。

`tableLayout="auto"` 使用浏览器计算的列宽来定位冻结列。设置 `maxHeight` 或为列开启 `ellipsis` 会切换到固定布局。

为列同时开启 `ellipsis` 和 `tooltip` 后，鼠标悬停或键盘聚焦被截断的表头可以查看完整标题。可排序的表头在同一个焦点上支持查看提示和排序。`tooltip` 也可接收 Tooltip 配置。[试试调整截断表头的列宽](../example/demos/ClippedHeader.zh-CN.tsx)。

开启 `columnResizable` 后，可拖动列边缘或聚焦分隔条后按方向键调宽。每次调整 10px，按住 Shift 为 50px，Home 恢复到最小值 40px。RTL 下方向键随阅读方向反转。`onColumnResize(dataIndex, width)` 返回字段和请求宽度。

## 虚拟滚动

配送站目录通过 `virtualListProps={{ height: 240, estimatedSize: 42, buffer: 3 }}` 仅挂载可见范围及前后各三条缓冲记录。`estimatedSize` 用于尚未测量的记录；可变高度模式会测量实际行高，包括展开的子行和详情。使用稳定的 `rowKey`，并在需要滚动全部记录时设置 `pagination={false}`。

设置 `scrollbar` 可启用内嵌滚动条，使用 `scrollbar={{ type: "track" }}` 可在滚动区域旁预留轨道空间。虚拟行和固定表头使用同一个滚动容器。

## 完整示例

- [调度清单](../example/demos/TableDemo.zh-CN.tsx)
- [展开地区行](../example/demos/TableExpansionDemo.zh-CN.tsx)
- [选择站点](../example/demos/TableSelectionDemo.zh-CN.tsx)
- [合并配送路线单元格](../example/demos/TableSpanDemo.zh-CN.tsx)
- [虚拟滚动站点目录](../example/demos/TableVirtualDemo.zh-CN.tsx)

需要调用表格实例方法时，将 ref 传给 `Table`。`Table.Column` 用来声明列，其 React 引用目标类型 `TableColumnInstance` 为 `never`。

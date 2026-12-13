## 基础示例

### 基础表格

<demo src="../example/demos/BasicOrders.zh-CN.tsx"></demo>

### 列宽自适应

<demo src="../example/demos/AdaptiveColumns.zh-CN.tsx"></demo>

### 表头标题截断

聚焦或悬停第一列表头可查看完整标题。用分隔条加宽该列，直到标题完整显示。在表头按 Enter 可切换排序。

<demo src="../example/demos/ClippedHeader.zh-CN.tsx"></demo>

### 分组表头

<demo src="../example/demos/GroupedOrderHeaders.zh-CN.tsx"></demo>

## 冻结与滚动

### 标签页内横滑与冻结列

<demo src="../example/demos/SwipeableOrders.zh-CN.tsx"></demo>

### 固定列和表头

<demo src="../example/demos/FrozenOrders.zh-CN.tsx"></demo>

### 表头吸顶

<demo src="../example/demos/StickyOrderHeader.zh-CN.tsx"></demo>

### 分页吸底

<demo src="../example/demos/StickyOrderPager.zh-CN.tsx"></demo>

### 千行虚拟滚动

<demo src="../example/demos/VirtualBinDirectory.zh-CN.tsx"></demo>

### 虚拟滚动与展开详情

<demo src="../example/demos/ExpandableVirtualBins.zh-CN.tsx"></demo>

### 按数据展开网点

先打开远程网点加载子行，再单独展开已加载子网点。调用 expandAll() 时，展开记录按 data 中的网点重新生成，已加载子行仍可显示。

<demo src="../example/demos/ExpandSourceBranches.zh-CN.tsx"></demo>

## 数据操作与状态

### 排序与分页

<demo src="../example/demos/PaginatedOrders.zh-CN.tsx"></demo>

### 跨页行选择

<demo src="../example/demos/CrossPageOrders.zh-CN.tsx"></demo>

### 订单状态与金额汇总

<demo src="../example/demos/OrderTotals.zh-CN.tsx"></demo>

### 空数据

<demo src="../example/demos/EmptyOrders.zh-CN.tsx"></demo>

### 加载中

<demo src="../example/demos/LoadingOrders.zh-CN.tsx"></demo>

## 补充示例

### 自定义表头

<demo src="../example/demos/CustomHeader.zh-CN.tsx"></demo>

### 自定义行

<demo src="../example/demos/CustomRow.zh-CN.tsx"></demo>

### 自定义表体

<demo src="../example/demos/CustomBody.zh-CN.tsx"></demo>

### 发货清单

<demo src="../example/demos/TableDemo.zh-CN.tsx"></demo>

### 选择仓库

<demo src="../example/demos/TableSelectionDemo.zh-CN.tsx"></demo>

### 树形行

<demo src="../example/demos/TableExpansionDemo.zh-CN.tsx"></demo>

### 合并单元格

<demo src="../example/demos/TableSpanDemo.zh-CN.tsx"></demo>

### 虚拟列表拖拽

<demo src="../example/demos/TableVirtualDemo.zh-CN.tsx"></demo>

### 自定义单元格

<demo src="../example/demos/CustomCell.zh-CN.tsx"></demo>

### 独立排序与筛选

<demo src="../example/demos/HeadlessTableDemo.zh-CN.tsx"></demo>

## 分页布局与控制

### 只替换分页内容，保留 Table 的吸底布局

使用自定义控件设置页码和每页行数。表格负责切分数据，分页栏仍相对外部滚动容器吸底。

<demo src="../example/demos/ManagedTablePagination.zh-CN.tsx"></demo>

### 分页挂载到外部容器

先翻页并填写备注，再把分页栏移到表格内部、外部元素或选择器指定的位置。页码和备注随分页栏一起移动。

<demo src="../example/demos/ExternalTablePagination.zh-CN.tsx"></demo>

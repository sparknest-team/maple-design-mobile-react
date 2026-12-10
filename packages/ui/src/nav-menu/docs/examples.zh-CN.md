## 基础示例

### 横向筛选栏

分类使用纵向选项，地区横向平铺；普通面板默认通栏。更多筛选通过 `popupLayout="full"` 撑满筛选栏下方可视区域，自定义内容负责草稿、应用、重置及固定底部操作区。

<demo src="../example/demos/NavMenuDemo.zh-CN.tsx"></demo>

## 布局与排列

### 长内容与固定操作区

普通面板限制在剩余可视区域内，长列表在面板内滚动；铺满面板的正文独立滚动，底部按钮始终保留。展开时锁定背景滚动。

<demo src="../example/demos/LongFilterPanel.zh-CN.tsx"></demo>

## 数据与状态控制

### 受控状态与禁用

<demo src="../example/demos/ControlledOrderFilters.zh-CN.tsx"></demo>

## 交互与控制

### 面板状态与关闭

<demo src="../example/demos/OrderFilterPanelState.zh-CN.tsx"></demo>

## 更多示例

### 入口与选中值独立管理

在自定义面板中选择配送方式，再打开并直接关闭。根入口与所选配送方式保持独立。

<demo src="../example/demos/NavMenuBusinessSelection.zh-CN.tsx"></demo>

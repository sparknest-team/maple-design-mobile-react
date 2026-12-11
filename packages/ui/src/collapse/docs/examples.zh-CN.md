## 基础示例

### 基础用法

<demo src="../example/demos/CollapseDemo.zh-CN.tsx"></demo>

## 外观与状态

### 禁用

<demo src="../example/demos/Disabled.zh-CN.tsx"></demo>

## 布局与排列

### 嵌套面板

<demo src="../example/demos/Nested.zh-CN.tsx"></demo>

### 展开间距

<demo src="../example/demos/Offset.zh-CN.tsx"></demo>

### 展开图标位置

用两个按钮切换图标位置及显示状态。

<demo src="../example/demos/IconPosition.zh-CN.tsx"></demo>

## 内容与展示

### 手风琴模式

<demo src="../example/demos/Accordion.zh-CN.tsx"></demo>

### 边框与分隔线

<demo src="../example/demos/Borders.zh-CN.tsx"></demo>

### 额外节点

<demo src="../example/demos/Extra.zh-CN.tsx"></demo>

### 展开图标

<demo src="../example/demos/ExpandIcon.zh-CN.tsx"></demo>

### 隐藏时销毁

收起面板，过渡结束后其内容会从 DOM 中移除。

<demo src="../example/demos/DestroyOnHide.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义样式

<demo src="../example/demos/CustomStyle.zh-CN.tsx"></demo>

## 交互与控制

### 切换全部

分别试用反转、全部展开和全部收起，观察跳过禁用面板时的差异。

<demo src="../example/demos/ToggleAll.zh-CN.tsx"></demo>

### 容器恢复后的收起状态

本例使用 React 19.2 的 Activity。先修改草稿，点击「收起时隐藏容器」，再点击「恢复容器」。草稿面板保持收起。再次展开时，已卸载的内容会从初始值重新创建。

<demo src="../example/demos/CollapseActivity.zh-CN.tsx"></demo>

可以折叠 / 展开的内容区域。示例与 Cedar Design Web 保持一致，布局按移动端换行。

## 基础示例

### 基础用法

用于将复杂的内容区域分组和隐藏，可折叠或展开。默认可以展开多个面板。

<demo src="../example/demos/CollapseDemo.zh-CN.tsx"></demo>

## 外观与状态

### 禁用

通过 `disabled` 禁用面板。

<demo src="../example/demos/Disabled.zh-CN.tsx"></demo>

## 布局与排列

### 嵌套面板

面板多层嵌套。

<demo src="../example/demos/Nested.zh-CN.tsx"></demo>

### 展开间距

通过 `offset` 控制展开面板之间的间距。

<demo src="../example/demos/Offset.zh-CN.tsx"></demo>

### 展开图标位置

通过 `expandIconPosition` 属性设置展开图标的位置。

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。标题文字与扩展内容继承阅读方向，展开状态不因切换方向改变。expandIconPosition 的 left/right 始终表示物理侧，不改为逻辑起止；自定义展开图形不额外镜像。

<demo src="../example/demos/IconPosition.zh-CN.tsx"></demo>

## 内容与展示

### 手风琴模式

通过 `accordion` 开启手风琴模式，同时只能打开一个面板。手风琴模式下 `value` 仍为数组，最多包含一项。

<demo src="../example/demos/Accordion.zh-CN.tsx"></demo>

### 边框与分隔线

比较外边框和面板间分隔线，分别展开面板观察两种装饰的边界。

<details>
<summary>配置说明与使用限制</summary>

#### 无边框模式

通过设置 `bordered={false}` 隐藏边框。

#### 分割线

通过 `divider` 控制面板之间的分割线。

</details>

<demo src="../example/demos/Borders.zh-CN.tsx"></demo>

### 额外节点

通过 `extra` 可以设置额外节点。点击 `extra` 区域不会触发展开。

<demo src="../example/demos/Extra.zh-CN.tsx"></demo>

### 展开图标

为展开项自定义展开图标。父级 `expandIcon` 渲染函数会下发给未自定义图标的子项。

<demo src="../example/demos/ExpandIcon.zh-CN.tsx"></demo>

### 隐藏时销毁

通过设置 `destroyOnHide` 可以让面板内容在隐藏时销毁。

<demo src="../example/demos/DestroyOnHide.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义样式

自定义面板样式。

<demo src="../example/demos/CustomStyle.zh-CN.tsx"></demo>

## 交互与控制

### 切换全部

通过 `toggleAll` 批量展开 / 收起面板。手风琴模式下不可用。

<demo src="../example/demos/ToggleAll.zh-CN.tsx"></demo>

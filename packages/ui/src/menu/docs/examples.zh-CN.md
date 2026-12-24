用于收纳针对当前对象的临时命令，例如更多操作、右键菜单和按钮的附加操作。选择表单数据请使用 [Select](/zh-CN/components/select/)；选择层级数据请使用 [Cascader](/zh-CN/components/cascader/)。

使用 `placement` 设置弹出方向，默认 `bottom`；`cover` 控制是否覆盖触发元素。通过 `autoFitPopupWidth` 使菜单与触发元素同宽，`popupMaxHeight` 限制菜单高度。

## 基础示例

### 更多操作

通过子元素传入触发元素，通过 `options` 定义命令。`type: 'divider'` 渲染分隔线。

<demo src="../example/demos/MenuDemo.zh-CN.tsx"></demo>

## 外观与状态

### 禁用状态

`disabled` 加在菜单上禁用整个浮层，加在选项上只禁用该项及其后代。

<demo src="../example/demos/DisabledMenuActions.zh-CN.tsx"></demo>

## 选项与层级

### 分组、子菜单与选项内容

比较平级分组、层级菜单和自定义选项内容。展开子菜单或选择选项，观察各自的数据层级；受控选中与外部定位独立展示。

<details>
<summary>配置说明与使用限制</summary>

#### 选项分组

在 `options` 中使用 `{ type: 'group', children }` 分组，不需要额外的分组组件。分组只负责视觉分隔，不增加子项层级。

#### 多级菜单

带 `children` 的普通选项自动成为子菜单。所有层级的子菜单共用 `submenuTrigger`，移动端默认点击展开；改成 `'hover'` 时同样对所有层级生效，不能逐项配置，避免同一棵菜单里出现两种展开方式。

#### 自定义选项内容

选项的 `label`、`icon`、`extra` 都支持文本、ReactNode 或接收 `{ option, active, level }` 的渲染函数。需要统一渲染整组数据时，使用 `optionLabel`、`optionIcon`、`optionExtra` 渲染属性。

`active` 只表示当前选项自身是否匹配菜单的选中值。选中子项时，父分支的 `active` 仍为 `false`；后代选中及展开状态只用于组件内部的路径强调，不作为渲染参数公开。根 Menu 使用 `modelValue/defaultValue` 控制选中值、`open/defaultOpen` 控制展开。`MenuOption` 的视觉强调统一使用 `highlight`，不会改变选中值。

</details>

<demo src="../example/demos/FileActionGroups.zh-CN.tsx"></demo>

### 选中与视觉强调

对比渲染函数、渲染属性和手写 MenuOption。父分支可以有选中路径样式，但 `active` 仍为 `false`；`highlight` 也不会把选项变成选中值。

<demo src="../example/demos/RenderActiveMenuChoice.zh-CN.tsx"></demo>

### 选项值

动态增删或调整选项顺序时，为每个命令设置稳定且唯一的 `value`。数字 `0`、字符串 `'0'` 和布尔值 `false` 是不同的选项值。

## 触发与定位

### 右键菜单

在目标区域内点击鼠标右键触发，需要同时设置 `trigger="contextMenu"` 和 `alignPoint`。菜单固定在本次右键触发的位置，移动鼠标不会改变位置；再次右键时才更新定位点。

<demo src="../example/demos/ContextFileActions.zh-CN.tsx"></demo>

### 与 SplitButton 组合

[SplitButton](/zh-CN/components/split-button/) 已封装按钮与下拉命令菜单的组合，并通过 `MenuOption` 定义附加操作。

### 触发方式

<demo src="../example/demos/ChooseMenuTrigger.zh-CN.tsx"></demo>

### 弹出方向

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。子级沿阅读方向展开；进入子级与返回父级的左右键跟随当前方向，上下键与首尾定位保持顺序并跳过禁用项。挂载到外部容器的菜单继承来源方向，切换方向不改变选中值。

使用 `placement` 设置菜单相对触发元素的首选方位，可选值见 Menu Props。空间不足时允许自动调整，最终位置可能与首选方位不同。

<demo src="../example/demos/PlaceFileMenu.zh-CN.tsx"></demo>

### 定位策略

根菜单和各级子菜单响应式使用同一 `strategy`，默认 `absolute`，可选 `fixed`。切换策略不会改变激活值或主动关闭菜单。`popupContainer` 独立控制挂载位置；`fixed` 不保证脱离 transform 祖先的包含块。

<demo src="../example/demos/FixedFileMenu.zh-CN.tsx"></demo>

### 高度限制

<demo src="../example/demos/NestedMenuHeight.zh-CN.tsx"></demo>

### 切换触发元素

点击另一个由悬停打开的同级触发元素时，会关闭原菜单；点击子菜单内部不会关闭父菜单。

## 状态与内容定制

### 选中值与 select 事件

可使用 `modelValue` 管理当前激活值。激活命令时先触发 `onModelValueChange`，再触发 `onSelect(value, option, event)`；`onSelect` 表示激活菜单项，不表示表单值变化。

<demo src="../example/demos/SelectedFileFormat.zh-CN.tsx"></demo>

### 受控打开状态

<demo src="../example/demos/ControlledFileMenu.zh-CN.tsx"></demo>

### 页脚

<demo src="../example/demos/FileMenuFooter.zh-CN.tsx"></demo>

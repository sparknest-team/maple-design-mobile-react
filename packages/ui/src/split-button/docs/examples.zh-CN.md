## 基础示例

### 基础用法

主按钮执行发布，右侧按钮展开菜单；菜单项提供稳定的 value，并展示无权限的禁用项。

<demo src="../example/demos/SplitButtonDemo.zh-CN.tsx"></demo>

## 外观与状态

### 视觉变体

统一展示 default、outline、tonal、text 四种变体。

<demo src="../example/demos/SplitButtonVariants.zh-CN.tsx"></demo>

### 禁用状态

对比整体禁用、仅主按钮禁用、仅菜单按钮禁用。整体 disabled 优先，子按钮的 disabled: false 不能解除整体禁用。

<demo src="../example/demos/SplitButtonDisabledActions.zh-CN.tsx"></demo>

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/SplitButtonAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 浮层与连续选择

演示 bottom-start、8px 纵向偏移和 160px 最大高度。hideOnSelect=false 支持连续选择，页面显示最近选中的 value。

<demo src="../example/demos/SplitButtonRepeatSelection.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义图标

使用 icon 中的 open 状态旋转箭头。

<demo src="../example/demos/SplitButtonCustomIcon.zh-CN.tsx"></demo>

## 交互与控制

### 受控展开

使用 open 与 onOpenChange 控制菜单；外部按钮、菜单触发器和选中关闭会同步更新状态。

<demo src="../example/demos/SplitButtonControlledMenu.zh-CN.tsx"></demo>

## 异步与动态数据

### 异步操作

<demo src="../example/demos/SplitButtonAsyncAction.zh-CN.tsx"></demo>

## 更多示例

### 保存打开方法后切换禁用状态

在菜单禁用时保存打开方法。调用它时菜单仍关闭，取消禁用后再调用同一个方法即可打开菜单。

<demo src="../example/demos/SplitButtonRetainedOpen.zh-CN.tsx"></demo>

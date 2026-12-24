演示文案跟随顶部站点语言，不依赖局部 locale 激活。

禁用的分段复用 Button 禁用配色并关闭交互反馈；整体禁用同时移除组阴影，仅禁用菜单按钮会阻止菜单打开并关闭非受控的已打开菜单。

箭头通过 `icon` 属性显示，两段默认继承相同的 `variant`、`status` 和自定义颜色，图标布局不改变配色。

### 介绍

将主要操作按钮和关联操作菜单组合在一起。点击主按钮执行操作，点击右侧按钮展开菜单。

示例统一使用两端都支持的 `Message.info(...)`。默认选择后关闭；仅“浮层与连续选择”保留菜单，同时弹出 Message。outline / text 的箭头保持透明背景。

## 基础示例

### 基础用法

主按钮执行发布，右侧按钮展开菜单；菜单项提供稳定的 value，并展示无权限的禁用项。

<demo src="../example/demos/SplitButtonDemo.zh-CN.tsx"></demo>

## 外观与状态

### 视觉变体

统一展示 default、outline、tonal、text 四种变体。

<demo src="../example/demos/SplitButtonVariants.zh-CN.tsx"></demo>

### 禁用状态

对比整体禁用、仅主按钮禁用、仅菜单按钮禁用。整体 disabled 优先，子按钮的 `disabled: false` 不能解除整体禁用。

<demo src="../example/demos/SplitButtonDisabledActions.zh-CN.tsx"></demo>

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 五档尺寸

支持 xs、sm、md、lg、xl 五档尺寸，默认 md；窄屏自动换行。

#### 外观组合

适用于主操作和附加菜单。调整状态、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

<demo src="../example/demos/SplitButtonAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 浮层与连续选择

演示 `bottom-start`、8px 纵向偏移和 160px 最大高度。`hideOnSelect={false}` 支持连续选择，页面显示最近选中的 value。

通过 `placement` 设置附加菜单的弹出方向，可选值见 `MenuPlacement`。

菜单触发按钮默认使用本地化的“更多操作”名称；可通过 `triggerButtonProps` 提供 `aria-label` 或 `aria-labelledby` 覆盖。

主按钮位于阅读起点，菜单按钮位于阅读终点；LTR/RTL 切换不交换业务动作或额外触发选择。Enter/Space 保留原生按钮行为，菜单按钮支持上下键打开菜单并跳过禁用项，Home/End 定位首尾，Enter 选择，Escape 关闭并归还焦点。弹层继承触发按钮来源方向，start/end 对齐随方向变化，显式 left/right 保持物理侧。自定义向下图形不额外镜像。

<demo src="../example/demos/SplitButtonRepeatSelection.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义图标

使用 `icon` 回调中的 `open` 状态旋转箭头，两端使用相同图标。

<demo src="../example/demos/SplitButtonCustomIcon.zh-CN.tsx"></demo>

## 交互与控制

### 受控展开

外部控制按钮调用 `event.stopPropagation()`，避免同一次点击冒泡到 document 后又关闭菜单；正常点击外部仍会关闭。

使用 `open` 与 `onOpenChange` 双向控制菜单；外部按钮、菜单触发器和选中关闭会同步更新状态。

<demo src="../example/demos/SplitButtonControlledMenu.zh-CN.tsx"></demo>

## 异步与动态数据

### 异步操作

`onClick` 为普通通知事件，组件不处理监听器返回值，也不会自动切换加载状态。`buttonProps.loading` 由业务控制，异步操作建议在完成后恢复。禁用或加载中的链接会移除有效 `href`。

<demo src="../example/demos/SplitButtonAsyncAction.zh-CN.tsx"></demo>

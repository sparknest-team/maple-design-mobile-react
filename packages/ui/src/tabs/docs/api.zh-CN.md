## Tabs API

从 `@maple-design/ui-react/tabs` 导入 `Tabs`、`TabPane`、`TabNav`、`TabsNavs`、`TabItem`、`TabsItems` 及对应类型。按需样式入口为 `@maple-design/ui-react/tabs/style`。

### Tabs 属性

原生 `fieldset` 禁用时会阻止页签切换和增删编辑，并丢弃在禁用期间结束的触摸滑动手势。启用 `swipeable` 后，由起始触点完成横向滑动时会切换到该方向上的下一个可用页签。`Tabs` 的 `ref`（类型 `TabsInstance`）指向根 `HTMLDivElement`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| number` | `undefined` | 受控激活页签的 `name`。 |
| `defaultValue` | `string \| number` | - | 非受控初始激活页签的 `name`。 |
| `variant` | `'line' \| 'card' \| 'outline' \| 'plain' \| 'capsule' \| 'enclosed'` | `'line'` | 页签导航栏视觉变体。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 页签尺寸档位。 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 页签栏排列方向。 |
| `indicatorPosition` | `'normal' \| 'reverse'` | `'normal'` | 选中指示线位于常规侧还是反向侧边缘。 |
| `justify` | `boolean` | `false` | 是否让各页签均匀平铺占满导航栏宽度。 |
| `activationMode` | `'manual' \| 'automatic'` | `'automatic'` | 键盘焦点移动模式：`automatic` 在焦点到达目标标签后自动切换选中项（调用方可在按键事件中取消默认处理）。 |
| `trigger` | `'click' \| 'hover'` | `'click'` | 指针切换页签的触发方式。 |
| `tabListAriaLabel` | `string` | - | 选项卡列表（`role="tablist"`）的无障碍标签名称。 |
| `scrollPosition` | `'start' \| 'end' \| 'center' \| 'auto' \| number` | `'auto'` | 激活页签自动滚动对齐位置或像素偏移量。 |
| `scrollButtons` | `boolean \| 'auto'` | `'auto'` | 页签溢出时翻页滚动按钮的显示策略。 |
| `editable` | `boolean` | `false` | 是否开启页签可关闭/新增编辑模式（由父组件响应事件更新列表）。 |
| `showAddButton` | `boolean` | `false` | 是否在导航栏显示新增页签按钮。 |
| `autoSwitch` | `boolean` | `false` | 处理 `onAdd` 添加事件后是否自动切换到最后一个可用页签。 |
| `lazyLoad` | `boolean` | `false` | 是否在页签首次激活时才挂载对应面板内容。 |
| `destroyOnHide` | `boolean` | `false` | 页签切走隐藏后是否销毁面板内容。 |
| `hideContent` | `boolean` | `false` | 是否仅渲染页签导航栏而隐藏面板区域。 |
| `animation` | `boolean` | `false` | 是否开启面板切换滑动过渡动画。 |
| `swipeable` | `boolean` | `false` | 是否允许横向触摸滑动面板切换页签。 |
| `tabClass` | `string` | - | 统一附加到各页签导航项的类名。 |
| `tabStyle` | `CSSProperties` | - | 统一附加到各页签导航项的内联样式。 |
| `itemClass` | `string` | - | 统一附加到各内容面板的类名。 |
| `itemStyle` | `CSSProperties` | - | 统一附加到各内容面板的内联样式。 |
| `itemWrapperClass` | `string` | - | 面板外层滚动/动画包装容器的附加类名。 |
| `itemWrapperStyle` | `CSSProperties` | - | 面板外层包装容器的内联样式。 |

### Tabs 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 放置 `TabPane`，或分离布局的 `TabsNavs` 与 `TabsItems`。 |

### Tabs 事件回调

切换页签时先调用 `onValueChange` 报告提议的页签名称，再调用 `onChange`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(name: string \| number) => void` | 请求切换到目标页签时首先触发。 |
| `onChange` | `(name: string \| number) => void` | 页签切换通知，在 `onValueChange` 之后触发。 |
| `onTabClick` | `(name: string \| number, event: Event) => void` | 点击页签标题时触发，额外携带原生事件对象。 |
| `onAdd` | `(event: Event) => void` | 点击新增页签按钮时触发。 |
| `onDelete` | `(name: string \| number, event: Event) => void` | 点击页签关闭按钮或按删除键请求移除页签时触发。 |

### TabPane、TabNav 与 TabItem 属性

`TabPane` 同时声明页签与面板；分离布局下使用相同的 `name` 关联 `TabNav`（导航项）与 `TabItem`（内容面板）。三者的 `ref` 均指向各自的 `HTMLDivElement`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `string \| number` | - | 页签与面板匹配的唯一标识（必填）。 |
| `disabled` | `boolean` | `false` | 禁用该页签（适用于 `TabPane` 与 `TabNav`）。 |
| `closable` | `boolean` | - | `editable` 模式下当前页签是否显示关闭按钮（适用于 `TabPane` 与 `TabNav`）。 |
| `itemVertical` | `boolean` | `false` | 页签图标与标题是否纵向堆叠排列（适用于 `TabPane` 与 `TabNav`）。 |
| `lazyLoad` | `boolean` | - | 单独覆盖当前面板的按需首次挂载策略（适用于 `TabPane` 与 `TabItem`）。 |
| `destroyOnHide` | `boolean` | - | 单独覆盖当前面板隐藏后是否卸载（适用于 `TabPane` 与 `TabItem`）。 |

### TabPane、TabNav 与 TabItem 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 页签标题内容（适用于 `TabPane` 与 `TabNav`）。 |
| `icon` | `ReactNode` | 页签前置图标节点（适用于 `TabPane` 与 `TabNav`）。 |
| `children` | `ReactNode` | `TabPane` / `TabItem` 的面板内容，或 `TabNav` 的自定义标题内容。 |

### TabsNavs 与 TabsItems 渲染属性

`TabsNavs` 与 `TabsItems` 用于在自定义分离布局中分别组织 `TabNav` 与 `TabItem`（`TabsItems` 的 `ref` 指向根 `HTMLDivElement`）。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `TabsNavs` 内放置 `TabNav` 列表；`TabsItems` 内放置 `TabItem` 列表。 |
| `prefix` | `ReactNode` | `TabsNavs` 导航栏起始端附加内容。 |
| `suffix` | `ReactNode` | `TabsNavs` 导航栏末端附加内容。 |
| `addIcon` | `ReactNode` | `TabsNavs` 自定义新增页签按钮图标。 |

### TabsNavs 实例方法

通过 `TabsNavs` 的 `ref` 获取 `TabsNavsInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `resize` | `() => void` | 重新测量导航栏尺寸并更新选中指示线与滚动按钮状态。 |

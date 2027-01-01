## API

从 `@maple-design/ui-react/tabs` 导入 `Tabs`、`TabPane`、`TabNav`、`TabsNavs`、`TabItem`、`TabsItems` 及对应类型。按需样式入口为 `@maple-design/ui-react/tabs/style`。

### Tabs Props

原生 `fieldset` 禁用时会阻止页签切换和增删编辑，并丢弃在禁用期间结束的触摸滑动手势。启用 `swipeable` 后，由起始触点完成横向滑动时会切换到该方向上的下一个可用页签。`Tabs` 的 `ref`（类型 `TabsInstance`）指向根 `HTMLDivElement`。

需要在离开当前页签前校验未保存表单草稿、异步请求权限或弹窗二次确认时，通过前置守卫属性 `beforeChange(name, previousName)` 与事后纯通知回调 `onChange` 分离处理：未配置 `beforeChange` 时切换完全同步；配置 `beforeChange` 且返回 `Promise` 等待期间，根 `.mp-tabs` 自动标记 `aria-busy="true"` 并忽略对同一待定目标页签的重复点击（若用户改点另一新页签则自动以新请求取代旧请求；受控 `value` 或 `beforeChange` 变更或组件卸载时自动取消待定请求）；当返回 `false` 或 Promise reject 时中止切换，既不修改非受控选中态也不触发 `onChange`，确保埋点与下游状态同步零误报。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控激活页签的 `name`。 | `string \| number` | `undefined` |
| `defaultValue` | 非受控初始激活页签的 `name`。 | `string \| number` | - |
| `variant` | 页签导航栏视觉变体。 | `'line' \| 'card' \| 'outline' \| 'plain' \| 'capsule' \| 'enclosed'` | `'line'` |
| `size` | 页签尺寸档位。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `orientation` | 页签栏排列方向。 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `indicatorPosition` | 选中指示线位于常规侧还是反向侧边缘。 | `'normal' \| 'reverse'` | `'normal'` |
| `justify` | 是否让各页签均匀平铺占满导航栏宽度。 | `boolean` | `false` |
| `activationMode` | 键盘焦点移动模式：`automatic` 在焦点到达目标标签后自动切换选中项（调用方可在按键事件中取消默认处理）。 | `'manual' \| 'automatic'` | `'automatic'` |
| `trigger` | 指针切换页签的触发方式。 | `'click' \| 'hover'` | `'click'` |
| `tabListAriaLabel` | 选项卡列表（`role="tablist"`）的无障碍标签名称。 | `string` | - |
| `scrollPosition` | 激活页签自动滚动对齐位置或像素偏移量。 | `'start' \| 'end' \| 'center' \| 'auto' \| number` | `'auto'` |
| `scrollButtons` | 页签溢出时翻页滚动按钮的显示策略。 | `boolean \| 'auto'` | `'auto'` |
| `editable` | 是否开启页签可关闭/新增编辑模式（由父组件响应事件更新列表）。 | `boolean` | `false` |
| `showAddButton` | 是否在导航栏显示新增页签按钮。 | `boolean` | `false` |
| `autoSwitch` | 处理 `onAdd` 添加事件后是否自动切换到最后一个可用页签。 | `boolean` | `false` |
| `lazyLoad` | 是否在页签首次激活时才挂载对应面板内容。 | `boolean` | `false` |
| `destroyOnHide` | 页签切走隐藏后是否销毁面板内容。 | `boolean` | `false` |
| `hideContent` | 是否仅渲染页签导航栏而隐藏面板区域。 | `boolean` | `false` |
| `animation` | 是否开启面板切换滑动过渡动画。 | `boolean` | `false` |
| `swipeable` | 是否允许横向触摸滑动面板切换页签。 | `boolean` | `false` |
| `flush` | 取消面板内容区默认内边距；子面板可通过同名属性单独覆盖。 | `boolean` | `false` |
| `beforeChange` | 切换页签前的同步或异步守卫，接收 `(name, previousName)`；Promise 等待期间在根元素设置 `aria-busy="true"` 并防重同一目标请求，返回 `false` 或 reject 时阻止页签切换且不触发 `onChange`。 | `(name: TabsName, previousName: TabsName \| undefined) => boolean \| void \| Promise<boolean \| void>` | - |
| `tabClass` | 统一附加到各页签导航项的类名。 | `string` | - |
| `tabStyle` | 统一附加到各页签导航项的内联样式。 | `CSSProperties` | - |
| `itemClass` | 统一附加到各内容面板的类名。 | `string` | - |
| `itemStyle` | 统一附加到各内容面板的内联样式。 | `CSSProperties` | - |
| `itemWrapperClass` | 面板外层滚动/动画包装容器的附加类名。 | `string` | - |
| `itemWrapperStyle` | 面板外层包装容器的内联样式。 | `CSSProperties` | - |

### Tabs Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 放置 `TabPane`，或分离布局的 `TabsNavs` 与 `TabsItems`。 |

### Tabs Events

切换页签时先调用 `onChange` 报告提议的页签名称，再调用 `onChange`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(name: string \| number) => void` | 页签切换通知。 |
| `onTabClick` | `(name: string \| number, event: Event) => void` | 点击页签标题时触发，额外携带原生事件对象。 |
| `onAdd` | `(event: Event) => void` | 点击新增页签按钮时触发。 |
| `onDelete` | `(name: string \| number, event: Event) => void` | 点击页签关闭按钮或按删除键请求移除页签时触发。 |

### TabPane / TabNav / TabItem Props

`TabPane` 同时声明页签与面板；分离布局下使用相同的 `name` 关联 `TabNav`（导航项）与 `TabItem`（内容面板）。三者的 `ref` 均指向各自的 `HTMLDivElement`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 页签与面板匹配的唯一标识（必填）。 | `string \| number` | - |
| `disabled` | 禁用该页签（适用于 `TabPane` 与 `TabNav`）。 | `boolean` | `false` |
| `closable` | `editable` 模式下当前页签是否显示关闭按钮（适用于 `TabPane` 与 `TabNav`）。 | `boolean` | - |
| `itemVertical` | 页签图标与标题是否纵向堆叠排列（适用于 `TabPane` 与 `TabNav`）。 | `boolean` | `false` |
| `lazyLoad` | 单独覆盖当前面板的按需首次挂载策略（适用于 `TabPane` 与 `TabItem`）。 | `boolean` | - |
| `destroyOnHide` | 单独覆盖当前面板隐藏后是否卸载（适用于 `TabPane` 与 `TabItem`）。 | `boolean` | - |
| `flush` | 单独覆盖当前面板是否取消默认内边距（适用于 `TabPane` 与 `TabItem`）。 | `boolean` | - |

### TabPane / TabNav / TabItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 页签标题内容（适用于 `TabPane` 与 `TabNav`）。 |
| `icon` | `ReactNode` | 页签前置图标节点（适用于 `TabPane` 与 `TabNav`）。 |
| `children` | `ReactNode` | `TabPane` / `TabItem` 的面板内容，或 `TabNav` 的自定义标题内容。 |

### TabsNavs / TabsItems Slots

`TabsNavs` 与 `TabsItems` 用于在自定义分离布局中分别组织 `TabNav` 与 `TabItem`（`TabsItems` 的 `ref` 指向根 `HTMLDivElement`）。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `TabsNavs` 内放置 `TabNav` 列表；`TabsItems` 内放置 `TabItem` 列表。 |
| `prefix` | `ReactNode` | `TabsNavs` 导航栏起始端附加内容。 |
| `suffix` | `ReactNode` | `TabsNavs` 导航栏末端附加内容。 |
| `addIcon` | `ReactNode` | `TabsNavs` 自定义新增页签按钮图标。 |

### TabsNavs Methods

通过 `TabsNavs` 的 `ref` 获取 `TabsNavsInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `resize` | `() => void` | 重新测量导航栏尺寸并更新选中指示线与滚动按钮状态。 |

## Types

```ts
import {
  TabNav,
  TabItem,
  TabPane,
  TabsItems,
  TabsNavs,
  Tabs,
  type TabItemInstance,
  type TabItemProps,
  type TabItemSlots,
  type TabNavInstance,
  type TabNavProps,
  type TabNavSlots,
  type TabPaneInstance,
  type TabPaneProps,
  type TabPaneSlots,
  type TabsEmits,
  type TabsInstance,
  type TabsItemsInstance,
  type TabsItemsProps,
  type TabsItemsSlots,
  type TabsName,
  type TabsNavsExpose,
  type TabsNavsInstance,
  type TabsNavsProps,
  type TabsNavsSlots,
  type TabsProps,
  type TabsSlots,
  type TabsVariant,
} from '@maple-design/ui-react'
```

```ts
export type TabsName = string | number
export type TabsVariant = "line" | "card" | "outline" | "plain" | "capsule" | "enclosed"
export type TabPaneSlots = TabNavSlots
export type TabItemSlots = TabsSlots
export type TabsItemsSlots = TabsSlots
export type TabsInstance = HTMLDivElement
export type TabNavInstance = HTMLDivElement
export type TabPaneInstance = HTMLDivElement
export type TabItemInstance = HTMLDivElement
export type TabsItemsInstance = HTMLDivElement
export type TabsNavsInstance = TabsNavsExpose
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-tabs-active-font-weight` | `var(--mp-sys-font-weight-semibold)` | `font-weight` |
| `--mp-tabs-active-shadow` | `none` | `box-shadow` |
| `--mp-tabs-animation-duration` | `var(--mp-sys-motion-duration-standard)` | `animation` |
| `--mp-tabs-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-tabs-border-color` | `var(--mp-sys-color-border-default)` | `background`, `border-color` |
| `--mp-tabs-border-width` | `var(--mp-sys-border-width)` | `border`, `bottom`, `height`, `margin-inline-start` |
| `--mp-tabs-capsule-border-radius` | `var(--mp-sys-radius-lg)` | `border-radius` |
| `--mp-tabs-content-padding` | `var(--mp-sys-space-5)` | `padding-block`, `padding-inline-start` |
| `--mp-tabs-control-height` | `var(--mp-sys-control-height-xs)` | `min-height`, `min-width` |
| `--mp-tabs-focus-offset` | `-3px` | 组件样式 |
| `--mp-tabs-focus-width` | `2px` | 组件样式 |
| `--mp-tabs-group-padding` | `var(--mp-sys-space-2)` | `padding` |
| `--mp-tabs-header-padding` | `var(--mp-sys-space-4)` | `padding-inline` |
| `--mp-tabs-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-tabs-icon-gap` | `var(--mp-sys-space-3)` | `gap` |
| `--mp-tabs-indicator-border-radius` | `1px` | `border-radius` |
| `--mp-tabs-indicator-size` | `2px` | `height`, `width` |
| `--mp-tabs-muted-background-color` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-tabs-nav-gap` | `var(--mp-sys-space-2)` | `gap` |
| `--mp-tabs-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-tabs-size-lg-tab-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-tabs-size-lg-tab-height` | `var(--mp-sys-control-height-lg)` | `min-height` |
| `--mp-tabs-size-lg-tab-padding` | `10px var(--mp-sys-space-7)` | `padding` |
| `--mp-tabs-size-md-tab-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-tabs-size-md-tab-height` | `var(--mp-sys-control-height-md)` | `min-height` |
| `--mp-tabs-size-md-tab-padding` | `var(--mp-sys-space-4) var(--mp-sys-space-6)` | `padding` |
| `--mp-tabs-size-sm-tab-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-tabs-size-sm-tab-height` | `var(--mp-sys-control-height-sm)` | `min-height` |
| `--mp-tabs-size-sm-tab-padding` | `var(--mp-sys-space-3) var(--mp-sys-space-5)` | `padding` |
| `--mp-tabs-size-xl-tab-font-size` | `var(--mp-sys-font-size-xl)` | `font-size` |
| `--mp-tabs-size-xl-tab-height` | `var(--mp-sys-control-height-xl)` | `min-height` |
| `--mp-tabs-size-xl-tab-padding` | `var(--mp-sys-space-5) var(--mp-sys-space-8)` | `padding` |
| `--mp-tabs-size-xs-tab-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-tabs-size-xs-tab-height` | `var(--mp-sys-control-height-xs)` | `min-height` |
| `--mp-tabs-size-xs-tab-padding` | `var(--mp-sys-space-2) var(--mp-sys-space-4)` | `padding` |
| `--mp-tabs-tab-gap` | `var(--mp-sys-space-2)` | `gap`, `margin-inline-start` |
| `--mp-tabs-title-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tabs-title-text-color-active` | `var(--mp-sys-color-content-accent)` | `background`, `border-bottom-color`, `color` |
| `--mp-tabs-title-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-tabs-touch-target` | `var(--mp-sys-control-touch-target)` | `min-height`, `min-width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-tabs-background-color: var(--mp-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

## API

从 `@maple-design/ui-react/nav-menu` 导入 `NavMenu`、`NavMenuItem`、`NavMenuProps`、`NavMenuInstance`。按需样式入口为 `@maple-design/ui-react/nav-menu/style`。

### NavMenu Props

当前激活入口（`activeItem`）、单个入口内的选中值与面板展开状态各自独立。切换入口时复用同一层遮罩；服务端渲染多个内联面板时，水合前也只显示一层遮罩。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `activeItem` | 受控激活的业务入口 `name`。 | `NavMenuKey \| null` | `undefined` |
| `defaultActiveItem` | 非受控初始激活的业务入口 `name`。 | `NavMenuKey \| null` | `null` |
| `mode` | 导航栏排列方向。 | `'horizontal'` | `'horizontal'` |
| `size` | 导航栏尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `disabled` | 整组导航入口是否禁用。 | `boolean` | `false` |
| `popupContainer` | 组内面板默认挂载容器；传 `false` 时原地渲染。 | `string \| HTMLElement \| false` | - |
| `popupClass` | 组内下拉面板附加类名。 | `string` | - |
| `overlay` | 是否显示组内共用的背景遮罩。 | `boolean` | `true` |
| `overlayClosable` | 点击遮罩时是否请求关闭组内已打开的面板。 | `boolean` | `true` |
| `lockScroll` | 面板打开期间是否锁定背景滚动。 | `boolean` | `true` |
| `escToClose` | 按下 Escape 时是否请求关闭组内已打开的面板。 | `boolean` | `true` |
| `zIndex` | 自定义共用遮罩与面板的叠放层级。 | `number` | - |

### NavMenu Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明 `NavMenu.Item`（或 `NavMenuItem`）业务入口列表。 |

### NavMenu Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onActiveItemChange` | `(key: NavMenuKey \| null) => void` | 激活的业务入口发生变化时触发。 |

### NavMenu Methods

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `close` | `() => void` | 关闭当前组内所有已打开的入口面板。 |
| `resize` | `() => void` | 重新测量导航栏边界并更新面板定位。 |
| `setActiveItem` | `(key: NavMenuKey \| null) => void` | 以编程方式切换当前激活的业务入口。 |

### NavMenuItem Props

组内多个入口同时打开或切换时，取第一个已打开入口的挂载容器配置；点击遮罩或按 Escape 会请求关闭该组所有已打开的面板。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 业务入口唯一标识，与 `NavMenu` 的 `activeItem` 对应。 | `NavMenuKey` | - |
| `value` | 该入口内受控选中的选项键值。 | `NavMenuKey \| null` | `undefined` |
| `defaultValue` | 该入口内非受控初始选中的选项键值。 | `NavMenuKey \| null` | `null` |
| `options` | 面板内的选项、分组或分隔线数据。 | `NavMenuOption[]` | `[]` |
| `fieldNames` | 将 `key`、`label`、`children`、`disabled` 映射为业务字段名。 | `NavMenuFieldNames` | - |
| `highlight` | 是否高亮显示入口触发按钮。 | `boolean` | `undefined` |
| `disabled` | 是否禁用当前入口；未指定时继承 `NavMenu` 的 `disabled`。 | `boolean` | `undefined` |
| `open` | 受控控制当前入口面板的展开状态。 | `boolean` | `undefined` |
| `defaultOpen` | 当前入口面板的非受控初始展开状态。 | `boolean` | `false` |
| `hideOnSelect` | 在面板内完成选择后是否自动收起面板。 | `boolean` | `true` |
| `unmountOnClose` | 面板收起后是否销毁内部 DOM。 | `boolean` | `false` |
| `popupLayout` | 弹层尺寸布局模式（撑满宽度或铺满剩余可视区域）。 | `'full-width' \| 'full'` | `'full-width'` |
| `optionsMode` | 面板内选项列表的排列方向。 | `'vertical' \| 'horizontal'` | `'vertical'` |
| `popupContainer` | 覆盖当前入口面板的挂载容器。 | `string \| HTMLElement \| false` | - |
| `popupClass` | 当前入口面板的附加类名。 | `string` | - |
| `popupStyle` | 当前入口面板的内联样式。 | `CSSProperties` | - |

### NavMenuItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `label` | `ReactNode \| ((context: NavMenuRenderContext) => ReactNode)` | 入口按钮显示的标题内容。 |
| `children` | `ReactNode \| ((scope: NavMenuItemSlotProps) => ReactNode)` | 自定义入口触发内容或基于 `{ value, selectedOption, active, open, select, close }` 渲染。 |
| `renderLabel` | `(scope: NavMenuItemSlotProps) => ReactNode` | 根据入口状态上下文自定义入口标签。 |
| `renderIcon` | `(scope: NavMenuItemSlotProps) => ReactNode` | 根据入口状态上下文自定义入口右侧指示图标。 |
| `renderContent` | `(scope: NavMenuItemSlotProps) => ReactNode` | 自定义下拉面板完整内容，可通过 `scope.select` 与 `scope.close` 提交选择并收起。 |
| `renderOptionLabel` | `(scope: NavMenuRenderContext) => ReactNode` | 根据 `{ option, active, expanded, level }` 自定义面板内候选项标签。 |
| `renderOptionIcon` | `(scope: NavMenuRenderContext) => ReactNode` | 根据 `{ option, active, expanded, level }` 自定义面板内候选项前置图标。 |
| `renderOptionExtra` | `(scope: NavMenuRenderContext) => ReactNode` | 根据 `{ option, active, expanded, level }` 自定义面板内候选项尾部内容。 |

### NavMenuItem Events

选择候选项时，依次触发 `onValueChange`、`onChange`，最后触发 `onSelect`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: NavMenuKey \| null) => void` | 请求更新入口选中值时首先触发。 |
| `onChange` | `(value: NavMenuKey \| null) => void` | 入口选中值变化通知，在 `onValueChange` 之后、`onSelect` 之前触发。 |
| `onSelect` | `(value: NavMenuKey \| null, option?: NavMenuOption, event?: Event) => void` | 选中候选项时触发，携带键值、原始选项对象（若存在）及触发事件。 |
| `onOpenChange` | `(open: boolean) => void` | 当前入口面板展开状态请求变更时触发。 |

### NavMenuItem Methods

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `select` | `(key: NavMenuKey \| null, event?: Event) => void` | 以编程方式选中该入口下的指定键值。 |
| `close` | `() => void` | 关闭当前入口面板。 |
| `setOpen` | `(open: boolean) => void` | 设置当前入口面板的打开或关闭状态。 |

## Types

```ts
import {
  NavMenu,
  NavMenuItem,
  type NavMenuContent,
  type NavMenuExpose,
  type NavMenuFieldNames,
  type NavMenuInstance,
  type NavMenuItemExpose,
  type NavMenuItemInstance,
  type NavMenuItemProps,
  type NavMenuItemSlotProps,
  type NavMenuKey,
  type NavMenuMode,
  type NavMenuOption,
  type NavMenuPopupLayout,
  type NavMenuProps,
  type NavMenuRenderContext,
} from '@maple-design/ui-react'
```

`NavMenuKey` 为 `string | number`。`NavMenuOption` 包含 `key`、`label`、`icon`、`extra`、`children`、`disabled`、`show`、`props`，且 `type` 支持 `'item' | 'group' | 'divider'`；`label`、`icon`、`extra` 均支持传入 `ReactNode` 或接收 `NavMenuRenderContext` 的渲染函数。数字 `0` 和空字符串 `""` 均为有效 `key`；普通 `'item'` 节点缺少 `key` 或存在重复 `key` 时会抛出错误。`disabled` 状态向子孙节点继承，`show: false` 的隐藏项及其子树不会渲染。上述类型均从 `@maple-design/ui-react` 导出。

## 阅读方向与键盘交互

`NavMenu` 继承最近的原生 `dir`（或 `LocaleProvider` 阅读方向），支持运行时动态切换与局部覆盖。在顶部导航栏中，`ArrowLeft` / `ArrowRight` 按当前阅读方向移动焦点，`Home` / `End` 聚焦首尾可用入口；`ArrowDown` 展开当前入口的选项面板，`Escape` 关闭面板并将焦点移回触发入口。选项面板内的水平方向键随阅读方向翻转，`ArrowUp` / `ArrowDown` 保持纵向顺序。通过 Portal 挂载的面板继承触发入口的阅读方向，切换阅读方向不会清空当前筛选状态或已选中项。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-nav-menu-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-nav-menu-arrow-size` | `6px` | `height`, `width` |
| `--mp-nav-menu-background-color` | `var(--mp-sys-color-surface-overlay)` | `background` |
| `--mp-nav-menu-border-color` | `var(--mp-sys-color-border-default)` | `border-top` |
| `--mp-nav-menu-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-nav-menu-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-nav-menu-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-nav-menu-gap` | `8px` | `gap` |
| `--mp-nav-menu-height` | `48px` | `inset`, `min-height` |
| `--mp-nav-menu-padding` | `12px 16px` | `padding` |
| `--mp-nav-menu-panel-padding` | `12px` | `padding`, `padding-bottom` |
| `--mp-nav-menu-size-lg-height` | `56px` | `inset`, `min-height` |
| `--mp-nav-menu-size-sm-height` | `40px` | `inset`, `min-height` |
| `--mp-nav-menu-size-xl-height` | `64px` | `inset`, `min-height` |
| `--mp-nav-menu-size-xs-height` | `32px` | `inset`, `min-height` |
| `--mp-nav-menu-transition-duration` | `200ms` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-nav-menu-color-active: var(--mp-sys-color-action-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

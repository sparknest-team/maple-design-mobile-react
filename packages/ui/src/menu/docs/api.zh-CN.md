## API

从 `@maple-design/ui-react/menu` 导入 `Menu`、`MenuOption`、`MenuProps`、`MenuInstance`。按需样式入口为 `@maple-design/ui-react/menu/style`。

### Menu Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `options` | 提供菜单项（`type: 'item'`）、分组（`type: 'group'`）或分隔线（`type: 'divider'`）数据。 | `MenuOptionData[]` | `[]` |
| `fieldNames` | 将 `label`、`value`、`children`、`disabled` 映射为业务数据字段名。 | `MenuFieldNames` | - |
| `modelValue` | 受控选中值。 | `MenuValue` | `undefined` |
| `defaultValue` | 非受控初始选中值。 | `MenuValue` | `undefined` |
| `size` | 菜单尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `submenuTrigger` | 子菜单展开触发方式。 | `'click' \| 'hover'` | `'click'` |
| `hideOnSelect` | 选中菜单项后是否自动关闭菜单。若选择回调中关闭并重新打开菜单，新打开的菜单保持可见。 | `boolean` | `true` |
| `disabled` | 是否禁用菜单触发与交互。 | `boolean` | `false` |
| `trigger` | 触发弹层的方式，支持点击、悬停或右键菜单（`'context-menu'`）等。 | `TriggerEvent \| readonly TriggerEvent[]` | `'click'` |
| `open` | 受控展开状态。 | `boolean` | `undefined` |
| `defaultOpen` | 非受控初始展开状态。 | `boolean` | `false` |
| `unmountOnClose` | 关闭后是否卸载菜单弹层内容。 | `boolean` | `false` |
| `placement` | 菜单相对于触发元素的弹出方位。 | `MenuPlacement` | `'bottom'` |
| `reference` | 外部触发锚点元素或选择器。 | `HTMLElement \| SVGElement \| string` | `undefined` |
| `strategy` | 弹层 CSS 定位策略。 | `'absolute' \| 'fixed'` | `'absolute'` |
| `popupContainer` | 弹层挂载容器；传 `false` 时原地渲染。 | `string \| HTMLElement \| false` | - |
| `popupClass` | 弹层容器附加类名。 | `PopupClassValue` | - |
| `offsetX` | 水平方向定位偏移量。 | `number \| string` | `0` |
| `offsetY` | 垂直方向定位偏移量。 | `number \| string` | `0` |
| `popupMaxHeight` | 限制菜单最大高度；高度受限时菜单面板内部可滚动。 | `boolean \| number` | `true` |
| `autoFitPopupWidth` | 是否使弹层宽度与触发元素保持一致。 | `boolean` | `false` |
| `mouseEnterDelay` | 悬停展开延迟毫秒数。 | `number` | `100` |
| `mouseLeaveDelay` | 鼠标移出收起延迟毫秒数。 | `number` | `100` |
| `closeOnClickReference` | 点击触发元素时是否收起已打开的弹层。 | `boolean` | `false` |
| `cover` | 弹层是否覆盖在触发元素上方。 | `boolean` | `false` |
| `alignPoint` | 是否跟随指针坐标对齐弹层。 | `boolean` | `false` |
| `elevation` | 菜单面板阴影层级，传 `false` 关闭阴影。 | `number \| boolean` | `true` |

### Menu Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为菜单触发点的单个子元素。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发元素渲染函数；自定义触发点应保留 `scope.bindReference()` 提供的属性绑定。 |
| `optionLabel` | `(context: MenuRenderContext) => ReactNode` | 根据 `{ option, active, level }` 自定义菜单项标签内容。 |
| `optionIcon` | `(context: MenuRenderContext) => ReactNode` | 根据 `{ option, active, level }` 自定义菜单项前置图标。 |
| `optionExtra` | `(context: MenuRenderContext) => ReactNode` | 根据 `{ option, active, level }` 自定义菜单项尾部附加内容。 |
| `content` | `ReactNode` | 自定义菜单主体内容（可放置 `MenuOption` 等声明式子项）。 |
| `footer` | `ReactNode` | 自定义菜单底部区域内容。 |
| `empty` | `ReactNode` | 无可用菜单项时的空状态内容。 |

### Menu Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onModelValueChange` | `(value: MenuValue) => void` | 选中值变化时触发，先于 `onSelect` 调用。 |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: MouseEvent<HTMLElement>) => void` | 用户激活菜单项完成选择时触发，在模型更新通知之后调用。 |
| `onOpenChange` | `(open: boolean) => void` | 菜单请求打开或关闭时触发。 |
| `onOpen` | `() => void` | 弹层开始进入过渡时触发。 |
| `onOpened` | `() => void` | 弹层进入过渡完成时触发。 |
| `onClose` | `() => void` | 弹层开始退出过渡时触发。 |
| `onClosed` | `() => void` | 弹层退出过渡完成时触发。 |
| `onKeyEscape` | `() => void` | 菜单处理 Escape 按键时触发。 |

### Menu Methods

通过 `ref` 获取 `MenuInstance`。除以下方法外，实例还提供只读属性 `computedOpen`（当前实际展开状态）、`panel`（面板 `HTMLDivElement | null`）和 `menu`（底层 `TriggerInstance | null`）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 打开菜单。 |
| `close` | `() => void` | 关闭菜单。 |
| `resize` | `() => void` | 重新测量并更新菜单弹层定位。 |
| `focusReference` | `() => void` | 将焦点移回触发元素。 |
| `setReference` | `(reference?: TriggerReference) => void` | 动态替换外部触发锚点元素。 |

### MenuOption Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 当前菜单选项的标识值。 | `MenuValue` | `undefined` |
| `disabled` | 是否禁用该菜单项。 | `boolean` | `false` |
| `highlight` | 是否强制高亮显示当前项。 | `boolean` | `false` |
| `ripple` | 点击时是否启用水波纹反馈。 | `boolean` | `true` |
| `option` | 关联的原始菜单项数据对象，传入 `onSelect` 回调。 | `MenuOptionData` | `undefined` |
| `childrenTrigger` | 是否作为包含子菜单的触发项渲染。 | `boolean` | `false` |
| `uninjectContext` | 设为 `true` 时脱离外层 `Menu` 上下文独立工作。 | `boolean` | `false` |

### MenuOption Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | 菜单项主文案内容，优先级高于 `label`。 |
| `label` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | 菜单项标签内容。 |
| `icon` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | 菜单项前置图标。 |
| `suffix` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | 菜单项尾部附加内容。 |

### MenuOption Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击菜单项按钮时触发；调用 `event.preventDefault()` 可阻止触发外层 `Menu` 的选中逻辑。 |

### MenuOption Methods

通过 `ref` 获取 `MenuOptionInstance`（继承底层按钮并暴露只读属性 `root`、`isFocusing`、`optionSelected`）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `handleClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | 以编程方式触发按钮点击处理流程。 |
| `handleSelect` | `(event: MouseEvent<HTMLButtonElement>) => void` | 以编程方式触发当前菜单项的选中流程。 |

## Types

```ts
import {
  MenuOption,
  Menu,
  type MenuContent,
  type MenuFieldNames,
  type MenuInstance,
  type MenuOptionData,
  type MenuOptionInstance,
  type MenuOptionLabel,
  type MenuOptionLabelRender,
  type MenuOptionProps,
  type MenuOptionSlots,
  type MenuPlacement,
  type MenuProps,
  type MenuReference,
  type MenuRenderContext,
  type MenuSize,
  type MenuSlots,
  type MenuStrategy,
  type MenuSubmenuTrigger,
  type MenuValue,
} from '@maple-design/ui-react'
```

```ts
export type MenuPlacement = TriggerPlacement
export type MenuReference = TriggerReference
export type MenuSize = ComponentSize
export type MenuStrategy = NonNullable<TriggerProps["strategy"]>
export type MenuSubmenuTrigger = "click" | "hover"
export type MenuValue = string | number | boolean | object | undefined
export type MenuOptionLabelRender = (context:MenuRenderContext) => ReactNode
export type MenuContent = ReactNode | MenuOptionLabelRender
export type MenuOptionLabel = MenuContent
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-menu-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-menu-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-menu-border-color` | `var(--mp-sys-color-fill-default)` | `background-color`, `border`, `border-top` |
| `--mp-menu-border-radius` | `var(--mp-sys-popup-border-radius)` | `border-radius` |
| `--mp-menu-border-width` | `var(--mp-sys-popup-border-width)` | `border` |
| `--mp-menu-box-shadow` | `var(--mp-sys-popup-shadow)` | `box-shadow` |
| `--mp-menu-group-title-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-menu-group-title-height` | `20px` | `line-height` |
| `--mp-menu-group-title-padding` | `4px 12px` | `padding` |
| `--mp-menu-group-title-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-menu-max-height` | `278px` | `max-height` |
| `--mp-menu-option-arrow-icon-size` | `18px` | `font-size` |
| `--mp-menu-option-arrow-padding` | `0 6px 0 8px` | `padding` |
| `--mp-menu-option-background-color-disabled` | `transparent` | `background` |
| `--mp-menu-option-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-menu-option-background-color-selected-hover` | `var(--mp-menu-option-background-color-selected)` | `background-color` |
| `--mp-menu-option-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-menu-option-icon-margin-right` | `8px` | `margin-inline-end` |
| `--mp-menu-option-lg-font-size` | `var(--mp-font-size-lg)` | `font-size` |
| `--mp-menu-option-lg-height` | `46px` | `height` |
| `--mp-menu-option-md-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-menu-option-md-height` | `38px` | `height` |
| `--mp-menu-option-padding` | `0 12px` | `padding` |
| `--mp-menu-option-background-color-selected` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-menu-option-text-color-selected` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-menu-option-sm-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-menu-option-sm-height` | `30px` | `height` |
| `--mp-menu-option-suffix-margin-left` | `16px` | `margin-inline-start` |
| `--mp-menu-option-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-menu-option-xl-font-size` | `var(--mp-font-size-lg)` | `font-size` |
| `--mp-menu-option-xl-height` | `54px` | `height` |
| `--mp-menu-option-xs-font-size` | `var(--mp-font-size-xs)` | `font-size` |
| `--mp-menu-option-xs-height` | `24px` | `height` |
| `--mp-menu-padding` | `4px 0` | `margin`, `padding` |
| `--mp-menu-padding-vertical` | `4px` | `margin-top` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-menu-background-color: var(--mp-sys-color-surface-overlay);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 选项状态颜色

通过 `--mp-menu-option-background-color-selected` 设置选中背景，`--mp-menu-option-background-color-selected-hover` 设置选中后的悬停背景。禁用样式优先于选中、悬停和聚焦样式。

### 分组样式

通过 `--mp-menu-group-title-height` 调整分组标题行高，通过组件的 group-title padding 变量调整留白；首组不增加额外组间距。

## API

从 `@maple-design/ui-react/tooltip` 导入 `Tooltip`、`TooltipProps`、`TooltipInstance`，从 `@maple-design/ui-react/tooltip/style` 导入样式。`Tooltip` 继承 `Trigger` 的全部交互和定位配置；提示展示期间，触发元素通过 `aria-describedby` 自动关联提示内容。

### Tooltip Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `trigger` | 触发文字提示的交互方式。 | `TriggerEvent \| readonly TriggerEvent[]` | `['hover', 'focus']` |
| `placement` | 提示框相对于触发元素的弹出方位。 | `TriggerPlacement` | `'top'` |
| `showArrow` | 是否显示指向触发元素的三角箭头。 | `boolean` | `true` |
| `popupOffset` | 提示框与触发元素之间的像素间距。 | `number` | `10` |
| `hideEmpty` | `content` 为空时是否自动隐藏提示框。 | `boolean` | `true` |
| `size` | 提示框内边距与字号尺寸档位。 | `'xs' \| 'md'` | `'md'` |
| `status` | 提示框语义状态配色。 | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `color` | 自定义提示框与箭头的背景颜色。 | `string` | - |
| `textColor` | 自定义提示框文本颜色。 | `string` | - |
| `open` | 受控控制提示框是否显示。 | `boolean` | `undefined` |
| `defaultOpen` | 非受控初始显示状态。 | `boolean` | `false` |
| `unmountOnClose` | 关闭后是否卸载提示框 DOM。 | `boolean` | `true` |
| `disabled` | 是否禁用文字提示。 | `boolean` | `false` |
| `reference` | 外部触发锚点元素或选择器。 | `HTMLElement \| SVGElement \| string` | `undefined` |
| `popupContainer` | 提示框挂载容器；传 `false` 原地渲染。 | `string \| HTMLElement \| false` | - |

### Tooltip Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为触发锚点的单个子元素。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发元素渲染函数，需将 `scope.bindReference()` 属性绑定到触发元素。 |
| `content` | `ReactNode` | 文字提示展示的内容。 |

### Tooltip Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 提示框请求打开或关闭时触发。 |
| `onOpen` | `() => void` | 入场过渡开始时触发。 |
| `onOpened` | `() => void` | 入场过渡完成时触发。 |
| `onClose` | `() => void` | 离场过渡开始时触发。 |
| `onClosed` | `() => void` | 离场过渡完成时触发。 |
| `onClickOutside` | `(event: Event) => void` | 点击触发元素和提示框外部时触发。 |
| `onResize` | `() => void` | 触发元素尺寸变化并重新定位后触发。 |

### useTooltip Options

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useTooltip` | `(options?: string \| TooltipHookOptions) => { referenceProps: HTMLAttributes<HTMLElement>; tooltip: ReactNode }` | 可传入提示字符串、包含内容与方位的配置对象，或使用 `{ ellipsis: true }` 仅在文本溢出截断时展示提示；将 `referenceProps` 传给触发元素，并在当前 React 树渲染返回的 `tooltip`。 |

### Tooltip Methods

通过组件 `ref` 获取 `TooltipInstance`。调用 `setReference()` 后，可在同一个事件处理函数内调用 `getReference()` 或 `focusReference()` 读取并聚焦新锚点。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 打开提示弹层。 |
| `close` | `() => void` | 关闭提示弹层。 |
| `resize` | `() => void` | 重新测量并定位已打开的提示弹层。 |
| `focusReference` | `() => void` | 将焦点移回当前触发锚点。 |
| `setReference` | `(target?: TriggerReference) => void` | 动态替换外部触发锚点元素。 |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | 获取当前解析生效的触发锚点元素。 |
| `isTopLayer` | `(event?: Event) => boolean` | 检查当前提示框是否处于顶层浮层或拥有指定事件。 |

## Types

```ts
import {
  Tooltip,
  type TooltipInstance,
  type TooltipProps,
  type TooltipSize,
  type TooltipStatus,
} from '@maple-design/ui-react'
```

```ts
export type TooltipSize = "xs" | "md"
export type TooltipStatus = "default" | "primary" | "info" | "success" | "warning" | "danger"
```

## CSS Variables

所有内置主题 opacity 为 1。彩色实心状态文字遵循 Button，统一使用 on-dark，明暗模式一致。Maple 暗色保留圆角 4px、字号 14px、纵向／横向内边距 8px／16px。中性表面在明暗模式均保持深色。`color` 同时设置内容与箭头背景，`text-color` 设置文字；显式 content-style／arrow-style 覆盖各自节点。自定义颜色／透明度需重新验证。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-tooltip-animation-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-tooltip-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-tooltip-background-color` | `var(--mp-sys-color-surface-tooltip)` | `background-color` |
| `--mp-tooltip-border-color` | `transparent` | `border` |
| `--mp-tooltip-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-tooltip-border-width` | `var(--mp-sys-popup-border-width)` | `border` |
| `--mp-tooltip-box-shadow` | `var(--mp-sys-shadow-sm)` | `box-shadow` |
| `--mp-tooltip-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-tooltip-line-height` | `var(--mp-line-height)` | `line-height` |
| `--mp-tooltip-max-width` | `350px` | `max-width` |
| `--mp-tooltip-opacity` | `1` | `opacity` |
| `--mp-tooltip-padding-horizontal` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-tooltip-padding-vertical` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-tooltip-size-xs-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-tooltip-size-xs-padding-horizontal` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-tooltip-size-xs-padding-vertical` | `var(--mp-sys-space-2)` | `padding` |
| `--mp-tooltip-status-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-tooltip-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-tooltip-status-info-background-color` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-tooltip-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-tooltip-status-primary-background-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-tooltip-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-tooltip-status-success-background-color` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-tooltip-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-tooltip-status-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-tooltip-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-tooltip-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-tooltip-background-color: var(--mp-sys-color-surface-tooltip);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

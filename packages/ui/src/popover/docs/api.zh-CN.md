## API

从 `@maple-design/ui-react/popover` 导入 `Popover`、`PopoverProps`、`PopoverInstance`，从 `@maple-design/ui-react/popover/style` 导入样式。`Popover` 继承 `Trigger` 的全部交互、定位、样式类名与事件选项。

### Popover Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `trigger` | 触发气泡展开的交互事件（支持 `'click'`、`'hover'`、`'focus'`、`'context-menu'` 等）。 | `PopoverTrigger \| readonly PopoverTrigger[]` | `'click'` |
| `placement` | 气泡相对于触发元素的弹出方位。 | `PopoverPlacement` | `'bottom'` |
| `showArrow` | 是否显示指向触发元素的箭头。 | `boolean` | `true` |
| `popupOffset` | 气泡弹层与触发元素之间的像素间距。 | `number` | `10` |
| `open` | 受控控制气泡是否显示。 | `boolean` | `undefined` |
| `defaultOpen` | 非受控初始显示状态。 | `boolean` | `false` |
| `unmountOnClose` | 关闭后是否卸载气泡内容；默认保持挂载以保留内部输入框草稿与 React 状态。 | `boolean` | `false` |
| `closeOnClickReference` | 点击触发元素时是否关闭已打开的气泡。 | `boolean` | `true` |
| `clickOutsideToClose` | 点击气泡外部区域时是否请求关闭。 | `boolean` | `true` |
| `escToClose` | 按下 Escape 时是否请求关闭气泡。 | `boolean` | `true` |
| `disabled` | 是否禁用气泡触发。 | `boolean` | `false` |
| `reference` | 绑定外部触发元素或选择器。 | `HTMLElement \| SVGElement \| string` | `undefined` |
| `popupContainer` | 弹层挂载容器；动态修改该属性可将已打开的弹层迁移至新容器。 | `string \| HTMLElement \| false` | - |
| `strategy` | 弹层 CSS 定位策略。 | `'absolute' \| 'fixed'` | `'absolute'` |
| `autoFitPosition` | 视口空间不足时是否自动翻转调整方位。 | `boolean` | `true` |
| `autoFitTransformOrigin` | 是否根据实际落位自动计算过渡变换原点。 | `boolean` | `true` |

### Popover Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为触发锚点的单个子元素。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发元素渲染函数，需将 `scope.bindReference()` 返回的属性绑定到触发节点。 |
| `title` | `ReactNode` | 气泡卡片标题；提供标题时会同时用于命名气泡弹层。 |
| `content` | `ReactNode` | 气泡卡片主体内容。 |

### Popover Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 气泡请求打开或关闭时触发。 |
| `onOpen` | `() => void` | 入场过渡开始时触发。 |
| `onOpened` | `() => void` | 入场过渡结束时触发。 |
| `onClose` | `() => void` | 离场过渡开始时触发。 |
| `onClosed` | `() => void` | 离场过渡结束时触发。 |
| `onClickOutside` | `(event: Event) => void` | 点击气泡及触发元素外部时触发。 |
| `onResize` | `() => void` | 触发元素或气泡尺寸变化重新定位时触发。 |

### Popover Methods

通过 `ref` 获取 `PopoverInstance`。调用 `setReference()` 后，可在同一个事件处理函数内立即调用 `getReference()` 或 `focusReference()` 读取并聚焦新锚点。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 打开气泡弹层。 |
| `close` | `() => void` | 关闭气泡弹层。 |
| `resize` | `() => void` | 重新测量并定位已打开的气泡弹层。 |
| `focusReference` | `() => void` | 将焦点移回当前触发锚点元素。 |
| `setReference` | `(target?: TriggerReference) => void` | 动态替换外部触发锚点元素。 |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | 读取当前解析生效的触发锚点元素。 |
| `isTopLayer` | `(event?: Event) => boolean` | 判断当前气泡是否处于顶层浮层或拥有指定事件。 |
| `allowClose` | `() => void` | 解除聚焦锁定以允许后续失焦收起。 |

## Types

```ts
import {
  Popover,
  type PopoverInstance,
  type PopoverPlacement,
  type PopoverProps,
  type PopoverTrigger,
} from '@maple-design/ui-react'
```

```ts
export type PopoverTrigger = TriggerEvent
export type PopoverPlacement = TriggerPlacement
```

## CSS Variables

Maple 暗色保留圆角 2px，阴影保留平台差异。内容与箭头共用背景和边框变量。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-popover-animation-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-popover-arrow-z-index` | `1` | `z-index` |
| `--mp-popover-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-popover-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-popover-border-color` | `var(--mp-sys-popup-border-color)` | `border` |
| `--mp-popover-border-radius` | `var(--mp-sys-popup-border-radius)` | `border-radius` |
| `--mp-popover-border-width` | `var(--mp-sys-popup-border-width)` | `border` |
| `--mp-popover-box-shadow` | `var(--mp-sys-popup-shadow)` | `box-shadow` |
| `--mp-popover-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-popover-line-height` | `var(--mp-line-height)` | `line-height` |
| `--mp-popover-padding-horizontal` | `var(--mp-sys-space-7)` | `padding` |
| `--mp-popover-padding-vertical` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-popover-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-popover-title-content-gap` | `var(--mp-sys-space-2)` | `margin-top` |
| `--mp-popover-title-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-popover-title-font-weight` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-popover-title-text-color` | `var(--mp-sys-color-content-primary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-popover-background-color: var(--mp-sys-color-surface-overlay);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

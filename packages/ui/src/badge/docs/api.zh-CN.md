## API

从 `@maple-design/ui-react/badge` 导入 `Badge`，从 `@maple-design/ui-react/badge/style` 导入样式。

### Badge Props

省略 `content` 时默认展示圆点角标；未提供 `children` 且未提供 `description` 时，单独使用的角标自动采用行内（`inline`）布局。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `content` | 角标展示的数值或文本；省略时默认渲染为圆点。 | `string \| number` | - |
| `dot` | 是否强制以圆点样式展示角标。 | `boolean` | `false` |
| `max` | 数字角标的封顶上限，超出时显示为 `{max}+`；设为 `0` 时不限制上限。 | `number` | `99` |
| `show` | 控制角标整体是否显示。 | `boolean` | `true` |
| `showZero` | 当 `content` 为数字 `0` 时是否仍然显示角标。 | `boolean` | `false` |
| `description` | 未传入 `children` 时作为被包裹宿主的说明文本。 | `string` | - |
| `mode` | 布局模式（悬浮在宿主角落或与宿主行内并排）；无宿主内容时固定为行内。 | `"floating" \| "inline"` | `"floating"` |
| `position` | 悬浮模式（`floating`）下角标的停靠方位。 | `"top-right" \| "top-left" \| "bottom-right" \| "bottom-left" \| "left" \| "right"` | `"top-right"` |
| `inlinePosition` | 行内模式（`inline`）下角标相对于宿主文本的排列方位。 | `"start" \| "end"` | `"end"` |
| `offsetX` | 悬浮模式下角标的水平偏移量（单位 px）。 | `number` | `0` |
| `offsetY` | 角标的垂直偏移量（单位 px）。 | `number` | `0` |
| `size` | 角标尺寸。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `status` | 角标语义颜色状态。 | `"info" \| "success" \| "warning" \| "danger" \| "default"` | `"danger"` |
| `variant` | 角标外观变体（实心填充、描边或浅底半透明）。 | `"default" \| "outline" \| "tonal"` | `"default"` |
| `color` | 自定义角标背景色（`outline` 变体下为边框与默认文字色，`tonal` 变体下自动派生半透明浅底与文字色）。 | `string` | - |
| `textColor` | 自定义角标内部文字颜色。 | `string` | - |

### Badge Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `badgeContent` | `ReactNode` | 自定义角标指示器节点，传入时替代默认数值或圆点内容。 |
| `children` | `ReactNode` | 角标依附的主体宿主元素，优先级高于 `description`。 |

### Badge Methods

`ref`（类型 `BadgeInstance`）指向徽标外层原生 `HTMLSpanElement`。

## Types

```ts
import {
  Badge,
  type BadgeInlinePosition,
  type BadgeInstance,
  type BadgeMode,
  type BadgePosition,
  type BadgeProps,
  type BadgeVariant,
} from '@maple-design/ui-react'
```

## CSS Variables

填充徽标的配色以 Button 为准：primary、info、success、warning、danger、secondary 使用 `content-on-dark`；default 在亮色为黑底白字、暗色为浅灰底深字；tertiary 在亮色使用 `content-on-dark`，暗色使用 `content-primary`。默认通知徽标使用红底白字。

彩色轮廓文字和描边与 Button 一致，使用对应的 `content-brand` / `content-info` / `content-success` / `content-warning` / `content-danger` 语义色；secondary 与 tertiary 轮廓均使用 `content-secondary` 保持可读性。`variant-outline-bg-color` 对所有状态均生效，默认透明。`color` 属性覆盖轮廓文字和描边，`text-color` 进一步覆盖文字；二者均保留背景变量的控制权。自定义前景或背景后须重新验证对比度。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-badge-background-color` | `var(--mp-danger-7)` | `background-color` |
| `--mp-badge-border-color` | `var(--mp-sys-color-surface-default)` | `background-color`, `box-shadow` |
| `--mp-badge-description-size-lg-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-badge-description-size-md-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-badge-description-size-sm-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-badge-description-size-xl-font-size` | `var(--mp-sys-font-size-xl)` | `font-size` |
| `--mp-badge-description-size-xs-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-badge-description-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-badge-font-weight` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-badge-offset` | `2px` | `bottom`, `left`, `right`, `top` |
| `--mp-badge-ring-width` | `2px` | `box-shadow`, `line-height` |
| `--mp-badge-size-lg-border-radius` | `28px` | `border-radius` |
| `--mp-badge-size-lg-dot-height` | `7px` | `height` |
| `--mp-badge-size-lg-dot-width` | `7px` | `width` |
| `--mp-badge-size-lg-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-badge-size-lg-height` | `28px` | `line-height`, `min-width` |
| `--mp-badge-size-lg-padding` | `0 var(--mp-sys-space-4)` | `padding` |
| `--mp-badge-size-lg-scale` | `1` | `transform` |
| `--mp-badge-size-lg-space` | `var(--mp-sys-space-3)` | `margin-inline` |
| `--mp-badge-size-md-border-radius` | `24px` | `border-radius` |
| `--mp-badge-size-md-dot-height` | `6px` | `height` |
| `--mp-badge-size-md-dot-width` | `6px` | `width` |
| `--mp-badge-size-md-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-badge-size-md-height` | `24px` | `line-height`, `min-width` |
| `--mp-badge-size-md-padding` | `0 var(--mp-sys-space-4)` | `padding` |
| `--mp-badge-size-md-scale` | `1` | `transform` |
| `--mp-badge-size-md-space` | `var(--mp-sys-space-3)` | `margin-inline` |
| `--mp-badge-size-sm-border-radius` | `20px` | `border-radius` |
| `--mp-badge-size-sm-dot-height` | `5px` | `height` |
| `--mp-badge-size-sm-dot-width` | `5px` | `width` |
| `--mp-badge-size-sm-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-badge-size-sm-height` | `20px` | `line-height`, `min-width` |
| `--mp-badge-size-sm-padding` | `0 var(--mp-sys-space-3)` | `padding` |
| `--mp-badge-size-sm-scale` | `0.8333` | `transform` |
| `--mp-badge-size-sm-space` | `var(--mp-sys-space-1)` | `margin-inline` |
| `--mp-badge-size-xl-border-radius` | `32px` | `border-radius` |
| `--mp-badge-size-xl-dot-height` | `8px` | `height` |
| `--mp-badge-size-xl-dot-width` | `8px` | `width` |
| `--mp-badge-size-xl-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-badge-size-xl-height` | `32px` | `line-height`, `min-width` |
| `--mp-badge-size-xl-padding` | `0 10px` | `padding` |
| `--mp-badge-size-xl-scale` | `1` | `transform` |
| `--mp-badge-size-xl-space` | `var(--mp-sys-space-4)` | `margin-inline` |
| `--mp-badge-size-xs-border-radius` | `20px` | `border-radius` |
| `--mp-badge-size-xs-dot-height` | `4px` | `height` |
| `--mp-badge-size-xs-dot-width` | `4px` | `width` |
| `--mp-badge-size-xs-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-badge-size-xs-height` | `20px` | `line-height`, `min-width` |
| `--mp-badge-size-xs-padding` | `0 var(--mp-sys-space-3)` | `padding` |
| `--mp-badge-size-xs-scale` | `0.6667` | `transform` |
| `--mp-badge-size-xs-space` | `0px` | `margin-inline` |
| `--mp-badge-status-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-badge-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-badge-status-default-background-color` | `var(--mp-sys-color-status-default)` | `background-color` |
| `--mp-badge-status-default-text-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-badge-status-info-background-color` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-badge-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-badge-status-primary-background-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-badge-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-badge-status-secondary-background-color` | `var(--mp-sys-color-status-secondary)` | `background-color` |
| `--mp-badge-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `color` |
| `--mp-badge-status-success-background-color` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-badge-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-badge-status-tertiary-background-color` | `var(--mp-sys-color-status-tertiary)` | `background-color` |
| `--mp-badge-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `color` |
| `--mp-badge-status-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-badge-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-badge-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-badge-variant-outline-background-color` | `transparent` | `background-color` |
| `--mp-badge-variant-outline-status-danger-text-color` | `var(--mp-sys-color-content-danger)` | `border`, `color` |
| `--mp-badge-variant-outline-status-default-text-color` | `var(--mp-sys-color-content-primary)` | `border`, `color` |
| `--mp-badge-variant-outline-status-info-text-color` | `var(--mp-sys-color-content-info)` | `border`, `color` |
| `--mp-badge-variant-outline-status-primary-text-color` | `var(--mp-sys-color-content-brand)` | `border`, `color` |
| `--mp-badge-variant-outline-status-secondary-text-color` | `var(--mp-sys-color-content-secondary)` | `border`, `color` |
| `--mp-badge-variant-outline-status-success-text-color` | `var(--mp-sys-color-content-success)` | `border`, `color` |
| `--mp-badge-variant-outline-status-tertiary-text-color` | `var(--mp-sys-color-content-tertiary)` | `border`, `color` |
| `--mp-badge-variant-outline-status-warning-text-color` | `var(--mp-sys-color-content-warning)` | `border`, `color` |
| `--mp-badge-variant-outline-text-color` | `var(--mp-sys-color-content-danger)` | `border`, `color` |
| `--mp-badge-variant-tonal-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-content-danger) 18%, transparent)` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-badge-variant-tonal-status-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-danger) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-danger-text-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-badge-variant-tonal-status-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) 8%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-content-on-dark) 12%, transparent)` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-badge-variant-tonal-status-default-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-badge-variant-tonal-status-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-info) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-info-text-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-badge-variant-tonal-status-primary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-brand) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-primary-text-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-badge-variant-tonal-status-secondary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-secondary) var(--mp-sys-recipe-tonal-neutral-secondary), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-secondary-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-badge-variant-tonal-status-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-success) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-success-text-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-badge-variant-tonal-status-tertiary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-tertiary) var(--mp-sys-recipe-tonal-neutral-tertiary), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-tertiary-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-badge-variant-tonal-status-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-warning) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-badge-variant-tonal-status-warning-text-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-badge-variant-tonal-text-color` | `var(--mp-sys-color-content-danger)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-badge-background-color: var(--mp-danger-7);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

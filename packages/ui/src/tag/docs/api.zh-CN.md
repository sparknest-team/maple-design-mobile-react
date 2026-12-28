## API

从 `@maple-design/ui-react/tag` 导入 `Tag`、`TagProps`、`TagInstance`，从 `@maple-design/ui-react/tag/style` 导入样式。

### Tag Props

`loading` 开启期间会阻止 `checkable` 切换交互，并暂时移除关闭控件。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `size` | 标签尺寸档位。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `status` | 语义状态配色。 | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `variant` | 标签表面外观变体（`default` 实心填充，`tonal` 柔和半透明底）。 | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` |
| `color` | 内置调色板名称（如 `'blue'`、`'brand'` 等）或自定义 CSS 颜色值。 | `TagColor \| string` | - |
| `textColor` | 自定义标签文本颜色。 | `string` | - |
| `shape` | 标签圆角形态。 | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `nowrap` | 是否禁止文本换行并启用省略裁剪。 | `boolean` | `false` |
| `checkable` | 是否启用可勾选切换交互（赋予 `role="checkbox"`）。 | `boolean` | `false` |
| `value` | `checkable` 模式下的受控选中状态。 | `boolean` | `undefined` |
| `defaultValue` | `checkable` 模式下的非受控初始选中状态。 | `boolean` | `true` |
| `closable` | 是否显示独立的尾部关闭控件。 | `boolean` | `false` |
| `closeButtonAriaLabel` | 关闭控件的无障碍标签名称。 | `string` | - |
| `show` | 受控控制标签是否可见。 | `boolean` | `undefined` |
| `defaultShow` | 非受控初始可见状态。 | `boolean` | `true` |
| `loading` | 是否处于等待加载状态（禁用勾选并隐藏关闭控件）。 | `boolean` | `false` |

### Tag Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 标签主体文本或内容。 |
| `icon` | `ReactNode` | 标签前置图标节点。 |
| `closeIcon` | `ReactNode` | 自定义关闭控件内部的图标节点。 |

### Tag Events

勾选状态变化时，依次触发 `onValueChange`、`onChange` 和 `onCheck`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean) => void` | `checkable` 选中状态请求更新时首先触发。 |
| `onChange` | `(checked: boolean) => void` | `checkable` 选中状态更新通知，在 `onValueChange` 之后触发。 |
| `onCheck` | `(checked: boolean, event: MouseEvent<HTMLSpanElement>) => void` | `checkable` 激活切换后最后触发，同时携带触发事件。 |
| `onShowChange` | `(visible: boolean) => void` | 点击关闭控件时请求将可见状态设为 `false`。 |
| `onClose` | `(event: MouseEvent<HTMLSpanElement>) => void` | 点击关闭控件时触发，携带点击事件。 |

### Tag Methods

通过 `ref`（类型 `TagInstance`）获取标签根元素 `HTMLSpanElement`。

## Types

```ts
import {
  TAG_COLORS,
  Tag,
  type TagColor,
  type TagEmits,
  type TagInstance,
  type TagProps,
  type TagShape,
  type TagSlots,
  type TagVariant,
} from '@maple-design/ui-react'
```

```ts
export type TagColor = typeof TAG_COLORS[number]
export type TagVariant = SurfaceVariant
export type TagShape = ControlShape
export type TagInstance = HTMLSpanElement
```

## CSS Variables

完整公开变量以 `style/token.less` 中的 `--mp-tag-*` 为准，可通过 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 定制。Cedar 使用完全相同的逻辑变量名，仅品牌前缀不同。

状态文字与 outline 描边使用对应的主题语义色，彩色填充使用浅色背景。未选中时保持中性，已选中状态色优先于 hover；默认中性背景在 fill-2 与 fill-3 之间切换。color 优先于 status。自定义背景时需保证文字对比度，必要时设置 text-color。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-tag-background-color-not-checked-hover` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-tag-blue-background-color` | `var(--mp-blue-1)` | `background-color` |
| `--mp-tag-blue-background-color-hover` | `var(--mp-blue-2)` | `background-color` |
| `--mp-tag-blue-border-color` | `transparent` | `border-color` |
| `--mp-tag-blue-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-blue-icon-color` | `var(--mp-blue-6)` | `color` |
| `--mp-tag-blue-text-color` | `var(--mp-blue-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-tag-border-type` | `solid` | `border` |
| `--mp-tag-border-width` | `var(--mp-sys-border-width)` | `border`, `line-height` |
| `--mp-tag-brand-background-color` | `var(--mp-brand-1)` | `background-color` |
| `--mp-tag-brand-background-color-hover` | `var(--mp-brand-2)` | `background-color` |
| `--mp-tag-brand-border-color` | `transparent` | `border-color` |
| `--mp-tag-brand-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-brand-icon-color` | `var(--mp-brand-6)` | `color` |
| `--mp-tag-brand-text-color` | `var(--mp-brand-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-close-font-size` | `var(--mp-tag-size-md-font-size)` | `font-size` |
| `--mp-tag-close-margin-left` | `var(--mp-sys-space-3)` | `margin-inline-start` |
| `--mp-tag-custom-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-tag-cyan-background-color` | `var(--mp-cyan-1)` | `background-color` |
| `--mp-tag-cyan-background-color-hover` | `var(--mp-cyan-2)` | `background-color` |
| `--mp-tag-cyan-border-color` | `transparent` | `border-color` |
| `--mp-tag-cyan-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-cyan-icon-color` | `var(--mp-cyan-6)` | `color` |
| `--mp-tag-cyan-text-color` | `var(--mp-cyan-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) var(--mp-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--mp-tag-default-background-color-hover` | `var(--mp-sys-color-fill-default)` | `background-color` |
| `--mp-tag-default-border-color` | `transparent` | `border-color` |
| `--mp-tag-default-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-default-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tag-default-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-tag-fade-duration` | `var(--mp-sys-motion-duration-fast)` | `transition` |
| `--mp-tag-gold-background-color` | `var(--mp-gold-1)` | `background-color` |
| `--mp-tag-gold-background-color-hover` | `var(--mp-gold-2)` | `background-color` |
| `--mp-tag-gold-border-color` | `transparent` | `border-color` |
| `--mp-tag-gold-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-gold-icon-color` | `var(--mp-gold-6)` | `color` |
| `--mp-tag-gold-text-color` | `var(--mp-gold-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-gray-background-color` | `var(--mp-gray-2)` | `background-color` |
| `--mp-tag-gray-background-color-hover` | `var(--mp-gray-3)` | `background-color` |
| `--mp-tag-gray-border-color` | `transparent` | `border-color` |
| `--mp-tag-gray-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-gray-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tag-gray-text-color` | `var(--mp-sys-color-content-secondary)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-green-background-color` | `var(--mp-green-1)` | `background-color` |
| `--mp-tag-green-background-color-hover` | `var(--mp-green-2)` | `background-color` |
| `--mp-tag-green-border-color` | `transparent` | `border-color` |
| `--mp-tag-green-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-green-icon-color` | `var(--mp-green-6)` | `color` |
| `--mp-tag-green-text-color` | `var(--mp-green-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-icon-margin-right` | `var(--mp-sys-space-3)` | `margin-inline-end` |
| `--mp-tag-lime-background-color` | `var(--mp-lime-1)` | `background-color` |
| `--mp-tag-lime-background-color-hover` | `var(--mp-lime-2)` | `background-color` |
| `--mp-tag-lime-border-color` | `transparent` | `border-color` |
| `--mp-tag-lime-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-lime-icon-color` | `var(--mp-lime-6)` | `color` |
| `--mp-tag-lime-text-color` | `var(--mp-lime-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-magenta-background-color` | `var(--mp-magenta-1)` | `background-color` |
| `--mp-tag-magenta-background-color-hover` | `var(--mp-magenta-2)` | `background-color` |
| `--mp-tag-magenta-border-color` | `transparent` | `border-color` |
| `--mp-tag-magenta-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-magenta-icon-color` | `var(--mp-magenta-6)` | `color` |
| `--mp-tag-magenta-text-color` | `var(--mp-magenta-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-orange-background-color` | `var(--mp-orange-1)` | `background-color` |
| `--mp-tag-orange-background-color-hover` | `var(--mp-orange-2)` | `background-color` |
| `--mp-tag-orange-border-color` | `transparent` | `border-color` |
| `--mp-tag-orange-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-orange-icon-color` | `var(--mp-orange-6)` | `color` |
| `--mp-tag-orange-text-color` | `var(--mp-orange-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-orangered-background-color` | `var(--mp-orangered-1)` | `background-color` |
| `--mp-tag-orangered-background-color-hover` | `var(--mp-orangered-2)` | `background-color` |
| `--mp-tag-orangered-border-color` | `transparent` | `border-color` |
| `--mp-tag-orangered-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-orangered-icon-color` | `var(--mp-orangered-6)` | `color` |
| `--mp-tag-orangered-text-color` | `var(--mp-orangered-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-padding-horizontal` | `8px` | `padding` |
| `--mp-tag-padding-vertical` | `0` | `line-height`, `padding` |
| `--mp-tag-pinkpurple-background-color` | `var(--mp-pinkpurple-1)` | `background-color` |
| `--mp-tag-pinkpurple-background-color-hover` | `var(--mp-pinkpurple-2)` | `background-color` |
| `--mp-tag-pinkpurple-border-color` | `transparent` | `border-color` |
| `--mp-tag-pinkpurple-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-pinkpurple-icon-color` | `var(--mp-pinkpurple-6)` | `color` |
| `--mp-tag-pinkpurple-text-color` | `var(--mp-pinkpurple-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-purple-background-color` | `var(--mp-purple-1)` | `background-color` |
| `--mp-tag-purple-background-color-hover` | `var(--mp-purple-2)` | `background-color` |
| `--mp-tag-purple-border-color` | `transparent` | `border-color` |
| `--mp-tag-purple-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-purple-icon-color` | `var(--mp-purple-6)` | `color` |
| `--mp-tag-purple-text-color` | `var(--mp-purple-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-red-background-color` | `var(--mp-red-1)` | `background-color` |
| `--mp-tag-red-background-color-hover` | `var(--mp-red-2)` | `background-color` |
| `--mp-tag-red-border-color` | `transparent` | `border-color` |
| `--mp-tag-red-border-color-hover` | `transparent` | `border-color` |
| `--mp-tag-red-icon-color` | `var(--mp-red-6)` | `color` |
| `--mp-tag-red-text-color` | `var(--mp-red-6)` | `background-color`, `border`, `border-color`, `color` |
| `--mp-tag-size-lg` | `30px` | `height`, `line-height` |
| `--mp-tag-size-lg-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-tag-size-md` | `26px` | `height`, `line-height` |
| `--mp-tag-size-md-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-tag-size-sm` | `22px` | `height`, `line-height` |
| `--mp-tag-size-sm-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-tag-size-xl` | `34px` | `height`, `line-height` |
| `--mp-tag-size-xl-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-tag-size-xs` | `18px` | `height`, `line-height` |
| `--mp-tag-size-xs-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-tag-status-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-tag-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-tag-status-info-background-color` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-tag-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-tag-status-primary-background-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-tag-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-tag-status-secondary-background-color` | `var(--mp-sys-color-status-secondary)` | `background-color` |
| `--mp-tag-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `color` |
| `--mp-tag-status-success-background-color` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-tag-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-tag-status-tertiary-background-color` | `var(--mp-sys-color-status-tertiary)` | `background-color` |
| `--mp-tag-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `color` |
| `--mp-tag-status-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-tag-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-tag-text-font-weight` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-tag-variant-default-default-background-color` | `var(--mp-sys-color-status-default)` | `background-color` |
| `--mp-tag-variant-default-default-text-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-tag-variant-outline-default-border-color` | `var(--mp-sys-color-border-default)` | `border` |
| `--mp-tag-variant-outline-default-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-tag-variant-outline-status-danger-color` | `var(--mp-sys-color-content-danger)` | `border`, `color` |
| `--mp-tag-variant-outline-status-info-color` | `var(--mp-sys-color-content-info)` | `border`, `color` |
| `--mp-tag-variant-outline-status-primary-color` | `var(--mp-sys-color-content-brand)` | `border`, `color` |
| `--mp-tag-variant-outline-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `border`, `color` |
| `--mp-tag-variant-outline-status-success-color` | `var(--mp-sys-color-content-success)` | `border`, `color` |
| `--mp-tag-variant-outline-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `border`, `color` |
| `--mp-tag-variant-outline-status-warning-color` | `var(--mp-sys-color-content-warning)` | `border`, `color` |
| `--mp-tag-variant-tonal-status-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-danger) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-danger-text-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-tag-variant-tonal-status-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-info) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-info-text-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-tag-variant-tonal-status-primary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-brand) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-primary-text-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-tag-variant-tonal-status-secondary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-secondary) var(--mp-sys-recipe-tonal-neutral-secondary), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-secondary-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tag-variant-tonal-status-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-success) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-success-text-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-tag-variant-tonal-status-tertiary-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-tertiary) var(--mp-sys-recipe-tonal-neutral-tertiary), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-tertiary-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-tag-variant-tonal-status-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-warning) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-tag-variant-tonal-status-warning-text-color` | `var(--mp-sys-color-content-warning)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-tag-blue-border-color: transparent;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 动效

内置动效遵循 `prefers-reduced-motion: reduce`；减少动效不会阻止加载状态或关闭事件更新。

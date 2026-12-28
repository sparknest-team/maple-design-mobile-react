## API

从 `@maple-design/ui-react/alert` 导入 `Alert`，从 `@maple-design/ui-react/alert/style` 导入样式。

### Alert Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 语义状态类型。 | `"info" \| "success" \| "warning" \| "danger" \| "default"` | `"info"` |
| `variant` | 表面视觉变体。 | `"standard" \| "default" \| "text" \| "outline" \| "tonal"` | `"standard"` |
| `message` | 提示正文文本；传入 `children` 时以 `children` 为准。 | `string` | - |
| `showIcon` | 是否显示状态图标。 | `boolean` | `true` |
| `closable` | 是否显示关闭控件；关闭控件支持键盘 `Enter` 和空格键激活。 | `boolean` | `false` |
| `banner` | 是否启用顶部通栏公告布局。 | `boolean` | `false` |
| `center` | 是否将内容居中对齐。 | `boolean` | `false` |
| `color` | 自定义背景色。 | `string` | - |
| `elevation` | 投影层级，传入 `true` 时使用默认投影等级，数字指定具体等级。 | `boolean \| number` | `false` |

### Alert Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 警告提示标题内容。 |
| `children` | `ReactNode` | 自定义提示主体内容，优先级高于 `message`。 |
| `icon` | `ReactNode` | 自定义状态图标，覆盖默认状态图标。 |
| `action` | `ReactNode` | 右侧自定义操作区内容。 |
| `closeIcon` | `ReactNode` | 自定义关闭按钮图标内容。 |

### Alert Events

关闭后组件卸载自身；如需再次展示，请重新挂载新的 `Alert`。无过渡动画时离场立即完成。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClose` | `(event: MouseEvent<HTMLDivElement>) => void` | 点击或键盘激活关闭按钮开始离场时调用一次。 |
| `onClosed` | `() => void` | 离场动画结束且组件移除后调用。 |

### Alert Methods

`ref`（类型 `AlertInstance`）在 `Alert` 挂载期间指向其根部原生 `HTMLDivElement`；关闭卸载后变为 `null`。

## Types

```ts
import {
  Alert,
  type AlertInstance,
  type AlertProps,
  type AlertStatus,
  type AlertVariant,
} from '@maple-design/ui-react'
```

```ts
export type AlertStatus = "info" | "success" | "warning" | "danger" | "default"
export type AlertVariant = SurfaceVariant
export type AlertInstance = HTMLDivElement
```

## CSS Variables

参见 `style/token.less` 中 `:root` 下的 `--mp-alert-*` 变量。所有变量统一以 `--mp-alert-` 前缀，可通过 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-alert-action-margin-left` | `var(--mp-sys-space-5)` | `margin-inline-start` |
| `--mp-alert-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-alert-border-width` | `var(--mp-sys-border-width)` | `border` |
| `--mp-alert-box-shadow` | `none` | `box-shadow` |
| `--mp-alert-close-duration` | `var(--mp-sys-motion-duration-slow)` | `transition` |
| `--mp-alert-close-margin-left` | `var(--mp-sys-space-4)` | `margin-inline-start` |
| `--mp-alert-default-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-alert-default-default-background-color` | `var(--mp-sys-color-status-default)` | `background-color` |
| `--mp-alert-default-default-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-alert-default-info-background-color` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-alert-default-solid-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-alert-default-success-background-color` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-alert-default-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-alert-font-size-content` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-alert-font-size-title` | `var(--mp-sys-font-size-lg)` | `font-size`, `min-height` |
| `--mp-alert-font-weight-title` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-alert-icon-margin-right` | `var(--mp-sys-space-4)` | `margin-inline-end` |
| `--mp-alert-icon-size` | `16px` | `font-size` |
| `--mp-alert-line-height` | `1.5715` | `line-height` |
| `--mp-alert-line-height-title` | `1.5` | `line-height`, `min-height` |
| `--mp-alert-outline-danger-border` | `var(--mp-sys-color-status-danger)` | `border-color` |
| `--mp-alert-outline-danger-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-danger-icon` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-alert-outline-danger-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-outline-default-border` | `var(--mp-sys-color-border-default)` | `border-color` |
| `--mp-alert-outline-default-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-default-icon` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-default-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-outline-info-border` | `var(--mp-sys-color-status-info)` | `border-color` |
| `--mp-alert-outline-info-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-info-icon` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-alert-outline-info-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-outline-success-border` | `var(--mp-sys-color-status-success)` | `border-color` |
| `--mp-alert-outline-success-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-success-icon` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-alert-outline-success-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-outline-warning-border` | `var(--mp-sys-color-status-warning)` | `border-color` |
| `--mp-alert-outline-warning-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-outline-warning-icon` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-alert-outline-warning-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-padding-horizontal` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-alert-padding-horizontal-with-title` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-alert-padding-vertical` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-alert-padding-vertical-with-title` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-alert-standard-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-standard-background-mix), var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-danger-border` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-standard-border-mix), var(--mp-sys-color-surface-default))` | `border-color` |
| `--mp-alert-standard-danger-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-danger-icon` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-alert-standard-danger-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-standard-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) 5%, var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-default-border` | `var(--mp-sys-color-border-default)` | `border-color` |
| `--mp-alert-standard-default-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-default-icon` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-default-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-standard-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) var(--mp-sys-recipe-standard-background-mix), var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-info-border` | `color-mix(in srgb, var(--mp-sys-color-status-info) var(--mp-sys-recipe-standard-border-mix), var(--mp-sys-color-surface-default))` | `border-color` |
| `--mp-alert-standard-info-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-info-icon` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-alert-standard-info-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-standard-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) var(--mp-sys-recipe-standard-background-mix), var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-success-border` | `color-mix(in srgb, var(--mp-sys-color-status-success) var(--mp-sys-recipe-standard-border-mix), var(--mp-sys-color-surface-default))` | `border-color` |
| `--mp-alert-standard-success-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-success-icon` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-alert-standard-success-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-standard-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) var(--mp-sys-recipe-standard-background-mix), var(--mp-sys-color-surface-default))` | `background-color` |
| `--mp-alert-standard-warning-border` | `color-mix(in srgb, var(--mp-sys-color-status-warning) var(--mp-sys-recipe-standard-border-mix), var(--mp-sys-color-surface-default))` | `border-color` |
| `--mp-alert-standard-warning-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-standard-warning-icon` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-alert-standard-warning-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-title-margin-bottom` | `var(--mp-sys-space-2)` | `margin-top` |
| `--mp-alert-tonal-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-alert-tonal-danger-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-danger-icon` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-alert-tonal-danger-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-tonal-default-background-color` | `color-mix(in srgb, var(--mp-sys-color-content-primary) var(--mp-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--mp-alert-tonal-default-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-default-icon` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-default-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-tonal-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-alert-tonal-info-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-info-icon` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-alert-tonal-info-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-tonal-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-alert-tonal-success-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-success-icon` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-alert-tonal-success-title` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-alert-tonal-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-alert-tonal-warning-content` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-alert-tonal-warning-icon` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-alert-tonal-warning-title` | `var(--mp-sys-color-content-primary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-alert-border-radius: var(--mp-sys-radius-md);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 动效

内置动效遵循 `prefers-reduced-motion: reduce`；减少动效不会阻止加载状态或关闭事件更新。

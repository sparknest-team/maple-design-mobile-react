## API

从 `@maple-design/ui-react/button` 导入 `Button`、`ButtonGroup`（或 `Button.Group`）及类型，从 `@maple-design/ui-react/button/style` 导入样式。

### Button Props

原生 ARIA 属性（如 `aria-label`、`aria-labelledby`、`aria-busy`）透传至根元素；纯图标按钮需提供可访问名称，内部 `loading` 为 `true` 时自动标记 `aria-busy="true"`。禁用或加载状态下会阻止激活，并在 `component="a"` 时移除生效的 `href`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 八种语义色状态；省略时优先继承外层 `ButtonGroup`，否则回退为 `"default"`。 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `"default"` |
| `variant` | 表面视觉变体；省略时优先继承 `ButtonGroup`，否则回退为 `"outline"`。 | `"default" \| "standard" \| "text" \| "outline" \| "tonal"` | `"outline"` |
| `size` | 按钮尺寸，依次从 `Button`、`ButtonGroup`、全局配置读取，最后回退为 `"md"`。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `component` | 渲染的根元素标签；导航场景使用 `component="a"` 配合 `href`。 | `"button" \| "a"` | `"button"` |
| `htmlType` | `component="button"` 时原生按钮的 `type` 属性。 | `"button" \| "submit" \| "reset"` | `"button"` |
| `form` | 提交按钮通过表单 `id` 关联外部 `<form>` 元素。 | `string` | - |
| `formAction` | 覆盖该按钮提交时调用的表单操作（在 React 19 中支持传入函数）。 | `ButtonHTMLAttributes<HTMLButtonElement>["formAction"]` | - |
| `shape` | 按钮圆角形态；省略时优先继承 `ButtonGroup`，否则回退为 `"default"`。 | `"default" \| "rounded" \| "pill" \| "circle"` | `"default"` |
| `block` | 是否撑满父容器可用宽度。 | `boolean` | `false` |
| `disabled` | 阻止交互激活；省略时继承 `ButtonGroup`，显式传 `false` 可覆盖组的禁用状态。原生按钮同时遵循外层 `fieldset` 禁用规则（含首个 `legend` 的原生例外）。 | `boolean` | - |
| `loading` | 显示等待反馈并阻止激活；加载状态由调用方管理。 | `boolean` | `false` |
| `loadingMode` | 加载展示模式：`"default"` 显示行内指示器，`"fill"` 遮盖按钮（仍保留无障碍可访问名称），`"line"` 显示底部进度线。 | `"default" \| "fill" \| "line"` | `"default"` |
| `loadingType` | 旋转指示器图形类型。 | `"circle" \| "wave" \| "cube" \| "rect" \| "disappear"` | `"circle"` |
| `loadingSize` | 加载指示器尺寸（尺寸名或像素数值），默认随按钮尺寸变化。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| number` | - |
| `loadingColor` | 加载指示器颜色（`"line"` 模式仅读取该颜色）。 | `string` | `"currentColor"` |
| `stacked` | 是否将图标置于文案上方纵向排列（省略时可继承 `ButtonGroup`）。 | `boolean` | - |
| `color` | 自定义按钮外观底色（省略时可继承 `ButtonGroup`）。 | `string` | - |
| `textColor` | 自定义按钮文字颜色（省略时可继承 `ButtonGroup`）。 | `string` | - |
| `elevation` | 用于 `"default"` 变体的阴影层级：`true` 等同于 `1` 级，数字会取整并限制在 `0`–`24` 级；组内按钮由 `ButtonGroup` 统一管理阴影。 | `boolean \| number` | `false` |
| `ripple` | 是否开启点击水波纹反馈。 | `boolean` | `true` |
| `focusable` | 是否允许键盘焦点停留；设为 `false` 时从顺序 `Tab` 导航中移除。 | `boolean` | `true` |
| `autofocus` | 挂载时请求初始焦点（同原生 `autoFocus`）。 | `boolean` | `false` |

### Button Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `ReactNode` | 按钮图标节点。 |
| `children` | `ReactNode` | 按钮主体文本或自定义子节点。 |

### Button Events

原生事件处理器均绑定在实际渲染的 `<button>` 或 `<a>` 元素上。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 原生激活时触发；回调返回值不会自动切换 `loading`。若回调返回被拒绝的 Promise，按钮通过所属浏览器窗口报告异常。在捕获或冒泡回调内同步再次触发同一按钮点击时，按钮仅激活一次，提交按钮也仅提交一次。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 按下键盘按键时触发。 |
| `onPointerDown` | `(event: PointerEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 指针按下时触发。 |
| `onTouchStart` | `(event: TouchEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 触屏开始触摸时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 元素获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 元素失去焦点时触发。 |

### Button Methods

`ref`（类型 `ButtonInstance`）指向底层渲染的原生 `HTMLButtonElement` 或 `HTMLAnchorElement`。

### ButtonGroup Props

`ButtonGroup` 与 `Button.Group` 指向同一组件。根节点默认带有 `role="group"`，可通过 `aria-label` 或 `aria-labelledby` 为按钮组命名。组内直接相邻的按钮节点会自动应用合并边框外观，子按钮显式传入的属性优先于组配置。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 组内子按钮默认继承的语义色状态。 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `"default"` |
| `variant` | 组内子按钮默认继承的视觉变体。 | `"default" \| "standard" \| "text" \| "outline" \| "tonal"` | `"outline"` |
| `shape` | 组内子按钮默认继承的圆角形态。 | `"default" \| "rounded" \| "pill"` | `"default"` |
| `size` | 组内子按钮默认继承的尺寸；省略时继续继承全局配置。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | - |
| `color` | 组内子按钮默认继承的外观底色。 | `string` | - |
| `textColor` | 组内子按钮默认继承的文字颜色。 | `string` | - |
| `disabled` | 组内子按钮的默认禁用状态。 | `boolean` | `false` |
| `stacked` | 组内子按钮的默认图标堆叠布局状态。 | `boolean` | `false` |
| `vertical` | 是否将直属子按钮改为纵向排列。 | `boolean` | `false` |
| `elevation` | 为启用态 `"default"` 变体按钮组统一设置整体阴影层级。 | `boolean \| number` | `false` |

### ButtonGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 组内排列的 `Button` 子节点。 |

### ButtonGroup Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 子按钮激活点击沿 React 事件树冒泡至按钮组时触发。 |

### ButtonGroup Methods

`ref`（类型 `ButtonGroupInstance`）指向按钮组原生 `HTMLDivElement`，并附带只读属性 `buttonGroupProvider` 用于读取当前生效的组配置快照。

## Types

```ts
import {
  Button,
  ButtonGroup,
  type ButtonGroupInstance,
  type ButtonGroupProps,
  type ButtonInstance,
  type ButtonLoadingMode,
  type ButtonProps,
  type ButtonShape,
  type ButtonVariant,
  type ComponentSize,
  type LoadingType,
  type SemanticStatus,
} from '@maple-design/ui-react'

import {
  type ButtonOwnProps,
} from '@maple-design/ui-react/button'
```

```ts
export type ButtonVariant = (typeof buttonVariants)[number]
export type ButtonLoadingMode = (typeof buttonLoadingModes)[number]
export type ButtonInstance = HTMLButtonElement | HTMLAnchorElement
```

## CSS Variables

Button 保留 58 个外观变量。`{status}-color` 控制实心背景，`{status}-foreground-color` 控制 text/outline/tonal 的文字和图标，`{status}-tonal-color` 控制浅色背景。语义状态共用 `solid-text-color` 和 `solid-state-layer-color`；default/tertiary 前景与 primary/tertiary 状态层保留必要的主题差异。

尺寸统一使用 xs/sm/md/lg/xl。字号、过渡时长、焦点宽度与偏移、堆叠高度增量直接复用系统变量；按钮组与堆叠圆角共用 border-radius。四个状态透明度变量保留 hover/active 的差异。loading-duration 仅控制底部进度线；其他加载动画由 Loading 负责。内部变量与固定动画几何细节不再作为公共定制项。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-button-border-radius` | `var(--mp-sys-control-border-radius)` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--mp-button-border-width` | `var(--mp-sys-control-border-width)` | `border-left`, `border-right`, `border-top`, `border-width`, `margin-left`, `margin-right`, `margin-top` |
| `--mp-button-box-shadow` | `none` | `box-shadow` |
| `--mp-button-content-gap` | `var(--mp-sys-space-3)` | `gap` |
| `--mp-button-danger-color` | `var(--mp-sys-color-status-danger)` | `background-color`, `border-color`, `color` |
| `--mp-button-danger-color-disabled` | `color-mix(in srgb, var(--mp-button-danger-color) 42%, var(--mp-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--mp-button-danger-foreground-color` | `var(--mp-button-danger-color)` | `background-color`, `color` |
| `--mp-button-danger-standard-text-color` | `var(--mp-button-danger-foreground-color)` | `color` |
| `--mp-button-danger-tonal-color` | `color-mix(in srgb, var(--mp-button-danger-foreground-color) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-button-default-color` | `var(--mp-sys-color-status-default)` | `background-color` |
| `--mp-button-default-foreground-color` | `var(--mp-sys-color-content-primary)` | `background-color`, `color` |
| `--mp-button-default-standard-text-color` | `var(--mp-button-default-foreground-color)` | `color` |
| `--mp-button-default-state-layer-color` | `var(--mp-sys-color-content-on-default)` | `background-color` |
| `--mp-button-default-text-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-button-default-tonal-color` | `color-mix(in srgb, var(--mp-button-default-foreground-color) var(--mp-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--mp-button-color-disabled` | `var(--mp-sys-color-fill-subtle)` | `background-color` |
| `--mp-button-disabled-solid-text-color` | `var(--mp-sys-color-content-on-dark)`<br>`rgba(255, 255, 255, 0.3)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-button-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-button-color-focus` | `var(--mp-sys-color-accent)` | `outline` |
| `--mp-button-focus-ring-color` | `var(--mp-sys-focus-ring-color)` | 组件样式 |
| `--mp-button-focus-ring-offset` | `var(--mp-sys-focus-ring-offset)` | `outline-offset` |
| `--mp-button-focus-ring-width` | `var(--mp-sys-focus-ring-width)` | `outline` |
| `--mp-button-info-color` | `var(--mp-sys-color-status-info)` | `background-color`, `border-color`, `color` |
| `--mp-button-info-color-disabled` | `color-mix(in srgb, var(--mp-button-info-color) 42%, var(--mp-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--mp-button-info-foreground-color` | `var(--mp-button-info-color)` | `background-color`, `color` |
| `--mp-button-info-standard-text-color` | `var(--mp-button-info-foreground-color)` | `color` |
| `--mp-button-info-tonal-color` | `color-mix(in srgb, var(--mp-button-info-foreground-color) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-button-lg-height` | `var(--mp-sys-control-height-lg)` | `height`, `min-width`, `width` |
| `--mp-button-lg-padding` | `0 var(--mp-sys-space-7)` | `padding` |
| `--mp-button-loading-duration` | `1s` | `animation` |
| `--mp-button-loading-line-height` | `3px` | `height` |
| `--mp-button-md-height` | `var(--mp-sys-control-height-sm)` | `height`, `min-width`, `width` |
| `--mp-button-md-padding` | `0 var(--mp-sys-space-6)` | `padding` |
| `--mp-button-outline-border-color` | `var(--mp-sys-color-border-default)` | `border-color` |
| `--mp-button-plain-state-opacity-active` | `var(--mp-sys-state-plain-opacity-active)` | `opacity` |
| `--mp-button-plain-state-opacity-hover` | `var(--mp-sys-state-plain-opacity-hover)` | `opacity` |
| `--mp-button-primary-color` | `var(--mp-sys-color-action-primary)` | `background-color`, `border-color`, `color` |
| `--mp-button-primary-color-disabled` | `color-mix(in srgb, var(--mp-button-primary-color) 42%, var(--mp-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--mp-button-primary-foreground-color` | `var(--mp-button-primary-color)` | `background-color`, `color` |
| `--mp-button-primary-standard-text-color` | `var(--mp-button-primary-foreground-color)` | `color` |
| `--mp-button-primary-state-layer-color` | `var(--mp-button-solid-state-layer-color)` | `background-color` |
| `--mp-button-primary-tonal-color` | `color-mix(in srgb, var(--mp-button-primary-foreground-color) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-button-secondary-color` | `var(--mp-sys-color-status-secondary)` | `background-color` |
| `--mp-button-secondary-foreground-color` | `var(--mp-sys-color-content-secondary)` | `background-color`, `color` |
| `--mp-button-secondary-standard-text-color` | `var(--mp-button-secondary-foreground-color)` | `color` |
| `--mp-button-secondary-tonal-color` | `color-mix(in srgb, var(--mp-button-secondary-foreground-color) var(--mp-sys-recipe-tonal-neutral-secondary), transparent)` | `background-color` |
| `--mp-button-sm-height` | `calc(var(--mp-sys-control-height-xs) - 4px)` | `height`, `min-width`, `width` |
| `--mp-button-sm-padding` | `0 var(--mp-sys-space-5)` | `padding` |
| `--mp-button-solid-state-layer-color` | `var(--mp-sys-color-content-on-dark)` | `background-color` |
| `--mp-button-solid-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-button-stacked-gap` | `var(--mp-sys-space-2)` | `gap`, `min-height`, `min-width` |
| `--mp-button-state-layer-color` | `var(--mp-sys-color-surface-page)` | `background-color` |
| `--mp-button-state-opacity-active` | `var(--mp-sys-state-opacity-active)` | `opacity` |
| `--mp-button-state-opacity-hover` | `var(--mp-sys-state-opacity-hover)` | `opacity` |
| `--mp-button-success-color` | `var(--mp-sys-color-status-success)` | `background-color`, `border-color`, `color` |
| `--mp-button-success-color-disabled` | `color-mix(in srgb, var(--mp-button-success-color) 42%, var(--mp-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--mp-button-success-foreground-color` | `var(--mp-button-success-color)` | `background-color`, `color` |
| `--mp-button-success-standard-text-color` | `var(--mp-button-success-foreground-color)` | `color` |
| `--mp-button-success-tonal-color` | `color-mix(in srgb, var(--mp-button-success-foreground-color) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-button-tertiary-color` | `var(--mp-sys-color-status-tertiary)` | `background-color` |
| `--mp-button-tertiary-foreground-color` | `var(--mp-sys-color-content-tertiary)` | `background-color`, `color` |
| `--mp-button-tertiary-standard-text-color` | `var(--mp-button-tertiary-foreground-color)` | `color` |
| `--mp-button-tertiary-state-layer-color` | `var(--mp-sys-color-content-on-bright)`<br>`var(--mp-sys-color-content-on-dark)` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-button-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `color` |
| `--mp-button-tertiary-tonal-color` | `color-mix(in srgb, var(--mp-button-tertiary-foreground-color) var(--mp-sys-recipe-tonal-neutral-tertiary), transparent)` | `background-color` |
| `--mp-button-warning-color` | `var(--mp-sys-color-status-warning)` | `background-color`, `border-color`, `color` |
| `--mp-button-warning-color-disabled` | `color-mix(in srgb, var(--mp-button-warning-color) 42%, var(--mp-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--mp-button-warning-foreground-color` | `var(--mp-button-warning-color)` | `background-color`, `color` |
| `--mp-button-warning-standard-text-color` | `var(--mp-button-warning-foreground-color)` | `color` |
| `--mp-button-warning-tonal-color` | `color-mix(in srgb, var(--mp-button-warning-foreground-color) var(--mp-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--mp-button-xl-height` | `calc(var(--mp-sys-control-height-xl) + 4px)` | `height`, `min-width`, `width` |
| `--mp-button-xl-padding` | `0 var(--mp-sys-space-8)` | `padding` |
| `--mp-button-xs-height` | `calc(var(--mp-sys-control-height-xs) - 12px)` | `height`, `min-width`, `width` |
| `--mp-button-xs-padding` | `0 var(--mp-sys-space-4)` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-button-border-radius: var(--mp-sys-control-border-radius);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

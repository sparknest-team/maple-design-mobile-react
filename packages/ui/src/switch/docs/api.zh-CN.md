## API

从 `@maple-design/ui-react/switch` 导入 `Switch`、`SwitchProps`、`SwitchValue`、`SwitchInstance`、`SwitchBeforeChange`。按需样式入口为 `@maple-design/ui-react/switch/style`。

### Switch Props

在 `onClick` 中调用 `event.preventDefault()` 会取消本次状态切换（指针点击、Enter 和空格键激活均适用），已取消的激活不会执行 `beforeChange`。输入法组字（IME composing）期间，Enter 和空格键交由输入法处理。渲染到开关按钮 DOM 之外的 `Portal` 内容拥有独立的点击、按键与焦点事件，不会误触开关切换。无可见标签的纯图标开关请使用关联 `<label>` 或 `aria-label` 提供无障碍名称。弹层延迟编辑（`editMode="popup"`）打开后，连续操作会逐次基于最新草稿更新，取消弹层会丢弃已排队的点击和按键事件。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控状态值（支持 `string \| number \| boolean`）。 | `SwitchValue \| null` | `undefined` |
| `defaultValue` | 非受控初始状态值（省略时取 `uncheckedValue`）。 | `SwitchValue` | `undefined` |
| `checkedValue` | 开启状态对应的模型值。 | `SwitchValue` | `true` |
| `uncheckedValue` | 关闭状态对应的模型值。 | `SwitchValue` | `false` |
| `shape` | 开关轨道与滑块圆角形态。 | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `variant` | 开关视觉外观变体。 | `'default' \| 'outline' \| 'tonal' \| 'line'` | `'default'` |
| `size` | 开关尺寸档位。 | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `status` | 开启状态的语义色彩状态；省略保持默认外观。 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `ripple` | 是否开启水波纹反馈。 | `boolean` | `true` |
| `handleElevation` | 滑块阴影等级：`true` 等同于第 `2` 级，数值限制在 `0–24` 级。 | `boolean \| number` | `true` |
| `checkedColor` | 开启状态的轨道颜色。 | `string` | - |
| `uncheckedColor` | 关闭状态的轨道颜色。 | `string` | - |
| `loadingColor` | 加载指示器颜色。 | `string` | - |
| `disabled` | 禁用状态，阻止激活与聚焦。 | `boolean` | `undefined` |
| `readOnly` | 只读状态，允许聚焦与触发 `onClick` 通知但不改变状态值。 | `boolean` | `undefined` |
| `loading` | 加载状态，在滑块内展示加载动画（替换滑块图标）并阻止激活。 | `boolean` | `false` |
| `beforeChange` | 切换拦截器，接收 `({ value, previousValue }, done, { signal, event })`；可返回布尔值、Promise 或调用 `done`。返回 `false` 或拒绝时取消切换，等待期间阻止重复激活。 | `SwitchBeforeChange` | - |
| `editMode` | 编辑呈现模式：直排开关或移动端弹层延迟编辑。 | `'direct' \| 'popup'` | `'direct'` |
| `open` | 弹层编辑模式下的受控打开状态。 | `boolean` | `undefined` |
| `defaultOpen` | 弹层编辑模式下的非受控初始打开状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层挂载容器。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 延迟编辑确认提交前的校验守卫。 | `FormBeforeFieldCommit` | - |
| `clearable` | 弹层字段编辑中是否允许清空值。 | `boolean` | `false` |
| `emptyValue` | 清空时发布的空值。 | `SwitchValue \| null \| (() => SwitchValue \| null)` | `undefined` |
| `emptyValues` | 自定义判空值列表。 | `readonly unknown[]` | - |
| `readPretty` | 是否启用纯阅读态展示。 | `boolean` | `undefined` |
| `emptyText` | 纯阅读态下空值的占位文本。 | `string` | - |

### Switch Slots

在 `variant="line"` 或 `size="sm"` 下会自动隐藏轨道文字；`loading` 开启时加载动画会替换滑块图标。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `checkedText` | `ReactNode` | 开启状态下轨道内显示的内容。 |
| `uncheckedText` | `ReactNode` | 关闭状态下轨道内显示的内容。 |
| `checkedIcon` | `ReactNode` | 开启状态下滑块内显示的图标节点。 |
| `uncheckedIcon` | `ReactNode` | 关闭状态下滑块内显示的图标节点。 |
| `renderRead` | `(value: SwitchValue \| null) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### Switch Events

获准执行的点击或键盘激活会先触发 `onClick`；经守卫放行接受新值后，依次触发 `onValueChange` 和 `onChange`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement> \| KeyboardEvent<HTMLButtonElement>) => void` | 点击或键盘按下 Enter/空格激活时首先触发；调用 `event.preventDefault()` 可取消切换。 |
| `onValueChange` | `(value: SwitchValue \| null) => void` | 新状态值被接受时首先触发。 |
| `onChange` | `(value: SwitchValue \| null, event: Event) => void` | 新状态值被接受后触发，同时携带原始激活事件。 |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement>) => void` | 开关按钮获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement>) => void` | 开关按钮失去焦点时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层显隐请求变化时触发。 |

### Switch Methods

通过 `ref`（类型 `SwitchInstance`）获取底层 `HTMLButtonElement`：直排模式下指向当前开关按钮，延迟编辑模式下指向弹层编辑器内已挂载的开关按钮。

## Types

```ts
import {
  Switch,
  type SwitchBeforeChange,
  type SwitchInstance,
  type SwitchProps,
  type SwitchShape,
  type SwitchSize,
  type SwitchValue,
  type SwitchVariant,
} from '@maple-design/ui-react'
```

```ts
export type SwitchValue = string | number | boolean
export type SwitchSize = "sm" | "md" | "lg"
export type SwitchShape = ControlShape
export type SwitchVariant = "default" | "outline" | "tonal" | "line"
export type SwitchInstance = HTMLButtonElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-switch-border-radius` | `var(--mp-sys-radius-pill)` | `border-radius` |
| `--mp-switch-checked-text-color` | `var(--mp-switch-text-color)` | `color` |
| `--mp-switch-disabled-opacity` | `0.5` | `opacity` |
| `--mp-switch-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-switch-focus-width` | `2px` | 组件样式 |
| `--mp-switch-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-switch-gap` | `var(--mp-sys-space-2)` | `inset-inline-start`, `padding-inline` |
| `--mp-switch-handle-background-color` | `var(--mp-sys-color-surface-default)` | `background`, `color` |
| `--mp-switch-handle-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-switch-handle-size` | `16px` | `height`, `inset-inline-start`, `padding-inline`, `width` |
| `--mp-switch-height` | `24px` | `height` |
| `--mp-switch-hit-area` | `0px` | `inset` |
| `--mp-switch-line-handle-size` | `20px` | `height`, `inset-inline-start`, `padding-inline`, `width` |
| `--mp-switch-line-height` | `12px` | `height` |
| `--mp-switch-loading-duration` | `1s` | `animation` |
| `--mp-switch-outline-border-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border` |
| `--mp-switch-outline-border-width` | `var(--mp-sys-border-width)` | `border` |
| `--mp-switch-ripple-duration` | `400ms` | `animation` |
| `--mp-switch-ripple-scale` | `2.4` | `transform` |
| `--mp-switch-shadow-color` | `#0003` | 组件样式 |
| `--mp-switch-size-lg-scale` | `1.2` | `font-size`, `height`, `inset-inline-start`, `min-width`, `padding-inline`, `width` |
| `--mp-switch-size-sm-scale` | `0.8` | `font-size`, `height`, `inset-inline-start`, `min-width`, `padding-inline`, `width` |
| `--mp-switch-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color`, `color` |
| `--mp-switch-status-danger-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-danger-handle-color` | `var(--mp-switch-status-danger-color)` | `color` |
| `--mp-switch-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-switch-status-default-color` | `var(--mp-sys-color-status-default)` | `background`, `border-color`, `color` |
| `--mp-switch-status-default-handle-background-color` | `var(--mp-switch-handle-background-color)`<br>`var(--mp-sys-color-surface-default)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-switch-status-default-handle-color` | `var(--mp-switch-status-default-color)`<br>`var(--mp-sys-color-content-primary)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-switch-status-default-text-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-switch-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--mp-switch-status-info-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-info-handle-color` | `var(--mp-switch-status-info-color)` | `color` |
| `--mp-switch-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-switch-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--mp-switch-status-primary-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-primary-handle-color` | `var(--mp-switch-status-primary-color)` | `color` |
| `--mp-switch-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-switch-status-secondary-color` | `var(--mp-sys-color-status-secondary)` | `background`, `border-color`, `color` |
| `--mp-switch-status-secondary-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-secondary-handle-color` | `var(--mp-switch-status-secondary-color)` | `color` |
| `--mp-switch-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `color` |
| `--mp-switch-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--mp-switch-status-success-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-success-handle-color` | `var(--mp-switch-status-success-color)` | `color` |
| `--mp-switch-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-switch-status-tertiary-color` | `var(--mp-sys-color-status-tertiary)` | `background`, `border-color`, `color` |
| `--mp-switch-status-tertiary-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-tertiary-handle-color` | `var(--mp-switch-status-tertiary-color)`<br>`var(--mp-sys-color-content-secondary)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-switch-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `color` |
| `--mp-switch-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--mp-switch-status-warning-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-warning-handle-color` | `var(--mp-switch-status-warning-color)` | `color` |
| `--mp-switch-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-switch-text-color` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-switch-tonal-handle-color` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-switch-tonal-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-switch-tonal-track-background-color` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-switch-tonal-unchecked-handle-background-color` | `var(--mp-sys-color-content-secondary)` | `background` |
| `--mp-switch-track-active-background-color` | `var(--mp-sys-color-accent)` | `background`, `border-color` |
| `--mp-switch-track-background-color` | `var(--mp-sys-color-content-secondary)` | `background` |
| `--mp-switch-track-error-background-color` | `var(--mp-sys-color-content-danger)` | `background`, `border-color` |
| `--mp-switch-width` | `40px` | `min-width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-switch-border-radius: var(--mp-sys-radius-pill);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 动效

内置动效遵循 `prefers-reduced-motion: reduce`；减少动效不会阻止加载状态或关闭事件更新。

### 轨道与滑块颜色

| 变量后缀（--mp-switch-） | system 默认角色   | 职责                                     |
| ------------------------ | ----------------- | ---------------------------------------- |
| track-background         | content-secondary | 普通未选中实心轨道                       |
| track-active-background  | content-brand     | 选中轨道及键盘焦点环                     |
| track-error-background   | content-danger    | 可交互错误轨道及 tonal 错误边框          |
| handle-background        | surface-default   | 普通／选中／错误滑块底色                 |
| handle-color             | content-brand     | 普通／选中／错误滑块图标色               |
| text-color               | surface-default   | 实心轨道上的文字色                       |
| checked-text-color       | switch-text-color | 选中轨道文字；错误态仍遵循原有前景优先级 |
| tonal-track-background   | surface-muted     | tonal 未选中轨道底色                     |
| tonal-border-color       | content-secondary | tonal 未选中边框及滑块底色               |
| tonal-text-color         | content-secondary | tonal 未选中轨道文字               |
| tonal-handle-color       | surface-default   | tonal 未选中滑块图标               |

默认值引用对应 system 角色，例如 var(--mp-sys-color-content-secondary)。tonal 未选中时使用 tonal-text-color / tonal-handle-color；需要全变体定制时请同时覆盖普通和 tonal 前景。可交互错误态使用普通文字／滑块配对，disabled / loading 抑制错误色。自定义轨道颜色需自行验证前景对比。

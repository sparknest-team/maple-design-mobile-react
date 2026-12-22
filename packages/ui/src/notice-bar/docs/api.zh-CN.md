## API

从 `@maple-design/ui-react/notice-bar` 导入 `NoticeBar` 及公开类型 `NoticeBarProps`、`NoticeBarStatus`、`NoticeBarVariant`、`NoticeBarInstance`。按需加载样式时导入 `@maple-design/ui-react/notice-bar/style`。

### NoticeBar Props

系统启用“减少动态效果”（`prefers-reduced-motion`）时会自动禁用跑马灯滚动动画。通知关闭后若需再次展示，可重新挂载组件。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `text` | 通知纯文本内容；同时传入 `children` 时以 `children` 优先。 | `string` | - |
| `status` | 语义状态色。 | `'info' \| 'success' \| 'warning' \| 'danger'` | `'warning'` |
| `variant` | 表面视觉外观变体。 | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` |
| `color` | 覆盖通知栏文字与图标颜色。 | `string` | - |
| `background` | 覆盖通知栏背景颜色。 | `string` | - |
| `closable` | 是否显示尾部内置关闭按钮；传入自定义 `action` 时以 `action` 优先。 | `boolean` | `false` |
| `scrollable` | 是否开启横向跑马灯滚动。 | `boolean` | `false` |
| `paused` | 是否在当前位置暂停滚动动画。 | `boolean` | `false` |
| `speed` | 跑马灯滚动速度，单位为像素每秒（px/s）。 | `number \| string` | `50` |
| `delay` | 跑马灯启动延迟时间，单位为秒（s）。 | `number \| string` | `1` |

### NoticeBar Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义通知正文内容，优先级高于 `text`。 |
| `icon` | `ReactNode` | 已注册的图标名称或自定义 React 节点；默认 `'info-circle'`，传空字符串 `''` 隐藏前置图标。 |
| `action` | `ReactNode` | 自定义尾部操作区内容，优先级高于 `mode="closeable"` 的内置关闭按钮。 |

### NoticeBar Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClose` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击内置关闭按钮关闭通知时触发。 |
| `onReplay` | `() => void` | 每轮跑马灯滚动动画周期结束并重播时触发。 |

### NoticeBar Methods

通过 `ref`（类型 `NoticeBarInstance`）获取通知栏根节点 `HTMLDivElement`。

## Types

```ts
import {
  NoticeBar,
  type NoticeBarInstance,
  type NoticeBarProps,
  type NoticeBarStatus,
  type NoticeBarVariant,
} from '@maple-design/ui-react'
```

```ts
export type NoticeBarStatus = (typeof noticeBarStatuses)[number]
export type NoticeBarVariant = SurfaceVariant
export type NoticeBarInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-notice-bar-accent-danger-color` | `var(--mp-sys-color-content-danger)` | `border-color`, `color` |
| `--mp-notice-bar-accent-info-color` | `var(--mp-sys-color-content-info)` | `border-color`, `color` |
| `--mp-notice-bar-accent-success-color` | `var(--mp-sys-color-content-success)` | `border-color`, `color` |
| `--mp-notice-bar-accent-warning-color` | `var(--mp-sys-color-content-warning)` | `border-color`, `color` |
| `--mp-notice-bar-border-width` | `1px` | `border` |
| `--mp-notice-bar-close-margin` | `0 0 0 8px` | `margin` |
| `--mp-notice-bar-close-margin-rtl` | `0 8px 0 0` | `margin` |
| `--mp-notice-bar-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background` |
| `--mp-notice-bar-danger-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-notice-bar-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-notice-bar-height` | `40px` | `min-height` |
| `--mp-notice-bar-icon-margin` | `0 8px 0 0` | `margin` |
| `--mp-notice-bar-icon-margin-rtl` | `0 0 0 8px` | `margin` |
| `--mp-notice-bar-icon-size` | `18px` | `font-size` |
| `--mp-notice-bar-info-background-color` | `var(--mp-sys-color-status-info)` | `background` |
| `--mp-notice-bar-info-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-notice-bar-padding` | `0 12px` | `padding` |
| `--mp-notice-bar-success-background-color` | `var(--mp-sys-color-status-success)` | `background` |
| `--mp-notice-bar-success-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-notice-bar-tonal-danger-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-danger) 18%, transparent)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-notice-bar-tonal-info-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-info) 18%, transparent)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-notice-bar-tonal-success-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-success) 18%, transparent)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-notice-bar-tonal-warning-background-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-warning) 18%, transparent)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-notice-bar-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background` |
| `--mp-notice-bar-warning-color` | `var(--mp-sys-color-content-on-dark)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-notice-bar-accent-danger-color: var(--mp-sys-color-content-danger);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

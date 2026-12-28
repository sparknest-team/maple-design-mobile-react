## API

从 `@maple-design/ui-react/back-top` 导入 `BackTop`、`BackTopProps` 和 `BackTopInstance`，从 `@maple-design/ui-react/back-top/style` 导入样式。

### BackTop Props

即使目标容器设置了 `scroll-behavior: smooth`，回顶过程仍按组件自身的 `duration` 和 `easing` 执行，并保持原有的横向滚动位置；当操作系统启用“减少动态效果”（`prefers-reduced-motion`）或 `duration` 设为 `0` 时立即回到顶部。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `targetContainer` | 指定监听与回顶的滚动目标容器，接受选择器、DOM 元素或获取函数；省略时滚动当前页面文档。 | `string \| HTMLElement \| (() => HTMLElement \| null \| undefined)` | - |
| `popupContainer` | 按钮挂载容器，接受选择器或 DOM 元素；传入 `false` 时在原位就地渲染。 | `string \| HTMLElement \| false` | `"body"` |
| `visibleHeight` | 显示回到顶部按钮所需的纵向滚动高度阈值（单位 px）。 | `number \| string` | `200` |
| `duration` | 回顶滚动动画时长（单位 ms），设为 `0` 时立即回顶。 | `number` | `200` |
| `easing` | 回顶动画缓动曲线名称或接收 `[0, 1]` 进度的自定义缓动函数。 | `"linear" \| "quartOut" \| "easeInOutCubic" \| ((progress: number) => number)` | `"quartOut"` |
| `right` | 距离定位视口右侧偏移距离，数字按像素处理。 | `number \| string` | - |
| `bottom` | 距离定位视口底部偏移距离，数字按像素处理。 | `number \| string` | - |
| `elevation` | 按钮阴影层级，传入 `false` 时移除阴影。 | `boolean \| number` | `true` |
| `ariaLabel` | 按钮无障碍名称（同样支持原生 `aria-label` 属性）。 | `string` | `"Back to top"` |

### BackTop Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义回到顶部按钮内部展示内容，省略时渲染默认回顶图标。 |

### BackTop Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击激活回到顶部按钮时触发。 |

### BackTop Methods

通过 `ref` 获取 `BackTopInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollToTop` | `() => void` | 使用当前绑定的滚动目标及最新生效的 `duration` 与 `easing` 触发回顶；组件保持挂载期间可保存该方法引用供后续调用。 |

## Types

```ts
import {
  BackTop,
  type BackTopEasing,
  type BackTopInstance,
  type BackTopProps,
  type BackTopTarget,
} from '@maple-design/ui-react'
```

```ts
export type BackTopEasing = "linear" | "quartOut" | "easeInOutCubic" | ((progress: number) => number)
export type BackTopTarget = string | HTMLElement | (() => HTMLElement | null | undefined)
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-back-top-background-color` | `var(--mp-sys-color-surface-raised)` | `background` |
| `--mp-back-top-bottom` | `40px` | `bottom` |
| `--mp-back-top-button-border-radius` | `50%` | `border-radius` |
| `--mp-back-top-button-size` | `var(--mp-sys-control-touch-target)` | `height`, `width` |
| `--mp-back-top-color-focus` | `var(--mp-sys-color-action-primary)` | 组件样式 |
| `--mp-back-top-focus-offset` | `2px` | 组件样式 |
| `--mp-back-top-focus-width` | `2px` | 组件样式 |
| `--mp-back-top-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-back-top-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-back-top-icon-size` | `20px` | `height`, `width` |
| `--mp-back-top-right` | `40px` | `right` |
| `--mp-back-top-text-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-back-top-z-index` | `var(--mp-z-index-local-sticky)` | `z-index` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-back-top-background-color: var(--mp-sys-color-surface-raised);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

## 回到顶部 API

从 `@maple-design/ui-react/back-top` 导入 `BackTop`、`BackTopProps` 和 `BackTopInstance`，从 `@maple-design/ui-react/back-top/style` 导入样式。

### 属性

即使目标容器设置了 `scroll-behavior: smooth`，回顶过程仍按组件自身的 `duration` 和 `easing` 执行，并保持原有的横向滚动位置；当操作系统启用“减少动态效果”（`prefers-reduced-motion`）或 `duration` 设为 `0` 时立即回到顶部。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `targetContainer` | `string \| HTMLElement \| (() => HTMLElement \| null \| undefined)` | - | 指定监听与回顶的滚动目标容器，接受选择器、DOM 元素或获取函数；省略时滚动当前页面文档。 |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | 按钮挂载容器，接受选择器或 DOM 元素；传入 `false` 时在原位就地渲染。 |
| `visibleHeight` | `number \| string` | `200` | 显示回到顶部按钮所需的纵向滚动高度阈值（单位 px）。 |
| `duration` | `number` | `200` | 回顶滚动动画时长（单位 ms），设为 `0` 时立即回顶。 |
| `easing` | `"linear" \| "quartOut" \| "easeInOutCubic" \| ((progress: number) => number)` | `"quartOut"` | 回顶动画缓动曲线名称或接收 `[0, 1]` 进度的自定义缓动函数。 |
| `right` | `number \| string` | - | 距离定位视口右侧偏移距离，数字按像素处理。 |
| `bottom` | `number \| string` | - | 距离定位视口底部偏移距离，数字按像素处理。 |
| `elevation` | `boolean \| number` | `true` | 按钮阴影层级，传入 `false` 时移除阴影。 |
| `ariaLabel` | `string` | `"Back to top"` | 按钮无障碍名称（同样支持原生 `aria-label` 属性）。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义回到顶部按钮内部展示内容，省略时渲染默认回顶图标。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击激活回到顶部按钮时触发。 |

### 实例方法

通过 `ref` 获取 `BackTopInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollToTop` | `() => void` | 使用当前绑定的滚动目标及最新生效的 `duration` 与 `easing` 触发回顶；组件保持挂载期间可保存该方法引用供后续调用。 |

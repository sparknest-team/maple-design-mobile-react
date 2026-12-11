## 加载中 API

从 `@maple-design/ui-react/loading` 导入 `Loading` 与 `LoadingOverlay`，从 `@maple-design/ui-react/loading/style` 导入样式。

### Loading 属性

不传 `children` 单独使用时直接渲染加载指示器；传入 `children` 包裹内容时，由 `loading` 控制覆盖遮罩与无障碍忙碌状态，同时始终保持被包裹的子内容处于挂载状态。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `loading` | `boolean` | `false` | 包裹 `children` 时控制加载遮罩层是否激活。 |
| `type` | `"circle" \| "wave" \| "cube" \| "rect" \| "disappear"` | `"circle"` | 加载动画图形类型。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| number` | `"md"` | 加载指示器尺寸（尺寸预设名或像素数值）。 |
| `radius` | `string \| number` | - | `"circle"` 环形指示器的自定义半径。 |
| `color` | `string` | - | 自定义加载指示器与提示文案颜色。 |
| `hideIcon` | `boolean` | `false` | 是否隐藏加载动画图形（配合 `tip` 可仅展示加载文案）。 |

### Loading 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `tip` | `ReactNode` | 加载指示器旁展示的提示文字或节点。 |
| `icon` | `ReactNode` | 自定义加载指示器节点，替换内置 `type` 图形。 |
| `children` | `ReactNode` | 被加载遮罩层包裹的目标内容。 |

### Loading 实例引用

`ref`（类型 `LoadingInstance`）指向 `Loading` 根部原生 `HTMLDivElement`。

### LoadingOverlay 属性

`LoadingOverlay` 用于将加载遮罩挂载到任意已有的 DOM 宿主元素上；遮罩激活期间会将 `host` 标记为 `aria-busy="true"`，释放后恢复宿主原有的 `aria-busy` 属性值。除以下属性外，同样支持 `type`、`size`、`radius`、`color`、`hideIcon` 与 `tip`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `host` | `HTMLElement \| null` | - | 需要覆盖加载遮罩的目标 DOM 元素（必填）。 |
| `loading` | `boolean` | `false` | 控制遮罩层是否激活显示。 |
| `fullscreen` | `boolean` | `false` | 是否启用全视口遮罩并在激活期间锁定页面滚动。 |
| `background` | `string` | - | 自定义遮罩层背景色。 |

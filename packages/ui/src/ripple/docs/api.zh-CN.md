## Ripple API

从 `@maple-design/ui-react/ripple` 导入 `Ripple`、`useRippleRef` 及类型 `RippleProps`、`RippleDirectiveValue`、`RippleInstance`，并导入 `@maple-design/ui-react/ripple/style` 加载水波样式。`Ripple` 在已有 HTML 宿主上添加视觉反馈；可操作项请使用原生交互元素。通过全局 `Context.enableRipple` 可统一控制是否允许开始新的水波。

### Ripple 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `color` | `string` | - | 设置随后创建的水波颜色；未指定时由 `--mp-ripple-color` CSS 变量提供。 |
| `disabled` | `boolean` | `false` | 关闭该宿主的水波视觉效果，宿主自身的原生点击和键盘激活照常触发。 |

### Ripple 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(ref: (node: HTMLElement \| null) => void) => ReactNode` | 必填渲染函数，接收需绑定到实际 HTML 宿主元素上的 `ref` 回调。 |

### Hook 方法

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useRippleRef` | `<T extends HTMLElement = HTMLElement>(options?: RippleDirectiveValue) => (node: T \| null) => void` | 返回直接绑定到 HTML 宿主元素的 `ref` 回调函数，支持与 `Ripple` 相同的 `color` 与 `disabled` 配置。 |

### CSS 变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `--mp-ripple-color` | `currentColor` | 水波纹颜色。 |
| `--mp-ripple-cubic-bezier` | `cubic-bezier(0.68, 0.01, 0.62, 0.6)` | 水波扩散缓动曲线。 |
| `--mp-ripple-expand-duration` | `200ms` | 水波扩散动画时长。 |
| `--mp-ripple-fade-duration` | `140ms` | 水波淡出动画时长。 |

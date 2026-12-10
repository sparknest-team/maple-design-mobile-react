## Icon API

从 `@maple-design/ui-react/icon` 导入 `Icon` 与 `IconProvider`，从 `@maple-design/ui-react/icon/style` 导入组件样式。

`Icon` 渲染原生 `<span>` 并透传标准 HTML 与 ARIA 属性：独立传达语义信息的图标应设置 `role="img"` 并通过 `aria-label` 或 `aria-labelledby` 提供无障碍名称；按钮内部的纯装饰图标可设置 `aria-hidden="true"`，由外层按钮统一提供操作名称。

### Icon 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `string` | - | 短横线分隔的图标名称（如 `"check-circle"`），从最近的 `IconProvider` 注册表中解析；当同时传入 `children` 时以 `children` 为准，名称未注册时渲染为空 `<span>`。 |
| `size` | `number \| string` | - | 图标尺寸；数字和纯数字字符串按像素处理，也支持任意 CSS 长度单位。 |
| `color` | `string` | - | 图标颜色；内部使用 `currentColor` 的 SVG 会自动继承该颜色。 |
| `rotate` | `number` | - | 静态旋转角度（单位度）。 |
| `spin` | `boolean` | `false` | 是否开启持续旋转动画（遵循操作系统的 `prefers-reduced-motion` 减少动态效果设置）。 |
| `transition` | `number \| string` | `0` | `name` 切换时的图标过渡动画时长（毫秒数字或数字字符串）。 |
| `animationClass` | `string` | - | 自定义 `name` 切换过渡动画类名，替换默认切换类名。 |

### Icon 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 直接传入导入的 SVG 组件等自定义图形节点，优先级高于 `name`。 |

### Icon 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLSpanElement>) => void` | 点击图标 `<span>` 或其实际 DOM 后代时触发；通过 Portal 渲染到外部其他容器的控件独立处理其自身点击。 |

### Icon 实例引用

`ref`（类型 `IconInstance`）指向图标根部原生 `HTMLSpanElement`。

### IconProvider 属性与渲染属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `icons` | `Readonly<Record<string, ComponentType>>` | - | 在后代作用域中生效的图标组件映射表（必填）；例如注册键 `IconCheckCircle` 或别名 `MIconCheckCircle` 均可匹配 `name="check-circle"`。 |
| `children` | `ReactNode` | - | 共享该图标注册表的子组件树。 |

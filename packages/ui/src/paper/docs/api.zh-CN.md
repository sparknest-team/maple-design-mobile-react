## API

从 `@maple-design/ui-react/paper` 导入 `Paper`、`PaperProps`、`PaperInstance`，从 `@maple-design/ui-react/paper/style` 导入样式。`Paper` 用原生 `div` 承载表面内容并透传其余根节点属性。

### Paper Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `bordered` | 是否显示边框，与阴影设置相互独立。 | `boolean` | `false` |
| `elevation` | 阴影层级：`false` 关闭阴影，`true` 对应第 `2` 级，数字四舍五入后限制在 `0–24` 级。 | `boolean \| number` | `false` |
| `width` | 表面宽度；非负数字或纯数字字符串按 `px` 处理，也支持其他 CSS 长度与表达式，可用行内 `style` 覆盖。 | `number \| string` | - |
| `height` | 表面高度；非负数字或纯数字字符串按 `px` 处理，也支持其他 CSS 长度与表达式，可用行内 `style` 覆盖。 | `number \| string` | - |
| `radius` | 圆角大小；非负数字或纯数字字符串按 `px` 处理，也支持其他 CSS 长度与表达式，优先级高于 `round`。 | `number \| string` | - |
| `round` | 将圆角设为 `50%`（等宽等高时呈圆形）；显式设置的 `radius` 优先。 | `boolean` | `false` |
| `inline` | 是否切换为 `inline-flex` 行内表面布局。 | `boolean` | `false` |
| `ripple` | 是否启用点击水波纹视觉反馈；不会自动赋予按钮键盘语义。 | `boolean` | `false` |

### Paper Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 放置在表面内的内容；需要键盘可访问操作时，请在内部使用原生 `<button>`。 |

### Paper Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 表面自身或其 DOM 后代被点击时触发，接收 React 鼠标事件。 |

### Paper Methods

通过 `ref`（类型 `PaperInstance`）获取根节点 `HTMLDivElement`。

## Types

```ts
import {
  Paper,
  type PaperInstance,
  type PaperProps,
} from '@maple-design/ui-react'
```

## CSS Variables

内置主题可覆盖背景和圆角。bordered=false 不占边框空间，开启后使用 border-box；固定宽高包含边框。背景、边框和阴影彼此独立。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-paper-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-paper-border-color` | `var(--mp-sys-surface-card-border-color)` | `border` |
| `--mp-paper-border-radius` | `var(--mp-sys-surface-card-border-radius)` | `border-radius` |
| `--mp-paper-border-width` | `var(--mp-sys-surface-card-border-width)` | `border` |
| `--mp-paper-box-shadow` | `var(--mp-sys-surface-card-shadow)` | `box-shadow` |
| `--mp-paper-transition-duration` | `var(--mp-sys-motion-duration-slow)` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-paper-background-color: var(--mp-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

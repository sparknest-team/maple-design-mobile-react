## API

从 `@maple-design/ui-react/statistic` 导入 `Statistic`、`StatisticProps` 和 `StatisticInstance`。样式入口为 `@maple-design/ui-react/statistic/style`。

### Statistic Props

数值增长动画开启后，将 `start` 设为 `false` 会暂停动画，重新设回 `true` 会从当前配置的起点重播；动画执行期间调整 `precision` 等小数格式会保留当前动画进度。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 展示的统计数值、文本或 `Date` 对象；未提供时使用 `children` 或 `placeholder`。 | `number \| string \| Date` | - |
| `format` | `value` 为 `Date` 对象时的日期时间格式化模板。 | `string` | `'HH:mm:ss'` |
| `placeholder` | 未提供 `value` 与 `children` 时的空值占位文本。 | `string` | - |
| `precision` | 数值小数保留位数（`0–100` 的整数）。 | `number` | `0` |
| `showGroupSeparator` | 是否启用千分位数字分组分隔符。 | `boolean` | `false` |
| `separator` | 自定义数字分组分隔符（需同时开启 `showGroupSeparator` 生效）。 | `string` | - |
| `tabularNums` | 是否启用等宽数字排版（`tabular-nums`）。 | `boolean` | `false` |
| `animation` | 是否开启数值滚动过渡动画。 | `boolean` | `false` |
| `animationDuration` | 数值动画持续毫秒数（有限非负数）。 | `number` | `2000` |
| `valueFrom` | 数值动画的起始数值。 | `number` | `undefined` |
| `start` | 控制数值动画开始或暂停；从 `false` 切回 `true` 时从起点重播。 | `boolean` | `true` |
| `valueStyle` | 应用于统计数值主体的内联样式。 | `CSSProperties` | - |

### Statistic Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 统计数值上方的标题内容。 |
| `prefix` | `ReactNode` | 统计数值前方的单位或图标节点。 |
| `suffix` | `ReactNode` | 统计数值后方的单位或趋势标记节点。 |
| `extra` | `ReactNode` | 附加说明或底部扩展内容。 |
| `children` | `ReactNode` | 未提供 `value` 时展示的自定义主体内容。 |

### Statistic Methods

通过 `ref`（类型 `StatisticInstance`）获取根节点 `HTMLDivElement`。

## Types

```ts
import {
  Statistic,
  type StatisticInstance,
  type StatisticProps,
  type StatisticSlots,
} from '@maple-design/ui-react'
```

```ts
export type StatisticInstance = HTMLDivElement
```

## CSS Variables

以下为组件使用的 CSS 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-statistic-decimal-font-size` | `inherit` | `font-size` |
| `--mp-statistic-extra-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-statistic-extra-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-statistic-extra-margin-top` | `8px` | `margin-top` |
| `--mp-statistic-prefix-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-statistic-prefix-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-statistic-prefix-spacing` | `4px` | `margin-inline-end` |
| `--mp-statistic-suffix-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-statistic-suffix-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-statistic-suffix-spacing` | `4px` | `margin-inline-start` |
| `--mp-statistic-title-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-statistic-title-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-statistic-title-margin-bottom` | `8px` | `margin-bottom` |
| `--mp-statistic-value-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-statistic-value-font-size` | `28px` | `font-size` |
| `--mp-statistic-value-font-weight` | `500` | `font-weight` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-statistic-decimal-font-size: inherit;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

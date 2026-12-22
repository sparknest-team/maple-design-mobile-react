## API

从 `@maple-design/ui-react/divider` 导入 `Divider`，从 `@maple-design/ui-react/divider/style` 导入样式。

### Divider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `orientation` | 分隔线延展方向（横向或纵向）。 | `"horizontal" \| "vertical"` | `"horizontal"` |
| `description` | 分隔线内嵌的纯文本说明；传入非空 `children` 时以 `children` 为准。 | `string` | - |
| `textAlign` | 内嵌文字或内容沿分隔线的位置对齐方式。 | `"start" \| "center" \| "end"` | `"center"` |
| `inset` | 沿分隔线延伸方向起止两端的内缩距离，接受尺寸预设（`xs`–`xl`）、数字、CSS 长度或 `[起点, 终点]` 二元组。 | `DividerSize` | - |
| `spacing` | 分隔线垂直两侧的外边距，接受尺寸预设（`xs`–`xl`）、数字、CSS 长度或 `[前侧, 后侧]` 二元组。 | `DividerSize` | `"md"` |
| `type` | 线条描边线型。 | `"solid" \| "dashed" \| "dotted" \| "double"` | `"solid"` |
| `hairline` | 是否启用主题细线（hairline）宽度；开启时忽略自定义 `thickness`。 | `boolean` | `false` |
| `thickness` | 自定义线条粗细（单位 px，需为不小于 `1` 的有限数值，未开启 `hairline` 时生效）。 | `number` | - |
| `color` | 自定义分隔线颜色。 | `string` | - |
| `opacity` | 分隔线不透明度（`0`–`1`）。 | `number` | - |

### Divider Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义分隔线内嵌内容，优先级高于 `description`。 |

### Divider Methods

`ref`（类型 `DividerInstance`）指向分隔线根部原生 `HTMLDivElement`。

## Types

```ts
import {
  Divider,
  type DividerInstance,
  type DividerOrientation,
  type DividerProps,
  type DividerSize,
  type DividerSizePreset,
  type DividerTextAlign,
  type DividerType,
} from '@maple-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-divider-border-width` | `1px` | `border-inline-start-width`, `border-top-width` |
| `--mp-divider-color` | `var(--mp-sys-color-border-default)` | `border-inline-start-color`, `border-top-color` |
| `--mp-divider-orientation-horizontal-inset-lg` | `32px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-inset-md` | `24px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-inset-sm` | `16px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-inset-xl` | `40px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-inset-xs` | `12px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--mp-divider-orientation-horizontal-spacing-lg` | `24px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-horizontal-spacing-md` | `16px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-horizontal-spacing-sm` | `12px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-horizontal-spacing-xl` | `32px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-horizontal-spacing-xs` | `8px` | `margin-block-end`, `margin-block-start` |
| `--mp-divider-orientation-vertical-inset-lg` | `8px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-inset-md` | `6px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-inset-sm` | `4px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-inset-xl` | `12px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-inset-xs` | `2px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--mp-divider-orientation-vertical-spacing-lg` | `16px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-orientation-vertical-spacing-md` | `12px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-orientation-vertical-spacing-sm` | `8px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-orientation-vertical-spacing-xl` | `24px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-orientation-vertical-spacing-xs` | `4px` | `margin-inline-end`, `margin-inline-start` |
| `--mp-divider-text-align-inset` | `24px` | `height`, `width` |
| `--mp-divider-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-divider-text-padding` | `8px` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-divider-color: var(--mp-sys-color-border-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

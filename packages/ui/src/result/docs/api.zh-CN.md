## API

从 `@maple-design/ui-react/result` 导入 `Result`、`ResultProps` 和 `ResultInstance`。样式入口为 `@maple-design/ui-react/result/style`。内置图形作为装饰图像渲染；传入自定义 `icon` 时由应用按需提供无障碍名称。

### Result Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 结果状态与对应内置插画类型。 | `'info' \| 'success' \| 'warning' \| 'danger' \| 'question' \| 'empty' \| '403' \| '404' \| '500'` | `'info'` |
| `imageSize` | 内置图形尺寸；数字或整数字符串按 `px` 处理，也支持 CSS 长度。 | `number \| string` | - |
| `animation` | 是否开启内置状态图形的入场动效。 | `boolean` | `true` |

### Result Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `ReactNode \| ((props: { size?: string }) => ReactNode)` | 替换内置状态图形的自定义图标或渲染函数；函数参数接收规范化后的 `size`。 |
| `title` | `ReactNode` | 结果页主标题内容。 |
| `subtitle` | `ReactNode` | 结果页补充说明文案内容。 |
| `extra` | `ReactNode` | 操作按钮区域内容。 |
| `children` | `ReactNode` | 下方附加详情正文区域内容。 |

### Result Methods

通过 `ref`（类型 `ResultInstance`）获取结果组件根节点 `HTMLDivElement`。

## Types

```ts
import {
  Result,
  type ResultInstance,
  type ResultProps,
  type ResultStatus,
} from '@maple-design/ui-react'
```

```ts
export type ResultStatus = (typeof resultStatuses)[number]
export type ResultInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-result-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-result-border-radius` | `3px` | `border-radius` |
| `--mp-result-content-margin` | `20px 0 0` | `margin` |
| `--mp-result-danger-border-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) 30%, transparent)` | `border-color` |
| `--mp-result-danger-color` | `var(--mp-sys-color-content-danger)` | `fill` |
| `--mp-result-empty-border-color` | `color-mix(in srgb, var(--mp-sys-color-content-tertiary) 24%, transparent)` | `border-color` |
| `--mp-result-empty-color` | `var(--mp-sys-color-content-tertiary)` | `fill` |
| `--mp-result-extra-margin` | `20px 0 0` | `margin` |
| `--mp-result-image-size` | `80px` | `border`, `height`, `width` |
| `--mp-result-info-border-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) 30%, transparent)` | `border-color` |
| `--mp-result-info-color` | `var(--mp-sys-color-content-info)` | `fill` |
| `--mp-result-padding` | `24px` | `padding` |
| `--mp-result-question-border-color` | `color-mix(in srgb, var(--mp-sys-color-content-secondary) 24%, transparent)` | `border-color` |
| `--mp-result-question-color` | `var(--mp-sys-color-content-secondary)` | `fill` |
| `--mp-result-subtitle-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-result-subtitle-font-size` | `14px` | `font-size` |
| `--mp-result-subtitle-line-height` | `1.6` | `line-height` |
| `--mp-result-subtitle-margin` | `10px 0 0` | `margin` |
| `--mp-result-success-border-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) 30%, transparent)` | `border-color` |
| `--mp-result-success-color` | `var(--mp-sys-color-content-success)` | `fill` |
| `--mp-result-title-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-result-title-font-size` | `32px` | `font-size` |
| `--mp-result-title-font-weight` | `500` | `font-weight` |
| `--mp-result-title-margin` | `15px 0 0` | `margin` |
| `--mp-result-warning-border-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) 30%, transparent)` | `border-color` |
| `--mp-result-warning-color` | `var(--mp-sys-color-content-warning)` | `fill` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-result-background-color: var(--mp-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

## API

从 `@maple-design/ui-react/empty` 导入 `Empty`，从 `@maple-design/ui-react/empty/style` 导入样式。

### Empty Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `description` | 空状态描述文本；未传且无 `children` 时使用当前组件库语言包的默认空态文案。 | `string` | - |
| `showDescription` | 是否显示描述区域。 | `boolean` | `true` |
| `imageUrl` | 空状态图片地址（传入自定义 `image` 节点时以 `image` 为准）。 | `string` | - |
| `alt` | `imageUrl` 图片的替代文本。 | `string` | `""` |
| `imageSize` | 图像区域尺寸，接受预设尺寸名、像素数字或 CSS 长度字符串。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| number \| string` | `"md"` |
| `showIcon` | 是否显示图像/图标区域。 | `boolean` | `true` |

### Empty Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `image` | `ReactNode` | 自定义图像或插画节点，优先级高于 `imageUrl` 与默认图标。 |
| `children` | `ReactNode` | 自定义富文本描述内容，优先级高于 `description`。 |
| `extra` | `ReactNode` | 底部后续操作区（如刷新列表、清除筛选按钮）；隐藏描述或图标时仍保持渲染可用。 |

### Empty Methods

`ref`（类型 `EmptyInstance`）指向空状态根部原生 `HTMLDivElement`。

## Types

```ts
import {
  Empty,
  type EmptyImageSize,
  type EmptyInstance,
  type EmptyProps,
} from '@maple-design/ui-react'
```

```ts
export type EmptyImageSize = ComponentSize | number | string
export type EmptyInstance = HTMLDivElement
```

## CSS Variables

描述使用低强调文字语义，装饰图标使用 `content-decorative`；后者不用于需要阅读的文字。自定义图片或插槽可能有自己的颜色，不会被 `icon-color` 强制重染。尺寸与间距允许遵循移动端密度，但同名变量职责与 Cedar 一致。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-empty-description-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-empty-description-font-size` | `14px` | `font-size` |
| `--mp-empty-description-line-height` | `1.5` | `line-height` |
| `--mp-empty-extra-margin-top` | `20px` | `margin-top` |
| `--mp-empty-icon-color` | `var(--mp-sys-color-content-decorative)` | `color` |
| `--mp-empty-image-margin-bottom` | `4px` | `margin-bottom` |
| `--mp-empty-padding` | `20px` | `padding` |
| `--mp-empty-size-lg` | `140px` | `font-size`, `height`, `width` |
| `--mp-empty-size-md` | `120px` | `font-size`, `height`, `width` |
| `--mp-empty-size-sm` | `100px` | `font-size`, `height`, `width` |
| `--mp-empty-size-xl` | `160px` | `font-size`, `height`, `width` |
| `--mp-empty-size-xs` | `80px` | `font-size`, `height`, `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-empty-description-color: var(--mp-sys-color-content-tertiary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

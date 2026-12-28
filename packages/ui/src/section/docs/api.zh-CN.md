## API

从 `@maple-design/ui-react/section` 导入 `Section`、`SectionProps`、`SectionInstance`，从 `@maple-design/ui-react/section/style` 导入样式。

### Section Props

`Section` 会自动关联标题与描述元素，作为原生 `<section>` 分区的无障碍名称（`aria-labelledby`）与说明（`aria-describedby`）。放置在行内 `Form` 中时，分区内部保留行内表单字段布局。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `id` | 分区根元素的唯一 DOM `id`，并用于生成标题与描述关联标识。 | `string` | - |
| `headingLevel` | 标题元素渲染的语义标题层级（`h1` 至 `h6`）。 | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `4` |
| `size` | 分区内边距与字号尺寸档位。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 分区表面与分割线视觉变体。 | `'heading-line' \| 'plain' \| 'tonal' \| 'outline'` | `'heading-line'` |
| `status` | 分区标记与表面的语义状态色。 | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | - |
| `showMarker` | 是否显示强调色竖条标记。 | `boolean` | `false` |
| `markerPlacement` | 竖条标记显示位置：仅在标题旁或贯穿整个分区侧边。 | `'title' \| 'section'` | `'title'` |
| `flush` | 取消正文区内边距（保留标题区内边距），便于内部列表、单元格或表格贴边铺满。 | `boolean` | `false` |

### Section Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 分区标题内容。 |
| `description` | `ReactNode` | 标题下方的辅助说明内容。 |
| `extra` | `ReactNode` | 标题行右侧附加操作区内容。 |
| `children` | `ReactNode` | 分区主体内容。 |

### Section Methods

通过 `ref`（类型 `SectionInstance`）获取底层原生 `<section>`（`HTMLElement`）元素。

## Types

```ts
import {
  Section,
  type SectionHeadingLevel,
  type SectionInstance,
  type SectionMarkerPlacement,
  type SectionProps,
  type SectionSize,
  type SectionSlots,
  type SectionStatus,
  type SectionVariant,
} from '@maple-design/ui-react'
```

```ts
export type SectionSize = ComponentSize
export type SectionMarkerPlacement = "title" | "section"
export type SectionVariant = "heading-line" | "plain" | "tonal" | "outline"
export type SectionHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6
export type SectionInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-section-accent-color` | `var(--mp-sys-color-action-primary)` | `background`, `background-color`, `border`, `border-inline-start` |
| `--mp-section-after-gap` | `24px` | `margin-block`, `padding-block-start` |
| `--mp-section-before-gap` | `32px` | `padding-block-start` |
| `--mp-section-card-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-section-card-box-shadow` | `var(--mp-sys-surface-card-shadow)` | `box-shadow` |
| `--mp-section-card-padding` | `16px` | `padding` |
| `--mp-section-card-border-radius` | `var(--mp-sys-surface-card-border-radius)` | `border-radius` |
| `--mp-section-content-size` | `14px` | `font-size` |
| `--mp-section-description-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-section-description-gap` | `4px` | `margin-block-start` |
| `--mp-section-description-line-height` | `20px` | `line-height` |
| `--mp-section-description-size` | `13px` | `font-size` |
| `--mp-section-divider-color` | `var(--mp-sys-color-border-default)` | `border-block-start` |
| `--mp-section-divider-width` | `var(--mp-sys-surface-card-border-width)` | `border`, `border-block-start`, `border-radius` |
| `--mp-section-header-gap` | `16px` | `margin-block-start` |
| `--mp-section-heading-gap` | `16px` | `margin-inline-start` |
| `--mp-section-heading-size-step` | `1px` | `font-size`, `line-height` |
| `--mp-section-marker-gap` | `12px` | `padding-inline-end`, `padding-inline-start`, `row-gap` |
| `--mp-section-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--mp-section-marker-border-radius` | `2px` | `border-radius` |
| `--mp-section-marker-width` | `3px` | `border-inline-start`, `padding-inline-start`, `width` |
| `--mp-section-outline-color` | `var(--mp-sys-color-border-default)` | `border` |
| `--mp-section-size-lg-card-padding` | `20px` | `padding` |
| `--mp-section-size-lg-header-gap` | `20px` | `margin-block-start` |
| `--mp-section-size-lg-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--mp-section-size-lg-title-line-height` | `28px` | `line-height` |
| `--mp-section-size-lg-title-size` | `16px` | `font-size` |
| `--mp-section-size-sm-card-padding` | `12px` | `padding` |
| `--mp-section-size-sm-header-gap` | `12px` | `margin-block-start` |
| `--mp-section-size-sm-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--mp-section-size-sm-title-line-height` | `20px` | `line-height` |
| `--mp-section-size-sm-title-size` | `16px` | `font-size` |
| `--mp-section-size-xl-card-padding` | `24px` | `padding` |
| `--mp-section-size-xl-header-gap` | `24px` | `margin-block-start` |
| `--mp-section-size-xl-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--mp-section-size-xl-title-line-height` | `32px` | `line-height` |
| `--mp-section-size-xl-title-size` | `16px` | `font-size` |
| `--mp-section-size-xs-card-padding` | `8px` | `padding` |
| `--mp-section-size-xs-header-gap` | `8px` | `margin-block-start` |
| `--mp-section-size-xs-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--mp-section-size-xs-title-line-height` | `18px` | `line-height` |
| `--mp-section-size-xs-title-size` | `16px` | `font-size` |
| `--mp-section-title-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-section-title-line-height` | `24px` | `line-height` |
| `--mp-section-title-size` | `16px` | `font-size` |
| `--mp-section-title-weight` | `600` | `font-weight` |
| `--mp-section-tonal-background-color` | `color-mix(in srgb, var(--mp-sys-color-surface-muted) 60%, var(--mp-section-card-background-color))` | `background-color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-section-accent-color: var(--mp-sys-color-action-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

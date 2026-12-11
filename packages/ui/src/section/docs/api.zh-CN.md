## 内容分区 API

从 `@maple-design/ui-react/section` 导入 `Section`、`SectionProps`、`SectionInstance`，从 `@maple-design/ui-react/section/style` 导入样式。

### 属性

`Section` 会自动关联标题与描述元素，作为原生 `<section>` 分区的无障碍名称（`aria-labelledby`）与说明（`aria-describedby`）。放置在行内 `Form` 中时，分区内部保留行内表单字段布局。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 分区根元素的唯一 DOM `id`，并用于生成标题与描述关联标识。 |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `4` | 标题元素渲染的语义标题层级（`h1` 至 `h6`）。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 分区内边距与字号尺寸档位。 |
| `variant` | `'heading-line' \| 'plain' \| 'tonal' \| 'outline'` | `'heading-line'` | 分区表面与分割线视觉变体。 |
| `status` | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | - | 分区标记与表面的语义状态色。 |
| `showMarker` | `boolean` | `false` | 是否显示强调色竖条标记。 |
| `markerPlacement` | `'title' \| 'section'` | `'title'` | 竖条标记显示位置：仅在标题旁或贯穿整个分区侧边。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 分区标题内容。 |
| `description` | `ReactNode` | 标题下方的辅助说明内容。 |
| `extra` | `ReactNode` | 标题行右侧附加操作区内容。 |
| `children` | `ReactNode` | 分区主体内容。 |

### 实例引用

通过 `ref`（类型 `SectionInstance`）获取底层原生 `<section>`（`HTMLElement`）元素。

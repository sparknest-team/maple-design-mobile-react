## API

从 `@maple-design/ui-react/list` 导入 `List` 与 `ListItem`（或使用 `List.Item`），从 `@maple-design/ui-react/list/style` 导入样式。

### List Props

既可在 `children` 中直接传入 `List.Item` 子项，也可通过 `data` 搭配 `renderItem` 渲染数据行（同时传入时 `children` 优先）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `data` | 数据源数组，配合 `renderItem` 及可选的 `virtualListProps` 渲染列表行。 | `readonly T[]` | - |
| `size` | 列表内边距与行高尺寸。 | `"sm" \| "md" \| "lg"` | `"md"` |
| `bordered` | 是否显示列表外边框。 | `boolean` | `true` |
| `split` | 是否显示列表项之间的分隔线。 | `boolean` | `true` |
| `loading` | 是否显示加载遮罩并将列表容器标记为无障碍忙碌态（`aria-busy`）。 | `boolean` | `false` |
| `maxHeight` | 限制列表视口的最大高度（大于 `0` 时启用内部纵向滚动）。 | `number \| string` | `0` |
| `scrollbar` | 是否启用自定义滚动条或传入滚动条配置对象；传 `false` 时使用浏览器原生滚动条。 | `boolean \| ListScrollbarProps` | `true` |
| `virtualListProps` | 为 `data` 数据行启用虚拟滚动视口，支持 `{ height, estimatedSize, fixedSize, threshold, buffer, itemKey, component }`；当数据行会重排移动时请通过 `itemKey` 提供稳定键。 | `ListVirtualListProps<T>` | - |

### List Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明式 `List.Item` 子项，优先级高于 `data`。 |
| `renderItem` | `(scope: { item: T; index: number }) => ReactNode` | 根据 `data` 数组渲染每一行内容。 |
| `header` | `ReactNode` | 自定义列表头部区域内容。 |
| `footer` | `ReactNode` | 自定义列表尾部区域内容。 |
| `empty` | `ReactNode` | `data` 为空且无 `children`、非加载态时的自定义空状态节点。 |

### List Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onScroll` | `(event: Event) => void` | 列表滚动视口发生滚动时触发，接收原生滚动事件。 |

### List Methods

通过 `ref` 获取 `ListExpose`（`ListInstance`）实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollIntoView` | `(options: { index?: number; key?: number \| string; align?: "auto" \| "top" \| "bottom" }) => void` | 在虚拟列表视口中将指定 `index` 或 `key` 对应的数据行滚动至可见位置；目标行位于当前挂载视口外时先按估算位置跳转，待该行挂载后再按实际几何位置精确对齐。 |

### ListItem Slots

`List.Item`（`ListItem`）除支持原生 `HTMLDivElement` 属性外，提供以下自定义内容插槽属性：

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 列表行主体内容。 |
| `prefix` | `ReactNode` | 列表行前置区域内容。 |
| `suffix` | `ReactNode` | 列表行后置区域内容。 |

### ListItem Methods

`ref` 指向该列表行根部原生 `HTMLDivElement`。

## Types

```ts
import {
  ListItem,
  List,
  type ListEmits,
  type ListExpose,
  type ListInstance,
  type ListItemInstance,
  type ListItemProps,
  type ListProps,
  type ListScrollbarProps,
  type ListScrollOptions,
  type ListSize,
  type ListSlots,
  type ListVirtualListProps,
} from '@maple-design/ui-react'
```

```ts
export type ListSize = "sm" | "md" | "lg"
export type ListItemInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-list-background-color` | `var(--mp-sys-color-surface-page)` | `background` |
| `--mp-list-border-color` | `var(--mp-sys-surface-card-border-color)` | `border`, `border-bottom`, `border-top` |
| `--mp-list-border-radius` | `var(--mp-sys-surface-card-border-radius)` | `border-radius` |
| `--mp-list-border-width` | `var(--mp-sys-surface-card-border-width)` | `border`, `border-bottom`, `border-top` |
| `--mp-list-box-shadow` | `var(--mp-sys-surface-card-shadow)` | `box-shadow` |
| `--mp-list-empty-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-list-empty-padding` | `24px 16px` | `padding` |
| `--mp-list-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-list-font-size-header` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-list-font-weight-header` | `500` | `font-weight` |
| `--mp-list-item-prefix-margin-right` | `12px` | `margin-inline-end` |
| `--mp-list-item-suffix-margin-left` | `12px` | `margin-inline-start` |
| `--mp-list-line-height` | `1.5` | `line-height` |
| `--mp-list-line-height-header` | `1.5` | `line-height` |
| `--mp-list-loading-padding` | `16px` | `padding` |
| `--mp-list-size-lg-padding-horizontal-footer` | `20px` | `padding` |
| `--mp-list-size-lg-padding-horizontal-header` | `20px` | `padding` |
| `--mp-list-size-lg-padding-horizontal-item` | `20px` | `padding` |
| `--mp-list-size-lg-padding-vertical-footer` | `12px` | `padding` |
| `--mp-list-size-lg-padding-vertical-header` | `12px` | `padding` |
| `--mp-list-size-lg-padding-vertical-item` | `16px` | `padding` |
| `--mp-list-size-md-padding-horizontal-footer` | `16px` | `padding` |
| `--mp-list-size-md-padding-horizontal-header` | `16px` | `padding` |
| `--mp-list-size-md-padding-horizontal-item` | `16px` | `padding` |
| `--mp-list-size-md-padding-vertical-footer` | `12px` | `padding` |
| `--mp-list-size-md-padding-vertical-header` | `12px` | `padding` |
| `--mp-list-size-md-padding-vertical-item` | `12px` | `padding` |
| `--mp-list-size-sm-padding-horizontal-footer` | `12px` | `padding` |
| `--mp-list-size-sm-padding-horizontal-header` | `12px` | `padding` |
| `--mp-list-size-sm-padding-horizontal-item` | `12px` | `padding` |
| `--mp-list-size-sm-padding-vertical-footer` | `12px` | `padding` |
| `--mp-list-size-sm-padding-vertical-header` | `12px` | `padding` |
| `--mp-list-size-sm-padding-vertical-item` | `8px` | `padding` |
| `--mp-list-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-list-text-color-header` | `var(--mp-sys-color-content-primary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-list-background-color: var(--mp-sys-color-surface-page);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

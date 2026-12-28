## API

从 `@maple-design/ui-react/pagination` 导入 `Pagination` 及类型 `PaginationProps`、`PaginationPageSizeProps`、`PaginationInstance`，从 `@maple-design/ui-react/pagination/style` 导入样式。

### Pagination Props

`autoAdjust` 默认开启：切换每页条数后尽量保留原首条可见记录，总记录缩减时自动将页码限制在有效范围内；同一批次同时调整每页条数并指定页码时，跳页计算使用当时已接受的每页条数。跳页框按 Enter 或失焦时提交修改；响应式布局暂时移除输入框时保留未提交草稿，当前页变化后清除旧草稿。若已聚焦的省略号按钮在跳页后消失，焦点会自动移到实际选中的页码按钮。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `total` | 数据总记录条数（必填，非负安全整数）。 | `number` | - |
| `modelValue` | 受控当前页码，从 `1` 开始。 | `number` | `undefined` |
| `defaultValue` | 非受控初始页码，从 `1` 开始。 | `number` | `1` |
| `pageSize` | 受控每页显示条数。 | `number` | `undefined` |
| `defaultPageSize` | 非受控初始每页显示条数。 | `number` | `10` |
| `autoAdjust` | 每页条数或总数变化时是否自动校正当前页码。 | `boolean` | `true` |
| `disabled` | 是否禁用所有分页交互控件。 | `boolean` | `false` |
| `hideOnSinglePage` | 总页数不超过 1 页时是否隐藏分页导航。 | `boolean` | `false` |
| `simple` | 是否启用简洁分页布局。 | `boolean` | `false` |
| `responsive` | 容器宽度低于断点时是否自动切换为紧凑简洁布局。 | `boolean` | `true` |
| `compactBreakpoint` | 响应式切换为紧凑布局的容器宽度断点（单位 px）。 | `number` | `480` |
| `showTotal` | 是否显示总记录数文案。 | `boolean` | `false` |
| `showMore` | 是否允许展示与操作快速跳转省略号按钮。 | `boolean` | `false` |
| `showJumper` | 是否显示跳页输入框。 | `boolean` | `false` |
| `showPageSize` | 是否显示每页条数选择器。 | `boolean` | `false` |
| `pageSizeOptions` | 每页条数选择器的候选数值列表。 | `readonly number[]` | `[10, 20, 30, 40, 50]` |
| `pageSizeProps` | 每页条数选择器附加配置（支持 `disabled`、`placement`、`popupContainer`、`className`、`style`）。 | `PaginationPageSizeProps` | - |
| `baseSize` | 触发省略折叠前的基准页码窗口大小（`1–201`）。 | `number` | `6` |
| `bufferSize` | 当前页码左右两侧保留的相邻页码数量（`0–100`）。 | `number` | `2` |
| `size` | 分页控件尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `elevation` | 页码按钮阴影等级。 | `boolean \| number` | `false` |
| `pageItemStyle` | 普通页码项自定义内联样式。 | `CSSProperties` | - |
| `activePageItemStyle` | 当前激活页码项自定义内联样式。 | `CSSProperties` | - |

### Pagination Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderTotal` | `(scope: { total: number }) => ReactNode` | 自定义总数区域展示内容。 |
| `renderPageItem` | `(scope: { page: number }) => ReactNode` | 自定义单个数字页码项内容。 |
| `renderPageItemStep` | `(scope: { type: 'previous' \| 'next' }) => ReactNode` | 自定义上一页（`'previous'`）和下一页（`'next'`）翻页控件内容。 |
| `renderPageItemEllipsis` | `() => ReactNode` | 自定义省略号跳转项内容。 |
| `jumperPrepend` | `ReactNode` | 完整布局下跳页输入框前置内容。 |
| `jumperAppend` | `ReactNode` | 完整布局下跳页输入框后置内容。 |

### Pagination Events

翻页或自动校正页码时先调用 `onModelValueChange`，再调用 `onChange`；切换每页条数时先调用 `onPageSizeUpdate`，再调用 `onPageSizeChange`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onModelValueChange` | `(page: number) => void` | 当前页码请求更新时首先触发。 |
| `onChange` | `(page: number) => void` | 当前页码变更通知，在 `onModelValueChange` 之后触发。 |
| `onPageSizeUpdate` | `(size: number) => void` | 每页条数请求更新时首先触发。 |
| `onPageSizeChange` | `(size: number) => void` | 每页条数变更通知，在 `onPageSizeUpdate` 之后触发。 |

### Pagination Methods

通过 `ref`（类型 `PaginationInstance`）获取分页根容器 `HTMLElement`。

## Types

```ts
import {
  Pagination,
  type PaginationInstance,
  type PaginationPageSizeProps,
  type PaginationProps,
} from '@maple-design/ui-react'
```

```ts
export type PaginationInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-pagination-background-color-active` | `var(--mp-sys-color-state-selected)` | `background` |
| `--mp-pagination-color-active` | `var(--mp-sys-color-content-accent)` | `color` |
| `--mp-pagination-background-color-disabled` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-pagination-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-pagination-color-focus` | `var(--mp-sys-color-accent)` | 组件样式 |
| `--mp-pagination-focus-offset` | `1px` | 组件样式 |
| `--mp-pagination-focus-space` | `3px` | `padding` |
| `--mp-pagination-focus-width` | `2px` | 组件样式 |
| `--mp-pagination-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-pagination-gap` | `var(--mp-sys-space-5)` | `gap` |
| `--mp-pagination-background-color-hover` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-pagination-icon-size` | `16px` | `height`, `width` |
| `--mp-pagination-input-width` | `32px` | `width` |
| `--mp-pagination-item-background-color` | `transparent` | `background` |
| `--mp-pagination-item-border-color` | `transparent` | `border` |
| `--mp-pagination-item-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-pagination-item-border-width` | `var(--mp-sys-control-border-width)` | `border` |
| `--mp-pagination-item-gap` | `var(--mp-sys-space-2)` | `gap`, `padding-inline-start` |
| `--mp-pagination-item-padding` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-pagination-select-width` | `max-content` | `width` |
| `--mp-pagination-size-lg` | `44px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-md` | `36px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-sm` | `28px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-xl` | `52px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-xs` | `24px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-pagination-touch-size` | `44px` | `min-height` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-pagination-background-color-active: var(--mp-sys-color-state-selected);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

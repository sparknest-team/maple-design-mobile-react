## API

从 `@maple-design/ui-react/breadcrumb` 导入 `Breadcrumb` 与 `BreadcrumbItem`（或使用 `Breadcrumb.Item`），从 `@maple-design/ui-react/breadcrumb/style` 导入样式。

### Breadcrumb Props

既可通过 `routes` 配置式生成路径，也可在 `children` 中声明式组合 `Breadcrumb.Item`；默认将最后一项标记为当前页（`aria-current="page"`）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `routes` | 路由数据数组；传入非空数组时优先按 `routes` 渲染路径及嵌套子菜单。 | `BreadcrumbRoute[]` | - |
| `maxCount` | 最多直接展示的路径项数量（启用时至少保留首尾两项），`0` 表示不折叠中间项。 | `number` | `0` |

### Breadcrumb Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `separator` | `ReactNode` | 各项之间的全局自定义分隔符，默认为 `"/"`。 |
| `itemRender` | `(scope: { route: BreadcrumbRoute; routes: BreadcrumbRoute[]; paths: string[] }) => ReactNode` | 使用 `routes` 模式时自定义每一项的节点或路由链接渲染。 |
| `moreIcon` | `(scope: BreadcrumbMoreIconSlotProps) => ReactNode` | 自定义中间折叠省略项图标，回调接收 `{ omittedItems, count, start, end }`。 |
| `children` | `ReactNode` | 未传入 `routes` 时声明式放置的 `Breadcrumb.Item` 子节点。 |

### Breadcrumb Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | 从路由项的嵌套下拉菜单中选择某项时触发，`route` 包含原始 `label` 与 `path`。 |

### Breadcrumb Methods

`ref`（类型 `BreadcrumbInstance`）指向面包屑导航根部原生 `HTMLDivElement`。

### BreadcrumbItem Props

当同一个 `Breadcrumb.Item` 同时配置了 `href` 链接和下拉菜单（`droplist` 或 `dropdownContent`）时，组件会将主链接与右侧下拉触发按钮拆分为两个独立的可交互控件。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `href` | 链接跳转地址；传入时渲染为原生 `<a>` 元素。 | `string` | - |
| `index` | 显式指定当前项在面包屑中的位置索引（通常由 `Breadcrumb` 自动注入）。 | `number` | - |
| `droplist` | 当前节点关联的下拉路由候选项列表。 | `BreadcrumbRoute[]` | - |
| `dropdownProps` | 透传给内部下拉 `Menu` 组件的配置属性。 | `Omit<MenuProps, "children" \| "content">` | - |

### BreadcrumbItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `separator` | `ReactNode` | 覆盖当前项右侧的分隔符，未传时继承外层 `Breadcrumb` 的 `separator`。 |
| `dropdownContent` | `ReactNode` | 自定义下拉弹层内容，可替代或配合 `droplist` 使用。 |
| `children` | `ReactNode` | 面包屑项显示内容。 |

### BreadcrumbItem Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | 从当前项的 `droplist` 下拉菜单中选择路由时触发。 |
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | 点击当前面包屑项主控件时触发（折叠省略项不触发）。 |

### BreadcrumbItem Methods

`ref`（类型 `BreadcrumbItemInstance`）指向当前项主控件原生 DOM 元素（`HTMLAnchorElement`、`HTMLButtonElement` 或 `HTMLDivElement`）。

## Types

```ts
import {
  BreadcrumbItem,
  Breadcrumb,
  type BreadcrumbInstance,
  type BreadcrumbItemInstance,
  type BreadcrumbItemProps,
  type BreadcrumbMoreIconSlotProps,
  type BreadcrumbProps,
  type BreadcrumbRoute,
} from '@maple-design/ui-react'
```

### BreadcrumbRoute

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `label` | 路由项显示文本（必填）。 | `string` | - |
| `path` | 路由路径标识（必填）。 | `string` | - |
| `children` | 可选的同级/子级下拉路由列表。 | `BreadcrumbRoute[]` | - |

## CSS Variables

以下为组件使用的 CSS 变量，可使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-breadcrumb-background-color` | `transparent` | `background-color` |
| `--mp-breadcrumb-background-color-hover` | `var(--mp-sys-color-fill-subtle)` | `background-color` |
| `--mp-breadcrumb-dropdown-icon` | `var(--mp-breadcrumb-item-inactive-color)` | `color` |
| `--mp-breadcrumb-font-weight-active` | `400` | `font-weight` |
| `--mp-breadcrumb-icon-color` | `var(--mp-breadcrumb-item-inactive-color)` | `color` |
| `--mp-breadcrumb-item-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-breadcrumb-item-inactive-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-breadcrumb-item-separator-font-size` | `14px` | `font-size` |
| `--mp-breadcrumb-item-separator-margin` | `0 var(--mp-breadcrumb-margin-separator-horizontal)` | `margin` |
| `--mp-breadcrumb-link-text-color` | `var(--mp-breadcrumb-item-color-active)` | `color` |
| `--mp-breadcrumb-link-text-color-hover` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-breadcrumb-margin-dropdown-icon-left` | `4px` | `margin-inline-start` |
| `--mp-breadcrumb-margin-separator-horizontal` | `4px` | `margin` |
| `--mp-breadcrumb-padding-text-horizontal` | `8px` | `margin`, `margin-inline-end`, `padding` |
| `--mp-breadcrumb-separator-color` | `var(--mp-breadcrumb-item-inactive-color)` | `color` |
| `--mp-breadcrumb-separator-font-size` | `var(--mp-breadcrumb-item-separator-font-size)` | `font-size` |
| `--mp-breadcrumb-separator-margin` | `var(--mp-breadcrumb-item-separator-margin)` | `margin` |
| `--mp-breadcrumb-size-dropdown-icon` | `12px` | `font-size` |
| `--mp-breadcrumb-font-size` | `14px` | `font-size` |
| `--mp-breadcrumb-size-text-height` | `24px` | `line-height` |
| `--mp-breadcrumb-text-border-radius-hover` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-breadcrumb-text-color` | `var(--mp-breadcrumb-item-inactive-color)` | `color` |
| `--mp-breadcrumb-text-color-active` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-breadcrumb-touch-target-size` | `44px` | `min-height`, `min-width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-breadcrumb-icon-color: var(--mp-breadcrumb-item-inactive-color);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

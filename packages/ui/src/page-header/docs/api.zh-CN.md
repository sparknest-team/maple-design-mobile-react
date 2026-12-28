## API

从 `@maple-design/ui-react/page-header` 导入 `PageHeader`，从 `@maple-design/ui-react/page-header/style` 导入样式。

### PageHeader Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `showBack` | 是否显示前置原生返回按钮。 | `boolean` | `false` |
| `backButtonAriaLabel` | 返回按钮的无障碍名称；未设置时使用当前语言包的返回文案。 | `string` | - |

### PageHeader Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 页头主标题内容；页面需要文档标题语义时，可传入对应层级的标题元素（如 `<h1>`）。 |
| `subtitle` | `ReactNode` | 主标题旁的副标题内容。 |
| `avatar` | `ReactNode` | 标题前方的头像或标识节点。 |
| `extra` | `ReactNode` | 标题行右侧附加操作区内容。 |
| `back` | `ReactNode` | 自定义返回按钮内部的图标内容（仅在 `showBack` 开启时渲染）。 |
| `header` | `ReactNode` | 标题行上方的顶部内容区，可放置面包屑等导航。 |
| `children` | `ReactNode` | 标题行下方的正文说明内容。 |
| `footer` | `ReactNode` | 页头底部操作或标签栏区域内容。 |

### PageHeader Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onBack` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击返回按钮时触发，接收触发事件，具体导航目标由调用方决定。 |

### PageHeader Methods

通过 `ref`（类型 `PageHeaderInstance`）获取页头外层包装元素 `HTMLDivElement`。

## Types

```ts
import {
  PageHeader,
  type PageHeaderInstance,
  type PageHeaderProps,
  type PageHeaderSlots,
} from '@maple-design/ui-react'
```

```ts
export type PageHeaderInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-page-header-back-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-page-header-back-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-page-header-back-hover-size` | `30px` | `height`, `width` |
| `--mp-page-header-back-size` | `22px` | `font-size` |
| `--mp-page-header-content-margin-top` | `16px` | `margin-top` |
| `--mp-page-header-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-page-header-footer-margin-top` | `16px` | `margin-top` |
| `--mp-page-header-item-gap` | `12px` | `margin-inline-start` |
| `--mp-page-header-row-gap` | `12px` | `margin-bottom` |
| `--mp-page-header-subtitle-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-page-header-title-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-page-header-title-font-size` | `var(--mp-font-size-lg)` | `font-size` |
| `--mp-page-header-title-font-weight` | `600` | `font-weight` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-page-header-back-color: var(--mp-sys-color-content-secondary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

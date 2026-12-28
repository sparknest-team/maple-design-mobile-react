## API

从 `@maple-design/ui-react/link` 导入 `Link`，从 `@maple-design/ui-react/link/style` 导入样式。

### Link Props

处于 `disabled` 或 `loading` 状态期间，链接不会执行导航跳转或触发 `onClick` 回调，会自动移出顺序 `Tab` 焦点（`tabIndex={-1}`）并临时移除生效的 `href` / `target` / `rel` 跳转属性，待恢复可用后重新生效。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `href` | 链接导航目标 URL。 | `string` | - |
| `target` | 原生浏览上下文目标（如 `"_blank"`）。 | `AnchorHTMLAttributes<HTMLAnchorElement>["target"]` | - |
| `rel` | 原生链接关系属性（如 `"noopener noreferrer"`）。 | `string` | - |
| `download` | 原生下载文件名或开关属性，透传至底层 `<a>` 元素。 | `AnchorHTMLAttributes<HTMLAnchorElement>["download"]` | - |
| `size` | 链接字号与图标尺寸。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `status` | 语义颜色状态。 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `"default"` |
| `underline` | 下划线展示策略。 | `"always" \| "hover" \| "none"` | `"none"` |
| `hoverable` | 悬停时是否显示底色背景反馈。 | `boolean` | `false` |
| `loading` | 是否显示前置旋转加载图标并阻塞导航激活。 | `boolean` | `false` |
| `disabled` | 是否禁用链接并阻塞导航激活。 | `boolean` | `false` |

### Link Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `boolean \| ReactNode` | 传 `true` 显示内置链接装饰图标，或传入自定义前置装饰图标节点。 |
| `children` | `ReactNode` | 链接文本或内嵌内容。 |

### Link Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLAnchorElement>) => void` | 链接在非禁用、非加载状态下被点击激活时触发。 |

### Link Methods

`ref`（类型 `LinkInstance`）指向底层原生 `HTMLAnchorElement`。

## Types

```ts
import {
  linkUnderlines,
  Link,
  type LinkInstance,
  type LinkProps,
  type LinkSize,
  type LinkUnderline,
} from '@maple-design/ui-react'
```

```ts
export type LinkUnderline = (typeof linkUnderlines)[number]
export type LinkSize = ComponentSize
export type LinkInstance = HTMLAnchorElement
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-link-background-color-active` | `var(--mp-sys-color-fill-default)` | `background-color` |
| `--mp-link-background-color-hover` | `var(--mp-sys-color-fill-subtle)` | `background-color` |
| `--mp-link-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-link-danger-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-link-default-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-link-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-link-color-focus` | `currentColor` | 组件样式 |
| `--mp-link-focus-offset` | `2px` | 组件样式 |
| `--mp-link-focus-opacity` | `0.8` | 组件样式 |
| `--mp-link-focus-width` | `2px` | 组件样式 |
| `--mp-link-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-link-icon-size` | `1em` | `font-size` |
| `--mp-link-info-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-link-line-height` | `1.5` | `line-height` |
| `--mp-link-margin-icon-right` | `0.25em` | `margin-inline-end` |
| `--mp-link-padding-horizontal` | `0.25em` | `padding` |
| `--mp-link-padding-vertical` | `1px` | `padding` |
| `--mp-link-primary-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-link-secondary-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-link-icon-size` | `var(--mp-link-icon-size)` | `font-size` |
| `--mp-link-size-lg-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-link-size-md-font-size` | `var(--mp-link-font-size)` | `font-size` |
| `--mp-link-size-sm-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-link-size-xl-font-size` | `var(--mp-sys-font-size-xl)` | `font-size` |
| `--mp-link-size-xs-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-link-spin-duration` | `1s` | `animation` |
| `--mp-link-success-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-link-tertiary-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-link-text-color` | `var(--mp-link-primary-color)` | `color` |
| `--mp-link-text-color-active` | `var(--mp-link-text-color)` | `color` |
| `--mp-link-text-color-default` | `var(--mp-link-default-color)` | `color` |
| `--mp-link-text-color-disabled` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-error` | `var(--mp-link-danger-color)` | `color` |
| `--mp-link-text-color-error-active` | `var(--mp-link-text-color-error)` | `color` |
| `--mp-link-text-color-error-disabled` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-error-hover` | `var(--mp-link-text-color-error)` | `color` |
| `--mp-link-text-color-error-loading` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-hover` | `var(--mp-link-text-color)` | `color` |
| `--mp-link-text-color-info` | `var(--mp-link-info-color)` | `color` |
| `--mp-link-text-color-loading` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-primary` | `var(--mp-link-primary-color)` | `color` |
| `--mp-link-text-color-secondary` | `var(--mp-link-secondary-color)` | `color` |
| `--mp-link-text-color-success` | `var(--mp-link-success-color)` | `color` |
| `--mp-link-text-color-success-active` | `var(--mp-link-text-color-success)` | `color` |
| `--mp-link-text-color-success-disabled` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-success-hover` | `var(--mp-link-text-color-success)` | `color` |
| `--mp-link-text-color-success-loading` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-tertiary` | `var(--mp-link-tertiary-color)` | `color` |
| `--mp-link-text-color-warning` | `var(--mp-link-warning-color)` | `color` |
| `--mp-link-text-color-warning-active` | `var(--mp-link-text-color-warning)` | `color` |
| `--mp-link-text-color-warning-disabled` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-text-color-warning-hover` | `var(--mp-link-text-color-warning)` | `color` |
| `--mp-link-text-color-warning-loading` | `var(--mp-link-color-disabled)` | `color` |
| `--mp-link-transition-duration` | `0.15s` | `transition` |
| `--mp-link-warning-color` | `var(--mp-sys-color-content-warning)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-link-border-radius: var(--mp-sys-radius-md);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 样式定制

请使用 `--mp-link-*` CSS 变量定制颜色、图标和焦点样式。

文字配色与 Button 的 text 变体一致：default 使用 content-primary，secondary / tertiary 使用 content-secondary，彩色状态使用对应 content 语义色，禁用和加载使用 content-disabled。两品牌明暗模式均继承这些规则。

尺寸变量：`--mp-link-size-xs-font-size`, `--mp-link-size-sm-font-size`, `--mp-link-size-md-font-size`, `--mp-link-size-lg-font-size`, `--mp-link-size-xl-font-size`。默认分别为 12 / 13 / 14 / 16 / 18px；md 引用原有 `--mp-link-font-size`，图标和加载图标使用 1em。

## API

从 `@maple-design/ui-react/loading` 导入 `Loading` 与 `LoadingOverlay`，从 `@maple-design/ui-react/loading/style` 导入样式。

### Loading Props

不传 `children` 单独使用时直接渲染加载指示器；传入 `children` 包裹内容时，由 `loading` 控制覆盖遮罩与无障碍忙碌状态，同时始终保持被包裹的子内容处于挂载状态。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `loading` | 包裹 `children` 时控制加载遮罩层是否激活。 | `boolean` | `false` |
| `type` | 加载动画图形类型。 | `"circle" \| "wave" \| "cube" \| "rect" \| "disappear"` | `"circle"` |
| `size` | 加载指示器尺寸（尺寸预设名或像素数值）。 | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| number` | `"md"` |
| `radius` | `"circle"` 环形指示器的自定义半径。 | `string \| number` | - |
| `color` | 自定义加载指示器与提示文案颜色。 | `string` | - |
| `hideIcon` | 是否隐藏加载动画图形（配合 `tip` 可仅展示加载文案）。 | `boolean` | `false` |

### Loading Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `tip` | `ReactNode` | 加载指示器旁展示的提示文字或节点。 |
| `icon` | `ReactNode` | 自定义加载指示器节点，替换内置 `type` 图形。 |
| `children` | `ReactNode` | 被加载遮罩层包裹的目标内容。 |

### Loading Methods

`ref`（类型 `LoadingInstance`）指向 `Loading` 根部原生 `HTMLDivElement`。

### LoadingOverlay Props

`LoadingOverlay` 用于将加载遮罩挂载到任意已有的 DOM 宿主元素上；遮罩激活期间会将 `host` 标记为 `aria-busy="true"`，释放后恢复宿主原有的 `aria-busy` 属性值。除以下属性外，同样支持 `type`、`size`、`radius`、`color`、`hideIcon` 与 `tip`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `host` | 需要覆盖加载遮罩的目标 DOM 元素（必填）。 | `HTMLElement \| null` | - |
| `loading` | 控制遮罩层是否激活显示。 | `boolean` | `false` |
| `fullscreen` | 是否启用全视口遮罩并在激活期间锁定页面滚动。 | `boolean` | `false` |
| `background` | 自定义遮罩层背景色。 | `string` | - |

## Types

```ts
import {
  Loading,
  LoadingOverlay,
  type LoadingDirectiveOptions,
  type LoadingInstance,
  type LoadingOverlayProps,
  type LoadingProps,
  type LoadingSize,
  type LoadingType,
} from '@maple-design/ui-react'
```

```ts
export type LoadingType = "circle" | "wave" | "cube" | "rect" | "disappear"
export type LoadingSize = ComponentSize | number
export type LoadingInstance = HTMLDivElement
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-loading-color` | `var(--mp-sys-color-action-primary)` | `background-color`, `color` |
| `--mp-loading-description-text-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-loading-description-margin` | `8px 0 0` | `margin` |
| `--mp-loading-directive-z-index` | `2000` | `z-index` |
| `--mp-loading-indicator-size` | `20px` | `font-size` |
| `--mp-loading-opacity` | `0.38` | `opacity` |
| `--mp-loading-overlay-background-color` | `color-mix(in srgb, var(--mp-sys-color-surface-default) 62%, transparent)` | `background` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-loading-color: var(--mp-sys-color-action-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 覆盖层样式

| 变量 | 说明 |
| --- | --- |
| `--mp-loading-overlay-background-color` | 指令覆盖层背景色；background 选项可覆盖该值。 |

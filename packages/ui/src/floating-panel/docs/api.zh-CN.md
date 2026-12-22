## API

通过 `@maple-design/ui-react/floating-panel` 导入 `FloatingPanel`、`FloatingPanelProps` 和 `FloatingPanelInstance`。加载 `@maple-design/ui-react/floating-panel/style` 使用组件样式。

### FloatingPanel Props

非受控模式下，下一次拖拽手势会从上一次手势松手停靠后的高度继续开始。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控控制浮动面板当前高度（单位 px）。 | `number` | - |
| `defaultValue` | 非受控模式下的初始面板高度（单位 px）。 | `number` | `100` |
| `anchors` | 可吸附停靠的高度锚点数组（单位 px）。 | `readonly number[]` | - |
| `duration` | 松手吸附回弹动画时长（单位 ms）。 | `number \| string` | `300` |
| `contentDraggable` | 是否允许从面板正文内容区发起拖拽（关闭后仅能拖动头部拖拽条）。 | `boolean` | `true` |
| `elevation` | 面板阴影层级。 | `boolean \| number` | `true` |
| `safeArea` | 是否适配底部安全区内边距。 | `boolean` | `false` |
| `popupContainer` | Portal 挂载目标容器，传 `false` 在原位挂载。 | `string \| HTMLElement \| false` | `"body"` |

### FloatingPanel Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `header` | `ReactNode` | 自定义面板顶部拖拽栏区域内容。 |
| `children` | `ReactNode` | 面板可滚动主体内容。 |

### FloatingPanel Events

停靠高度发生变化时，依次按 `onValueChange`、`onChange`、`onHeightChange` 的顺序触发通知。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(height: number) => void` | 停靠高度变化时触发。 |
| `onChange` | `(height: number) => void` | 停靠高度变化时触发。 |
| `onHeightChange` | `(height: number) => void` | 停靠高度变化时触发。 |

### FloatingPanel Methods

`ref`（类型 `FloatingPanelInstance`）指向浮动面板根部原生 `HTMLDivElement`。

## Types

```ts
import {
  FloatingPanel,
  type FloatingPanelInstance,
  type FloatingPanelProps,
} from '@maple-design/ui-react'
```

```ts
export type FloatingPanelInstance = HTMLDivElement
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-floating-panel-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-floating-panel-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color`, `box-shadow` |
| `--mp-floating-panel-border-color` | `var(--mp-sys-popup-border-color)` | `border-top` |
| `--mp-floating-panel-border-radius` | `var(--mp-sys-radius-lg)` | `border-top-left-radius`, `border-top-right-radius` |
| `--mp-floating-panel-border-top` | `none` | 组件样式 |
| `--mp-floating-panel-border-width` | `var(--mp-sys-popup-border-width)` | `border-top` |
| `--mp-floating-panel-box-shadow` | `var(--mp-sys-shadow-lg)` | `box-shadow` |
| `--mp-floating-panel-header-height` | `30px` | `height` |
| `--mp-floating-panel-toolbar-background-color` | `#ddd` | `background` |
| `--mp-floating-panel-toolbar-border-radius` | `10px` | `border-radius` |
| `--mp-floating-panel-toolbar-height` | `3px` | `height` |
| `--mp-floating-panel-toolbar-width` | `20px` | `width` |
| `--mp-floating-panel-transition-timing-function` | `cubic-bezier(0.18, 0.89, 0.32, 1.28)` | 组件样式 |
| `--mp-floating-panel-z-index` | `999` | `z-index` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-floating-panel-background-color: var(--mp-sys-color-surface-overlay);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

## API

从 `@maple-design/ui-react/fab` 导入命名组件 `Fab` 及相关类型。按需加载样式时导入 `@maple-design/ui-react/fab/style`。

### Fab Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `open` | 受控控制悬浮动作区的展开状态。 | `boolean` | - |
| `defaultOpen` | 非受控初始展开状态。 | `boolean` | `false` |
| `visible` | 控制整个悬浮按钮显隐，隐藏时保留已挂载的子内容状态。 | `boolean` | `true` |
| `position` | 触发按钮停靠的物理视口角落。 | `"top-left" \| "top-right" \| "bottom-left" \| "bottom-right"` | `"bottom-right"` |
| `placement` | 动作菜单相对于触发按钮展开的物理方向。 | `"top" \| "right" \| "bottom" \| "left"` | `"top"` |
| `fixed` | 是否使用 `fixed` 固定定位（设为 `false` 绝对定位时禁用拖动）。 | `boolean` | `true` |
| `drag` | 开启触摸拖动或传入 `axis`、`attraction`、`boundary` 拖动配置（仅 `fixed` 为 `true` 时生效）。 | `boolean \| Pick<DragProps, "axis" \| "attraction" \| "boundary">` | `false` |
| `top` | 覆盖顶部定位边距（数字按像素处理）。 | `number \| string` | - |
| `right` | 覆盖右侧定位边距（数字按像素处理）。 | `number \| string` | - |
| `bottom` | 覆盖底部定位边距（数字按像素处理）。 | `number \| string` | - |
| `left` | 覆盖左侧定位边距（数字按像素处理）。 | `number \| string` | - |
| `zIndex` | 悬浮控件堆叠层级。 | `number \| string` | `90` |
| `popupContainer` | Portal 挂载目标容器。 | `string \| HTMLElement \| false` | `"body"` |
| `safeArea` | 是否叠加所选角落的设备安全区边距。 | `boolean` | `false` |
| `trigger` | 展开动作菜单的交互方式。 | `"click" \| "hover"` | `"click"` |
| `disabled` | 是否禁用触发器激活。 | `boolean` | `false` |
| `status` | 触发按钮的语义颜色状态。 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `"primary"` |
| `color` | 自定义触发按钮背景色。 | `string` | - |
| `elevation` | 触发按钮阴影层级。 | `boolean \| number` | `true` |
| `closedIcon` | 收起状态下显示的已注册图标名称。 | `string` | `"plus"` |
| `openIcon` | 展开状态下显示的已注册图标名称。 | `string` | `"close"` |
| `closedIconSize` | 收起状态图标尺寸。 | `number \| string` | - |
| `openIconSize` | 展开状态图标尺寸。 | `number \| string` | - |

### Fab Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 展开动作区域内的操作项子节点列表。 |
| `renderTrigger` | `(scope: { open: boolean; triggerProps: FabTriggerProps }) => ReactNode` | 自定义主触发按钮，需将 `scope.triggerProps` 透传到实际触发按钮元素上。 |

### Fab Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(open: boolean, event: MouseEvent<HTMLDivElement>) => void` | 点击触发器时触发，接收请求切换后的目标 `open` 状态及鼠标事件。 |
| `onOpenChange` | `(open: boolean) => void` | 动作菜单请求切换展开/收起状态时触发。 |
| `onOpen` | `() => void` | 动作菜单开始展开时触发。 |
| `onClose` | `() => void` | 动作菜单开始收起时触发。 |
| `onOpened` | `(element: HTMLElement) => void` | 动作区展开过渡动画完成时触发，传入动作区 DOM 元素。 |
| `onClosed` | `(element: HTMLElement) => void` | 动作区收起过渡动画完成时触发，传入动作区 DOM 元素。 |

### Fab Methods

`ref`（类型 `FabInstance`）指向悬浮按钮根部原生 `HTMLDivElement`。

## Types

```ts
import {
  Fab,
  type FabDrag,
  type FabInstance,
  type FabPlacement,
  type FabPosition,
  type FabProps,
  type FabTrigger,
  type FabTriggerProps,
} from '@maple-design/ui-react'
```

| 类型 | 说明 |
| --- | --- |
| `FabProps` | `Fab` 组件公开属性类型。 |
| `FabInstance` | 根元素 `HTMLDivElement` 引用类型。 |
| `FabPosition` | 触发器停靠角落联合类型。 |
| `FabPlacement` | 动作区展开方向联合类型。 |
| `FabDrag` | 拖拽配置联合类型。 |
| `FabTriggerProps` | 自定义触发按钮需透传的 ARIA 属性集合类型。 |

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-fab-action-border-radius` | `50%` | `border-radius` |
| `--mp-fab-action-margin` | `6px` | `margin` |
| `--mp-fab-action-size` | `40px` | `height`, `min-width`, `width` |
| `--mp-fab-actions-padding` | `10px 0` | `padding` |
| `--mp-fab-bottom` | `16px` | `bottom` |
| `--mp-fab-left` | `16px` | `left` |
| `--mp-fab-right` | `16px` | `right` |
| `--mp-fab-top` | `70px` | `top` |
| `--mp-fab-transition-standard-easing` | `cubic-bezier(0.4, 0, 0.2, 1)` | `transition` |
| `--mp-fab-trigger-active-icon-size` | `22px` | `font-size` |
| `--mp-fab-trigger-border-radius` | `50%` | `border-radius` |
| `--mp-fab-trigger-inactive-icon-size` | `26px` | `font-size` |
| `--mp-fab-trigger-size` | `56px` | `height`, `min-width`, `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-fab-action-border-radius: 50%;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

## API

从 `@maple-design/ui-react/fab` 导入命名组件 `Fab` 及相关类型。按需加载样式时导入 `@maple-design/ui-react/fab/style`。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | - | 受控控制悬浮动作区的展开状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始展开状态。 |
| `visible` | `boolean` | `true` | 控制整个悬浮按钮显隐，隐藏时保留已挂载的子内容状态。 |
| `position` | `"top-left" \| "top-right" \| "bottom-left" \| "bottom-right"` | `"bottom-right"` | 触发按钮停靠的物理视口角落。 |
| `placement` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | 动作菜单相对于触发按钮展开的物理方向。 |
| `fixed` | `boolean` | `true` | 是否使用 `fixed` 固定定位（设为 `false` 绝对定位时禁用拖动）。 |
| `drag` | `boolean \| Pick<DragProps, "axis" \| "attraction" \| "boundary">` | `false` | 开启触摸拖动或传入 `axis`、`attraction`、`boundary` 拖动配置（仅 `fixed` 为 `true` 时生效）。 |
| `top` | `number \| string` | - | 覆盖顶部定位边距（数字按像素处理）。 |
| `right` | `number \| string` | - | 覆盖右侧定位边距（数字按像素处理）。 |
| `bottom` | `number \| string` | - | 覆盖底部定位边距（数字按像素处理）。 |
| `left` | `number \| string` | - | 覆盖左侧定位边距（数字按像素处理）。 |
| `zIndex` | `number \| string` | `90` | 悬浮控件堆叠层级。 |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | Portal 挂载目标容器。 |
| `safeArea` | `boolean` | `false` | 是否叠加所选角落的设备安全区边距。 |
| `trigger` | `"click" \| "hover"` | `"click"` | 展开动作菜单的交互方式。 |
| `disabled` | `boolean` | `false` | 是否禁用触发器激活。 |
| `status` | `SemanticStatus` | `"primary"` | 触发按钮的语义颜色状态。 |
| `color` | `string` | - | 自定义触发按钮背景色。 |
| `elevation` | `boolean \| number` | `true` | 触发按钮阴影层级。 |
| `closedIcon` | `string` | `"plus"` | 收起状态下显示的已注册图标名称。 |
| `openIcon` | `string` | `"close"` | 展开状态下显示的已注册图标名称。 |
| `closedIconSize` | `number \| string` | - | 收起状态图标尺寸。 |
| `openIconSize` | `number \| string` | - | 展开状态图标尺寸。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 展开动作区域内的操作项子节点列表。 |
| `renderTrigger` | `(scope: { open: boolean; triggerProps: FabTriggerProps }) => ReactNode` | 自定义主触发按钮，需将 `scope.triggerProps` 透传到实际触发按钮元素上。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(open: boolean, event: MouseEvent<HTMLDivElement>) => void` | 点击触发器时触发，接收请求切换后的目标 `open` 状态及鼠标事件。 |
| `onOpenChange` | `(open: boolean) => void` | 动作菜单请求切换展开/收起状态时触发。 |
| `onOpen` | `() => void` | 动作菜单开始展开时触发。 |
| `onClose` | `() => void` | 动作菜单开始收起时触发。 |
| `onOpened` | `(element: HTMLElement) => void` | 动作区展开过渡动画完成时触发，传入动作区 DOM 元素。 |
| `onClosed` | `(element: HTMLElement) => void` | 动作区收起过渡动画完成时触发，传入动作区 DOM 元素。 |

### 实例引用

`ref`（类型 `FabInstance`）指向悬浮按钮根部原生 `HTMLDivElement`。

### 类型定义

| 类型 | 说明 |
| --- | --- |
| `FabProps` | `Fab` 组件公开属性类型。 |
| `FabInstance` | 根元素 `HTMLDivElement` 引用类型。 |
| `FabPosition` | 触发器停靠角落联合类型。 |
| `FabPlacement` | 动作区展开方向联合类型。 |
| `FabDrag` | 拖拽配置联合类型。 |
| `FabTriggerProps` | 自定义触发按钮需透传的 ARIA 属性集合类型。 |

### CSS 变量

| 变量 | 说明 |
| --- | --- |
| `--mp-fab-top` | 默认顶部物理边距。 |
| `--mp-fab-bottom` | 默认底部物理边距。 |
| `--mp-fab-left` | 默认左侧物理边距。 |
| `--mp-fab-right` | 默认右侧物理边距。 |
| `--mp-fab-trigger-size` | 主触发器尺寸。 |
| `--mp-fab-trigger-border-radius` | 主触发器圆角。 |
| `--mp-fab-trigger-inactive-icon-size` | 收起态触发图标尺寸。 |
| `--mp-fab-trigger-active-icon-size` | 展开态触发图标尺寸。 |
| `--mp-fab-actions-padding` | 动作区内边距。 |
| `--mp-fab-action-margin` | 单个动作项外边距。 |
| `--mp-fab-action-size` | 单个动作项尺寸。 |
| `--mp-fab-action-border-radius` | 单个动作项圆角。 |
| `--mp-fab-transition-standard-easing` | 展开与收起动画缓动曲线。 |

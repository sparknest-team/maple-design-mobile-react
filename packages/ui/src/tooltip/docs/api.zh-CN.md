## 文字提示 API

从 `@maple-design/ui-react/tooltip` 导入 `Tooltip`、`TooltipProps`、`TooltipInstance`，从 `@maple-design/ui-react/tooltip/style` 导入样式。`Tooltip` 继承 `Trigger` 的全部交互和定位配置；提示展示期间，触发元素通过 `aria-describedby` 自动关联提示内容。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `trigger` | `TriggerEvent \| readonly TriggerEvent[]` | `['hover', 'focus']` | 触发文字提示的交互方式。 |
| `placement` | `TriggerPlacement` | `'top'` | 提示框相对于触发元素的弹出方位。 |
| `showArrow` | `boolean` | `true` | 是否显示指向触发元素的三角箭头。 |
| `popupOffset` | `number` | `10` | 提示框与触发元素之间的像素间距。 |
| `hideEmpty` | `boolean` | `true` | `content` 为空时是否自动隐藏提示框。 |
| `size` | `'xs' \| 'md'` | `'md'` | 提示框内边距与字号尺寸档位。 |
| `status` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 提示框语义状态配色。 |
| `color` | `string` | - | 自定义提示框与箭头的背景颜色。 |
| `textColor` | `string` | - | 自定义提示框文本颜色。 |
| `open` | `boolean` | `undefined` | 受控控制提示框是否显示。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始显示状态。 |
| `unmountOnClose` | `boolean` | `true` | 关闭后是否卸载提示框 DOM。 |
| `disabled` | `boolean` | `false` | 是否禁用文字提示。 |
| `reference` | `HTMLElement \| SVGElement \| string` | `undefined` | 外部触发锚点元素或选择器。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 提示框挂载容器；传 `false` 原地渲染。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为触发锚点的单个子元素。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发元素渲染函数，需将 `scope.bindReference()` 属性绑定到触发元素。 |
| `content` | `ReactNode` | 文字提示展示的内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 提示框请求打开或关闭时触发。 |
| `onOpen` | `() => void` | 入场过渡开始时触发。 |
| `onOpened` | `() => void` | 入场过渡完成时触发。 |
| `onClose` | `() => void` | 离场过渡开始时触发。 |
| `onClosed` | `() => void` | 离场过渡完成时触发。 |
| `onClickOutside` | `(event: Event) => void` | 点击触发元素和提示框外部时触发。 |
| `onResize` | `() => void` | 触发元素尺寸变化并重新定位后触发。 |

### Hook 方法

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useTooltip` | `(options?: string \| TooltipHookOptions) => { referenceProps: HTMLAttributes<HTMLElement>; tooltip: ReactNode }` | 可传入提示字符串、包含内容与方位的配置对象，或使用 `{ ellipsis: true }` 仅在文本溢出截断时展示提示；将 `referenceProps` 传给触发元素，并在当前 React 树渲染返回的 `tooltip`。 |

### 实例方法

通过组件 `ref` 获取 `TooltipInstance`。调用 `setReference()` 后，可在同一个事件处理函数内调用 `getReference()` 或 `focusReference()` 读取并聚焦新锚点。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 打开提示弹层。 |
| `close` | `() => void` | 关闭提示弹层。 |
| `resize` | `() => void` | 重新测量并定位已打开的提示弹层。 |
| `focusReference` | `() => void` | 将焦点移回当前触发锚点。 |
| `setReference` | `(target?: TriggerReference) => void` | 动态替换外部触发锚点元素。 |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | 获取当前解析生效的触发锚点元素。 |
| `isTopLayer` | `(event?: Event) => boolean` | 检查当前提示框是否处于顶层浮层或拥有指定事件。 |

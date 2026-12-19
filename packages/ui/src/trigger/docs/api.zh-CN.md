## 触发器 API

从 `@maple-design/ui-react/trigger` 导入 `Trigger` 及类型 `TriggerProps`、`TriggerInstance`、`TriggerReferenceSlotProps`、`TriggerEvent`、`TriggerPlacement`、`TriggerStrategy`、`TriggerPopupTranslate`、`TriggerReference`，从 `@maple-design/ui-react/trigger/style` 导入样式。

### 属性

触发元素与弹层可位于不同滚动或文档容器中；跨同源 `iframe` 定位时会自动计入框架边框、内边距与缩放比例。未指定 `duration` 时，过渡完成回调会等待目标过渡类名应用后的 CSS 动画或过渡自然结束。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | `undefined` | 受控控制弹层可见状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始可见状态。 |
| `trigger` | `'hover' \| 'click' \| 'focus' \| 'contextMenu' \| 'manual' \| readonly TriggerEvent[]` | `'hover'` | 触发弹层显隐的交互方式（支持组合数组）。 |
| `disabled` | `boolean` | `false` | 禁用触发交互。 |
| `reference` | `HTMLElement \| SVGElement \| string` | - | 指定外部已有的 HTML/SVG 元素或选择器作为触发锚点。 |
| `mouseEnterDelay` | `number` | `100` | 悬停展开延迟毫秒数。 |
| `mouseLeaveDelay` | `number` | `100` | 鼠标移出收起延迟毫秒数。 |
| `focusDelay` | `number` | `0` | 聚焦展开延迟毫秒数。 |
| `popupHoverStay` | `boolean` | `true` | 鼠标移入弹层内部时是否保持弹层不收起。 |
| `clickOutsideToClose` | `boolean` | `true` | 点击触发元素和弹层外部时是否请求关闭。 |
| `closeOnClickReference` | `boolean` | `true` | 弹层打开时再次点击触发元素是否收起弹层。 |
| `blurToClose` | `boolean` | `true` | 焦点移出触发元素及弹层作用域时是否收起弹层。 |
| `escToClose` | `boolean` | `true` | 按下 Escape 键时是否请求关闭顶层弹层。 |
| `restoreFocus` | `boolean` | `true` | 按 Escape 关闭弹层后是否将焦点恢复至触发元素。 |
| `preventFocus` | `boolean` | `false` | 是否阻止弹层内的指针按下操作夺取当前焦点。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 挂载位置（选择器或元素），设为 `false` 时就地挂载。 |
| `placement` | `TriggerPlacement` | `'bottom'` | 弹层相对于触发元素的 12 种方位之一。 |
| `strategy` | `'absolute' \| 'fixed'` | `'absolute'` | CSS 定位策略。 |
| `dir` | `'ltr' \| 'rtl'` | - | 覆盖弹层阅读方向。 |
| `popupOffset` | `number` | `0` | 弹层与触发元素主轴方向的像素间距。 |
| `popupTranslate` | `readonly [number, number] \| Partial<Record<TriggerPlacement, readonly [number, number]>>` | - | 附加 `[x, y]` 像素位移，支持统一二元组或按实际方位分别配置。 |
| `cover` | `boolean` | `false` | 弹层是否覆盖在触发元素之上。 |
| `alignPoint` | `boolean` | `false` | 是否跟随触发时的指针坐标点定位。 |
| `showArrow` | `boolean` | `false` | 是否渲染指示箭头。 |
| `autoFitPosition` | `boolean` | `true` | 视口空间不足时是否自动翻转或平移方位。 |
| `autoFixPosition` | `boolean` | `true` | 打开期间是否监听触发元素尺寸与位置变化并自动跟随。 |
| `autoFitPopupWidth` | `boolean` | `false` | 是否将弹层宽度设为与触发元素等宽。 |
| `autoFitPopupMinWidth` | `boolean` | `false` | 是否将弹层最小宽度设为不小于触发元素宽度。 |
| `autoFitTransformOrigin` | `boolean` | `false` | 是否根据实际弹出方位自动计算 `transform-origin`。 |
| `updateAtScroll` | `boolean` | `false` | 滚动容器滚动时是否重新计算弹层位置。 |
| `scrollToClose` | `boolean` | `false` | 滚动容器滚动超过阈值时是否自动关闭弹层。 |
| `scrollToCloseDistance` | `number` | `0` | 触发 `scrollToClose` 关闭所需的像素滚动阈值。 |
| `unmountOnClose` | `boolean` | `true` | 关闭后是否卸载弹层内容。 |
| `hideEmpty` | `boolean` | `false` | `content` 为空时是否禁止渲染弹层面板。 |
| `animationName` | `string` | `'trigger-fade'` | 弹层进出场过渡动画类名。 |
| `duration` | `number \| { enter: number; leave: number }` | - | 显式指定进出场过渡毫秒时长。 |
| `popupClass` | `PopupClassValue` | - | 弹层外层容器类名。 |
| `popupStyle` | `CSSProperties` | - | 弹层外层容器内联样式。 |
| `contentClass` | `PopupClassValue` | - | 弹层内容区类名。 |
| `contentStyle` | `CSSProperties` | - | 弹层内容区内联样式。 |
| `arrowClass` | `PopupClassValue` | - | 箭头节点类名。 |
| `arrowStyle` | `CSSProperties` | - | 箭头节点内联样式。 |
| `openedClass` | `PopupClassValue` | - | 弹层处于打开状态时附加到触发元素上的类名。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为触发锚点的单个子元素。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发元素渲染函数，可读取 `scope.open` 并通过 `scope.bindReference()` 绑定交互属性。 |
| `content` | `ReactNode` | 弹层内部展示的主体内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 请求更新弹层打开或关闭状态时触发。 |
| `onOpen` | `() => void` | 弹层开始进入过渡时触发。 |
| `onOpened` | `() => void` | 弹层进入过渡完成时触发。 |
| `onClose` | `() => void` | 弹层开始退出过渡时触发。 |
| `onClosed` | `() => void` | 弹层退出过渡完成时触发。 |
| `onClickOutside` | `(event: Event) => void` | 指针点击触发元素与弹层外部区域时触发。 |
| `onResize` | `() => void` | 弹层打开且通过 `autoFixPosition` 观察到触发元素尺寸变化并完成重定位后触发。 |

### 实例方法

通过 `ref` 获取 `TriggerInstance`。调用 `setReference()` 后，可在同一个事件处理函数内调用 `getReference()` 或 `focusReference()` 读取并聚焦新锚点。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 打开弹层。 |
| `close` | `() => void` | 关闭弹层。 |
| `resize` | `() => void` | 重新测量并定位已打开的弹层。 |
| `focusReference` | `() => void` | 将焦点移回触发锚点元素。 |
| `setReference` | `(target?: TriggerReference) => void` | 动态替换外部触发锚点元素。 |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | 返回当前解析生效的触发锚点元素。 |
| `isTopLayer` | `(event?: Event) => boolean` | 判断当前弹层是否处于最顶层浮层或拥有指定事件。 |
| `allowClose` | `() => void` | 解除聚焦锁定以允许后续失焦收起。 |

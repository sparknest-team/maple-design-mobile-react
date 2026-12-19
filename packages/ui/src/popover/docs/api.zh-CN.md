## 气泡卡片 API

从 `@maple-design/ui-react/popover` 导入 `Popover`、`PopoverProps`、`PopoverInstance`，从 `@maple-design/ui-react/popover/style` 导入样式。`Popover` 继承 `Trigger` 的全部交互、定位、样式类名与事件选项。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `trigger` | `PopoverTrigger \| readonly PopoverTrigger[]` | `'click'` | 触发气泡展开的交互事件（支持 `'click'`、`'hover'`、`'focus'`、`'context-menu'` 等）。 |
| `placement` | `PopoverPlacement` | `'bottom'` | 气泡相对于触发元素的弹出方位。 |
| `showArrow` | `boolean` | `true` | 是否显示指向触发元素的箭头。 |
| `popupOffset` | `number` | `10` | 气泡弹层与触发元素之间的像素间距。 |
| `open` | `boolean` | `undefined` | 受控控制气泡是否显示。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始显示状态。 |
| `unmountOnClose` | `boolean` | `false` | 关闭后是否卸载气泡内容；默认保持挂载以保留内部输入框草稿与 React 状态。 |
| `closeOnClickReference` | `boolean` | `true` | 点击触发元素时是否关闭已打开的气泡。 |
| `clickOutsideToClose` | `boolean` | `true` | 点击气泡外部区域时是否请求关闭。 |
| `escToClose` | `boolean` | `true` | 按下 Escape 时是否请求关闭气泡。 |
| `disabled` | `boolean` | `false` | 是否禁用气泡触发。 |
| `reference` | `HTMLElement \| SVGElement \| string` | `undefined` | 绑定外部触发元素或选择器。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 弹层挂载容器；动态修改该属性可将已打开的弹层迁移至新容器。 |
| `strategy` | `'absolute' \| 'fixed'` | `'absolute'` | 弹层 CSS 定位策略。 |
| `autoFitPosition` | `boolean` | `true` | 视口空间不足时是否自动翻转调整方位。 |
| `autoFitTransformOrigin` | `boolean` | `true` | 是否根据实际落位自动计算过渡变换原点。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为触发锚点的单个子元素。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发元素渲染函数，需将 `scope.bindReference()` 返回的属性绑定到触发节点。 |
| `title` | `ReactNode` | 气泡卡片标题；提供标题时会同时用于命名气泡弹层。 |
| `content` | `ReactNode` | 气泡卡片主体内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 气泡请求打开或关闭时触发。 |
| `onOpen` | `() => void` | 入场过渡开始时触发。 |
| `onOpened` | `() => void` | 入场过渡结束时触发。 |
| `onClose` | `() => void` | 离场过渡开始时触发。 |
| `onClosed` | `() => void` | 离场过渡结束时触发。 |
| `onClickOutside` | `(event: Event) => void` | 点击气泡及触发元素外部时触发。 |
| `onResize` | `() => void` | 触发元素或气泡尺寸变化重新定位时触发。 |

### 实例方法

通过 `ref` 获取 `PopoverInstance`。调用 `setReference()` 后，可在同一个事件处理函数内立即调用 `getReference()` 或 `focusReference()` 读取并聚焦新锚点。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 打开气泡弹层。 |
| `close` | `() => void` | 关闭气泡弹层。 |
| `resize` | `() => void` | 重新测量并定位已打开的气泡弹层。 |
| `focusReference` | `() => void` | 将焦点移回当前触发锚点元素。 |
| `setReference` | `(target?: TriggerReference) => void` | 动态替换外部触发锚点元素。 |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | 读取当前解析生效的触发锚点元素。 |
| `isTopLayer` | `(event?: Event) => boolean` | 判断当前气泡是否处于顶层浮层或拥有指定事件。 |
| `allowClose` | `() => void` | 解除聚焦锁定以允许后续失焦收起。 |

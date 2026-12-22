## API

从 `@maple-design/ui-react/trigger` 导入 `Trigger` 及类型 `TriggerProps`、`TriggerInstance`、`TriggerReferenceSlotProps`、`TriggerEvent`、`TriggerPlacement`、`TriggerStrategy`、`TriggerPopupTranslate`、`TriggerReference`，从 `@maple-design/ui-react/trigger/style` 导入样式。

### Trigger Props

触发元素与弹层可位于不同滚动或文档容器中；跨同源 `iframe` 定位时会自动计入框架边框、内边距与缩放比例。未指定 `duration` 时，过渡完成回调会等待目标过渡类名应用后的 CSS 动画或过渡自然结束。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `open` | 受控控制弹层可见状态。 | `boolean` | `undefined` |
| `defaultOpen` | 非受控初始可见状态。 | `boolean` | `false` |
| `trigger` | 触发弹层显隐的交互方式（支持组合数组）。 | `'hover' \| 'click' \| 'focus' \| 'contextMenu' \| 'manual' \| readonly TriggerEvent[]` | `'hover'` |
| `disabled` | 禁用触发交互。 | `boolean` | `false` |
| `reference` | 指定外部已有的 HTML/SVG 元素或选择器作为触发锚点。 | `HTMLElement \| SVGElement \| string` | - |
| `mouseEnterDelay` | 悬停展开延迟毫秒数。 | `number` | `100` |
| `mouseLeaveDelay` | 鼠标移出收起延迟毫秒数。 | `number` | `100` |
| `focusDelay` | 聚焦展开延迟毫秒数。 | `number` | `0` |
| `popupHoverStay` | 鼠标移入弹层内部时是否保持弹层不收起。 | `boolean` | `true` |
| `clickOutsideToClose` | 点击触发元素和弹层外部时是否请求关闭。 | `boolean` | `true` |
| `closeOnClickReference` | 弹层打开时再次点击触发元素是否收起弹层。 | `boolean` | `true` |
| `blurToClose` | 焦点移出触发元素及弹层作用域时是否收起弹层。 | `boolean` | `true` |
| `escToClose` | 按下 Escape 键时是否请求关闭顶层弹层。 | `boolean` | `true` |
| `restoreFocus` | 按 Escape 关闭弹层后是否将焦点恢复至触发元素。 | `boolean` | `true` |
| `preventFocus` | 是否阻止弹层内的指针按下操作夺取当前焦点。 | `boolean` | `false` |
| `popupContainer` | 挂载位置（选择器或元素），设为 `false` 时就地挂载。 | `string \| HTMLElement \| false` | - |
| `placement` | 弹层相对于触发元素的 12 种方位之一。 | `TriggerPlacement` | `'bottom'` |
| `strategy` | CSS 定位策略。 | `'absolute' \| 'fixed'` | `'absolute'` |
| `dir` | 覆盖弹层阅读方向。 | `'ltr' \| 'rtl'` | - |
| `popupOffset` | 弹层与触发元素主轴方向的像素间距。 | `number` | `0` |
| `popupTranslate` | 附加 `[x, y]` 像素位移，支持统一二元组或按实际方位分别配置。 | `readonly [number, number] \| Partial<Record<TriggerPlacement, readonly [number, number]>>` | - |
| `cover` | 弹层是否覆盖在触发元素之上。 | `boolean` | `false` |
| `alignPoint` | 是否跟随触发时的指针坐标点定位。 | `boolean` | `false` |
| `showArrow` | 是否渲染指示箭头。 | `boolean` | `false` |
| `autoFitPosition` | 视口空间不足时是否自动翻转或平移方位。 | `boolean` | `true` |
| `autoFixPosition` | 打开期间是否监听触发元素尺寸与位置变化并自动跟随。 | `boolean` | `true` |
| `autoFitPopupWidth` | 是否将弹层宽度设为与触发元素等宽。 | `boolean` | `false` |
| `autoFitPopupMinWidth` | 是否将弹层最小宽度设为不小于触发元素宽度。 | `boolean` | `false` |
| `autoFitTransformOrigin` | 是否根据实际弹出方位自动计算 `transform-origin`。 | `boolean` | `false` |
| `updateAtScroll` | 滚动容器滚动时是否重新计算弹层位置。 | `boolean` | `false` |
| `scrollToClose` | 滚动容器滚动超过阈值时是否自动关闭弹层。 | `boolean` | `false` |
| `scrollToCloseDistance` | 触发 `scrollToClose` 关闭所需的像素滚动阈值。 | `number` | `0` |
| `unmountOnClose` | 关闭后是否卸载弹层内容。 | `boolean` | `true` |
| `hideEmpty` | `content` 为空时是否禁止渲染弹层面板。 | `boolean` | `false` |
| `animationName` | 弹层进出场过渡动画类名。 | `string` | `'trigger-fade'` |
| `duration` | 显式指定进出场过渡毫秒时长。 | `number \| { enter: number; leave: number }` | - |
| `popupClass` | 弹层外层容器类名。 | `PopupClassValue` | - |
| `popupStyle` | 弹层外层容器内联样式。 | `CSSProperties` | - |
| `contentClass` | 弹层内容区类名。 | `PopupClassValue` | - |
| `contentStyle` | 弹层内容区内联样式。 | `CSSProperties` | - |
| `arrowClass` | 箭头节点类名。 | `PopupClassValue` | - |
| `arrowStyle` | 箭头节点内联样式。 | `CSSProperties` | - |
| `openedClass` | 弹层处于打开状态时附加到触发元素上的类名。 | `PopupClassValue` | - |

### Trigger Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为触发锚点的单个子元素。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发元素渲染函数，可读取 `scope.open` 并通过 `scope.bindReference()` 绑定交互属性。 |
| `content` | `ReactNode` | 弹层内部展示的主体内容。 |

### Trigger Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 请求更新弹层打开或关闭状态时触发。 |
| `onOpen` | `() => void` | 弹层开始进入过渡时触发。 |
| `onOpened` | `() => void` | 弹层进入过渡完成时触发。 |
| `onClose` | `() => void` | 弹层开始退出过渡时触发。 |
| `onClosed` | `() => void` | 弹层退出过渡完成时触发。 |
| `onClickOutside` | `(event: Event) => void` | 指针点击触发元素与弹层外部区域时触发。 |
| `onResize` | `() => void` | 弹层打开且通过 `autoFixPosition` 观察到触发元素尺寸变化并完成重定位后触发。 |

### Trigger Methods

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

## Types

```ts
import {
  Trigger,
  type TriggerEvent,
  type TriggerInstance,
  type TriggerPlacement,
  type TriggerPopupTranslate,
  type TriggerProps,
  type TriggerReference,
  type TriggerReferenceAttrs,
  type TriggerReferenceSlotProps,
  type TriggerSlots,
  type TriggerStrategy,
} from '@maple-design/ui-react'
```

```ts
export type TriggerReference = HTMLElement | SVGElement | string
```

## 参考元素的事件与属性绑定

`Trigger` 将触发交互事件、`openedClass` 以及无障碍语义属性直接绑定到实际解析出的参考元素上，而不会落到浮层节点：传入单个 React 元素 `children` 时通过克隆合并 `ref`、类名、ARIA 属性及 `onClick`、`onMouseEnter`、`onMouseLeave`、`onFocus`、`onBlur`、`onContextMenu` 回调（保留子元素原有事件处理器）；使用 `renderReference` 时通过展开 `scope.bindReference(props)` 完成合并绑定；通过 `reference` 指向外部元素或选择器时，直接在目标 DOM 元素上注册原生 `click`、`mouseenter`、`mouseleave`、`focusin`、`focusout`、`contextmenu` 监听并在切换目标或卸载时解绑。业务事件回调仅用于通知，返回 Promise 不会驱动浮层打开或加载态。

多个基于 `Trigger` 的浮层（如 `Tooltip`、`Popover`）共用同一外部参考元素时，`aria-describedby` 等描述 ID 会自动去重合并。卸载其中一个实例仅移除该实例独有贡献的 ID；最后一个实例卸载后，参考元素会恢复为业务侧最新写入的属性值。

`strategy="fixed"` 定位会识别祖先元素因 `transform`、`filter`、`perspective`、`contain` 等形成的固定定位包含块，并计入轴向缩放比例（不保证旋转或倾斜坐标系精确对齐）。对于可访问的同源 `iframe` 参考元素与弹层，组件会自动跨文档换算坐标并在各自文档上绑定事件；不支持跨源或无共同祖先的浏览上下文。启用 `updateAtScroll` 时，参考元素所在文档、弹层所在文档及任意可滚动祖先的滚动都会触发重新定位。

当弹层挂载到同一文档内的封闭 `ShadowRoot`（`mode: 'closed'`）中时，`Trigger` 仍会区分弹层内部点击与外部点击。穿过封闭影子根宿主节点的点击会延后一个宏任务判定归属，依赖关闭事件精确时序的调用方需留意这一差异。

当参考元素通过 `<slot>` 投射进封闭 `ShadowRoot` 内部的滚动容器时，外部 `Trigger` 无法穿透访问该封闭插槽及滚动容器，因此不能自动监听其内部滚动。封闭自定义元素可在内部滚动或插槽变更时主动调用 `Trigger` 实例的 `resize()` 更新定位；如需滚动关闭，可在内部按业务阈值调用实例的 `close()`，并在卸载时清理自身监听。

弹层挂载在 `iframe` 内部时，可视范围仍受该 `iframe` 视口边界裁剪；即便跨文档坐标换算正确，超出 `iframe` 视口外的弹层区域依然不可见。

## CSS Variables

Tooltip 与 Popover 自行定义箭头外观；应覆盖其组件变量，而不是 Trigger arrow-background。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-trigger-arrow-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-trigger-arrow-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-trigger-arrow-size` | `var(--mp-sys-space-4)` | `height`, `width` |
| `--mp-trigger-transition-duration` | `var(--mp-sys-motion-duration-fast)` | `transition` |
| `--mp-trigger-transition-easing` | `var(--mp-sys-motion-easing-standard)` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-trigger-arrow-background-color: var(--mp-sys-color-surface-overlay);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

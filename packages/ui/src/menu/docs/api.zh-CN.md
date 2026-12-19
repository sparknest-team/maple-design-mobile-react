## Menu API

从 `@maple-design/ui-react/menu` 导入 `Menu`、`MenuOption`、`MenuProps`、`MenuInstance`。按需样式入口为 `@maple-design/ui-react/menu/style`。

### Menu 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `options` | `MenuOptionData[]` | `[]` | 提供菜单项（`type: 'item'`）、分组（`type: 'group'`）或分隔线（`type: 'divider'`）数据。 |
| `fieldNames` | `MenuFieldNames` | - | 将 `label`、`value`、`children`、`disabled` 映射为业务数据字段名。 |
| `modelValue` | `MenuValue` | `undefined` | 受控选中值。 |
| `defaultValue` | `MenuValue` | `undefined` | 非受控初始选中值。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 菜单尺寸。 |
| `submenuTrigger` | `'click' \| 'hover'` | `'click'` | 子菜单展开触发方式。 |
| `hideOnSelect` | `boolean` | `true` | 选中菜单项后是否自动关闭菜单。若选择回调中关闭并重新打开菜单，新打开的菜单保持可见。 |
| `disabled` | `boolean` | `false` | 是否禁用菜单触发与交互。 |
| `trigger` | `TriggerEvent \| readonly TriggerEvent[]` | `'click'` | 触发弹层的方式，支持点击、悬停或右键菜单（`'context-menu'`）等。 |
| `open` | `boolean` | `undefined` | 受控展开状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始展开状态。 |
| `unmountOnClose` | `boolean` | `false` | 关闭后是否卸载菜单弹层内容。 |
| `placement` | `MenuPlacement` | `'bottom'` | 菜单相对于触发元素的弹出方位。 |
| `reference` | `HTMLElement \| SVGElement \| string` | `undefined` | 外部触发锚点元素或选择器。 |
| `strategy` | `'absolute' \| 'fixed'` | `'absolute'` | 弹层 CSS 定位策略。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 弹层挂载容器；传 `false` 时原地渲染。 |
| `popupClass` | `PopupClassValue` | - | 弹层容器附加类名。 |
| `offsetX` | `number \| string` | `0` | 水平方向定位偏移量。 |
| `offsetY` | `number \| string` | `0` | 垂直方向定位偏移量。 |
| `popupMaxHeight` | `boolean \| number` | `true` | 限制菜单最大高度；高度受限时菜单面板内部可滚动。 |
| `autoFitPopupWidth` | `boolean` | `false` | 是否使弹层宽度与触发元素保持一致。 |
| `mouseEnterDelay` | `number` | `100` | 悬停展开延迟毫秒数。 |
| `mouseLeaveDelay` | `number` | `100` | 鼠标移出收起延迟毫秒数。 |
| `closeOnClickReference` | `boolean` | `false` | 点击触发元素时是否收起已打开的弹层。 |
| `cover` | `boolean` | `false` | 弹层是否覆盖在触发元素上方。 |
| `alignPoint` | `boolean` | `false` | 是否跟随指针坐标对齐弹层。 |
| `elevation` | `number \| boolean` | `true` | 菜单面板阴影层级，传 `false` 关闭阴影。 |

### Menu 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为菜单触发点的单个子元素。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发元素渲染函数；自定义触发点应保留 `scope.bindReference()` 提供的属性绑定。 |
| `optionLabel` | `(context: MenuRenderContext) => ReactNode` | 根据 `{ option, active, level }` 自定义菜单项标签内容。 |
| `optionIcon` | `(context: MenuRenderContext) => ReactNode` | 根据 `{ option, active, level }` 自定义菜单项前置图标。 |
| `optionExtra` | `(context: MenuRenderContext) => ReactNode` | 根据 `{ option, active, level }` 自定义菜单项尾部附加内容。 |
| `content` | `ReactNode` | 自定义菜单主体内容（可放置 `MenuOption` 等声明式子项）。 |
| `footer` | `ReactNode` | 自定义菜单底部区域内容。 |
| `empty` | `ReactNode` | 无可用菜单项时的空状态内容。 |

### Menu 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onModelValueChange` | `(value: MenuValue) => void` | 选中值变化时触发，先于 `onSelect` 调用。 |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: MouseEvent<HTMLElement>) => void` | 用户激活菜单项完成选择时触发，在模型更新通知之后调用。 |
| `onOpenChange` | `(open: boolean) => void` | 菜单请求打开或关闭时触发。 |
| `onOpen` | `() => void` | 弹层开始进入过渡时触发。 |
| `onOpened` | `() => void` | 弹层进入过渡完成时触发。 |
| `onClose` | `() => void` | 弹层开始退出过渡时触发。 |
| `onClosed` | `() => void` | 弹层退出过渡完成时触发。 |
| `onKeyEscape` | `() => void` | 菜单处理 Escape 按键时触发。 |

### Menu 实例方法

通过 `ref` 获取 `MenuInstance`。除以下方法外，实例还提供只读属性 `computedOpen`（当前实际展开状态）、`panel`（面板 `HTMLDivElement | null`）和 `menu`（底层 `TriggerInstance | null`）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 打开菜单。 |
| `close` | `() => void` | 关闭菜单。 |
| `resize` | `() => void` | 重新测量并更新菜单弹层定位。 |
| `focusReference` | `() => void` | 将焦点移回触发元素。 |
| `setReference` | `(reference?: TriggerReference) => void` | 动态替换外部触发锚点元素。 |

### MenuOption 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `MenuValue` | `undefined` | 当前菜单选项的标识值。 |
| `disabled` | `boolean` | `false` | 是否禁用该菜单项。 |
| `highlight` | `boolean` | `false` | 是否强制高亮显示当前项。 |
| `ripple` | `boolean` | `true` | 点击时是否启用水波纹反馈。 |
| `option` | `MenuOptionData` | `undefined` | 关联的原始菜单项数据对象，传入 `onSelect` 回调。 |
| `childrenTrigger` | `boolean` | `false` | 是否作为包含子菜单的触发项渲染。 |
| `uninjectContext` | `boolean` | `false` | 设为 `true` 时脱离外层 `Menu` 上下文独立工作。 |

### MenuOption 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | 菜单项主文案内容，优先级高于 `label`。 |
| `label` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | 菜单项标签内容。 |
| `icon` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | 菜单项前置图标。 |
| `suffix` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | 菜单项尾部附加内容。 |

### MenuOption 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击菜单项按钮时触发；调用 `event.preventDefault()` 可阻止触发外层 `Menu` 的选中逻辑。 |

### MenuOption 实例方法

通过 `ref` 获取 `MenuOptionInstance`（继承底层按钮并暴露只读属性 `root`、`isFocusing`、`optionSelected`）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `handleClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | 以编程方式触发按钮点击处理流程。 |
| `handleSelect` | `(event: MouseEvent<HTMLButtonElement>) => void` | 以编程方式触发当前菜单项的选中流程。 |

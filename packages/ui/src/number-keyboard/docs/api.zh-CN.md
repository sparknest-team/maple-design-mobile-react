## NumberKeyboard API

通过 `@maple-design/ui-react/number-keyboard` 导入 `NumberKeyboard`、`NumberKeyboardProps`、`NumberKeyboardInstance` 和 `numberKeyboardProps`，并加载 `@maple-design/ui-react/number-keyboard/style` 使用组件样式。

### 属性

初始化后修改 `defaultValue` 或 `defaultOpen` 会保留当前草稿和打开状态，后续外部更新请使用 `value` 和 `open`。空草稿执行删除时不发出编辑事件；额外按键只有其完整文本能放入 `maxLength` 时才会被接受。键盘开始关闭后，按键会停止接受输入或重复关闭，重新打开后可继续输入。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string` | `undefined` | 受控输入文本。 |
| `defaultValue` | `string` | `''` | 非受控初始输入文本，仅初始化时读取。 |
| `open` | `boolean` | `undefined` | 受控控制底部键盘弹层显隐。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始显隐状态，仅初始化时读取。 |
| `title` | `string` | - | 键盘顶部标题，同时可作为弹层无障碍名称。 |
| `theme` | `'default' \| 'custom'` | `'default'` | 键盘布局主题；`'custom'` 布局在侧栏提供完成键。 |
| `extraKey` | `string \| readonly string[]` | `''` | 左下角或底部额外按键配置，支持单个字符串或字符串数组。 |
| `maxLength` | `number \| string` | `Infinity` | 最大可输入字符长度；额外键仅在整段文本不超限时才会被插入。 |
| `randomKeyOrder` | `boolean` | `false` | 是否随机打乱 `0–9` 数字键排列顺序。 |
| `showDeleteKey` | `boolean` | `true` | 是否显示删除按键。 |
| `deleteButtonText` | `string` | - | 删除键自定义文本标签（未设置时显示退格图标）。 |
| `closeButtonText` | `string` | - | 完成/关闭按钮自定义文本标签。 |
| `hideOnClickOutside` | `boolean` | `true` | 点击键盘外部区域时是否收起键盘。 |
| `overlay` | `boolean` | - | 是否渲染底部弹层遮罩。 |
| `overlayClass` | `string` | - | 弹层遮罩附加类名。 |
| `overlayStyle` | `CSSProperties` | - | 弹层遮罩内联样式。 |
| `overlayClosable` | `boolean` | `true` | 点击遮罩时是否关闭键盘。 |
| `lockScroll` | `boolean` | `true` | 键盘打开期间是否锁定背景滚动。 |
| `escToClose` | `boolean` | `true` | 按下 Escape 时是否关闭键盘。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 底部弹层挂载容器；传 `false` 时原地渲染。 |
| `safeArea` | `boolean` | `true` | 是否开启底部安全区内边距适配。 |

### 事件回调

接受有效按键编辑时，依次触发 `onChange`，随后触发 `onInput` 或 `onDelete`，最后触发 `onValueChange`。键盘关闭时先触发 `onClose`，再触发 `onBlur`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(value: string) => void` | 按键编辑被接受时首先触发，接收更新后的完整字符串。 |
| `onInput` | `(key: string) => void` | 输入数字键或额外键被接受时触发，接收本次按键字符。 |
| `onDelete` | `() => void` | 非空文本执行删除键时触发。 |
| `onValueChange` | `(value: string) => void` | 按键编辑完成后最后触发，接收更新后的完整字符串。 |
| `onOpenChange` | `(open: boolean) => void` | 键盘请求打开或关闭时触发。 |
| `onOpen` | `() => void` | 弹层开始进入过渡时触发。 |
| `onOpened` | `() => void` | 弹层进入过渡完成时触发。 |
| `onClose` | `() => void` | 键盘请求关闭并开始退场时触发，早于 `onBlur`。 |
| `onBlur` | `() => void` | 完成关闭动作或点击外部收起时在 `onClose` 之后触发。 |
| `onClosed` | `() => void` | 弹层退出过渡完成时触发。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 顶层键盘收到未消费的 Escape 按键时触发。 |

### 实例引用

通过 `ref`（类型 `NumberKeyboardInstance`）获取键盘根容器 `HTMLDivElement`。

## Switch API

从 `@maple-design/ui-react/switch` 导入 `Switch`、`SwitchProps`、`SwitchValue`、`SwitchInstance`、`SwitchBeforeChange`。按需样式入口为 `@maple-design/ui-react/switch/style`。

### 属性

在 `onClick` 中调用 `event.preventDefault()` 会取消本次状态切换（指针点击、Enter 和空格键激活均适用），已取消的激活不会执行 `beforeChange`。输入法组字（IME composing）期间，Enter 和空格键交由输入法处理。渲染到开关按钮 DOM 之外的 `Portal` 内容拥有独立的点击、按键与焦点事件，不会误触开关切换。无可见标签的纯图标开关请使用关联 `<label>` 或 `aria-label` 提供无障碍名称。弹层延迟编辑（`editMode="popup"`）打开后，连续操作会逐次基于最新草稿更新，取消弹层会丢弃已排队的点击和按键事件。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `SwitchValue \| null` | `undefined` | 受控状态值（支持 `string \| number \| boolean`）。 |
| `defaultValue` | `SwitchValue` | `undefined` | 非受控初始状态值（省略时取 `uncheckedValue`）。 |
| `checkedValue` | `SwitchValue` | `true` | 开启状态对应的模型值。 |
| `uncheckedValue` | `SwitchValue` | `false` | 关闭状态对应的模型值。 |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | 开关轨道与滑块圆角形态。 |
| `variant` | `'default' \| 'outline' \| 'tonal' \| 'line'` | `'default'` | 开关视觉外观变体。 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 开关尺寸档位。 |
| `status` | `SemanticStatus` | `undefined` | 开启状态的语义色彩状态；省略保持默认外观。 |
| `ripple` | `boolean` | `true` | 是否开启水波纹反馈。 |
| `handleElevation` | `boolean \| number` | `true` | 滑块阴影等级：`true` 等同于第 `2` 级，数值限制在 `0–24` 级。 |
| `checkedColor` | `string` | - | 开启状态的轨道颜色。 |
| `uncheckedColor` | `string` | - | 关闭状态的轨道颜色。 |
| `loadingColor` | `string` | - | 加载指示器颜色。 |
| `disabled` | `boolean` | `undefined` | 禁用状态，阻止激活与聚焦。 |
| `readOnly` | `boolean` | `undefined` | 只读状态，允许聚焦与触发 `onClick` 通知但不改变状态值。 |
| `loading` | `boolean` | `false` | 加载状态，在滑块内展示加载动画（替换滑块图标）并阻止激活。 |
| `beforeChange` | `SwitchBeforeChange` | - | 切换拦截器，接收 `({ value, previousValue }, done, { signal, event })`；可返回布尔值、Promise 或调用 `done`。返回 `false` 或拒绝时取消切换，等待期间阻止重复激活。 |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | 编辑呈现模式：直排开关或移动端弹层延迟编辑。 |
| `open` | `boolean` | `undefined` | 弹层编辑模式下的受控打开状态。 |
| `defaultOpen` | `boolean` | `false` | 弹层编辑模式下的非受控初始打开状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 延迟编辑弹层挂载容器。 |
| `beforeCommit` | `FormBeforeFieldCommit` | - | 延迟编辑确认提交前的校验守卫。 |
| `clearable` | `boolean` | `false` | 弹层字段编辑中是否允许清空值。 |
| `emptyValue` | `SwitchValue \| null \| (() => SwitchValue \| null)` | `undefined` | 清空时发布的空值。 |
| `emptyValues` | `readonly unknown[]` | - | 自定义判空值列表。 |
| `readPretty` | `boolean` | `undefined` | 是否启用纯阅读态展示。 |
| `emptyText` | `string` | - | 纯阅读态下空值的占位文本。 |

### 渲染属性

在 `variant="line"` 或 `size="sm"` 下会自动隐藏轨道文字；`loading` 开启时加载动画会替换滑块图标。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `checkedText` | `ReactNode` | 开启状态下轨道内显示的内容。 |
| `uncheckedText` | `ReactNode` | 关闭状态下轨道内显示的内容。 |
| `checkedIcon` | `ReactNode` | 开启状态下滑块内显示的图标节点。 |
| `uncheckedIcon` | `ReactNode` | 关闭状态下滑块内显示的图标节点。 |
| `renderRead` | `(value: SwitchValue \| null) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### 事件回调

获准执行的点击或键盘激活会先触发 `onClick`；经守卫放行接受新值后，依次触发 `onValueChange` 和 `onChange`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement> \| KeyboardEvent<HTMLButtonElement>) => void` | 点击或键盘按下 Enter/空格激活时首先触发；调用 `event.preventDefault()` 可取消切换。 |
| `onValueChange` | `(value: SwitchValue \| null) => void` | 新状态值被接受时首先触发。 |
| `onChange` | `(value: SwitchValue \| null, event: Event) => void` | 新状态值被接受后触发，同时携带原始激活事件。 |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement>) => void` | 开关按钮获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement>) => void` | 开关按钮失去焦点时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层显隐请求变化时触发。 |

### 实例引用

通过 `ref`（类型 `SwitchInstance`）获取底层 `HTMLButtonElement`：直排模式下指向当前开关按钮，延迟编辑模式下指向弹层编辑器内已挂载的开关按钮。

# AutoComplete 自动补全

可用 `onValueChange(value)` 更新受控值。直接输入时，它先于 `onChange` 触发；使用弹层编辑时，只有确认后的值才会传给父组件。

输入框接受自由文本和候选项。组件、类型和样式可分别从 `@maple-design/ui-react/auto-complete` 和 `@maple-design/ui-react/auto-complete/style` 导入。

## 值与候选

| 属性 | 作用 |
| --- | --- |
| `value`、`defaultValue` | 受控值为字符串或 null。非受控初始文本默认为空串。 |
| `options` | 接受字符串、数字、对象、嵌套的 `{ isGroup: true, label, options }`，或返回候选数组的异步加载函数。 |
| `fieldNames` | 映射对象的值、标签、禁用状态和渲染字段。候选值需唯一。选择数字时，提交的文本会转为字符串。 |
| `filterOption`、`searchFields`、`caseSensitive` | 本地默认按标签忽略大小写过滤。可指定 `["label", "value"]`、关闭过滤，或传入接收查询与原始候选对象的谓词。远程结果默认直接展示。 |
| `shouldOpen` | 决定当前文本是否允许展示建议，默认要求文本非空。传入 `() => true` 可在空输入获得焦点时展示已有候选。 |
| `searchDelay` | 远程输入查询默认等待 250 毫秒。加载函数接收查询和带 AbortSignal 的上下文。新查询使旧请求失效。 |
| `virtualListProps` | 传入虚拟列表配置，例如 `{ height: 200, estimatedSize: 32, buffer: 4 }`。 |
| `popupContainer`、`triggerProps` | 配置候选弹层的挂载容器和定位。组件维护展开状态。 |

## 输入与编辑

| 属性 | 作用 |
| --- | --- |
| `editMode`、`openTriggerTarget` | 默认以 popup 模式打开移动端编辑弹层。指定 direct 可在字段内直接输入。可指定由字段或编辑图标触发。 |
| `open`、`defaultOpen`、`onOpenChange` | 控制或观察编辑弹层的展开。 |
| `needConfirm`、`beforeCommit` | 默认选择候选项立即提交，输入自定义文本后出现确认按钮。设置 needConfirm 后选择候选项也需确认。提交守卫可拒绝提交，草稿会保留。 |
| `readPretty`、`emptyValues`、`emptyText` | 展示阅读文本，可配置空值集合与空值文案。 |
| `clearable`、`emptyValue` | 显示清空操作，可指定清空后的值或其工厂函数。 |
| `disabled`、`readOnly`、`error`、`loading`、`loadingMode` | 控制可编辑性、错误和加载外观。只读文本可获得焦点并复制。 |
| `variant`、`size`、`line`、`hint`、`placeholder` | 设置输入框外观、尺寸、边线和提示文字。 |
| `textColor`、`focusColor`、`blurColor` | 自定义文字、聚焦和失焦提示颜色。 |
| `maxLength`、`wordLength`、`wordSlice`、`showWordLimit` | 键入与选择采用相同的长度规则。可自定义计数与截断，或使用 `{ length, errorOnly: true }` 只标记超长。 |
| `enterKeyHint`、`ariaLabel`、`name` | 设置软键盘回车提示、可访问名称和原生输入属性。支持原生 aria-label、aria-labelledby、aria-describedby。 |

## 回调和自定义内容

- `onInput(text, event)` 报告处理后的输入，`onChange(value, event)` 提议新的模型值，`onSearch(query, event)` 报告键入查询。清空触发 `onClear`。
- 使用 `modelModifiers={{ trim: true }}` 时，onInput 保留键入的空格，模型更新和查询使用去掉首尾空格后的文本。
- `onSelect(value, option, event)` 提供截断后的提交文本、候选信息和原生事件。候选信息包含字符串 value、label、disabled 及原始记录 raw。`onCommit(value, event)` 报告提交。
- `onLoadError` 接收加载异常。`onDropdownScroll`、`onDropdownReachBottom` 接收滚动事件。`onFocus`、`onBlur`、`onKeyDown` 接收输入框的 React 事件。
- `renderOption(option)`、`renderEmpty()`、`footer` 自定义候选内容、空态和底部。`prefix`、`suffix`、`renderClearIcon(scope)` 自定义输入装饰。`renderRead({ value, text })` 自定义阅读内容。

## 键盘与实例

方向键在可用候选间移动，Enter 选中，Tab 保留原生焦点移动，Escape 关闭建议或取消弹层草稿。通过 AutoCompleteInstance 的 ref 可调用 `focus()`、`blur()` 和 `refresh()`。刷新会重新加载最近的查询，返回 Promise。

## 完整示例

- [目的地补全](../example/demos/AutoCompleteDemo.zh-CN.tsx)

## 表单必填与空值

用 `emptyValues` 将应用中的占位模型值视为空。Form.Item 必填校验会采用字段的配置，提交时会保留原始模型值。

[查看完整示例](../example/demos/AssignmentFieldEmptyPolicy.zh-CN.tsx)

输入 `al`，在防抖结束前点击“重试搜索”。`refresh()` 立即请求刚输入的查询，原定时请求不会再重复发送。[重试示例](../example/demos/RefreshPendingSearch.zh-CN.tsx)

[API 参考](api.zh-CN.md)

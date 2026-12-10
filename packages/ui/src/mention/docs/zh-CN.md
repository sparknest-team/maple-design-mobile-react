# Mention 提及

从 `@maple-design/ui-react/mention` 导入组件，从 `@maple-design/ui-react/mention/style` 导入样式。输入触发符后，用方向键浏览可用候选，按 Enter 插入提及。多行模式的候选列表定位在文本中的触发符处。

| 属性 | 用法 |
| --- | --- |
| value、defaultValue、type | 受控值为字符串或 null。非受控初始值默认空串，默认单行输入，可指定 textarea 使用多行。 |
| prefix、split | 触发符支持字符串或数组。默认触发符为 @，分隔符为空格。 |
| options、minSearchLength、searchDelay | 接受候选数组、嵌套分组或远程加载函数。函数接收查询和带 AbortSignal 的上下文。最小查询长度和防抖毫秒数均默认 0。 |
| atomic、fallbackOption | 按类型保存被选中的 ID，在字段中展示标签。可提供同步函数为缺失的候选解析标签。 |
| autoCommitSingle | 仅有一项可选，且输入框保持焦点、光标仍在查询末尾时自动选中。 |
| clearable、emptyValue、loading、disabled、readOnly | 配置清空操作、清空值、加载状态和交互状态。 |
| editMode、openTriggerTarget | 默认直接编辑。选用 popup 可在弹层中编辑草稿，支持由字段或图标打开。 |
| open、defaultOpen、onOpenChange、popupContainer | 控制编辑弹层、监听开关及指定挂载容器。 |
| beforeCommit | 提交前校验草稿，拒绝后可修改重试。取消会保留上次提交的值。 |
| readPretty、emptyValues、emptyText | 阅读模式显示解析后的姓名，可指定空值集合及其显示文本。 |

使用 `onValueChange(value)` 回填模型。两个回调同时传入时，先触发 `onValueChange`，再触发 `onChange`。`onSearch(query, prefix)` 报告提及查询，`onSelect(value)` 报告选中 ID，`onLoadError(error)` 接收加载错误。输入框支持 `onClear`、`onFocus`、`onBlur`。

用 `renderOption(info)` 定制候选项、`renderRead({value,text})` 定制阅读内容、`renderClearIcon(scope)` 定制清空按钮。单行输入支持 `leading` 和 `suffix` 装饰。可通过 aria-label 或 aria-labelledby 设置可访问名称，用 aria-describedby 关联帮助文案。

MentionInstance 实例提供 `focus()`、`blur()` 和异步 `refresh()`。原子模式在复制、剪切、粘贴、撤销和重做中保留身份，即使两个候选项的显示姓名相同也可区分。

## 完整示例

- [在团队动态中提及成员](../example/demos/MentionDemo.zh-CN.tsx)

切换到只读时会取消当前请求。恢复编辑后，当前搜索词可以重新加载候选。[只读搜索示例](../example/demos/ReadOnlySearch.zh-CN.tsx)

编辑时，原生的 `name`、`form`、`required`、`aria-invalid` 和 `aria-errormessage` 作用于内部输入框。候选列表的展开状态和关联 ID 由 Mention 维护。调用 `onKeyDown` 的事件对象上的 `preventDefault()` 可阻止本次按键触发候选操作。 [原生表单提交示例](../example/demos/MentionForm.zh-CN.tsx)

输入 `@al`，把焦点移到“重试搜索”按钮再点击。`refresh()` 会重试上次的查询，候选列表保持关闭。[重试示例](../example/demos/RefreshClosedSearch.zh-CN.tsx)

[API 参考](api.zh-CN.md)

## 基础示例

### 基础用法

<demo src="../example/basic.zh-CN.tsx"></demo>

### 表单控件尺寸对照

切换五档 size 和三种字段变体，比较 Input、Button、Select、日期时间及其他单行表单控件的高度。Button 在这里固定使用 outline。DatePicker/TimePicker 是面板，此处使用带输入框的 Date/Time 字段。示例同时展示有值、可清空、标签删除与长标签多选；Select/Cascader 设置 tagNowrap 时保持同档高度，长标签文字省略、删除图标保留；标签行可横向滚动，清空按钮和箭头固定在外侧。被省略的标签正文支持悬停、键盘聚焦或点按查看完整文字，点外部或按 Esc 关闭，不改变选中值。可清空后恢复选中值重复比较。多行文本和允许换行的多选内容按内容撑高。

<demo src="../../field-decorator/example/demos/ControlSizes.zh-CN.tsx"></demo>

### 介绍

用于输入单行文本。组件支持多种外观、浮动提示、输入类型、状态以及前后缀内容。

默认长度按 UTF-16 码元计算（emoji 通常占 2）；默认截断不会拆开有效的代理对，边界不足时舍去整个字符。若需按用户感知字符（字素簇）计数和裁剪，请配套提供 `wordLength` 与 `wordSlice`；自定义裁剪结果由业务负责。

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 外观组合

适用于表单中的单行文本输入。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

Input 自身提供组件样式变量；容器外观相关变量请参考 [FieldDecorator](/zh-CN/components/field-decorator/)。

公开类型：`InputEmits`, `InputSlots`, `InputExpose`, `InputGroupSlots`, `InputPasswordEmits`, `InputPasswordSlots`, `InputPasswordExpose`。

<demo src="../example/appearance.zh-CN.tsx"></demo>

### 表单反馈

FormItem 的 `feedback` 配合 `validateStatus` 显示校验反馈。有外置 FormItem 标签时自动关闭内部浮动提示。

当内部没有 loading 或提交等待时，Input 保留原生 aria-busy 提示；内部等待优先于外部 false。仅设置 aria-busy 不会创建加载图标或异步任务。

支持 `editMode`：`direct / popup`。未设置时继承 FormItem/Form，独立使用时默认 direct；readPretty 以纯文本阅读，编辑弹层默认确认后更新受控值。可选 `beforeCommit` 在候选校验通过后拦截保存。使用方式与对比 Demo 统一见 Form 文档。

<demo src="../example/form-feedback.zh-CN.tsx"></demo>

### 提示文字

`hint` 开启时，placeholder 会在聚焦或有值时上浮；关闭后保持原生占位符行为。

<demo src="../example/floating-hint.zh-CN.tsx"></demo>

## 输入内容与布局

### 字数限制

<demo src="../example/rules.zh-CN.tsx"></demo>

`maxLength` 为有限非负数或 `{ length, errorOnly? }`，`0` 表示不限。对象的 `length` 同样须为有限非负数，`errorOnly` 为可选布尔值；非法值按不限长度回退，传入 null 按未设置处理。默认截断按 UTF-16 码元计算；自定义计数与裁剪请配套提供 `wordLength / wordSlice`。

### 密码输入框

`MpInputPassword` 增加可见性切换，支持 `visibility` / `defaultVisibility`、`visibilityToggle` 和 `onVisibilityChange`；其余 Input 属性与事件直接透传。

<demo src="../example/password.zh-CN.tsx"></demo>

### 前缀和后缀

输入框继承页面或局部容器的 `dir`；前后缀、清除操作和输入框组按阅读顺序排列。运行时切换方向保留原生输入节点、焦点和选区；光标、选区、混合文字与输入法组合由浏览器处理，不交换左右编辑键。父级重绘时保留正在组合的原生文本；旧选区恢复任务不会覆盖新的组合缓冲。

<demo src="../example/prefix-suffix.zh-CN.tsx"></demo>

### 自定义清除图标

<demo src="../example/custom-clear-icon.zh-CN.tsx"></demo>

### 输入框组合

`MpInputGroup` 统一传递 `size`、`variant`、`disabled`、`readOnly`、`hint`，子输入框显式设置的值（包括 `false`）优先。`MpInputGroupLabel` 可作为前后附加内容。

<demo src="../example/group.zh-CN.tsx"></demo>

`InputGroupLabel` 的根节点为 span，用于输入框外侧的附加内容。可使用 FormItem 的 `htmlFor` 对应 Input 的 `id`，或使用原生 label 的 htmlFor/id 关联可见字段名；也可显式提供 `aria-label`。

### 组合状态继承

密码切换和清除按钮也遵循合并后的禁用状态；只读输入不会显示清除按钮。

<demo src="../example/group-state.zh-CN.tsx"></demo>

## 内容与展示

### 输入类型

<demo src="../example/types.zh-CN.tsx"></demo>

## 值模型与交互

### 默认值与双向绑定

`value` 是受控值；父级提供的值优先，包括空字符串。`defaultValue` 是非受控初始值，仅在组件创建时读取；之后由组件内部保存用户输入。修改 `defaultValue` 不会重置现有文字，重新挂载才会重新读取，也不会在初始化时触发 `onValueChange` 或写入父级表单。

`modelModifiers={{ trim: true }}` 会在输入时使 `onValueChange` 去除首尾空白；`onInput` 仍通知经过长度归一化的原始文本。非受控输入可在编辑时保留空白，提交时归一化本地显示；提交不重复发布已通知的同一个模型值。受控显示始终由父级最终值决定，`onCommit` 仍表示提交。

需要表单默认值时，直接初始化绑定字段，例如 `const [text, setText] = useState("北京")`，然后使用 `<MpInput value={text} onValueChange={setText} />`。

<demo src="../example/default-value.zh-CN.tsx"></demo>

### 清空按钮与手动删空

将清空输出设为 null。先点击清空图标，观察模型为 null；恢复初值后用 Backspace 删光，观察模型为空字符串。普通输入不会自动套用 `emptyValue`。

<demo src="../example/empty-value.zh-CN.tsx"></demo>

### 输入修饰符

<demo src="../example/model-modifiers.zh-CN.tsx"></demo>

### 交互状态对比

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

<details>
<summary>配置说明与使用限制</summary>

#### 交互状态切换

适用于表单中的单行文本输入。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

</details>

<demo src="../example/state-lab.zh-CN.tsx"></demo>

### 主体与事件契约

输入按 `input → onValueChange` 通知；清空按 `clear → input → onValueChange → onCommit` 通知，各一次，Form 对应语义也各接收一次。只读、禁用和组合输入期间禁止清空。受控提议被拒绝后恢复原生内容，包括不支持光标 API 的输入类型。

<demo src="../example/events.zh-CN.tsx"></demo>

### 原生属性

使用输入法组合文字时保留正在输入的文本，组合完成前外部模型更新不替换这段文本。组合结束后再按原有格式化和受控接受规则处理；旧输入的排队回填不会改写后续编辑或组合的文本与光标。长度限制和修饰符按组合结束后的既有输入/提交时机处理。

<demo src="../example/native-attributes.zh-CN.tsx"></demo>

### 提交前确认

字段提交也支持 `beforeCommit({ value, previousValue }, done, context)`：第二个参数 done 决定允许或拒绝，第三个参数 context 提供取消信号；Promise 和 boolean 写法继续支持。声明 done 的回调必须调用完成函数，或返回 boolean/Promise。

守卫统一使用 `(payload, done, context)`：关闭 payload 为 `{ action }`，切换和提交为 `{ value, previousValue }`，Popup 为 `{ reason }`。context 提供 `signal` 和可选原始 `event`。返回 boolean/Promise，或调用 done()/done(false)；同步 void 等待 done，Promise&lt;void&gt; 放行。首次完成生效。等待期间自动管理 loading/disabled，取消后旧结果失效，不暴露内部按钮 refs。

<demo src="../example/commit-approval.zh-CN.tsx"></demo>

## 加载与等待

### 加载状态

切换加载状态，对比默认指示器与底部加载线。加载期间仍可编辑输入；是否禁止编辑由 disabled / readOnly 单独控制。

<demo src="../example/loading.zh-CN.tsx"></demo>

InputNumber 用于编辑和提交业务数字。

- `value !== undefined` 表示受控；`defaultValue` 仅初始化非受控值。编辑草稿允许暂时不同于业务值；提交后若父组件拒绝更新，恢复到父组件值。外部回填不触发用户事件或校验。
- 默认在 Enter / 失焦时更新；`modelEvent="input"` 输入完整数字时更新，但 `onCommit` 仍在提交时触发。Enter 后再失焦不会重复提交。
- 清空获准后按 **clear → input → valueChange → change** 通知；clear 表示动作通知，审批拒绝时不发出。清空目标与当前模型相同时不虚构 change。默认清空值为 undefined，显式 `emptyValue` 可输出 null 或其他受支持数值。
- `-`、`.`、`1.` 等输入中间态暂时保留；提交 `1.` 得到数字 1，单独符号恢复之前的业务值。非法文本、NaN、Infinity 不会写入业务值。IME 组合输入结束后只处理一次。
- 范围优先于精度：舍入后仍限制在 min/max 内，非对齐边界保留实际值。采用独立配置的十进制运算，模型仍是 JavaScript number，不承诺任意精度的大数存储。
- 禁用/只读/尺寸从 InputGroup、FormItem、Form 继承，显式 false 可以覆盖。字段外观与 hint 可继承 InputGroup；外层已有 FormItem 标题时不重复显示浮动标签。
- 鼠标、触控都支持长按；释放、取消、移出、窗口失焦、组件停用/卸载或状态变化时停止。移动端建议用 button 布局增加触控面积；↑/↓ 步进，Enter 提交。

所有原生输入统一使用 `autocomplete="off"`，传入原生属性也不会开启自动填充。

## 基础示例

### 基础与状态

<demo src="../example/demos/InputNumberDemo.zh-CN.tsx"></demo>

## 外观与布局

### 外观组合

适用于数量、配额等数值输入。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

<demo src="../example/demos/NumberAppearance.zh-CN.tsx"></demo>

### 表单控件尺寸对照

切换五档 size 和三种字段变体，比较 Input、Button、Select、日期时间及其他单行表单控件的高度。Button 在这里固定使用 outline。DatePicker/TimePicker 是面板，此处使用带输入框的 Date/Time 字段。示例同时展示有值、可清空、标签删除与长标签多选；Select/Cascader 设置 tagNowrap 时保持同档高度，长标签文字省略、删除图标保留；标签行可横向滚动，清空按钮和箭头固定在外侧。被省略的标签正文支持悬停、键盘聚焦或点按查看完整文字，点外部或按 Esc 关闭，不改变选中值。可清空后恢复选中值重复比较。多行文本和允许换行的多选内容按内容撑高。

<demo src="../../field-decorator/example/demos/ControlSizes.zh-CN.tsx"></demo>

### 三种布局

数字输入继承来源 `dir`，增减按钮随阅读顺序排列。数值、精度和上下键语义保持不变：ArrowUp 增加，ArrowDown 减少；不对数值或显示字符串做反转。

使用输入法组合文字时保留正在输入的文本，组合完成前外部模型更新不替换这段文本。组合结束后再按原有格式化和受控接受规则处理；旧输入的排队回填不会改写后续编辑或组合的文本与光标。数值更新仍遵守 `modelEvent`，失焦或 Enter 的提交时机不变。

<demo src="../example/demos/Layouts.zh-CN.tsx"></demo>

### 五档尺寸与字段外观

<demo src="../example/demos/FieldOptions.zh-CN.tsx"></demo>

## 数值输入与格式

### 数量控制与提交拦截

`disableInput` 只禁止手输与清空，按钮和方向键仍可步进。`disableIncrement` / `disableDecrement` 分别禁用方向；`incrementButton` / `decrementButton` 控制显示，隐藏的方向同样不能通过键盘触发。`press={false}` 关闭连续长按。

`onStep(value, direction, event)` 只在已允许且实际改变的步进发生时触发。外部回填、拒绝、边界、隐藏或禁用的方向均不触发。

| Prop | Type | Default |
| --- | --- | --- |
| `disableInput` | `boolean` | `false` |
| `disableIncrement` | `boolean` | `false` |
| `disableDecrement` | `boolean` | `false` |
| `incrementButton` | `boolean` | `true` |
| `decrementButton` | `boolean` | `true` |
| `press` | `boolean` | `true` |

<demo src="../example/demos/QuantityControls.zh-CN.tsx"></demo>

### 格式化与插槽

<demo src="../example/demos/FormattedQuantity.zh-CN.tsx"></demo>

### 小步长与范围边界

<demo src="../example/demos/NumberBoundaries.zh-CN.tsx"></demo>

### 空值标记与有效的 0

接口用 -1 表示未填写时，同时配置 `emptyValues` 与 `emptyValue`。初始输入框为空而模型仍为 -1；点击“设为 0”后应显示 0；清空再次返回 -1。另一字段清空恢复为 0，演示清空输出不一定代表缺失。

<demo src="../example/demos/EmptyMarkers.zh-CN.tsx"></demo>

## 交互与表单

### 交互状态切换

适用于数量、配额等数值输入。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

<demo src="../example/demos/NumberStates.zh-CN.tsx"></demo>

### 受控值与事件顺序

<demo src="../example/demos/ControlledEvents.zh-CN.tsx"></demo>

### 表单继承

<demo src="../example/demos/FormInheritance.zh-CN.tsx"></demo>

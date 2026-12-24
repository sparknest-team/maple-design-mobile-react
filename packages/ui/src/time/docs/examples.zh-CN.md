父级在确认后保持弹层展开时，没有新选择的重复确认不会重复提交；新的时间选择会开启新事务，可以再次确认。

展开时，原生 combobox 通过 `aria-controls` 关联当前实例的命名弹层；关闭后同步更新状态并移除关联。`aria-label`、`aria-describedby` 可传递给原生控件。自定义 `renderSelected` 或触发区渲染内容需自行保留可访问名称、键盘操作和状态关联。

`Time` 提供表单时间字段，独立时间面板可通过 `TimePicker` 或静态成员 `Time.Picker` 使用。

## 基础示例

### 基本使用

<demo src="../example/demos/TimeExample.zh-CN.tsx"></demo>

## 外观与展示

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

### 表单控件尺寸对照

切换五档 size 和三种字段变体，比较 Input、Button、Select、日期时间及其他单行表单控件的高度。Button 在这里固定使用 outline。DatePicker/TimePicker 是面板，此处使用带输入框的 Date/Time 字段。示例同时展示有值、可清空、标签删除与长标签多选；Select/Cascader 设置 `tagNowrap` 时保持同档高度，长标签文字省略、删除图标保留；标签行可横向滚动，清空按钮和箭头固定在外侧。被省略的标签正文支持悬停、键盘聚焦或点按查看完整文字，点外部或按 Esc 关闭，不改变选中值。可清空后恢复选中值重复比较。多行文本和允许换行的多选内容按内容撑高。

<demo src="../../field-decorator/example/demos/ControlSizes.zh-CN.tsx"></demo>

### 字段外壳与配置边界

`hint` 控制浮动提示（默认 `false`），有 Form 外置标签时不启用。`status` 未设置时继承 Form，显式 `'default'` 覆盖错误态。TimeRange 的 `separator` 默认 `~`，允许空字符串。字段默认 `variant="outline"`；可显式指定 `filled` 或 `standard`。

字段顶层负责值、默认值、展开、格式、步长、边界、禁用规则和只读/禁用状态。请直接在字段上设置这些属性，不放进 `timePickerProps` / `timeRangePickerProps`。嵌套配置只允许对应面板的展示属性；不能通过模型/确认/选择回调替换字段流程。类型会拒绝此类配置，运行时也过滤，且不会把嵌套规则作为顶层未设置时的回退。

`pickerProps` 可配置 `optionHeight` / `optionCount` 等外观，不可替换 `columns`、`fieldNames`、选中值、`toolbar` 或展开状态。`popupProps` 可设置定位、外观和生命周期回调，但不能设置 `open` / `defaultOpen` 或覆盖展开更新回调；顶层 `popupContainer`（包括 `false`）优先。纯时间面板内部的嵌套配置遵循相同规则。

<demo src="../example/demos/FieldAppearance.zh-CN.tsx"></demo>

字段交互由单份实例控制器编排：`onSelect` 暂存草稿，确认时按当前规则校验后提交并通知 Form。清除通过相同提交路径写入 `undefined`，再通知 `onClear`；只读、禁用或未开启 `clearable` 时不能清除。只读仍可聚焦，`onFocus` / `onBlur` 去重；受控关闭请求尚未被接受时，不会重复提交。

面板主体统一管理草稿和确认，展示内容只渲染这一份状态。重复确认相同值会触发 `onConfirm`，不会重复触发 `onChange`。

### 时间格式与十二小时制

比较分钟、秒和十二小时显示；注意午夜 12 AM 与中午 12 PM 的区别。值格式和步长边界仍独立展示。

<details>
<summary>配置说明与使用限制</summary>

#### 显示秒

滚轮模式下，`min` / `max` 为包含边界的同日时间限制。分钟仍有合法秒数时保持可选；秒数按完整的时、分、秒比较，不会套用其他小时的秒数限制。跨日范围由 TimeRange 的 `showNextDay` 表达，不通过颠倒 `min` / `max` 表达。

</details>

属性表的继承、按格式或有效步长说明是有效缺省，原始 Props 可为 `undefined`。`format` 未设置时为 `HH:mm:ss`，`use12Hours={true}` 时为 `hh:mm:ss a`。时间边界使用 24 小时钟点，不使用日期族的 `valueFormat` 或时区协议。

<demo src="../example/demos/FormatComparison.zh-CN.tsx"></demo>

### 滚轮可见字段

`timeFields` 控制时间滚轮列的显隐及顺序，范围起止两端共用配置，字段与独立面板使用相同属性。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `timeFields` | `readonly TimePickerField[]`<br>`TimePickerField: 'hour' \| 'minute' \| 'second'` | 按时间格式协议生成 | 可选 `hour`、`minute`、`second`；也控制日历内的时间滚轮。 |

数组需非空、无重复，显式数组严格决定可见列与顺序；未传属性时采用默认列。两组字段各自校验，不能混用。隐藏字段保留已有值，编辑合并回完整草稿；更改字段配置不会提交主值。嵌套展示配置不能覆盖根属性。

Time/TimeRange 的 `format` 沿用时间字符串解析、显示、输出协议；`timeFields` 只控制面板列，不改变该协议。隐藏但存在于模型中的单位保留原值。十二小时制显示 `hour` 时自动附带 AM/PM。

<demo src="../example/demos/WheelVisibleFields.zh-CN.tsx"></demo>

### AM / PM

<demo src="../example/demos/AmPmFormats.zh-CN.tsx"></demo>

## 值模型与选择规则

### 模型类型与固定文字

Date 对象和毫秒时间戳按本地时间显示。编辑后按 Enter，查看提交到模型中的格式化字符串。

<demo src="../example/demos/TimeModelFormats.zh-CN.tsx"></demo>

### 时分秒步长

十二小时显示与 5 小时步长组合时，步长从 24 小时制的零点计算，合法小时为 0 / 5 / 10 / 15 / 20，不在中午重新起算。AM 显示 12 / 05 / 10，PM 显示 03 / 08；03 PM 对应模型 15:30:00。切换规则不修改已有值，确认合法候选后才提交，取消保留原值；禁用 15 点后，03 PM 不可选，08 PM 仍对应 20 点。

<demo src="../example/demos/DynamicTimeSteps.zh-CN.tsx"></demo>

### 时间上下限

收紧下限至 10:30:40 时，字段仍显示原值 10:30:38，但面板不能确认该值。选择上界 10:31:02 并确认后才更新模型；再次编辑为秒数 00 后取消，模型仍保留秒数 02。

`min` / `max` 的类型为 `string`，默认不限制；格式固定为 24 小时制 `HH:mm` 或 `HH:mm:ss`，不受 `format` 或 `use12Hours` 影响，包含端点。`HH:mm` 的秒视为 00。范围的两个端点分别校验；`showNextDay` 不把边界变成跨午夜区间。`min > max` 时没有可提交时间。无法解析的边界按未设置处理。

动态修改边界不会改写外部模型。提交须同时满足边界、步长和禁用回调；不显示秒时按秒为 00 校验。隐藏禁用项使用 `hideDisabledOptions`。

<demo src="../example/demos/TimeBounds.zh-CN.tsx"></demo>

### 滚轮约束与动态禁用

<demo src="../example/demos/WheelLimits.zh-CN.tsx"></demo>

## 输入与状态控制

### 交互状态对比

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

<details>
<summary>配置说明与使用限制</summary>

#### 交互状态切换

适用于选择时间点。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

</details>

本组件支持 `editMode`，字段 > FormItem > Form 逐层继承；未指定时为 `popup`，点击值区域打开编辑面板。支持值：`direct / popup`。非 `direct` 编辑模式通过字段值入口打开编辑面板，并维护单份草稿；确认后才通过 `onValueChange` 提交，取消、重置或启用 `readPretty` 时丢弃草稿。

需要校验保存操作时使用 `beforeCommit`。校验失败会保留编辑状态。

日期／时间字段在直输下拉模式下沿用原确认策略；在弹层编辑层中，内部纯面板隐藏确认工具栏，由编辑层提供唯一一组确认／取消。独立 DatePicker、DateRangePicker、TimePicker、TimeRangePicker 保留原有面板 API 和确认行为，不继承 Form 的字段展示。

移动端日期字段与独立日期面板统一通过 `interactiveMode` 选择滚动日历、翻页日历、单周行或列式滚轮；`editMode` 仅表示字段编辑方式。

<demo src="../example/demos/InteractionStates.zh-CN.tsx"></demo>

### 手输与面板选择

`inputEditable` 默认为 `false`。在 `editMode="direct"` 下开启后点击输入区手输，点击时钟按钮或按 ↓ 打开滚轮面板。回车或失焦提交，Esc 撤销；格式、步长、边界和禁用规则与面板一致。无效输入或父级拒绝受控更新时回到模型值。切换为不可编辑、只读或禁用会丢弃未提交输入；输入法组合期间以及范围两端切换焦点时不提交。

继承最近的 `dir="ltr|rtl"`，方向切换不修改时间或提交草稿。小时、分钟、秒等列按阅读顺序排列；左右键沿视觉方向跨列移动焦点。滚轮保留上下键和 Home/End 的选值行为；是否即时提交仍由原有确认配置决定。弹层继承字段来源方向。

<demo src="../example/demos/TimeTextEntry.zh-CN.tsx"></demo>

### 介绍

表单时间**字段**，默认点击后底部弹出 `TimePicker`。交互对齐 Select 的 picker 模式：取消丢弃草稿，确认后才通过 `onValueChange` 提交。

时间范围请使用 [`TimeRange`](/zh-CN/components/time-range/)；纯面板请使用 [`TimePicker`](#time-picker)；时间范围面板请使用 [`TimeRangePicker`](/zh-CN/components/time-range/#time-range-picker)。

### 默认值与受控值

`defaultValue` 初始化字段/纯面板的非受控值，仅读取一次；后续选择保存在各自实例。传入 `value` 后以父级值为准。字段 `defaultOpen` 只初始化一次；受控 `open` 需父级接收 `onOpenChange(open: boolean)` 更新显隐状态。`onClear` 不携带参数。纯面板支持 `disabled`，同时禁用范围两端。

<demo src="../example/demos/TimeFieldDefaultState.zh-CN.tsx"></demo>

### 选择与提交

触发器内可用 Enter / ArrowDown 展开，空格在松开时展开，Escape 取消。Tab 从触发器离开时请求关闭但不阻止原生焦点移动；直输模式使用锚定字段的浮层，点击外部取消草稿。不监听页面全局键盘，其他输入框、组合输入和自定义按钮不触发这些快捷键。

字段的 `onFocus` / `onBlur` 回调同一次聚焦或失焦只通知一次；范围两端切换不产生额外整字段事件。只读字段仍可聚焦，但不能展开修改；禁用字段不能聚焦，已聚焦时动态禁用会释放焦点状态并通知失焦。

字段和纯面板提交时按当前格式、步长及禁用规则重新校验；手动输入也遵守相同规则。规则变化不会自动改写已提交值。范围始终保留端点顺序，结束早于开始时仅在开启 `showNextDay` 后允许提交，否则底部红字提示并禁用确认。清空仍提交 `undefined`，不受候选时间限制，但遵守只读/禁用状态。

`onSelect(value, date)` 表示用户选择草稿，`onChange(value, date)` 表示提交。未配置 `emptyValue` 时，单值和范围字段清除返回 `undefined`，对应 `Date` 参数也为 `undefined`；显式配置时保留允许的清空输出，`onClear` 不带参数。`Date` 参数是本地时间表示（不自动进行次日日期运算）。字段默认确认后提交；`disableConfirm` 开启后仅有效选择立即提交并请求关闭，范围不自动排序。受控 `open` 仍需父级接受更新。独立纯面板同样默认确认后提交；开启 `disableConfirm` 后有效选择立即提交，但不会关闭面板。

<demo src="../example/demos/SelectionEvents.zh-CN.tsx"></demo>

父级直接替换模型会重置草稿，但不会触发 `onSelect` 或 `onChange`。示例提供“从外部替换模型”按钮，可与用户选择、确认提交分别观察。

### 多个独立字段

示例分别展示单时间与范围的模型值。取消只丢弃当前字段的草稿，清除只影响当前字段；各字段不共享模型或草稿。

<demo src="../example/demos/IndependentTimeFields.zh-CN.tsx"></demo>

`format` 用于字符串模型的解析、显示和提交格式。默认 `HH:mm:ss`；仅开启 `use12Hours` 时默认 `hh:mm:ss a`。仅保存时分使用 `HH:mm`；面板隐藏秒使用 `timeFields={['hour', 'minute']}`，大写 AM/PM 使用 `hh:mm A`，固定文字使用 `[时间] HH:mm` 或 `[Time] HH:mm`。模型支持格式化字符串、按本地时间读取的 `Date` 和毫秒时间戳；输出始终为格式化字符串（范围为数组）。非法输入不自动纠正或回写。`min` / `max` 仍使用 24 小时 `HH:mm[:ss]` 字符串，禁用回调始终接收真实的 0–23 小时。

### 搭配 FormItem

<demo src="../example/demos/WithFormItem.zh-CN.tsx"></demo>

禁用 API 为 `disabledHours`、`disabledMinutes`、`disabledSeconds`。面板遵守包含边界的同日 `min` / `max`；跨日范围使用 `showNextDay`。不显示秒时按秒为 0 判断。打开字段时草稿对齐到最近合法候选，不自动写回外部值；确认前再次校验。无候选时不可确认，运行中修改限制后非法草稿不会提交。

### 复制与编辑

通过 `openTriggerTarget` 独立控制打开区域；`icon` 模式下点击、聚焦和输入不会自动展开。`inputEditable` 仍负责是否可编辑。右侧按钮、显式键盘展开和受控 `open` 可打开面板。

<demo src="../example/demos/OpenTriggerTarget.zh-CN.tsx"></demo>

### 介绍

表单字段请使用 [`Time`](/zh-CN/components/time/)；时间范围字段请使用 [`TimeRange`](/zh-CN/components/time-range/)；时间范围面板请使用 [`TimeRangePicker`](/zh-CN/components/time-range/#time-range-picker)。

## TimePicker {#time-picker}

### 基本使用

<demo src="../example/demos/PickerBasic.zh-CN.tsx"></demo>

### 纯面板确认与禁用选项

纯面板默认确认后提交：选择时仅触发 `onSelect`，确认后才更新模型并触发 `onChange`；`disableConfirm` 开启后有效选择立即提交。`hideDisabledOptions` 默认 `false`，开启后隐藏禁用项。字段和日期组件内部显式跳过子面板确认，由外层负责提交。外部模型替换会重置草稿，不主动派发事件。

在未确认的草稿中启用只读、隐藏禁用小时或切换立即提交，不会提交旧草稿；解除只读也不提交，下一次有效选择才提交。切换移动端滚轮展示会保留草稿，不改变父级模型。

<demo src="../example/demos/TimePanelDemo.zh-CN.tsx"></demo>

独立面板直接管理自己的草稿与提交状态。外部替换模型会重置草稿，不触发选择或变更事件；只读、禁用均阻止选择和确认。滚轮展示层不另建一份草稿。

### 只读

<demo src="../example/demos/PickerReadonly.zh-CN.tsx"></demo>

### 24小时格式

使用 `format="HH:mm"` 选择时和分。

<demo src="../example/demos/PickerHour24.zh-CN.tsx"></demo>

### 显示秒

使用 `format="HH:mm:ss"` 显示秒。

<demo src="../example/demos/PickerSeconds.zh-CN.tsx"></demo>

### 时间限制

通过 `min`、`max` 与三个禁用回调共同控制可选时间。

<demo src="../example/demos/PickerLimit.zh-CN.tsx"></demo>

### 操作栏

<demo src="../example/demos/PickerActions.zh-CN.tsx"></demo>

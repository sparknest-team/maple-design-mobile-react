## 基础示例

### 基本使用

点击任一输入打开同屏双组滚轮。编辑只改草稿，确认后才提交。起止输入之间的焦点移动不触发整个字段的 blur。

<demo src="../example/demos/TimeRangeExample.zh-CN.tsx"></demo>

### 范围分组

`endpoint` 每次编辑选中的一端。`part` 将起止时间列并排显示。

面板样式变量见 [`TimeRangePicker`](#time-range-picker)。

范围值始终保持 `[开始, 结束]`，LTR/RTL 切换只调整布局，不交换端点或修改跨日语义。时间列与起止面板按阅读顺序排列，左右键沿视觉方向移动焦点，可跨起止时间列；上下键保留滚轮选值语义。草稿与确认行为沿用原有配置，弹层继承字段来源方向。

<demo src="../example/demos/RangeGrouping.zh-CN.tsx"></demo>

## 外观与展示

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

### 字段外壳与配置边界

`hint` 控制浮动提示（默认为 `false`），有 Form 外置标签时不启用。`status` 未设置时继承 Form，显式 `'default'` 覆盖错误态。TimeRange 的 `separator` 默认 ` ~ `，允许空字符串。字段默认均为 `outline`；可显式指定 `filled` 或 `standard`。

字段顶层负责值、默认值、展开、格式、步长、边界、禁用规则和只读/禁用状态。请直接在字段上设置这些属性，不放进 `timeRangePickerProps`。嵌套配置只允许对应面板的展示属性；不能通过模型/确认/选择事件替换字段流程。类型会拒绝此类配置，运行时也过滤，且不会把嵌套规则作为顶层未设置时的回退。

`pickerProps` 可配置 `optionHeight`/`optionCount` 等外观，不可替换 `columns`、`fieldNames`、选中值、`toolbar` 或展开状态。`popupProps` 可设置定位、外观和生命周期回调，但不能设置 `open`/`defaultOpen` 或覆盖展开更新事件；顶层 `popupContainer`（包括 `false`）优先。纯时间面板内部的嵌套配置遵循相同规则。

<demo src="../example/demos/FieldAppearance.zh-CN.tsx"></demo>

字段交互由单份实例控制器编排：`onSelect` 暂存草稿，确认时按当前规则校验后提交并通知 Form。清除通过相同提交路径写入 `undefined`，再通知 `onClear`；只读、禁用或未开启 `clearable` 时不能清除。只读仍可聚焦，`onFocus`/`onBlur` 去重；受控关闭请求尚未被接受时，不会重复提交。

面板主体统一管理草稿和确认，展示内容只渲染这一份状态。重复确认相同值会触发 `onConfirm`，不会重复触发 `onChange`。

### 范围格式与十二小时制

比较范围的分钟、秒与十二小时制显示，操作起止端点观察格式；跨日判断和值格式独立展示。

属性表的继承、按格式或有效步长说明是有效缺省，原始 Props 可为 `undefined`。`format` 未设置时为 `HH:mm:ss`，`use12Hours={true}` 时为 `hh:mm:ss a`。时间边界使用 24 小时钟点，不使用日期族的 `valueFormat` 或时区协议。

<demo src="../example/demos/RangeClockFormats.zh-CN.tsx"></demo>

### 滚轮可见字段

起止两端共用 `timeFields`。例如只显示时、分时，已有值中的秒会保留；要让输出也只到分钟，设置 `format="HH:mm"`。

<demo src="../example/demos/VisibleRangeWheels.zh-CN.tsx"></demo>

### 自定义分隔符

<demo src="../example/demos/Separator.zh-CN.tsx"></demo>

### 次日标记

当结束时间早于开始时间时，开启 `showNextDay` 会按次日处理并显示「次日」，保持起止顺序。未开启时保留草稿，在底部显示红色提示并禁用确认。“此刻”只更新当前操作的一端，不交换起止。独立面板、内嵌和弹层行为一致。

<demo src="../example/demos/OvernightRange.zh-CN.tsx"></demo>

此示例开启文本编辑并显示模型，保留 22:00→次日 06:00 的端点顺序；清除为 `undefined`，可通过重置按钮恢复。`showNextDay` 表示时间顺序与标签，不将模型自动转换为下一日日期。

## 值模型与选择规则

### 模型类型与固定文字

<demo src="../example/demos/TimeRangeModelFormats.zh-CN.tsx"></demo>

### 时分秒步长

<demo src="../example/demos/RangeWheelSteps.zh-CN.tsx"></demo>

可切换十二小时面板，分钟/秒步长保持不变；显式 `HH:mm:ss` 仍决定模型格式，AM/PM 选择转换为对应的 24 小时值。

`format` 用于字符串模型的解析、显示和提交格式。默认 `HH:mm:ss`；仅开启 `use12Hours` 时默认 `hh:mm:ss a`。仅保存时分使用 `HH:mm`；面板隐藏秒使用 `timeFields={['hour', 'minute']}`，大写 AM/PM 使用 `hh:mm A`，固定文字使用 `[Time] HH:mm`。模型支持格式化字符串、按本地时间读取的 Date 和毫秒时间戳；输出始终为格式化字符串（范围为数组）。非法输入不自动纠正或回写。`min`/`max` 仍使用 24 小时 `HH:mm[:ss]` 字符串，禁用回调始终接收真实的 0–23 小时。

### 时间上下限

`min` / `max` 的类型为 `string`，默认不限制；格式固定为 24 小时制 `HH:mm` 或 `HH:mm:ss`，不受 `format` 或 `use12Hours` 影响，包含端点。`HH:mm` 的秒视为 `00`。范围的两个端点分别校验；`showNextDay` 不把边界变成跨午夜区间。`min > max` 时没有可提交时间。无法解析的边界按未设置处理。

动态修改边界不会改写外部模型。提交须同时满足边界、步长和禁用回调；不显示秒时按秒为 `00` 校验。隐藏禁用项使用 `hideDisabledOptions`。

<demo src="../example/demos/TimeBounds.zh-CN.tsx"></demo>

### 滚轮约束与动态禁用

<demo src="../example/demos/DependentRangeChoices.zh-CN.tsx"></demo>

## 内容与展示

### 搭配 FormItem

<demo src="../example/demos/WithFormItem.zh-CN.tsx"></demo>

禁用 API 为 `disabledHours`、`disabledMinutes`、`disabledSeconds`。两种面板均遵守包含边界的同日 `min`/`max`；跨日范围使用 `showNextDay`。不显示秒时按秒为 0 判断。打开字段时草稿对齐到最近合法候选，不自动写回外部值；确认前再次校验。无候选时不可确认，运行中修改限制后非法草稿不会提交。

## 输入与状态控制

### 交互状态对比

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

本组件支持 `editMode`，字段 > FormItem > Form 逐层继承；未指定时为 `popup`，点击值区域打开编辑面板。支持值：`direct / popup`。非 `direct` 编辑模式通过字段值入口打开编辑面板，并维护单份草稿；确认后才更新模型值，取消、重置或启用 `readPretty` 时丢弃草稿。

需要校验保存操作时使用 `beforeCommit`。校验失败会保留编辑状态。

日期／时间字段在 `direct` 下沿用原确认策略；在 `popup` 中，内部纯面板隐藏确认工具栏，由编辑层提供唯一一组确认／取消。独立 `DatePicker`、`DateRangePicker`、`TimePicker`、`TimeRangePicker` 保留原有面板 API 和确认行为，不继承 Form 的字段展示。

<demo src="../example/demos/InteractionStates.zh-CN.tsx"></demo>

### 手输与面板选择

`inputEditable` 默认为 `false`。开启后点击输入区手输，点击时钟按钮或按 ↓ 打开 picker 面板。回车或失焦提交，Esc 撤销；格式、步长、边界和禁用规则与面板一致。无效输入或父级拒绝受控更新时回到模型值。切换为不可编辑、只读或禁用会丢弃未提交输入；输入法组合期间以及范围两端切换焦点时不提交。

<demo src="../example/demos/TimeRangeTextEntry.zh-CN.tsx"></demo>

### 介绍

表单时间范围**字段**，点击后底部弹出选择面板。交互与 `Time` 一致：取消丢弃草稿，确认后才写回受控值。

弹层内使用 [`TimeRangePicker`](#time-range-picker) 作为选择面板。顶部显示开始和结束时间。单组滚轮可点标题切换起止端；双组滚轮的标题只展示时间，操作对应滚轮即可选择「此刻」的作用端。

- 默认使用列滚轮面板（时 / 分 / 秒）

### 默认值与受控值

`defaultValue` 初始化字段/纯面板的非受控值，仅读取一次；后续选择保存在各自实例。传入 `value` 后以父级值为准。字段 `defaultOpen` 只初始化一次；受控 `open` 需父级接收 `onOpenChange(open: boolean)` 通知显隐请求。`onClear` 不携带参数。纯面板支持 `disabled`，同时禁用范围两端。

<demo src="../example/demos/TimeRangeDefaultState.zh-CN.tsx"></demo>

示例可分别拒绝值更新与展开更新：拒绝时保留父级模型/显隐，提案单独显示；重新打开从父级模型恢复。关闭请求不代表父级已接受。

父级拒绝关闭、面板保持展开时，没有新选择的重复确认不会重复提交；再次选择新时间会开启新事务，可重新确认提交。

### 选择与提交

字段的 `onFocus` / `onBlur` 事件同一次聚焦或失焦只通知一次；范围两端切换不产生额外整字段事件。只读字段仍可聚焦，但不能展开修改；禁用字段不能聚焦，已聚焦时动态禁用会释放焦点状态并通知失焦。

字段和纯面板提交时按当前格式、步长及禁用规则重新校验；手动输入也遵守相同规则。规则变化不会自动改写已提交值。范围始终保留起止顺序；结束早于开始时仅在开启 `showNextDay` 后允许提交，否则底部红字提示并禁用确认。清空仍提交 `undefined`，不受候选时间限制，但遵守只读/禁用状态。

`onSelect(value, dates)` 表示用户选择草稿，`onChange(value, dates)` 表示提交。未配置 `emptyValue` 时，单值和范围字段清除返回 `undefined`，对应 Date 参数也为 `undefined`；显式配置时保留允许的清空输出，`onClear` 不带参数。Date 参数是本地时间表示（不自动进行次日日期运算）。字段默认确认后提交；`disableConfirm` 开启后仅有效选择立即提交并请求关闭，不允许次日时的逆序草稿仍不能提交。受控 `open` 仍需父级接受更新。独立纯面板同样默认确认后提交；开启 `disableConfirm` 后有效选择立即提交，但不会关闭面板。

<demo src="../example/demos/SelectionEvents.zh-CN.tsx"></demo>

父级直接替换模型会重置草稿，但不会触发 `onSelect` 或 `onChange`。示例提供“从外部替换模型”按钮，可与用户选择、确认提交分别观察。

### 复制与编辑

通过 `openTriggerTarget` 独立控制打开区域；`icon` 模式下点击、聚焦和输入不会自动展开。`inputEditable` 仍负责是否可编辑。右侧按钮、显式键盘展开和受控 `open` 可打开面板。

<demo src="../example/demos/OpenTriggerTarget.zh-CN.tsx"></demo>

## TimeRangePicker {#time-range-picker}

### 纯面板确认与禁用选项

纯面板默认确认后提交：选择时仅发 `onSelect`，确认后才更新模型并发 `onChange`；`disableConfirm` 开启后有效选择立即提交。`hideDisabledOptions` 默认 `false`，开启后隐藏禁用项。字段和日期组件内部显式跳过子面板确认，由外层负责提交。外部模型替换会重置草稿，不主动派发事件。

滚轮上方按实际格式显示时、分、秒列名，并与两组滚轮对齐；十二小时制额外显示 AM/PM。双组滚轮上方的小圆点标出当前编辑端。左组编辑开始时间，右组编辑结束时间，跨日时在右组滚轮下方显示“次日”。

范围面板默认提供“此刻”，初次打开编辑开始时间；操作右侧滚轮后改为编辑结束时间。点击只修改当前端的草稿，另一端保留；即使开启 `disableConfirm`，点击此刻及后续调整仍需确认，取消则丢弃草稿。遵守格式、步长和禁用规则，次日提示与起止校验实时更新。字段、独立面板及弹层行为一致，均可用顶层 `showNowButton={false}` 隐藏。自定义 `renderActions` 可使用 `selectNow()` 和 `nowDisabled`。

<demo src="../example/demos/TimeRangePanelDemo.zh-CN.tsx"></demo>

切换只读、隐藏禁用项或开启 `disableConfirm` 不会自动提交此前的草稿；解除只读也不会自动回写。开启立即提交后，下一次合法用户选择才触发提交。只读期间保留当前草稿，禁用项隐藏仅改变候选展示，不代表清空模型。

滚轮之间切换时保留起止草稿和当前编辑端，不隐式确认；切换后的展示仍遵守只读。外部替换模型会同步到两种展示，不能保留替换前的旧草稿。

独立面板直接管理自己的草稿与提交状态。外部替换模型会重置草稿，不触发选择或变更事件；只读、禁用均阻止选择和确认。

### 列滚轮含秒

<demo src="../example/demos/TimeRangeSeconds.zh-CN.tsx"></demo>

使用 `TimeRange` 时也可通过静态成员 `TimeRange.Picker` 访问 `TimeRangePicker`。

### 介绍

时间范围选择**面板**，可单独嵌入页面使用。顶部显示开始和结束时间。单组滚轮可点标题切换起止端；双组滚轮的标题只展示时间，操作对应滚轮即可选择「此刻」的作用端。

- 默认使用列滚轮面板（时 / 分 / 秒）

表单字段请使用 [`TimeRange`](/zh-CN/components/time-range/)；单时间面板请使用 [`TimePicker`](/zh-CN/components/time/#time-picker)。

### 基本使用

```tsx
import { useState } from 'react'

export default function App() {
  const [range, setRange] = useState(['09:00', '18:00'])

  return <MpTimeRangePicker format="HH:mm" value={range} onValueChange={setRange} />
}
```

### 24小时格式与秒

```tsx
import { useState } from 'react'

export default function App() {
  const [range, setRange] = useState(['09:00:00', '18:00:00'])

  return <MpTimeRangePicker format="HH:mm:ss" value={range} onValueChange={setRange} />
}
```

### 只读

```tsx
import { useState } from 'react'

export default function App() {
  const [range, setRange] = useState(['09:00', '18:00'])

  return <MpTimeRangePicker format="HH:mm" value={range} onValueChange={setRange} readOnly />
}
```

### 次日标记

```tsx
import { useState } from 'react'

export default function App() {
  const [range, setRange] = useState(['22:00', '06:00'])

  return <MpTimeRangePicker format="HH:mm" value={range} onValueChange={setRange} showNextDay />
}
```

开启 `showNextDay` 后，结束早于开始时按次日处理并显示「次日」。关闭时在底部红字提示并禁用确认。选择和确认均不交换起止；“此刻”只更新当前端。

### 操作栏

```tsx
import { useState } from 'react'

export default function App() {
  const [range, setRange] = useState(['09:00', '18:00'])

  return (
    <MpTimeRangePicker
      format="HH:mm"
      value={range}
      onValueChange={setRange}
      renderActions={({ confirm, canConfirm }) => (
        <MpButton status="primary" variant="text" disabled={!canConfirm} onClick={confirm}>
          确认
        </MpButton>
      )}
    />
  )
}
```

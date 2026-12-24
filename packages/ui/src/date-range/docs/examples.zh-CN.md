选择开始和结束日期。

## 基础示例

### 日期范围

<demo src="../example/demos/DateRangeBasicUsage.zh-CN.tsx"></demo>

### 日期时间范围

只显示时、分时，设置 `timeFields={["hour", "minute"]}`。要让输入框和保存的字符串也只显示到分钟，同时设置 `format` 和 `valueFormat`。

<demo src="../example/demos/DateRangeDateTimeField.zh-CN.tsx"></demo>

### 使用格式化的值

`format` 决定显示，`valueFormat` 决定提交值。下面直接得到 `"2026-09-10"`、`"2026-09"` 或 `["09-10", "10-10"]`，无需将 Date 再转换。日期范围使用数组。`MM-DD` 没有年份，解析时使用当前年，不能表示跨年先后或某个明确年份的 2 月 29 日；有跨年、时区或闰年要求时保留 `YYYY-MM-DD`，在业务提交时单独映射月日。默认交互模式为 `scroll`，未指定 `timeZone` 使用浏览器本地时区。

用 `valueFormat` 选择保存格式。年份、月份、日期分别默认保存为 `YYYY`、`YYYY-MM`、`YYYY-MM-DD`。

<demo src="../example/demos/DateRangeStringModels.zh-CN.tsx"></demo>

### 月份范围

<demo src="../example/demos/DateRangeMonth.zh-CN.tsx"></demo>

### 年份范围

<demo src="../example/demos/DateRangeYear.zh-CN.tsx"></demo>

### 季度范围

默认使用并排滚轮同时选择起止年份与季度；设置 `rangeGrouping="endpoint"` 可切换为单组滚轮按起止端编辑。

<demo src="../example/demos/QuarterRange.zh-CN.tsx"></demo>

### 周范围

<demo src="../example/demos/DateRangeWeek.zh-CN.tsx"></demo>

## 范围分组与规则

### 日期时间范围分组

`part` 模式下，底部按钮显示开始和结束时间。`endpoint` 模式下，点击顶部日期切换起止端，底部按钮随之显示该端的时间。点击时间可打开滚轮。按钮随即显示起止日期或当前端的日期，点击即可返回日历。

<demo src="../example/demos/DateRangeExample.zh-CN.tsx"></demo>

### 范围分组

默认值为 `part`。日历视图在 `endpoint` 模式下显示起止切换栏，双组时间滚轮上方展示起止时间，操作滚轮可选择当前端。

起止相隔较远，或经常只改一端时，适合用 `endpoint`。例如给年度合同续期，点「结束」即可修改到期日，保留原生效日。选择周末这样的短区间，用默认的 `part` 依次点两天即可。

`endpoint` 每次编辑选中的一端。`part` 在同一日历依次选择起止日期。带时间时，点底部时钟可编辑两端的时间。

默认按日期和时间分组时，反向选择日期只交换日期，各端保留自己的时刻；同一天选反时刻会交换时刻。按起止端编辑时，结束早于开始会禁用确认，修正后即可提交。

<demo src="../example/demos/DateRangeGrouping.zh-CN.tsx"></demo>

### 边界和端点禁用

移动端可单独调整结束端；确认后才回写范围模型，取消会丢弃草稿。示例仅允许九月，且结束端不能选周日。

分别选择起点和终点可检查范围限制。

调整 `min` 或 `max` 会立即改变可选范围，已选日期由绑定值决定。

<demo src="../example/demos/DateRangeLimits.zh-CN.tsx"></demo>

## 外观与日期展示

### 外观组合

适用于预订或查询的起止日期。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

<demo src="../example/demos/DateRangeAppearanceComparison.zh-CN.tsx"></demo>

### 自定义分隔符

<demo src="../example/demos/DateRangeSeparator.zh-CN.tsx"></demo>

### 介绍

日期范围选择**面板**，可单独嵌入页面使用。

在 `endpoint` 模式下，顶部摘要左右展示起点和终点，使用统一浅色容器和选中色区分，不显示起止提示文字和箭头。点击摘要切换当前编辑端点并高亮，已有日期会定位到对应月份；未选端点保留当前视口。

- 默认日历视图（`scroll` / `page` / `line`）：`endpoint` 模式下日历只高亮当前端点，不显示范围连线；启用 `showTime` 后底部附带时间滚轮区。
- `interactiveMode="picker"`：显示当前端点的日期列，年/月/日分别使用 1/2/3 列。
- 启用时间后，右下角的时钟按钮打开当前端点的详细时/分/秒滚轮，图标变为日历后可切回日期。
- 详细时间不含秒时 2 列，含秒时 3 列，列名保持统一。切换端点保留当前视图和另一端的值，切换视图不会自动取整时间或提交值。
- 纯日期范围不显示快捷时间和视图切换按钮。

表单字段：[`DateRange`](/zh-CN/components/date-range/)。单日期面板：[`DatePicker`](/zh-CN/components/date/#date-picker)。

## 值模型与输入

### 手输与面板选择

手动输入按 `format` 解析，按 `valueFormat` 保存。函数形式的 `format` 只负责展示。

<demo src="../example/demos/DateRangeTextEntry.zh-CN.tsx"></demo>

独立 `DateRangePicker` 开启 `showTime` 后，点闪电按钮可展开「最近 7 天」等快捷范围。选择预设会暂存起止两端，确认后提交。传入 `shortcuts` 会替换内置预设。起止模式下，日历右侧的半小时时间列表只修改当前端点的时刻。

“此刻”仅选择草稿，默认仍需确认，设置 `showNowButton={false}` 可隐藏。

## 内容与展示

### 跨月、夏令时与端点锁定

<demo src="../example/demos/DateRangeZonedField.zh-CN.tsx"></demo>

### 基本使用

在 `endpoint` 模式下，面板顶部保留开始／结束日期摘要，可点击摘要切换编辑端点；下方摘要显示当前编辑端点的日期和时间。每次打开面板默认编辑开始端并定位到摘要中的开始日期；开始端锁定而结束端可编辑时自动选择结束端。超出日期边界时定位到边界，显式受控 `pickerValue` 仍由调用方管理。起止输入之间的焦点移动不触发整个字段的 blur。

`endpoint` 模式下顶部起止摘要保持可见，当前端点高亮，锁定端禁用。右下角的时钟按钮切换到详细时间 Picker，日历按钮切回日期面板；切换不提交，取消恢复已提交值。空表单未选择时显示“选择开始 / 选择结束”；只选一端保留草稿，两端完整且顺序合法后才可确认。

### 交互模式

字段与独立面板统一通过 `interactiveMode="scroll | page | line | picker"` 切换三种日历视图与列式滚轮，下例可切换并开启日期时间范围。`editMode` 用于选择字段容器。日历模式未选择的起止摘要显示“选择开始 / 选择结束”；确认要求两端完整且合法。

<demo src="../example/demos/DateRangeCalendarMode.zh-CN.tsx"></demo>

Picker 滚轮打开时会为缺失的端点建立候选草稿，摘要同步显示候选日期，不需要先滚动才能确认。空范围的起止默认取同一合法日期／时刻；只缺一端时优先沿用另一端，并遵守 `min`/`max`、禁用和端点锁定规则。没有合法候选时保持空值并禁用确认。初始化不会触发 `onSelect`、`onChange` 或写回受控 `value`，确认才保存，取消丢弃候选。切换回日历保留当前草稿。

字段的 `editMode` 控制 `direct` / `popup` 等展示容器；字段与独立 `DateRangePicker` 均通过 `interactiveMode` 控制面板交互形态。

### 选择类型

<demo src="../example/demos/DateRangeTypes.zh-CN.tsx"></demo>

### 搭配 FormItem

<demo src="../example/demos/DateRangeWithFormItem.zh-CN.tsx"></demo>

## 交互与字段配置

### 交互状态对比

在同一实例上切换只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

适用于预订或查询的起止日期。调整只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

<demo src="../example/demos/DateRangeInteractionStates.zh-CN.tsx"></demo>

### 受控关闭被拒绝

父级拒绝关闭时，面板会保留展开；同一选择重复确认不会再次提交或请求关闭，修改日期后则可以开启新的确认事务。打开后可点击面板顶部摘要切换编辑端点；等值的受控数组重新渲染不会清掉草稿。

弹窗中先修改草稿，确认后更新 `value`，取消会保留原值。可用 `beforeCommit` 校验本次保存。

<demo src="../example/demos/RejectedClose.zh-CN.tsx"></demo>

### 字段视口与快捷项事件

字段和独立 Picker 都可直接传入非空 `shortcuts`。点击操作区的闪电按钮展开快捷范围，选择后点击确认提交。

在字段上监听 `onPickerValueUpdate` 并回写 `pickerValue`，即可控制日历显示的月份。翻页只更新视口。

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| `onPickerValueUpdate` | 请求日历视口更新 | `value: DateSelection` |
| `onPickerValueChange` | 视口请求及展示通知 | `value, date(s), formatted text(s)` |
| `onSelectShortcut` | 接受的原快捷项对象 | `shortcut: DateShortcut` |

点击日历箭头即可翻月。选择快捷项后，点击确定提交。

修改每周起始日会重新排列日历，保留当前选中值。

<demo src="../example/demos/DateRangeFieldTools.zh-CN.tsx"></demo>

### 范围面板的交互规则

移动端日历保留单月视图，翻月不修改选中范围；可从一个月选择起点，翻到另一个月选择终点。只有一个端点或起止倒置的草稿不能确认；完整且顺序合法后才可确认。取消恢复先前已提交值，锁定端点不能被改写。

### 字段与嵌入式面板

字段负责输入与浮层，纯面板直接嵌入页面。`dayStartOfWeek` 统一为数字 0～6，0 为周日；范围日历也支持动态更新。嵌套 Options 只配置展示，不覆盖顶层值、格式、边界或禁用规则。

本例通过 `renderActions` 调用 `confirm`，并把 `disabled` 绑定到提交按钮。选择草稿不更新“已提交”，确认后才写回；动态收紧边界不会清除已有模型，但不合法草稿不能提交，重新选择合法起止日期后可再次提交。

“禁用20日结束”动态改变 `disabledDate` 回调：先选10~20草稿，再启用禁用，提交不可用且已提交值不变；解除禁用只恢复确认资格，不自动提交。禁用只作用于结束端，不应误禁起点20日。

日期标题、星期和操作按钮跟随当前实例的语言配置。需要为一部分页面切换语言时，用 `LocaleProvider` 包住这部分组件。

<demo src="../example/demos/DateRangeEntryBoundary.zh-CN.tsx"></demo>

### 快捷选项与日历视口

`DateRangePicker` 同样支持 `shortcuts`、`previewShortcut`、`pickerValue` / `defaultPickerValue`。范围视口包含两个日期，锁定端点不能被快捷项改变；预览不提交。事件为 `onPickerValueUpdate`、`onPickerValueChange(value, dates, texts)`、`onSelectShortcut(shortcut)`。详见 [Date 日期](/zh-CN/components/date/) 的快捷选项示例；`DateRange` 字段直接接收这些属性并触发相应回调。

### 当前端点选择

`showCurrent` 仅控制高亮。范围默认提供“此刻”，通过顶层 `showNowButton` 控制，只修改当前编辑端点；起止倒置时显示红色提示并禁用确认，违反日期／时间禁用规则时禁用“此刻”。详见 `Date` 的当前日期与范围策略示例。

高亮统一由顶层 `showCurrent` 控制，嵌套 `datePickerProps` 不接受 `showCurrent` / `showNowButton`，避免无效或相互覆盖的设置。

### 透传配置边界与优先级

建议使用 `DateRangePopupOptions` 声明 `popupProps`，边界与 `DatePopupOptions` 一致。仅用于 inline 锚定弹层；范围值、规则、`open` / `defaultOpen`、禁用及通知归 `DateRange` 管理。`popupContainer` 顶层优先、嵌套回退，`popupClass` 合并内部类；`trigger`、`closeOnClickReference`、`preventFocus`、`popupOffset` 由展示层固定，同时固定 `unmountOnClose=true`。附加平移使用 `popupTranslate`。

建议使用本页列出的专用配置类型；展开状态、模型和事件由组件管理，不能通过嵌套配置接管。

```ts
import type { DateRangePopupOptions } from '@maple-design/ui-react/date-range'
```

<demo src="../example/demos/PopupPlacement.zh-CN.tsx"></demo>

### 复制与编辑

通过 `openTriggerTarget` 独立控制打开区域；`icon` 模式下点击、聚焦和输入不会自动展开。`inputEditable` 仍负责是否可编辑。右侧按钮、显式键盘展开和受控 `open` 可打开面板。

<demo src="../example/demos/OpenTriggerTarget.zh-CN.tsx"></demo>

### 编辑草稿中的清空

点击清空先改变草稿，确认后才提交 `emptyValue`；取消后恢复原范围。

<demo src="../example/demos/DateRangeReferenceClear.zh-CN.tsx"></demo>

## DateRangePicker {#date-range-picker}

### 基本使用

需要在页面内常驻日历时，直接使用独立面板。

<demo src="../example/demos/DateRangePickerBasic.zh-CN.tsx"></demo>

### 端点锁定

双锁不拦截父级主动更新模型，但日期与确认保持禁用；外部更新后解锁起点，只恢复起点编辑，不自动提交。此时选择 16 并确认保留新终点 22，不恢复旧终点 15。

点击“外部改为18~22”直接更新父模型：未确认的旧草稿随之同步，锁定端以新模型为基准；外部更新不增加选择或确认次数。之后选择 24 并确认，只提交 18~24，不恢复旧起点。

先编辑草稿再锁定该端，不代表授权草稿覆盖已提交端点：只要锁定端草稿与模型不同，确认保持不可用。解除锁定保留草稿并恢复确认，但本身不提交，仍需显式确认。

锁定端点始终保持原值。修改另一端导致起止倒置时，保留草稿并提示错误，禁止确认；修正后可正常确认。

本例显式设置 `disableConfirm={false}`。仅一端锁定时，单次日期选择只编辑未锁端，不重新开始两次点击选范围；双锁时日期候选同步禁用语义，确认不可用。解除锁定恢复编辑，本身不提交。

使用 `disabled={[起点锁定, 终点锁定]}` 保留已提交端点，只修改另一端草稿；确认后才回写模型。切换锁定本身不提交，两端都锁定时不能选择。此独立面板不提供弹层取消链。

<demo src="../example/demos/DateRangePickerEndpointLock.zh-CN.tsx"></demo>

### 独立面板窄屏与组合布局

范围值始终保持 `[开始, 结束]`，切换阅读方向不会交换端点或提交草稿。日历范围连接线与边界圆角跟随阅读方向；分页网格的左右键按视觉方向移动焦点，上下键保持日期行序。端点编辑和连续范围高亮是不同展示路径。弹层继承字段来源方向。

面板随容器宽度收缩；可通过闪电按钮选择快捷项，也可切换时间形式，检查导航、时间与确认操作。

<demo src="../../date/example/demos/ResponsiveDatePanels.zh-CN.tsx"></demo>

`direct` 日期字段默认使用 `scroll` 滚动日历面板，也可通过 `interactiveMode` 切换 `page`、`line` 或 `picker` 滚轮；单日期与范围日历的基准宽度均为 265px。字段与独立日期面板统一通过 `interactiveMode` 切换日历视图与滚轮。

独立 `DatePicker` / `DateRangePicker` 与 inline 共用面板尺寸：单个日历基准宽度为 265px，带时间时宽屏左右布局、窄屏换行。独立面板保留自身的确认按钮和 `renderActions`，不继承 `Form` 的 presentation。

`readPretty` 为独立布尔属性，与 `readOnly`、`disabled` 同级；字段 > `FormItem` > `Form` 继承，显式 `false` 覆盖父级。默认 `false`。纯阅读不显示编辑器。

日期范围与日期时间范围的“此刻”仅更新当前端的草稿，不交换起止值。即使开启 `disableConfirm`，点击此刻后继续调整也仍需确认；取消会丢弃草稿。独立面板、inline 和弹层行为一致，起止倒置时显示红字提示并禁用确认。

### 只读

<demo src="../example/demos/DateRangePickerReadOnly.zh-CN.tsx"></demo>

### 交互模式

独立面板通过 `interactiveMode="scroll | page | line | picker"` 切换日历视图与滚轮，下例还可开启日期时间范围。切换交互模式保留当前选择；日期与日期时间各自保留选择。

<demo src="../example/demos/DateRangePickerCalendar.zh-CN.tsx"></demo>

### 日期时间范围

设置 `rangeGrouping="endpoint"` 可在面板顶部切换起止。切换到「按日期和时间」后，在同一张日历先点开始日期，再点结束日期；切换到时间页可分别调整两端的时间。

<demo src="../example/demos/DateRangePickerDateTime.zh-CN.tsx"></demo>

### 年 / 月范围

<demo src="../example/demos/DateRangePickerType.zh-CN.tsx"></demo>

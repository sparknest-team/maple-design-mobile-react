选择日期，或开启 `showTime` 同时选择时刻。

## 基础示例

### 日期

<demo src="../example/demos/DateExample.zh-CN.tsx"></demo>

### 日期时间

只显示时、分时，设置 `timeFields={["hour", "minute"]}`。要让输入框和保存的字符串也只显示到分钟，同时设置 `format` 和 `valueFormat`。

<demo src="../example/demos/DateTimeField.zh-CN.tsx"></demo>

### 使用格式化的值

用 `valueFormat` 选择保存格式。年份、月份、日期分别默认保存为 `YYYY`、`YYYY-MM`、`YYYY-MM-DD`。

<demo src="../example/demos/DateModelFormats.zh-CN.tsx"></demo>

### 月份

<demo src="../example/demos/DateMonth.zh-CN.tsx"></demo>

### 年份

<demo src="../example/demos/DateYear.zh-CN.tsx"></demo>

### 季度

<demo src="../example/demos/DateQuarter.zh-CN.tsx"></demo>

### 周

<demo src="../example/demos/DateWeek.zh-CN.tsx"></demo>

## 外观与日期展示

### 外观组合

适用于选择单个日期。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

<demo src="../example/demos/DateAppearanceComparison.zh-CN.tsx"></demo>

### 表单控件尺寸对照

切换五档 `size` 和三种字段变体，比较 Input、Button、Select、日期时间及其他单行表单控件的高度。Button 在这里固定使用 `outline`。DatePicker/TimePicker 是面板，此处使用带输入框的 Date/Time 字段。示例同时展示有值、可清空、标签删除与长标签多选；Select/Cascader 设置 `tagNowrap` 时保持同档高度，长标签文字省略、删除图标保留；标签行可横向滚动，清空按钮和箭头固定在外侧。被省略的标签正文支持悬停、键盘聚焦或点按查看完整文字，点外部或按 Esc 关闭，不改变选中值。可清空后恢复选中值重复比较。多行文本和允许换行的多选内容按内容撑高。

<demo src="../../field-decorator/example/demos/ControlSizes.zh-CN.tsx"></demo>

### 介绍

表单日期字段。`direct` 使用锚定输入框的 popover；`editMode="popup"` 使用统一编辑外壳，关闭丢弃草稿，底部确认后写回模型。

### 选择类型总览

<demo src="../example/demos/DateTypes.zh-CN.tsx"></demo>

### 日期语言的实例隔离

日期组件使用当前库的 Locale/Provider 配置，周起始日由各实例的 `dayStartOfWeek` 控制，不会修改应用中 Dayjs 的默认语言或基础语言配置。

`valueFormat` 是稳定英文日期协议（包括月份名称 token），`format` 的显示及手输文本使用界面语言。切换语言不会改写模型，也不会令英文月份名称模型失效。默认数字协议、`Date` 对象、时间戳不变。中文核心语言与 Maple 内置语言数据已接入；其他日期格式优先使用已注册 Dayjs 语言数据，未加载的语言安全回退英文。

日期标题、星期和操作按钮跟随当前实例的语言配置。需要为一部分页面切换语言时，用 `LocaleProvider` 包住这部分组件。

<demo src="../example/demos/DateLocaleIsolation.zh-CN.tsx"></demo>

## 时间与选择规则

### 时区、夏令时与三种日历视图

`timeZone="Asia/Shanghai"` 使用 IANA 时区名。`Date`、毫秒时间戳表示真实时刻，切换时区只改变展示；字符串按目标时区的当地时间解释。`min`、`max`、手输、快捷项、事件和禁用规则使用相同协议；事件中的 `Date` 仍是真实时刻。未设置时保持浏览器本地时区行为。夏令时不存在的时间拒绝选择，重复出现的时间取第一次，非法时区禁止提交。

`interactiveMode` 同时作用于字段和独立面板，支持 `scroll`（默认）、`page`、`line`、`picker`。`scroll` 在 `min` / `max` 间展示多月，默认开启 `useVirtualScroll`，只渲染视口附近月份；未提供边界时使用初始视口前后各一年。`line` 使用独立星期表头和一行日期，复用日历日期按钮的圆形选中态；标题显示本周起止日期，前后按钮按周切换。`picker` 切换为列式滚轮选择。浏览和翻周不会提交表单；选择、取消、确认仍沿用 Maple 字段草稿机制。

这两个视图支持日精度日期与日期时间，日期时间继续使用原有快捷时间和详细时间滚轮；范围端点摘要、单端点锁定、反序反馈及确认／取消继续由原封装管理。年／月／周精度沿用原有面板。设置 `useVirtualScroll={false}` 会渲染全部月份，大范围建议保持虚拟滚动。

布局可覆盖 `--mp-date-calendar-scroll-height`、`--mp-date-calendar-month-height`、`--mp-date-calendar-row-height` 和 `--mp-date-calendar-line-height`；月份使用固定六周网格。虚拟滚动要求月份等高，调整行高时同步调整月高度，避免内容溢出。颜色复用日历既有主题 token，支持亮暗主题。

<demo src="../example/demos/DateTimeZoneViews.zh-CN.tsx"></demo>

### 多选

<demo src="../example/demos/DateMultiple.zh-CN.tsx"></demo>

## 值模型与输入

### 字符串模型：年月日、年月与月日范围

`format` 决定显示，`valueFormat` 决定提交值。下面直接得到 `"2026-09-10"`、`"2026-09"` 或 `["09-10", "10-10"]`，无需将 `Date` 再转换。日期范围使用数组。`MM-DD` 没有年份，解析时使用当前年，不能表示跨年先后或某个明确年份的 2 月 29 日；有跨年、时区或闰年要求时保留 `YYYY-MM-DD`，在业务提交时单独映射月日。默认交互模式为 `scroll`，未指定 `timeZone` 使用浏览器本地时区。

<demo src="../example/demos/DateStringValues.zh-CN.tsx"></demo>

### 手输与面板选择

手动输入按 `format` 解析，按 `valueFormat` 保存。函数形式的 `format` 只负责展示。

<demo src="../example/demos/DateTextEntry.zh-CN.tsx"></demo>

移动日历按钮使用以下本地扩展变量：

| 变量 | 默认值 |
| --- | --- |
| `--mp-date-input-trigger-padding` | `0` |
| `--mp-date-input-trigger-outline-width` | `var(--mp-sys-space-1)` |
| `--mp-date-input-trigger-outline-color` | `var(--mp-sys-color-action-primary)` |
| `--mp-date-input-trigger-outline-offset` | `var(--mp-sys-space-1)` |

## 内容与展示

### 交互模式

字段与独立面板统一通过 `interactiveMode`（`scroll | page | line | picker`，默认 `scroll`）切换多月滚动日历、翻页月历、单周行与列式滚轮。

<demo src="../example/demos/DateCalendarMode.zh-CN.tsx"></demo>

### 搭配 FormItem

<demo src="../example/demos/DateWithFormItem.zh-CN.tsx"></demo>

## 交互与字段配置

### 交互状态对比

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

<details>
<summary>配置说明与使用限制</summary>

#### 交互状态切换

适用于选择单个日期。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

</details>

<demo src="../example/demos/DateInteractionStates.zh-CN.tsx"></demo>

### 受控关闭被拒绝

父级可以拒绝 `onOpenChange(false)`，面板继续展开。同一选择重复确认不会再次提交或请求关闭；受控模型回写相同值不重置已确认状态。选择新日期后会开启新事务，可以再次确认。示例显示模型、提交次数和关闭请求次数。

弹窗中先修改草稿，确认后更新受控值，取消会保留原值。可用 `beforeCommit` 校验本次保存。

<demo src="../example/demos/RejectedClose.zh-CN.tsx"></demo>

### 字段视口与快捷项事件

`DateRange` 直接接收面板属性；单值 `Date` 字段通过 `datePickerProps` 配置面板。

| 事件 | 说明 | 参数 |
| --- | --- | --- |
| `onPickerValueUpdate` | 请求日历视口更新 | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` |
| `onPickerValueChange` | 视口请求及展示通知 | `value, date(s), formatted text(s)` |
| `onSelectShortcut` | 接受的原快捷项对象 | `shortcut: DateShortcut` |

点击日历箭头即可翻月。选择快捷项后，点击确定提交。

修改每周起始日会重新排列日历，保留当前选中值。

<demo src="../example/demos/DateFieldTools.zh-CN.tsx"></demo>

### 统一字段与提交

`Date` / `DateRange` 默认允许手输，可通过 `inputEditable` 关闭；`Time` 是否手输由 `inputEditable` 控制。面板编辑草稿，确认才写回，取消或外部关闭不改变值。清除立即提交空值并关闭面板。日期和时间范围分别显示两个输入位置，跨日时间保留“次日”提示。

<demo src="../example/demos/DateFieldProtocol.zh-CN.tsx"></demo>

### 字段与嵌入式面板

字段负责输入与浮层，纯面板直接嵌入页面。`dayStartOfWeek` 统一为数字 `0`～`6`，`0` 为周日；范围日历也支持动态更新。嵌套 Options 只配置展示，不覆盖顶层值、格式、边界或禁用规则。

本例纯面板显式设置 `disableConfirm={false}`：点击日期只修改草稿，“已提交”在确认后更新。切换周起点或移除边界不提交新值；恢复边界不会清除已有模型，超出新边界的草稿不能确认，请重新选择合法日期。

日历面板箭头的可访问名称跟随全局 Locale，局部 `LocaleProvider` 可以覆盖对应文案，缺少的导航键回退全局语言。日面板为上一月/下一月，月份面板为上一年/下一年，年份列表为上一组/下一组年份；按钮仍遵守日期边界，预览变化不等于提交日期。

<demo src="../example/demos/DateEntryBoundary.zh-CN.tsx"></demo>

### 透传配置边界与优先级

使用 `DatePopupOptions` 配置 `popupProps`，调整锚定弹层的外观和定位。`open` / `defaultOpen`、`disabled` / `readOnly`、`value`、值格式、日期规则及通知监听由字段管理，组件会过滤由字段管理的配置和通知监听器。`popupContainer` 顶层明确传入时优先（包括 `false`），否则回退 `popupProps.popupContainer`；`popupClass` 与内部类合并。`trigger`、`closeOnClickReference`、`preventFocus`、`popupOffset` 由字段展示层固定（偏移当前为 4），并固定 `unmountOnClose=true`。可使用 `popupTranslate` 定制附加平移。其他有效展示字段保持原透传。

建议使用本页列出的专用配置类型；展开状态、模型和事件由组件管理，不能通过嵌套配置接管。

```ts
import type { DatePopupOptions } from "@maple-design/ui-react/date";
```

<demo src="../example/demos/PopupPlacement.zh-CN.tsx"></demo>

夏令时跳过的整小时或半小时会从时间候选中排除，仍然存在的分钟保持可选。新的当地时间选择遇到重复小时默认取第一次；已有 `Date`／时间戳即使位于第二次重复小时，切换时区展示、无修改确认以及编辑另一个范围端点都保留原始时刻和未显示的毫秒。字符串不携带重复小时的发生次数，如需保留明确时刻应使用 `Date` 或 `timestamp`。

### 复制与编辑

通过 `openTriggerTarget` 独立控制打开区域；`icon` 模式下点击、聚焦和输入不会自动展开。`inputEditable` 仍负责是否可编辑。右侧按钮、显式键盘展开和受控 `open` 可打开面板。

`popupContainer` 指定编辑层的挂载位置。

展开时，原生 combobox 通过 `aria-controls` 关联当前实例的命名弹层；关闭后同步更新状态并移除关联。`aria-label`、`aria-describedby` 可传递给原生控件。自定义 `renderSelected` 需自行保留可访问名称、键盘操作和状态关联。

<demo src="../example/demos/OpenTriggerTarget.zh-CN.tsx"></demo>

## DatePicker {#date-picker}

### 基本使用

在页面中直接使用面板，自定义 `renderActions` 即可替换底部操作区。

日期选择**面板**，可单独嵌入页面使用。本页聚合 `DatePicker` 示例，没有独立的 `date-picker` 文档路由。日期范围面板请参阅 [`DateRangePicker`](/zh-CN/components/date-range/#date-range-picker) 所在的范围文档；表单字段请使用 [`Date`](/zh-CN/components/date/) / [`DateRange`](/zh-CN/components/date-range/)。

<demo src="../example/demos/DatePickerExample.zh-CN.tsx"></demo>

### 月份标签

`DateRange` 直接接收面板属性；单值 `Date` 字段通过 `datePickerProps` 配置面板。

`abbreviation`（boolean，默认 `true`）控制日历月份网格的缩写；`false` 使用当前 Locale 的完整月份名。运行时修改立即生效，不改变值，也不触发选择事件。此开关不影响星期标签、标题、滚轮列或值格式。范围日历以顶层选项为准，嵌套日历参数不能覆盖。

<demo src="../example/demos/DateMonthLabels.zh-CN.tsx"></demo>

### 内嵌时间与滚轮展示

`pickerProps` 使用 `DateWheelOptions`：`optionHeight`、`optionCount`、`className`、`style`，对单值/范围的日期和时间滚轮生效。不能覆盖内部生成的列、模型、工具条、字段映射或弹层状态。打开时间入口后明确展示时钟。

<demo src="../example/demos/DateTimePresentation.zh-CN.tsx"></demo>

### 独立面板窄屏与组合布局

组件继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部方向覆盖。日历日期、月份、年份按阅读顺序排列，前后翻页图形随方向调整，日期值与起止顺序保持原义。分页网格中左右键按视觉方向移动焦点，上下键移动一行，Home/End 移至当前行首尾并跳过禁用项；焦点移动不提交，Enter/Space 沿用选值行为，边界停留在当前显示网格。弹层继承字段来源方向。

面板随容器宽度收缩；可通过闪电按钮选择快捷项，也可切换时间形式，检查导航、时间与确认操作。

<demo src="../example/demos/ResponsiveDatePanels.zh-CN.tsx"></demo>

### 快捷选项与日历视口

点击日历箭头即可翻月。选择快捷项后，点击确定提交。

<demo src="../example/demos/DatePanelTools.zh-CN.tsx"></demo>

Maple 导出 `DateShortcut`。快捷项包含 `label`、`value`（值或按需执行的函数）、可选 `format`（快捷值的输入格式）与 `disabled`；输出使用面板的 `valueFormat`。悬停或聚焦只预览，不提交；点击走普通日期选择的校验与确认流程。设置 `previewShortcut={false}` 仅关闭预览。传入非空 `shortcuts` 后，点击操作区的闪电按钮即可打开快捷面板。

`pickerValue` 管理日历视口，不是选中值；`defaultPickerValue` 仅初始化读取。范围视口为两个日期。导航发出 `onPickerValueUpdate` 和 `onPickerValueChange(value, dates, texts)`，不触发 `onChange` 或 `onSelect`；受控更新不被接纳时保留原视口。`onSelectShortcut(shortcut)` 仅在快捷项通过校验并被接受后触发。移动端滚轮展示不提供日历月份导航。字段通过 `datePickerProps` 配置这些选项，转发上述三个事件。

### 当前日期与范围策略

<demo src="../example/demos/DateCurrentRange.zh-CN.tsx"></demo>

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| `showCurrent` | 日历中高亮当前日/月/年，不产生选择或提交 | `true` |
| `showNowButton` | 显示此刻按钮；多选不显示，范围更新当前端 | `true` |

“此刻”按面板 `type`、时间精度与 `valueFormat` 生成候选，遵守 `disabled` / `readonly`、`min` / `max`、日期和时间禁用规则。点击只更新草稿，即使开启 `disableConfirm`，后续调整也需确认才提交；取消会丢弃草稿。日期、日期时间及其范围的独立面板与弹层行为一致，范围仅更新当前端，不交换。挂载或改变高亮均不写模型。

`renderActions` 提供 `{ confirm, disabled, selectNow, nowDisabled }`。自定义按钮应调用这两个受保护动作，不应直接写模型。

日期范围与日期时间范围始终只修改当前端：手动选择和“此刻”均不交换起止值。起止倒置时保留草稿，在底部显示红色提示并禁用确认；修正后提示消失，仍需显式确认。取消弹层会恢复已确认值。日期边界、禁用日期／时间和锁定端点限制仍生效。时间范围组件保留“次日”逻辑。

### 交互模式

独立面板与字段弹层默认使用 `interactiveMode="scroll"`，可切换 `scroll`、`page`、`line` 与 `picker`。单值面板不显示顶部摘要；带时间时底部显示可展开的时间滚轮区，设置 `interactiveMode="picker"` 可使用日期列滚轮。

<demo src="../example/demos/DatePickerCalendar.zh-CN.tsx"></demo>

### 月份选择器

使用 `type` 属性切换选择器的类型，`type` 默认值为 `date`。

<demo src="../example/demos/DatePickerMonth.zh-CN.tsx"></demo>

### 多选

通过 `multiple` 属性选择多个日期，此时 `value` 为一个数组。

<demo src="../example/demos/DatePickerMultiple.zh-CN.tsx"></demo>

### 选择范围

通过 `range` 属性选择一个日期范围，此时 `value` 为 `[startDate, endDate]`。

<demo src="../example/demos/DatePickerRange.zh-CN.tsx"></demo>

### 日期限制

通过 `min` 和 `max` 属性来控制可选择的日期范围，使用 `disabledDate` 属性禁用不可选择的日期。

调整 `min` 或 `max` 会立即改变可选范围，已选日期由绑定值决定。

<demo src="../example/demos/DatePickerLimit.zh-CN.tsx"></demo>

### 日期时间

通过 `showTime` 开启日期+时间。字段与独立 `DatePicker` 统一通过 `interactiveMode` 选择交互形态：

- `scroll` / `page` / `line`：日历视图，带时间时底部附带可展开的时/分（秒）滚轮栏
- `picker`：顶部左右按钮切换年/月/日列与时/分（秒）列，编辑其中一部分会保留另一部分

<demo src="../example/demos/DatePickerDateTime.zh-CN.tsx"></demo>

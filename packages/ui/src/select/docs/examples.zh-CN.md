多选时，`direct`（`inline`）下拉只显示选项；已选内容、单项移除和清空由输入框承担。`popup` 编辑面板保留“已选／清空”，选择为草稿，确认后提交。

## 基础示例

### 基础用法

点击展开选项，选中后回填并收起；清除后可重新选择。本例只演示单选。

<demo src="../example/demos/BasicSelection.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 外观组合

适用于选项数据明确的单选输入。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

选择框继承来源 `dir`；独立使用时默认按阅读起点对齐，在 FormItem 内继续继承其 `contentAlign`。显式 `left` / `right` 保持物理对齐；标签保持业务数组顺序，空搜索时 Backspace 删除最后一个可关闭值。下拉与选择面板携带来源方向，自定义 `popupContainer` 不覆盖该方向。

<demo src="../example/demos/AppearanceStates.zh-CN.tsx"></demo>

### 表单控件尺寸对照

切换五档 `size` 和三种字段变体，比较 Input、Button、Select、日期时间及其他单行表单控件的高度。Button 在这里固定使用 `outline`。DatePicker/TimePicker 是面板，此处使用带输入框的 Date/Time 字段。示例同时展示有值、可清空、标签删除与长标签多选；Select/Cascader 设置 `tagNowrap` 时保持同档高度，长标签文字省略、删除图标保留；标签行可横向滚动，清空按钮和箭头固定在外侧。被省略的标签正文支持悬停、键盘聚焦或点按查看完整文字，点外部或按 Esc 关闭，不改变选中值。可清空后恢复选中值重复比较。多行文本和允许换行的多选内容按内容撑高。

<demo src="../../field-decorator/example/demos/ControlSizes.zh-CN.tsx"></demo>

## 选择模式与选项

### 多选

<demo src="../example/demos/MultipleSelection.zh-CN.tsx"></demo>

### 单选确认方式

仅弹出编辑模式生效。单选默认点选即提交并关闭，设为 `true` 时先编辑草稿、再点确认；多选默认保留确认。提交仍执行表单校验和 `beforeCommit`，拒绝时不关闭。

<demo src="../example/demos/SelectSingleConfirmation.zh-CN.tsx"></demo>

### 同名选项

选项可以具有相同的 `label`，但 `value` 必须唯一。删除标签按 `value` 定位，不按标题匹配。以下三种展示方式删除第二个“设备”都只会移除 ID 2。

<demo src="../example/demos/SelectDistinctValues.zh-CN.tsx"></demo>

### 标签与绑定值

<demo src="../example/demos/SelectValueMapping.zh-CN.tsx"></demo>

### 分组间距

<demo src="../example/demos/SelectGroupSpacing.zh-CN.tsx"></demo>

### 子组件选项与分组

使用 `Option`、`Optgroup` 子组件配置候选，演示分组标题渲染、选项内容与前后缀，以及禁用和多选状态。

单选和多选选项统一使用 `--mp-select-popup-option-padding-horizontal`。组件没有隐式搜索高亮 DOM；自定义选项渲染负责其高亮片段样式。

<demo src="../example/demos/SelectChildOptions.zh-CN.tsx"></demo>

### 管理已选项

多选 `popup` 底部的“已选”按钮会打开第二层弹窗，可查看和移除已选项。启用 `clearable` 时，左下角的清空图标可移除所有可移除项。关闭已选弹窗可继续挑选，确认则直接提交整个字段。

单选和多选的已选行右侧均显示主色对勾；仅候选高亮时不显示对勾。确认式编辑面板内的对勾表示当前草稿选择，确认后提交表单；禁用已选项保持禁用外观。

### 选项数据

<demo src="../example/demos/SelectOptionData.zh-CN.tsx"></demo>

### 字段映射

<demo src="../example/demos/SelectFieldNames.zh-CN.tsx"></demo>

## 搜索与过滤

### 搜索匹配规则

`caseSensitive` 默认 `false`，只控制内置本地匹配是否区分大小写；自定义过滤函数优先。远程结果可设置 `filterOption={false}`，不再执行本地筛选。

同时匹配 `value` 和 `label` 可直接配置 `searchFields={['value', 'label']}`；下面的示例不再需要自定义过滤函数。

`searchFields` 是只读 `('label' | 'value')[]`，默认 `['label']`；多字段为 OR 匹配，大小写默认不敏感。配置 `['value', 'label']` 可同时搜索编码和名称，`fieldNames` 将语义字段映射到业务字段；空数组对非空查询不匹配任何项。`value` 采用字符串比较，不做对象深层搜索，对象值或拼音等复杂规则仍用自定义回调。自定义回调优先并自行决定大小写；远程结果使用原有关闭本地过滤协议。Cascader 保留路径语义，会检查路径各节点的配置字段。

<demo src="../example/demos/SelectSearchMatching.zh-CN.tsx"></demo>

## 内容与下拉定制

### 自定义图标

<demo src="../example/demos/SelectCustomIcons.zh-CN.tsx"></demo>

### 弹层与阅读展示

<demo src="../example/demos/SelectPickerPopup.zh-CN.tsx"></demo>

<demo src="../example/demos/SelectListPopup.zh-CN.tsx"></demo>

统一对比见 Form 文档中的“字段展示与确认提交”。`direct`（`inline`）使用普通字段；`popup` 使用底部列表；`readPretty` 只展示名称。

### 展示与提交规则

`direct` 默认即选即提交；`popup` 单选默认即选即提交，多选或显式开启 `needConfirm` 时确认后提交，取消、遮罩关闭、Escape 或切换展示方式均丢弃未提交的草稿。外部 `value` 更新优先于草稿。Maple 支持 `direct` / `popup`。

### 复杂插槽组合

选项分组使用 `{ isGroup: true, label, options }`。

选项 `label` 是用于搜索的纯文本；自定义选项内容使用 `render` 或 `renderOption`，自定义反显使用 `formatLabel` 或 `renderLabel`。以 `value` 而非 `label` 识别选项。选项的 `disabled` 禁止选择和删除，`tagProps` 可定制已选标签。它支持 `style` 和 `onClose` 等监听；标签的显示和可移除状态由 Select 根据当前状态控制，关闭事件同时参与 Select 的移除流程。

<demo src="../example/demos/SelectPresentationSlots.zh-CN.tsx"></demo>

### 介绍

通过下拉菜单展示并选择内容。

## 值模型与联动

### 候选高亮与表单数据流

初始 `form.city` 为 `undefined`。打开面板只激活候选行，不触发 `onValueChange` 或 `onChange`，表单仍为空。`direct`（`inline`）点击选项或按 Enter 后提交；`popup` 在面板内选择只是草稿，确认后才提交，取消不改变表单。两个示例分别显示已提交值、更新次数和真实事件日志；日志按最新在前排列。

<demo src="../example/demos/SelectSelectionDataFlow.zh-CN.tsx"></demo>

### 空值识别与清空输出

本例把空字符串保留为合法的“全部”选项，清空按钮返回 `null`。先观察“全部”已选，再点击清空；两种状态在模型输出中分别是空字符串和 `null`。搜索框删空不会删除已选值。下方另列多选清空返回 `[]`、单选用工厂明确返回 `undefined` 的情况，分别显示模型值。

<demo src="../example/demos/SelectEmptyValues.zh-CN.tsx"></demo>

### 清除选择

<demo src="../example/demos/SelectClearIcons.zh-CN.tsx"></demo>

### 交互状态对比

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

<details>
<summary>配置说明与使用限制</summary>

#### 交互状态切换

适用于选项数据明确的单选输入。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

</details>

<demo src="../example/demos/SelectFieldStates.zh-CN.tsx"></demo>

## 异步数据与搜索

### 加载状态

切换加载状态，对比默认指示器与底部加载线。加载期间保留已选值，暂停选择与确认；关闭加载后恢复。

<demo src="../example/demos/LoadingIndicator.zh-CN.tsx"></demo>

### 异步设备与 ID 回显

<demo src="../example/demos/SelectAsyncDevices.zh-CN.tsx"></demo>

### 共用异步数据源（进阶可选）

常规使用给 `options` 直接传入加载函数，组件内部负责异步状态。只有需要多个组件共享同一份结果、或组合不同控件时，才在业务层管理共用异步请求；这不是组件的必需接入步骤。`options` 同时支持数组和加载函数，组件不解析业务响应。

<demo src="../example/demos/SelectSharedSource.zh-CN.tsx"></demo>

### 函数属性：初始化与搜索

<demo src="../example/demos/SelectRequestOptions.zh-CN.tsx"></demo>

## 配置与生命周期

### 透传配置边界与优先级

建议使用 `SelectTriggerOptions` 声明 `triggerProps`。`open` / `defaultOpen`、`disabled` 和展开更新归 Select 管理。`popupContainer` 顶层明确传入时优先（包括 `false`），否则回退 `triggerProps.popupContainer`。其他属性保持现有顺序：Trigger 默认配置 → 顶层 `autoFitPopupWidth` / `unmountOnClose` → `triggerProps`；因此旧嵌套配置仍可覆盖后两项。此兼容阶段不改为“顶层永远优先”。内部展开监听继续执行，通知使用 Select 事件。

建议使用本页列出的专用配置类型；展开状态、模型和事件由组件管理，不能通过嵌套配置接管。

```ts
import type { SelectTriggerOptions } from '@maple-design/ui-react/select'
```

<demo src="../example/demos/SelectPlacementComparison.zh-CN.tsx"></demo>

### 交互调度生命周期

<demo src="../example/demos/SelectMenuLifecycle.zh-CN.tsx"></demo>

选项分组与 Menu 使用一致的间距逻辑：标题行高 20px，上下各 4px 留白（总高 28px）；后续分组前额外留 8px，首组不添加组间距。标题与选项文字左对齐；AutoComplete 的标题缩进跟随其选项水平 padding 配置。

### Thumb drag lifecycle / 滑块拖动生命周期

拖动期间改变方向或滑块尺寸会结束当前拖动；只替换内容相同的 `data` 对象不会中断。`setOffset` 将偏移限制在有效范围内，拖动期间调用不会覆盖正在进行的拖动。非鼠标主键不启动操作，轨道点击按一个滑块长度步进。

<demo src="../example/demos/SelectThumbLifecycle.zh-CN.tsx"></demo>

### Scrollbar consumer lifecycle / 滚动条消费者生命周期

`scrollTo(0, 0)`／单轴 `0` 是合法坐标，不用真值判断；恢复零位置也同步 thumb，不保留上次偏移。水平滚动按横向可滚动范围计算。零／无效视口用有限、非负 thumb 数据，不显示该零尺寸轴；正常最小 thumb 20px 与 track 15px 布局策略不变。禁用／隐藏轴的旧 thumb 命令无效，但禁用条不等于禁止内容或公开原生滚动。对象选项直接透传、不模拟 JS 动画；公开方法签名／样式变量不变。

<demo src="../example/demos/SelectScrollbarLifecycle.zh-CN.tsx"></demo>

### 复制与编辑

通过 `openTriggerTarget` 独立控制打开区域；`icon` 模式下点击、聚焦和输入不会自动展开。`filterable` 仍负责是否可编辑或搜索。右侧按钮、显式键盘展开和受控 `open` 可打开面板。

<demo src="../example/demos/SelectOpenTarget.zh-CN.tsx"></demo>

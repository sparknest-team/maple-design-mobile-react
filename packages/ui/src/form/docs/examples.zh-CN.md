具有数据收集、校验和提交功能的表单，搭配 `FormItem` 使用。`FormItem` 设置 `label` 时渲染外置标签并关闭控件浮动提示，未设置时控件继续使用浮动占位文案；输入与选择字段默认使用 `outline` 外观。

## 基础示例

### 基础表单

展示多类型表单控件的统一校验与提交、重置流程；函数规则返回 `true` 表示通过，返回错误文字或 `false` 表示业务校验不通过。

<demo src="../example/demos/FormBasic.zh-CN.tsx"></demo>

## 阅读方向

### 紧凑账户表单

在已绑定 `model` 的 Form 中，编辑时可用 `compact` 联动外层 `FormItem` 的 `layout` 与 `hideLabel`。内层字段保持挂载，隐藏外层标签时，输入框仍需有可访问名称。

<demo src="../example/demos/FormCompactAccount.zh-CN.tsx"></demo>

## 表单外观与布局

### 布局切换与单项覆盖

`editMode` 表示编辑模式：`direct` 始终显示控件；`popup` 打开移动编辑弹层。`readPretty` 是独立布尔属性。`FormItem` 和字段未设置时继承上层。横向 `FormItem` 默认不启用 Row 的栅格 gutter，保留默认 16px 间距，可通过 `rowProps.gutter` 显式覆盖。

阅读方向与对齐：`contentAlign` 支持 `start`、`center`、`end`（默认 `start`），`labelAlign` 支持 `start`、`end`（默认 `end`）；LTR 下保持默认布局，RTL 按阅读方向排列，字段覆盖与逐实例标签列样式优先，切换方向不重置业务值、校验结果或只读／禁用状态。

组合切换 `vertical`、`horizontal`、`inline` 布局与 `direct / popup` 编辑方式及独立的 `readPretty` 阅读开关，对比标签、控件、字段值及长文字换行的对齐效果，已有数据保持不变。备注项可单独覆盖布局或恢复继承。`popup` 点击字段值进入弹层并确认保存；`readPretty` 展示纯文字。

`contentAlign` 可切换 `start`、`center`、`end`，在各字段模式下保持一致。`FormItem` 默认继承 `Form`，也可单独覆盖；紧凑控件在内容区内移动，输入与展示值按指定方向对齐。标签、帮助和错误信息独立排列。字段显式设置的 `textAlign` 优先于继承值。

<demo src="../example/demos/FormLayoutComparison.zh-CN.tsx"></demo>

### 标签与内容装饰

<demo src="../example/demos/FormDecoration.zh-CN.tsx"></demo>

### 局部表单分区

仅将现场处置 SOP、安全须知和处置要点放入分区，页面使用 Divider 分隔后续字段。切换标题线、仅标题、描边分区三种风格或切换标题标记时，已填内容会保留。`MpSection` 中的字段继续使用父 Form 的布局、标签宽度、禁用状态和校验。标题可省略。当前不提供折叠与分区级布局覆盖。

<demo src="../example/demos/FormPartialSection.zh-CN.tsx"></demo>

### 分区标题操作

通过 `extra` 属性在标题右侧放置操作。“引用模板”填充现场处置字段，“清空”只清空当前分区。可先修改分区外的技能等级，再点击操作，观察该值保持不变。

<demo src="../example/demos/FormSectionActions.zh-CN.tsx"></demo>

### 标签宽度方案对比

先输入数据，再切换自动测量、响应式栅格和固定宽度，三种方案使用同一份表单数据。修改最长标签或隐藏联系方式，观察自动测量更新。响应式方案在 576px 以下上下排列；固定宽度默认 6rem，联系方式单项覆盖为 8rem。

#### 响应式标签栅格

`horizontal` 默认标签占 5/24、内容占 19/24；Maple 默认 `vertical`。只有横向布局使用栅格比例和自动宽度，响应式参数按视口断点生效。`FormItem` 显式覆盖 `Form`，Col／style 对象整项替换。`labelColFlex` 优先于 `autoLabelWidth`：带单位字符串表示宽度，数字表示 Col 伸缩比例，并非 px；内容填满剩余空间。隐藏标签后内容占满。自动宽度随标签变化、字段移除更新，各表单独立计算。窄屏长标签可用 `vertical` 或固定宽度。

<demo src="../example/demos/FormLabelWidths.zh-CN.tsx"></demo>

## 字段与数据模型

### 同一标签下的多个控件

混合使用多个控件时，为可见标签设置唯一 ID，并用它显式命名分组；每个控件也需要自己的名称。每个 `FormItem` 实例应使用不同的 ID。

<demo src="../example/demos/FormMixedFieldLabel.zh-CN.tsx"></demo>

### 文本与数值字段

<demo src="../example/demos/FormFieldText.zh-CN.tsx"></demo>

### 开关与勾选字段

<demo src="../example/demos/FormFieldChoice.zh-CN.tsx"></demo>

### 下拉选择字段

<demo src="../example/demos/FormFieldSelection.zh-CN.tsx"></demo>

### 直接／弹窗编辑的已选区域对照

<demo src="../example/demos/FormSelectionSummary.zh-CN.tsx"></demo>

### 层级选择字段

<demo src="../example/demos/FormFieldTree.zh-CN.tsx"></demo>

### 日期字段

<demo src="../example/demos/FormFieldDate.zh-CN.tsx"></demo>

### 时间字段

<demo src="../example/demos/FormFieldTime.zh-CN.tsx"></demo>

### 进度与评分字段

<demo src="../example/demos/FormFieldRating.zh-CN.tsx"></demo>

### 附件字段

<demo src="../example/demos/FormFieldUpload.zh-CN.tsx"></demo>

## 校验与提交

### 跨字段校验与原生提交

“暂停跨字段校验”示例通过手动返回结果模拟异步校验。提交等待期间修改依赖字段、重置表单或卸载组件，会使该次提交失效；确认当前输入后可重新提交。

未暂停时确认规则立即比较当前源代码。先匹配通过，再修改源代码，主动只校验确认值或重新提交会显示依赖错误；改正确认值后可按 Enter 或提交按钮提交。原生重置清空模型、反馈和上次提交值，提交次数累计不清零。依赖由业务主动复验，单纯编辑不保证已有成功态仍有效；本地示例不等于任意异步提交竞争或外部持久化。

<demo src="../example/demos/FormCrossField.zh-CN.tsx"></demo>

### 清空时校验

`validateTrigger="clear"` 只在用户点击控件的清空按钮时校验；普通输入不会触发。清空后重新输入不会自动清除错误，可主动校验或重置表单。

<demo src="../example/demos/FormClearTrigger.zh-CN.tsx"></demo>

### 表单控制

通过 Form 实例重置字段、清空校验、主动校验，并统一切换禁用或只读状态。

<demo src="../example/demos/FormController.zh-CN.tsx"></demo>

### 表单事件

Button 使用 `htmlType="submit"` / `htmlType="reset"` 触发原生表单事件。示例同时展示校验结果和当前模型；重置恢复初始值并清除错误。

通过 `onSubmit` 与 `onReset` 事件处理原生表单提交和重置行为。

<demo src="../example/demos/FormEvents.zh-CN.tsx"></demo>

## 字段呈现与交互

### 字段展示与确认提交

`Form`、`FormItem`、`Input`、`Select` 支持 `editMode` 继承：字段 > `FormItem` > `Form`。未设置时保留字段各自的默认值；Maple 支持 `direct / popup`。选择字段单选默认即选即提交、多选默认确认；其他字段保留各自确认方式，`readPretty` 只阅读。Select、Cascader、AutoComplete、Date／DateRange、Time／TimeRange 默认 `popup`，其余字段默认 `direct`。

`editMode` 只控制字段编辑方式，不改变 `layout`、标签宽度或栅格比例。非 `vertical` 布局中，标签与右侧字段内容垂直居中，错误提示和帮助文字不参与居中。

<demo src="../example/demos/FormFieldPresentation.zh-CN.tsx"></demo>

### edit-mode 继承规则

`Form` 支持 `direct / popup`，未设置时保留字段各自的默认值；`FormItem` 和字段继承显式设置的值，显式值覆盖。`readPretty` 是阅读展示，与 `readOnly` / `disabled` 分开。确认编辑未结束时整表提交会失败并保留草稿；`reset` 取消编辑。原有受控绑定与子元素保持不变。

### 校验展示状态

显式 `validateStatus` 优先于自动状态；仅 `danger` 显示错误，其他状态显示 `help`。它不改变 `validate` 的真实结果。自动校验经过 `validating` → `success` / `danger`；`clearValidate` 恢复未校验状态。`setFields` 仅传 `message` 设为 `danger`，`status: ''`、`message: ''` 可清空。显式 `validateStatus="success"` 会使边框变绿，自动校验通过保持默认边框并在开启 `feedback` 时仅显示反馈图标；`validating` 保持默认边框且不触发控件 loading。

<demo src="../example/demos/FormPresentationStatus.zh-CN.tsx"></demo>

### 独立面板操作区

<demo src="../example/demos/FormFieldPanelActions.zh-CN.tsx"></demo>

### 确认事件来源

<demo src="../example/demos/FormChangeSource.zh-CN.tsx"></demo>

## 动态与异步字段

### 多字段异步聚合

显式调用 `validate()` 或 `validateField()` 会使等待中的旧原生 `submit` 失效：命令校验有自己的结果，不应让旧 `submit` 在完成后把旧错误或成功与当前模型混发。此后新的原生 `submit` 仍正常等待自己的字段校验并通知一次。该规则仅逻辑失效、不取消真实请求，不清空历史提交计数。等待中修改模型或规则也会使本次提交失效，需重新提交校验。

“返回最新用户名结果 / 返回最新代码结果”优先结清对应字段最新任务，可让新 `submit` 先完成、旧结果最后返回。新成功后旧失败不追加提交或恢复错误；新失败后旧成功不追加提交或清除新错误。仍须等最新提交的两个字段都返回，单个字段返回不提交；默认“返回用户名/代码结果”继续返回最早任务。

原生 `submit` 采用最新提交生效：旧提交仍等待时再次提交，使旧提交的 `onSubmit` / `onSubmitSuccess` / `onSubmitFailed` 续体失效。等待期间调用 `resetFields`（含原生 `reset`）或卸载同样使该提交失效，旧 Promise 结清后不再触发提交通知。

<demo src="../example/demos/FormAsyncFields.zh-CN.tsx"></demo>

### 禁用、只读与异步确认

<demo src="../example/demos/FormPresentationState.zh-CN.tsx"></demo>

### 异步校验的返回顺序

主动调用 `validateField` 后可继续修改字段并发起新校验。本例用真实 Promise 规则且不访问网络，关闭自动触发，只通过按钮发起。先校验 `guest`，再校验 `admin`，先返回最新结果再返回最早结果，观察旧错误不会覆盖最新字段状态。结果文案由示例请求序号保护，“本次校验值”是校验快照，不是服务端提交。

等待中可切换表单 `disabled` / `readOnly`、卸载或重新挂载异步字段、或通过 `setFields` 写入显式服务端错误，交错调用 `validate()` 与 `validateField('name')` 并按不同顺序返回结果，观察字段反馈和最新校验结果。

<demo src="../example/demos/FormAsyncRace.zh-CN.tsx"></demo>

### 日期范围的跨页边界

比较日期、月份、年份范围：禁用 2027-01-01、2026-12、2100 年。禁用项不能作为端点，范围可以跨过它们；翻页后检查禁用项仍保持灰态。

<demo src="../example/demos/FormFieldRangeBoundaries.zh-CN.tsx"></demo>

### 异步提交的输入归属

原生提交只接受本次校验期间保持有效的模型和规则。等待中修改任意模型字段（包括其他字段或改后恢复）、替换模型／规则、修改 `FormItem` 的规则／`required`／`field`，或增删已注册字段，会使本次提交失效。旧校验成功或失败都不再触发 `onSubmit`、`onSubmitSuccess`、`onSubmitFailed`，也不触发自动错误滚动；需重新提交校验最新输入。

<demo src="../example/demos/FormSubmitInputs.zh-CN.tsx"></demo>

### 动态字段与重置初值

复用同一个 `FormItem` 时，`field` 变化会自动释放旧字段注册，并注册新的非空字段；清空 `field` 会取消注册。每个字段路径在该实例内保留首次可用初值，重访字段不会用当前编辑值覆盖初值。`resetFields` 按字段克隆初值，`0`、`false`、`null` 和缺失的 `undefined` 都保留。切换身份会取消旧编辑器、清理旧反馈，并使旧字段集合的校验回调失效。

<demo src="../example/demos/FormFieldIdentity.zh-CN.tsx"></demo>

## FormItem 表单项

### 介绍

表单项组件，负责渲染标签、校验规则和错误信息。需与 `Form`、表单控件配合使用。

- 传入 `label`：外置标签布局，`Input` / `Select` 会自动关闭浮动 `hint`。
- 不传 `label`：不渲染外置标签，控件继续使用浮动 `placeholder`。

### 外置标签

传入 `label` 后使用外置标签，并可通过 `layout="vertical"` 纵向排列。

<demo src="../example/demos/FormVerticalLabel.zh-CN.tsx"></demo>

### 左右布局

使用 `layout="horizontal"` 横向排列标签与控件，也可在单个 `FormItem` 上覆盖布局。

<demo src="../example/demos/FormHorizontalLayout.zh-CN.tsx"></demo>

### 浮动 Placeholder（不写 label）

不传 `label` 时不渲染外置标签，`Input` 继续使用浮动 `placeholder`。

<demo src="../example/demos/FormFloatingPlaceholder.zh-CN.tsx"></demo>

### 帮助与额外信息

`help` 展示帮助说明，`extra` 展示额外信息。

<demo src="../example/demos/FormHelpExtra.zh-CN.tsx"></demo>

### 自定义表单控件

自定义控件通过 `useFormItem` 接入错误态和校验触发器，并调用 `useFormErrorDescription()` 将返回的 `describe(existingIds)` 绑定到交互元素的 `aria-describedby`，保留已有描述并随 `FormItem` 错误显示或清除同步错误 ID。读取 `mergedDisabled` / `mergedReadonly` / `mergedStatus` 继承 `Form` 和 `FormItem` 状态，在 `mergedStatus === 'danger'` 时绑定 `aria-invalid`，并在点击切换值后通知 `eventHandlers.onChange`。

<demo src="../example/demos/FormCustomControl.zh-CN.tsx"></demo>

### 交互状态切换

适用于整张表单的状态继承。调整禁用、只读，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

<demo src="../example/demos/FormStateLab.zh-CN.tsx"></demo>

### 桌面与移动的同场景展示

点击部门、日期或时间，打开 Popup。先修改后取消，再修改并确认，比较下方已提交模型。

<demo src="../example/demos/FormPlatformPresentation.zh-CN.tsx"></demo>

### 巡检任务完整流程

填写、校验、确认、模拟失败与重试；返回修改不会覆盖已提交记录。

<demo src="../example/demos/InspectionTaskWorkflow.zh-CN.tsx"></demo>

### 空值标记与必填校验

接口用 `-1` 表示未选择。点击“校验”会显示必填错误；选择部门后再次校验通过。点击清空返回 `-1`，再次校验失败。Form 统一提供识别列表，字段单独指定清空输出；自定义校验仍收到原值。

<demo src="../example/demos/FormEmptyValuesValidation.zh-CN.tsx"></demo>

### 阅读空文案与配置继承

初始为阅读模式，姓名继承 Form 的默认“-”，编号使用 `FormItem` 的“未分配”，昵称使用字段的“匿名”，数量 `0` 保持可见。切换空文案只影响继承的字段；切换阅读／编辑不改模型。优先级为字段 > `FormItem` > `Form`。

<demo src="../example/demos/FormReadingPlaceholders.zh-CN.tsx"></demo>

具有数据收集、校验和提交功能的表单，搭配 `FormItem` 使用。`FormItem` 设置 `label` 时渲染外置标签并关闭控件浮动提示，未设置时控件继续使用浮动占位文案；输入与选择字段默认使用 `outline` 外观。

## 基础示例

### 基础表单

展示多类型表单控件的统一校验与原生提交、重置流程；函数规则返回 `true` 表示通过，返回错误文字或 `false` 表示校验未通过。

<demo src="../example/demos/FormBasic.zh-CN.tsx"></demo>

## 表单外观与布局

### 布局切换与单项覆盖

组合切换 `vertical`、`horizontal`、`inline` 布局与 `direct / popup` 编辑方式及独立的 `readPretty` 阅读开关，并通过 `contentAlign` 控制内容对齐，备注项可单独覆盖布局或恢复继承。

<demo src="../example/demos/FormLayoutComparison.zh-CN.tsx"></demo>

### 紧凑账户表单

在已绑定 `model` 的 Form 中，编辑时可用 `compact` 联动外层 `FormItem` 的 `layout` 与 `hideLabel`，内层字段保持挂载并提供可访问名称。

<demo src="../example/demos/FormCompactAccount.zh-CN.tsx"></demo>

### 标签与内容装饰

支持 `required`、`showColon`、`tooltip` 提示与 `contentFlex={false}` 自定义内容区排布。

<demo src="../example/demos/FormDecoration.zh-CN.tsx"></demo>

### 局部表单分区

使用 `MpSection` 对局部表单字段分组展示，支持切换 `heading-line`、`plain`、`outline` 风格与标题标记，并保留父表单布局、禁用状态和校验。

<demo src="../example/demos/FormPartialSection.zh-CN.tsx"></demo>

### 分区标题操作

通过 `extra` 属性在分区标题右侧放置“引用模板”和“清空”操作，仅作用于当前分区字段，分区外的技能等级保持不变。

<demo src="../example/demos/FormSectionActions.zh-CN.tsx"></demo>

### 标签宽度方案对比

切换自动测量、响应式栅格和固定宽度，三种方案共用同一份表单数据；修改最长标签或隐藏联系方式可观察自动重新测量。

<demo src="../example/demos/FormLabelWidths.zh-CN.tsx"></demo>

## 字段与数据模型

### 同一标签下的多个控件

混合使用多个控件时，为可见标签设置唯一 ID，并用 `aria-labelledby` 显式命名分组，同时为每个控件提供独立名称。

<demo src="../example/demos/FormMixedFieldLabel.zh-CN.tsx"></demo>

### 文本与数值字段

编辑单行文本、多行说明、数量和六位验证码，查看提交后的表单模型。

<demo src="../example/demos/FormFieldText.zh-CN.tsx"></demo>

### 开关与勾选字段

在同一表单里切换开关、单个复选框、复选框组和单选组的编辑方式，确认后的值会更新下方模型。

<demo src="../example/demos/FormFieldChoice.zh-CN.tsx"></demo>

### 下拉选择字段

尝试筛选分组选项、选择最多三台设备、输入团队名称或清空人员字段。

<demo src="../example/demos/FormFieldSelection.zh-CN.tsx"></demo>

### 直接／弹窗编辑的已选区域对照

`direct` 下拉只显示选项，已选标签与清空留在输入框；`popup` 编辑面板保留已选与清空，确认后提交。

<demo src="../example/demos/FormSelectionSummary.zh-CN.tsx"></demo>

### 层级选择字段

筛选并选择地区，比较仅保存末级值与保存完整地区路径的结果。

<demo src="../example/demos/FormFieldTree.zh-CN.tsx"></demo>

### 日期字段

对比单日期、日期范围、日期时间和日期时间范围，切换表单编辑方式时四个字段继续使用各自已提交的值。

<demo src="../example/demos/FormFieldDate.zh-CN.tsx"></demo>

### 时间字段

用同一个表单编辑单个时间与时间范围，切换直输和延迟编辑，观察确认后的时分写回模型。

<demo src="../example/demos/FormFieldTime.zh-CN.tsx"></demo>

### 进度与评分字段

修改进度和评分，查看两项提交值如何写回同一个表单模型。

<demo src="../example/demos/FormFieldRating.zh-CN.tsx"></demo>

### 附件字段

在本地添加或移除附件，确认编辑后在下方查看文件名和状态。

<demo src="../example/demos/FormFieldUpload.zh-CN.tsx"></demo>

## 校验与提交

### 跨字段校验与原生提交

“暂停跨字段校验”通过手动返回结果模拟异步校验；提交等待期间修改依赖字段、重置表单或卸载组件会使该次提交失效。

<demo src="../example/demos/FormCrossField.zh-CN.tsx"></demo>

### 清空时校验

`validateTrigger="clear"` 只在点击控件清空按钮时触发校验，普通输入不会触发；可主动校验或重置表单。

<demo src="../example/demos/FormClearTrigger.zh-CN.tsx"></demo>

### 表单控制

通过 Form 实例重置字段、清空校验、主动校验，并统一切换禁用或只读状态。

<demo src="../example/demos/FormController.zh-CN.tsx"></demo>

### 表单事件

使用 Button 的 `htmlType="submit"` 与 `htmlType="reset"` 触发原生表单提交和重置，并展示校验结果与当前模型。

<demo src="../example/demos/FormEvents.zh-CN.tsx"></demo>

## 字段呈现与交互

### 字段展示与确认提交

对比 `editMode`（`direct` / `popup`）、`readPretty` 阅读态与 `layout` 的组合及单项覆盖，弹窗取消不保存本次修改。

<demo src="../example/demos/FormFieldPresentation.zh-CN.tsx"></demo>

### 校验展示状态

显式 `validateStatus` 只控制展示外观（`success` / `warning` / `danger` / `validating`），不改变实际校验结果。

<demo src="../example/demos/FormPresentationStatus.zh-CN.tsx"></demo>

### 独立面板操作区

对比默认面板操作区与通过 `renderActions` 自定义的面板确认操作。

<demo src="../example/demos/FormFieldPanelActions.zh-CN.tsx"></demo>

### 确认事件来源

在弹窗模式中打开字段、修改并保存，观察真实确认事件来源的记录变化。

<demo src="../example/demos/FormChangeSource.zh-CN.tsx"></demo>

## 动态与异步字段

### 多字段异步聚合

两个独立本地 Promise 规则分别等待手动返回，可测试原生异步提交的最新提交生效与命令式校验聚合行为。

<demo src="../example/demos/FormAsyncFields.zh-CN.tsx"></demo>

### 禁用、只读与异步确认

在弹窗字段 `beforeCommit` 异步保存期间切换保存结果，或在等待期间禁用、只读或重置表单，观察草稿是否提交。

<demo src="../example/demos/FormPresentationState.zh-CN.tsx"></demo>

### 异步校验的返回顺序

先校验非 `admin` 用户名再校验 `admin`，先返回最新结果再返回最早结果，观察旧错误不会覆盖最新字段状态。

<demo src="../example/demos/FormAsyncRace.zh-CN.tsx"></demo>

### 日期范围的跨页边界

比较日期、月份、年份范围中禁用项（2027-01-01、2026-12、2100 年）的不可作为端点但可跨过的行为。

<demo src="../example/demos/FormFieldRangeBoundaries.zh-CN.tsx"></demo>

### 异步提交的输入归属

提交等待期间修改输入后再返回旧结果，提交次数保持为 0；重新提交并返回最新结果才会触发提交通知。

<demo src="../example/demos/FormSubmitInputs.zh-CN.tsx"></demo>

### 动态字段与重置初值

复用同一个 `FormItem` 切换绑定 `a` / `b` 字段，各自保留首次绑定的初始值并在重置时恢复。

<demo src="../example/demos/FormFieldIdentity.zh-CN.tsx"></demo>

## FormItem 表单项

### 外置标签

传入 `label` 后使用外置标签，并通过 `layout="vertical"` 纵向排列。

<demo src="../example/demos/FormVerticalLabel.zh-CN.tsx"></demo>

### 左右布局

使用 `layout="horizontal"` 横向排列标签与控件。

<demo src="../example/demos/FormHorizontalLayout.zh-CN.tsx"></demo>

### 浮动 Placeholder（不写 label）

不传 `label` 时不渲染外置标签，Input 继续使用浮动 placeholder。

<demo src="../example/demos/FormFloatingPlaceholder.zh-CN.tsx"></demo>

### 帮助与额外信息

`help` 展示帮助说明，`extra` 展示额外信息。

<demo src="../example/demos/FormHelpExtra.zh-CN.tsx"></demo>

### 自定义表单控件

自定义控件通过 `useFormItem` 与 `useFormErrorDescription` 接入错误态、禁用／只读继承和校验触发器。

<demo src="../example/demos/FormCustomControl.zh-CN.tsx"></demo>

### 交互状态切换

切换整张表单的 `disabled` 与 `readOnly` 状态，观察同一字段数据的状态继承效果。

<demo src="../example/demos/FormStateLab.zh-CN.tsx"></demo>

### 桌面与移动的同场景展示

点击部门、日期或时间打开弹窗，先修改后取消，再修改并确认，比较下方已提交模型。

<demo src="../example/demos/FormPlatformPresentation.zh-CN.tsx"></demo>

### 巡检任务完整流程

填写、校验、确认、模拟失败与重试；返回修改不会覆盖已提交记录。

<demo src="../example/demos/InspectionTaskWorkflow.zh-CN.tsx"></demo>

### 空值标记与必填校验

接口用 `-1` 表示未选择；初始校验显示必填错误，选择部门后校验通过，点击清空恢复 `-1`。

<demo src="../example/demos/FormEmptyValuesValidation.zh-CN.tsx"></demo>

### 阅读空文案与配置继承

初始阅读模式下演示字段 `emptyText` 优先级（字段 > FormItem > Form），数字 `0` 仍保持可见。

<demo src="../example/demos/FormReadingPlaceholders.zh-CN.tsx"></demo>

## 更多示例

### 通知设置与开关表单

演示受控开关、表单锁定、单字段解除禁用以及原生提交和重置状态。

<demo src="../example/demos/FormDemo.zh-CN.tsx"></demo>

### 复杂字段与错误定位

演示嵌套字段路径配置以及校验失败时的自动滚动定位。

<demo src="../example/demos/FieldScroll.zh-CN.tsx"></demo>

### 动态添加控件共用标签

先点击单个字段标签聚焦输入框；添加电话号码后，共用可见标签为组合命名且各控件拥有独立名称。

<demo src="../example/demos/FormNamedGroup.zh-CN.tsx"></demo>

### 滑块标签和帮助区

点击配送距离标签聚焦滑块，距离说明显示在独立的帮助区。

<demo src="../example/demos/FormPortalSliderLabel.zh-CN.tsx"></demo>

### 布局切换与表单项覆盖

切换布局、锁定表单或查看保存值，配送备注仍按自己的设置纵向排列并可单独编辑。

<demo src="../example/demos/FormLayoutState.zh-CN.tsx"></demo>

### 自定义表单字段

通过 `useFormItem` 与 `FormItemInstance` 在自定义原生输入框中接入单字段校验与重置。

<demo src="../example/demos/FormFieldDemo.zh-CN.tsx"></demo>

### 跨字段提交校验

演示通过函数规则访问同表单另一字段值进行一致性校验与提交。

<demo src="../example/demos/CrossFieldSubmit.zh-CN.tsx"></demo>

### 独立字段校验

演示使用 `MpForm.useValidation` 脱离表单实例管理单字段校验与清除。

<demo src="../example/demos/FormValidationDemo.zh-CN.tsx"></demo>

### 保存草稿与重置初值

验证弹窗编辑未确认草稿与整表重置初值之间的协作行为。

<demo src="../example/demos/ResetEditors.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的说明

验证在 Shadow DOM 中延迟编辑滑块与表单错误提示的无障碍关联。

<demo src="../example/demos/ShadowEditorDescription.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的选项说明

验证在 Shadow DOM 中选择类控件与表单错误描述的无障碍关联。

<demo src="../example/demos/ShadowChoiceDescription.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的 Select 搜索反馈

验证在 Shadow DOM 中 `Select` 搜索提示与错误描述的关联。

<demo src="../example/demos/ShadowSelectDescription.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的提及反馈

验证在 Shadow DOM 中 `Mention` 输入提示与错误描述的关联。

<demo src="../example/demos/ShadowMentionDescription.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的级联选择错误提示

直接编辑时表单提示关联到字段；弹层编辑时由对话框承载提示，搜索框保留自身搜索语义。

<demo src="../example/demos/ShadowCascaderDescription.zh-CN.tsx"></demo>

### 编辑模式继承

切换表单的编辑模式，第一个字段继承表单配置，第二个字段始终直接编辑。

<demo src="../example/demos/FormDeferredInheritance.zh-CN.tsx"></demo>

### 异步提交归属校验

在异步校验等待期间切换校验规则使旧提交失效，再次提交采用新规则。

<demo src="../example/demos/AsyncSubmission.zh-CN.tsx"></demo>

### 隐藏后恢复校验

演示字段隐藏再重新展示后的校验状态恢复行为。

<demo src="../example/demos/ActivityValidation.zh-CN.tsx"></demo>

### 重试字段校验

演示单字段校验失败后修改输入并重试校验的流程。

<demo src="../example/demos/RetryFieldValidation.zh-CN.tsx"></demo>

## 基础示例

### 基础用法

选择一项，再清除已选值。

<demo src="../example/demos/BasicSelection.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

<demo src="../example/demos/AppearanceStates.zh-CN.tsx"></demo>

### 表单控件尺寸对照

切换五档尺寸和三种变体，清除并恢复选中值，比较单行标签与其他表单控件。

<demo src="../../field-decorator/example/demos/ControlSizes.zh-CN.tsx"></demo>

## 选择模式与选项

### 多选

比较两种多选的标签呈现。

<demo src="../example/demos/MultipleSelection.zh-CN.tsx"></demo>

### 分组与选项组合

从分组路线中选择配送站点。

<demo src="../example/demos/SelectDemo.zh-CN.tsx"></demo>

### 单选确认

分别选择 Beta，观察立即生效和确认后生效的区别。

<demo src="../example/demos/SelectSingleConfirmation.zh-CN.tsx"></demo>

### 同名选项与不同值

移除第二个“设备”标签，只会移除 ID 2，ID 1 仍然保留。

<demo src="../example/demos/SelectDistinctValues.zh-CN.tsx"></demo>

### 标签与绑定值

<demo src="../example/demos/SelectValueMapping.zh-CN.tsx"></demo>

### 选项数据

<demo src="../example/demos/SelectOptionData.zh-CN.tsx"></demo>

### 字段映射

<demo src="../example/demos/SelectFieldNames.zh-CN.tsx"></demo>

### 创建选项

输入列表中没有的货品集合名，再选择生成的候选。后续搜索仍能看到原有目录。

<demo src="../example/demos/SelectCreateOption.zh-CN.tsx"></demo>

### 回退选项

当前页目录可能没有已保存的线路。可单独提供它的标签，并决定额外选项是否出现在菜单。

<demo src="../example/demos/SelectFallbackOption.zh-CN.tsx"></demo>

### 分组间距

展开菜单，比较标题间距及标题与选项文字的起始对齐。

<demo src="../example/demos/SelectGroupSpacing.zh-CN.tsx"></demo>

## 搜索与过滤

### 子组件选项组合

<demo src="../example/demos/SelectChildOptions.zh-CN.tsx"></demo>

### 清空筛选中的草稿

搜索港口后清空草稿。搜索词会清空，禁选的保留站点仍保持选中。确认后保存剩余站点。

<demo src="../example/demos/ClearDraftSearch.zh-CN.tsx"></demo>

### 查询保留

切换直排和弹窗编辑，比较关闭后重新打开时的搜索词。

<demo src="../example/demos/RetainedQuery.zh-CN.tsx"></demo>

### 输入法搜索

在直接编辑和弹层中输入“上海”，确认候选后再选提货点。

<demo src="../example/demos/PickupSearch.zh-CN.tsx"></demo>

### 搜索匹配规则

切换匹配字段和大小写规则，输入 Apple、apple 或 USER_A。打开弹层后，可点击搜索框旁的**清空搜索**恢复全部选项并保留已选值。

<demo src="../example/demos/SelectSearchMatching.zh-CN.tsx"></demo>

### 虚拟列表与滚动

打开包含 240 个站点的列表，按 End 跳到最后一个选项。下拉底部显示滚动和触底事件。

<demo src="../example/demos/SelectVirtualScroll.zh-CN.tsx"></demo>

## 内容与下拉定制

### 自定义图标

<demo src="../example/demos/SelectCustomIcons.zh-CN.tsx"></demo>

### Picker 弹层

<demo src="../example/demos/SelectPickerPopup.zh-CN.tsx"></demo>

### 列表弹层

<demo src="../example/demos/SelectListPopup.zh-CN.tsx"></demo>

### 自定义已选内容

用一段摘要展示当前选择。

<demo src="../example/demos/SelectedSummary.zh-CN.tsx"></demo>

### 选中标签配置

为选中标签设置语义色。按 Backspace 时保留受保护标签，折叠标签用数量表示。

<demo src="../example/demos/SelectTagOptions.zh-CN.tsx"></demo>

### 下拉菜单头尾

输入没有匹配项的搜索词，再切换是否保留下拉菜单头尾。

<demo src="../example/demos/SelectMenuRegions.zh-CN.tsx"></demo>

### 复杂插槽组合

<demo src="../example/demos/SelectPresentationSlots.zh-CN.tsx"></demo>

### 候选的外部操作

展开候选后，可在列表外查看北区门店的营业时间。操作该按钮后，仍可返回输入框，用方向键和 Enter 选择取货点。

<demo src="../example/demos/ExternalOptionAction.zh-CN.tsx"></demo>

## 值模型与联动

### 清除选择

<demo src="../example/demos/SelectClearIcons.zh-CN.tsx"></demo>

### 候选高亮与表单数据流

<demo src="../example/demos/SelectSelectionDataFlow.zh-CN.tsx"></demo>

### 空值识别与清空输出

依次清空三个选择框，比较模型返回值。

<demo src="../example/demos/SelectEmptyValues.zh-CN.tsx"></demo>

### 清空必填单选

<demo src="../example/demos/RequiredPopupClear.zh-CN.tsx"></demo>

### 联动选择

先选区域，再选该区域的站点。更换区域时清空旧站点，使保存值始终归属当前候选列表。

<demo src="../example/demos/SelectLinkedFields.zh-CN.tsx"></demo>

### 交互状态切换

<demo src="../example/demos/SelectFieldStates.zh-CN.tsx"></demo>

### 交互状态对比

打开直排下拉后，将字段设为禁用或只读。恢复编辑后，菜单会等待用户再次打开。

<demo src="../example/demos/SelectInteractionGuard.zh-CN.tsx"></demo>

## 异步数据与搜索

### 加载状态

切换加载状态，比较默认指示器、底部加载线和多选操作。

<demo src="../example/demos/LoadingIndicator.zh-CN.tsx"></demo>

### 异步选项与重新加载

验证请求失败时的已选标签和刷新后的回显。

<demo src="../example/demos/SelectFocusAndRefresh.zh-CN.tsx"></demo>

### 远程搜索与取消

比较关闭列表时取消的查询和刷新时重新发送的查询。

<demo src="../example/demos/SelectSearchCancellation.zh-CN.tsx"></demo>

### 异步设备与编号回显

加载设备列表，观察已有的 ID 如何回显为设备名称。最多可选择三个设备。

<demo src="../example/demos/SelectAsyncDevices.zh-CN.tsx"></demo>

### 函数属性：初始化与搜索

<demo src="../example/demos/SelectRequestOptions.zh-CN.tsx"></demo>

### 替换异步候选来源

切换目录或提供空数组，再让旧请求返回，验证只有当前来源能提供选项。

<demo src="../example/demos/SelectAsyncReplacement.zh-CN.tsx"></demo>

### 共用异步数据源

<demo src="../example/demos/SelectSharedSource.zh-CN.tsx"></demo>

### 共享已加载的候选数据

父组件只加载一次目录，两处 Select 接收同一份选项数组和加载状态。

<demo src="../example/demos/SelectSharedDevices.zh-CN.tsx"></demo>

## 配置与生命周期

### 复制与编辑

<demo src="../example/demos/SelectOpenTarget.zh-CN.tsx"></demo>

### 自定义触发器

用应用自己的按钮打开选择列表。

<demo src="../example/demos/CustomTrigger.zh-CN.tsx"></demo>

### 配置弹层位置

<demo src="../example/demos/SelectPlacementComparison.zh-CN.tsx"></demo>

### 透传配置边界与优先级

通过外部按钮控制展开状态。嵌套配置让宽 272 px 的菜单在较窄的字段上方展开。切换复选框可比较两种挂载位置。

<demo src="../example/demos/SelectPassthrough.zh-CN.tsx"></demo>

### 停用与恢复选择器

<demo src="../example/demos/SelectMenuLifecycle.zh-CN.tsx"></demo>

### 重新打开时恢复高亮

打开列表后用方向键移动高亮。关闭或停用字段，再重新打开，确认列表回到已保存站点。

<demo src="../example/demos/SelectSchedulerLifecycle.zh-CN.tsx"></demo>

### 结束滑块拖动

<demo src="../example/demos/SelectThumbLifecycle.zh-CN.tsx"></demo>

### 滚动菜单的停用与重新挂载

<demo src="../example/demos/SelectScrollbarLifecycle.zh-CN.tsx"></demo>

### 滚动位置与事件计数

用滚轮或拖动滑块滚动选项。若要在拖动中关闭，可先聚焦字段并按 Enter 打开，按住滑块拖动时再按 Esc。重新打开后查看滚动位置和计数。

<demo src="../example/demos/SelectScrollLifecycle.zh-CN.tsx"></demo>

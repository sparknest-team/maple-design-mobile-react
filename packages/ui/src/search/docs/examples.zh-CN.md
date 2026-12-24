先看关键词与提交，再看字段模型，最后接入历史记录和自定义展示；业务请求由外部处理。

### 介绍

搜索组件用于在列表、结果页或顶部工具栏中输入关键词并触发查询，内置搜索图标、清除按钮和可选取消按钮。

`emptyValue` 指定当前组件已有清空动作的输出；省略时采用该组件默认返回。具体类型以组件 API 为准。它不改变 `emptyValues` 的识别规则，也不改变 Form reset 的初始值。

## 基础示例

### 基础用法

<demo src="../example/demos/KeywordSearch.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

### 搜索框形状

<demo src="../example/demos/SearchShapes.zh-CN.tsx"></demo>

## 数据与选项

### 搜索按钮

<demo src="../example/demos/TicketSearchButton.zh-CN.tsx"></demo>

### 带下拉字段选择

<demo src="../example/demos/TicketSearchFields.zh-CN.tsx"></demo>

### 搜索历史

组件不会内置持久化；业务侧可在 `onSearch` 回调中接收并保存 `result.recentSearches`。

<demo src="../example/demos/SavedTicketQueries.zh-CN.tsx"></demo>

## 自定义与插槽

### 历史展示与插槽

<demo src="../example/demos/SwitchSearchPresentation.zh-CN.tsx"></demo>

## 内容与展示

### 取消按钮

<demo src="../example/demos/CancelTicketSearch.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态切换

适用于关键词输入与搜索提交。调整禁用、只读，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

<demo src="../example/demos/SearchInteractionStates.zh-CN.tsx"></demo>

### 状态

<demo src="../example/demos/SearchLoadingFeedback.zh-CN.tsx"></demo>

### 原生表单与弹层身份

活动关键词输入独占配置的 id；外侧参照和关闭后缓存的输入使用不同内部 id，并退出辅助技术和 Tab 顺序。可见 label 关联对应输入，`ariaLabel` 优先于标签文案；字段选择器提供字段选择语义，关键词输入使用独立名称。

原生 FormData 始终由外侧参照输入提供一份 name/value；弹层编辑器即时更新同一模型，不重复提交 name。需要弹层参与 HTML 必填等约束校验时，请给表单设置 id，并用 `form` 显式关联。关闭时编辑器释放表单校验归属，缓存输入不会拦截后续提交。

popup 中输入即时更新受控值；`onCancel` 结束历史界面，业务负责取消自己的请求。非空 `recentSearches` 才会打开历史界面，切换为阅读模式会释放历史状态。`loading` 由业务控制，编辑仍可用，重复搜索被阻止；普通 `onSearch` / `onChange` 通知返回的 Promise 不控制等待。

<demo src="../example/demos/SearchNativeForm.zh-CN.tsx"></demo>

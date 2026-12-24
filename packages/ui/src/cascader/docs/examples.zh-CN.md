逐级选择地区、部门等树形数据。

## 基础示例

### 保存完整路径

选择西湖区后，绑定值包含省、市、区三级编码。

<demo src="../example/demos/SelectionModes.zh-CN.tsx"></demo>

## 外观与状态

### 字段外观

<demo src="../example/demos/FieldAppearance.zh-CN.tsx"></demo>

## 选择模式与路径

### 多选与确认

点复选框选择或取消，点文字进入下一级。弹窗多选默认在确认后提交；取消会保留上次提交的值。

<demo src="../example/demos/RegionMultiple.zh-CN.tsx"></demo>

### 只保存末级值

绑定值只包含最后选中的编码。不同分支可能使用相同编码时，请开启 `pathMode` 保存完整路径。

<demo src="../example/demos/RegionLeafValue.zh-CN.tsx"></demo>

## 搜索与展示

### 按路径搜索

默认按路径上的名称匹配。设置 `searchFields={['label', 'value']}` 可同时搜索名称和编码。

<demo src="../example/demos/CaseSensitiveSearch.zh-CN.tsx"></demo>

### 独立选择面板

直接在页面中展示选项。切换多选和路径模式，观察下方绑定值。

<demo src="../example/demos/PanelReview.zh-CN.tsx"></demo>

## 交互与控制

### 禁用、只读与错误状态

<demo src="../example/demos/FieldStates.zh-CN.tsx"></demo>

## 配置与组合

### 控制弹层的位置

用 `triggerProps` 设置位置和偏移，用 `open` 与 `onOpenChange` 控制展开。

<demo src="../example/demos/PopupControl.zh-CN.tsx"></demo>

### 只从图标展开

需要让用户选中并复制字段文字时，可把打开区域设为右侧图标。

展开后按 ↓ 进入选项，上下键移动，左右键按阅读方向进入子级或返回父级，空格选择，Tab 离开。搜索框中的左右键可移动光标。自定义选项里的按钮或链接可以独立操作。

在 Shadow DOM 中使用搜索时，可设置 `popupContainer={false}` 让弹层与输入框位于同一个根中，保留 `aria-controls` 与单选搜索的 `aria-activedescendant` 关联。

<demo src="../example/demos/OpenTriggerTarget.zh-CN.tsx"></demo>

## 异步加载与回显

### 按需加载下一级

展开分组后调用 `done(children)` 填入子项。请求失败时调用 `done()`，用户可以再次展开重试。

<demo src="../example/demos/load-more.zh-CN.tsx"></demo>

### 用已保存的 ID 显示设备名称

先有设备路径，再加载选项。通过 `fieldNames` 指定接口中的名称、编码和子节点字段。

<demo src="../example/demos/async-devices.zh-CN.tsx"></demo>

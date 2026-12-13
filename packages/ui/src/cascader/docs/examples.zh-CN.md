## 选择地区

### 保存完整路径

选择西湖区后，绑定值包含省、市、区三级编码。

<demo src="../example/demos/SelectionModes.zh-CN.tsx"></demo>

### 只保存末级值

绑定值只包含最后选中的编码。不同分支可能使用相同编码时，请开启 `path-mode` 保存完整路径。

<demo src="../example/demos/RegionLeafValue.zh-CN.tsx"></demo>

### 多选与确认

点复选框选择或取消，点文字进入下一级。弹窗多选默认在确认后提交；取消会保留上次提交的值。

<demo src="../example/demos/RegionMultiple.zh-CN.tsx"></demo>

### 确认相同的已保存路径

取消勾选北区，再勾选北区并确认。同一组路径继续保留，保存次数仍为零。

<demo src="../example/demos/PickupRouteDraft.zh-CN.tsx"></demo>

### 严格选择模式

勾选父项可选中所有可用子项。开启严格模式后再次勾选父项，仅保存父项自己的值。

<demo src="../example/demos/StrictBranchSelection.zh-CN.tsx"></demo>

### 管理已选路径

点击已选数量查看、移除或清空草稿中的路径。清空时保留已禁用的码头。首次确认会模拟保存失败，保留草稿供重试。

<demo src="../example/demos/ManageSelectedPaths.zh-CN.tsx"></demo>


## 外观与状态

### 字段外观

<demo src="../example/demos/FieldAppearance.zh-CN.tsx"></demo>

## 搜索与编辑

### 按路径搜索

默认按路径上的名称匹配。设置 `searchFields={["label", "value"]}` 可同时搜索名称和编码。

<demo src="../example/demos/CaseSensitiveSearch.zh-CN.tsx"></demo>

### 输入法搜索

<demo src="../example/demos/SearchComposition.zh-CN.tsx"></demo>

### 只从图标展开

需要让用户选中并复制字段文字时，可把打开区域设为右侧图标。

展开后按 ↓ 进入选项，上下键移动，左右键按阅读方向进入子级或返回父级，空格选择，Tab 离开。搜索框中的左右键可移动光标。自定义选项里的按钮或链接可以独立操作。

在 Shadow DOM 中使用搜索时，可设置 `popupContainer={false}` 让弹层与输入框位于同一个根中，保留 `aria-controls` 与单选搜索的 `aria-activedescendant` 关联。

<demo src="../example/demos/OpenTriggerTarget.zh-CN.tsx"></demo>

### 编辑入口的加载反馈

<demo src="../example/demos/PopupReferenceLoading.zh-CN.tsx"></demo>

### 禁用、只读与错误状态

<demo src="../example/demos/FieldStates.zh-CN.tsx"></demo>

### 控制弹层的位置

用 `triggerProps` 设置位置和偏移，用 `open / onOpenChange` 控制展开。

<demo src="../example/demos/PopupControl.zh-CN.tsx"></demo>

## 异步数据与独立面板

### 按需加载下一级

<demo src="../example/demos/load-more.zh-CN.tsx"></demo>

### 用已保存的 ID 显示设备名称

<demo src="../example/demos/async-devices.zh-CN.tsx"></demo>

### 从自定义按钮打开选择面板

<demo src="../example/demos/CascaderInlineMenu.zh-CN.tsx"></demo>

### 独立选择面板

直接在页面中展示选项。切换多选和路径模式，观察下方绑定值。

<demo src="../example/demos/PanelReview.zh-CN.tsx"></demo>

### 独立虚拟选择面板

聚焦首项后按向上方向键跳到末项，再按一次会跳过禁用的库区 58。可切换多选和路径保存，或展开按需加载的库区。

<demo src="../example/demos/VirtualPanel.zh-CN.tsx"></demo>

### 替换正在加载的分支

打开港口并点击原泊位发起加载。替换选项后点击新泊位，先交付旧请求，再交付当前请求。界面只显示新泊位子项。

<demo src="../example/demos/ChildSourceReplacement.zh-CN.tsx"></demo>

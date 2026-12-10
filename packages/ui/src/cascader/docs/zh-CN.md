# 级联选择器

[API 参考](./api.zh-CN.md)

使用 `Cascader` 逐级选择配送区域。打开字段，选择区域后再选择站点。`pathMode` 让 `onChange` 收到从区域到站点的完整值数组。多选模式默认在确认后提交。需要始终显示选项时，可单独渲染 `CascaderPanel`。

[配送区域完整示例](../example/demos/CascaderDemo.zh-CN.tsx)

第二个字段支持直接输入站点名称。按 ↓ 高亮匹配站点，再按 Enter 选中完整路径。第三个字段预选了两个停靠站，使用标签的移除按钮即可单独取消该站点。

## 较长的选项列

在 `Cascader` 上设置 `virtualListProps={{ height: 240, estimatedSize: 32, fixedSize: true }}`，可让每一级选项列仅渲染当前窗口附近的行。各行高度相同时可开启固定行高。上下方向键会跳过禁用项，也可以移到当前窗口之外的选项。

直接编辑时设置 `hint` 可显示浮动提示。已有 Form.Item 外置标签时使用外置标签。

## 字段和面板默认值

包根和 `/cascader` 子路径均导出 `cascaderProps`、`cascaderPanelProps`。通过 `Cascader.setPropsDefaults({ editMode: "direct", size: "sm" })` 配置字段。独立面板有自己的配置，例如 `CascaderPanel.setPropsDefaults({ pathMode: true })`。组件上显式传入的属性优先，给对应配置项传入 `undefined` 可恢复内置默认值。

未指定初始选值时，普通单选默认为空字符串，路径单选默认为 `undefined`，多选每次创建新的空数组。

可用 `renderOption` 自定义每列的选项内容，参数包含原始选项和完整路径。搜索结果默认显示格式化路径，开启 `searchOptionOnlyLabel` 后也会使用自定义选项。 在搜索结果中，可以通过自定义按钮执行查看详情等操作。点击该按钮会保留原选值。点击结果文字或多选框可选择该项。

字段控件的聚焦和失焦可通过 `onFocus`、`onBlur` 监听。字段与选项面板处理键盘导航前会调用 `onKeyDown`；在回调中调用 `event.preventDefault()` 可以取消本次按键打开面板或选择选项的操作。

移动端弹层每次显示一级选项。点击顶部的层级按钮可返回上一级重新选择。聚焦父选项后按右方向键进入下一级，按左方向键返回父选项。

直接编辑模式可通过 `prefix`、`suffix` 和 `loadingIcon` 自定义前缀、后缀和加载图标。自定义清空按钮时，将 `renderClearIcon` 提供的 `buttonProps` 展开到按钮上，即可保留可访问名称和清空行为。

直接编辑模式用 `renderLabel(item)` 自定义每个已选标签，或用 `renderSelected()` 替换整组选中内容。单选字段输入搜索词时会隐藏已选标签。触发按钮用 `renderArrowIcon({ focus, menuOpen })` 显示箭头，打开可搜索面板后改用 `renderSearchIcon()`。

打开编辑弹层时，可以直接看到已选末级选项所在的列。浏览其他分支不会改变已提交的值。如果选项更新后，原先的末级节点变成了父节点，字段会按 `fallbackOption` 显示该路径；开启 `checkStrictly` 后可以直接选择并显示父节点。

## 异步选项

已有路径值可以先于选项到达。加载设备树后，字段按自定义字段名回显标签。按需加载时，调用 `done(children)` 添加子项，调用 `done()` 可重新请求。替换选项后，旧请求返回的子项不会进入新树。

[设备树与编辑方式](../example/demos/async-devices.zh-CN.tsx)

[按需加载、重试与过期回调](../example/demos/load-more.zh-CN.tsx)

[在自定义按钮上打开级联菜单](../example/demos/CascaderInlineMenu.zh-CN.tsx)

## 输入法搜索

输入法组词结束后才发布搜索词并执行远程搜索。[查看完整示例](../example/demos/SearchComposition.zh-CN.tsx)

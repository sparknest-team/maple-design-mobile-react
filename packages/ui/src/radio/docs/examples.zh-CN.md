基础示例随站点语言切换显示文案，业务值和选中状态不会随语言变化。分组示例覆盖父级接受/拒绝更新、只读和异步选项回显；移除选项不会清空业务值。外层 Space 纵向布局使用 `direction="column"`，选择组自身纵向使用 `orientation="vertical"`。

在一组备选项中进行单选。

## 基础示例

### 基本使用

<demo src="../example/demos/RadioDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

### 禁用

<demo src="../example/demos/Disabled.zh-CN.tsx"></demo>

### 只读

<demo src="../example/demos/ReadOnly.zh-CN.tsx"></demo>

## 分组与布局

### 单选组声明方式

比较子项与 `options` 声明，选择不同项观察组值；自定义字段与异步数据仍单独展示。

::: details 配置说明与使用限制

#### 单选框组

在单选框组中，需要给 `Radio` 设置 `value` 用来标识，单选框组会绑定选择的标识。

#### 选项式 API

通过 `options` 属性设置子元素。

:::

<demo src="../example/demos/GroupDeclarations.zh-CN.tsx"></demo>

### 垂直布局

单选组继承来源 `dir`。RTL 的左右方向键按可见方向移动，跳过禁用项；上下键、Home/End 保持逻辑顺序。普通与按钮式单选组均保留单一 Tab 入口，方向切换不修改已选业务值。

> 单选框及单选框组的表单校验请使用 [FormItem 组件](/zh-CN/components/form/)。

<demo src="../example/demos/VerticalLayout.zh-CN.tsx"></demo>

### 分组状态与只读

`value !== undefined` 表示受控，父级不回写时保留原值；`defaultValue` 只初始化非受控值。分组内只由 Group 发出 `onValueChange → onChange(value, event?)`，并通知 FormItem 一次，子项不重复发值变化事件。

原生输入的选中值、ARIA 状态和选中样式与模型保持一致。受控分组拒绝选择时，同时恢复原选中项和被点击项；标签、Enter 和空格激活各只提出一次更新。

Group 的 `disabled`、`readOnly`、`status` 未设置时继承表单，显式值（如 `false` 或 `'default'`）可以覆盖表单；子项不能绕过 Group 的禁用或只读限制。

<demo src="../example/demos/GroupState.zh-CN.tsx"></demo>

### 分段尺寸

支持 `variant="capsule"`（胶囊圆角分段）、`variant="enclosed"`（矩形围合分段）与 `variant="outline"`（紧贴线框按钮）。RadioGroup 的 `size` 支持 `xs / sm / md / lg / xl`，联动调整分段高度、字号、内边距与最小宽度比例；普通圆形 Radio 不随 `size` 缩放。未设置时继承表单/全局尺寸，最终默认为 `md`。Group 的 `variant` 优先于子项。

<demo src="../example/demos/ButtonSizes.zh-CN.tsx"></demo>

## 选项与值模型

### 独立值模型与方法

Radio 的值为 `string / number / boolean` 或 `null`，`null` 表示未选中；重复点击已选项不会取消，父级可写 `null` 清空。

使用 `defaultValue` 初始化非受控值；受控提议被拒绝时保持原值。用户选择按 `onValueChange → onChange(value, event?)` 通知，命令式调用的 `event` 为 `undefined`。

提供 `select()`、`focus(options?)`、`blur()`。禁用禁止选择和聚焦，只读允许聚焦、禁止改值。Enter 按下与空格释放激活当前控件，长按不重复激活，失焦/停用会取消待处理的空格操作。

<demo src="../example/demos/ControlValue.zh-CN.tsx"></demo>

### 选项数据与标签

支持原始值或对象选项。`fieldNames` 映射 `label/value/disabled/readonly/indeterminate`；只读选项允许聚焦但不能改值，Checkbox 的半选仅用于展示。

`renderLabel` 接收 `{ data, checked }`，优先于标签渲染函数 `(data, checked) => ReactNode`。`data` 为保留业务字段的归一化副本，不修改输入对象；未提供标签时显示值的文字。

显式传入 `options` 时替代默认子节点，包括 `[]`；不传时使用 `children`。选项值限字符串、有限数字或布尔值；缺失/非法值及同类型重复值被忽略（保留第一项）。`false`、`0`、`''` 和 `'0'` 是不同选项。异步选项变更不反向修改模型。

RadioGroup 默认 `null`，表示未选中；外部写入 `null` 清空。`''` 是有效选项，不再作为空状态标记。

<demo src="../example/demos/OptionData.zh-CN.tsx"></demo>

### 自定义字段

通过 `fieldNames` 属性自定义 `options` 中数据的格式。

<demo src="../example/demos/MappedFields.zh-CN.tsx"></demo>

### 设置状态值

<demo src="../example/demos/ValueBinding.zh-CN.tsx"></demo>

## 交互与键盘

### 交互状态切换

适用于互斥选项。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

编辑方式依次取字段、FormItem、Form 的 `editMode`，默认 `direct`。弹出编辑时，确认保存草稿，取消保留原值。

需要校验保存操作时使用 `beforeCommit`。校验失败会保留编辑状态。

`emptyValue` 可显式设为 `null`（或 `() => null`），清空时原样提交 `null`；省略时保留组件原默认值。界面把 `null` 显示为空，不会把普通输入的空字符串自动转成 `null`。支持弹出编辑的字段中，清空先修改草稿，确认后提交，取消则保留原值。

候选属性 `options` 支持数组或 `(query, { signal }) => 数组/Promise`。加载、取消、过期结果隔离由组件内部处理，失败触发 `onLoadError`。单选/多选分组初始化以空字符串查询，搜索型字段在查询变化时调用；树形字段根数据与原有懒加载独立。

公共 `focus/blur` 从首次挂载即可调用。`focus` 会打开可编辑的延迟编辑器，等待其就绪后定位；禁用、只读或纯阅读时不因此打开。`blur` 只失焦当前目标，不重新打开。保存的方法不会绑定旧编辑器，关闭、切换模式、停用或卸载会取消排队调用。

<demo src="../example/demos/InteractionStates.zh-CN.tsx"></demo>

### 键盘导航

Tab 进入已选项（没有已选项时进入第一个可用项）；方向键循环，Home / End 跳到首尾，跳过禁用项。只读项可聚焦但不改变值。导航仅作用于当前分组，不拦截面板内其他按钮的键盘事件。

<demo src="../example/demos/KeyboardGroup.zh-CN.tsx"></demo>

## 控件与内容定制

### 原生控件与自定义图标

使用原生 radio input。Group 的 `name` 供原生表单提交，子项可覆盖。`aria-label` 作用于 input；组件管理的 `type`、`checked`、`disabled`、`tabIndex` 不允许覆盖。`checkedIcon` / `uncheckedIcon` 仅替换图标；`renderRadio` 替换全部可见内容，使用时须提供可访问名称。

<demo src="../example/demos/NativeControls.zh-CN.tsx"></demo>

### 修改图标和颜色

<demo src="../example/demos/HeartIcon.zh-CN.tsx"></demo>

## 异步选项

### 异步选项

开启“手动返回”后使用本地等待任务，不走默认定时器。连续加载两次，分别按新旧或旧新顺序返回：只有当前请求版本可替换选项、结束加载。移除选项使在途版本失效但保留业务选值；旧任务仍可手动返回。Applied/Ignored/Pending 显示应用、忽略及等待数，加载/返回不增加用户变更次数。版本保护和等待清理由示例业务加载器负责，不代表 Radio 自动解决网络竞争，也不访问外部服务。

选项载入、移除和外部值更新均不会反向触发值变化；未载入的已选值不会自动清理。重复选择当前值不再触发 `onChange`，`false`、`0`、空字符串按实际值比较。

示例以 800ms 本地延迟模拟加载。等待期间可设为设备 A 或清空选择，选项到达后按最新模型反显；这些外部操作不会增加用户变更次数。加载中移除选项会取消待完成任务，避免旧选项重新显示。

等待期间仍可用方向键选择已加载的选项；同值选项重新加载后保留当前焦点。加载提示保持稳定节点，避免提示显隐导致分组重新挂载；重复激活当前值不会增加变更次数。

<demo src="../example/demos/AsyncSelection.zh-CN.tsx"></demo>

独立 Checkbox 的 `checked` 在布尔模式下表示是否选中，在数组模式下表示选中选项的集合；`value` 是当前选项的标识。CheckboxGroup 的 `value` 是选中值数组。`defaultChecked` / `defaultValue` 只初始化非受控状态，不会回写父级绑定值。

### 介绍

基础示例随站点语言切换显示文案，业务值和选中状态不会随语言变化。分组示例覆盖父级接受/拒绝更新、只读和异步选项回显；移除选项不会清空业务值。外层 Space 纵向布局使用 `direction="column"`，选择组自身纵向使用 `orientation="vertical"`。

在一组备选项中进行多选。

## 基础示例

### 基本使用

<demo src="../example/demos/CheckboxDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

## 分组与布局

### 选项声明方式对比

比较子组件声明和 `options` 数据声明；两种方式都使用组值，字段映射和异步选项另见对应示例。

::: details 配置说明与使用限制

#### 复选框组

在复选框组中，必须给 `Checkbox` 设置 `value` 用来标识，复选框组会收集所有选择的标识。

#### 选项式 API

通过 `options` 属性设置子元素。

:::

<demo src="../example/demos/GroupDeclarations.zh-CN.tsx"></demo>

### 分组状态与只读

`value !== undefined` 表示受控，父级不回写时保留原值；`defaultValue` 只初始化非受控值。分组内只由 Group 发出 `onValueChange → onChange(value, event?)`，并通知 FormItem 一次，子项不重复发值变化事件。

Group 的 `disabled`、`readOnly`、`status` 未设置时继承表单，显式值（如 `false` 或 `'default'`）可以覆盖表单；子项不能绕过 Group 的禁用或只读限制。

<demo src="../example/demos/GroupState.zh-CN.tsx"></demo>

### 垂直布局

复选框标签及分组按来源 `dir` 排列，业务数组顺序不变。Space 保持切换语义，禁用/只读状态不因方向变化失效；切换 LTR/RTL 不自动勾选或清空选项。

<demo src="../example/demos/VerticalLayout.zh-CN.tsx"></demo>

## 选项与值模型

### 独立值模型与方法

Checkbox 的布尔模型始终返回 `boolean`；数组模型按 `value` 增删选项，不修改传入数组。`indeterminate` 只用于展示，由业务方计算，不会自动回写。

使用 `defaultChecked` 初始化非受控值；受控提议被拒绝时保持原值。用户选择按 `onValueChange → onChange(value, event?)` 通知，命令式调用的 `event` 为 `undefined`。

提供 `toggle(checked?: boolean)`、`focus(options?)`、`blur()`。禁用禁止选择和聚焦，只读允许聚焦、禁止改值。Enter 按下与空格释放激活当前控件，长按不重复激活，失焦/停用会取消待处理的空格操作。

<demo src="../example/demos/ControlValue.zh-CN.tsx"></demo>

### 选项数据与标签

支持原始值或对象选项。`fieldNames` 映射 `label/value/disabled/readonly/indeterminate`；只读选项允许聚焦但不能改值，Checkbox 的半选仅用于展示。

`renderLabel` 接收 `{ data, checked }`，优先于标签渲染函数 `(data, checked) => ReactNode`。`data` 为保留业务字段的归一化副本，不修改输入对象；未提供标签时显示值的文字。

显式传入 `options` 时替代默认子节点，包括 `[]`；不传时使用 `children`。选项值限字符串、有限数字或布尔值；缺失/非法值及同类型重复值被忽略（保留第一项）。`false`、`0`、`''` 和 `'0'` 是不同选项。异步选项变更不反向修改模型。

CheckboxGroup 使用 `(string | number | boolean)[]`，`max` 只接受 `number`，请使用 `max={2}`。

<demo src="../example/demos/OptionData.zh-CN.tsx"></demo>

### 自定义字段

通过 `fieldNames` 属性自定义 `options` 中数据的格式。

<demo src="../example/demos/MappedFields.zh-CN.tsx"></demo>

### 设置状态值

<demo src="../example/demos/ValueBinding.zh-CN.tsx"></demo>

## 选择与批量操作

### 最大选中数量

在复选框组中，可以通过设置 `max` 属性来限制最大选中数量。

> 复选框及复选框组的表单校验请使用 [FormItem 组件](/zh-CN/components/form/)。

<demo src="../example/demos/MaxChecked.zh-CN.tsx"></demo>

### 不确定状态

<demo src="../example/demos/Indeterminate.zh-CN.tsx"></demo>

### 分组批量方法

提供 `checkAll()` 和 `inverseAll()`，返回独立数组副本。仅操作已挂载且可编辑的子项，保留禁用、只读及未加载的已选值；重复值只要有一项被锁定，该值就不参与批量修改。

`checkAll` 保留原模型顺序，按当前 DOM 顺序追加未选值；`inverseAll` 先移除可编辑的已选值，再按 DOM 顺序加入此前未选值。新增选择遵守 `max`，不裁剪外部传入的超限值。

受控模式返回提议，需父级回写；拒绝的提议不保存。分组禁用/只读时只返回当前值副本。有实际变化才按 `onValueChange → onChange(value, undefined) → FormItem` 通知一次，无变化不发事件。

子项重排、挂载、卸载会同步更新候选。

<demo src="../example/demos/GroupMethods.zh-CN.tsx"></demo>

### 交互状态对比

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

::: details 配置说明与使用限制

#### 交互状态切换

适用于协议确认和独立勾选。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

:::

编辑方式依次取字段、FormItem、Form 的 `editMode`，默认 `direct`。弹出编辑时，确认保存草稿，取消保留原值。

需要校验保存操作时使用 `beforeCommit`。校验失败会保留编辑状态。

`emptyValue` 可显式设为 `null`（或 `() => null`），清空时原样提交 `null`；省略时保留组件原默认值。界面把 `null` 显示为空，不会把普通输入的空字符串自动转成 `null`。支持弹出编辑的字段中，清空先修改草稿，确认后提交，取消则保留原值。

候选属性 `options` 支持数组或 `(query, { signal }) => 数组/Promise`。加载、取消、过期结果隔离由组件内部处理，失败触发 `onLoadError`。单选/多选分组初始化以空字符串查询，搜索型字段在查询变化时调用；树形字段根数据与原有懒加载独立。

公共 `focus/blur` 从首次挂载即可调用。`focus` 会打开可编辑的延迟编辑器，等待其就绪后定位；禁用、只读或纯阅读时不因此打开。`blur` 只失焦当前目标，不重新打开。保存的方法不会绑定旧编辑器，关闭、切换模式、停用或卸载会取消排队调用。

CheckboxGroup 的 `checkAll/inverseAll` 仅由活动编辑器执行变更；延迟编辑器关闭、停用或卸载后调用，返回当前业务值的独立数组副本，不打开编辑器或发布模型变化。

<demo src="../example/demos/InteractionStates.zh-CN.tsx"></demo>

## 控件与插槽定制

### 原生控件与外观

Tab 聚焦，空格/Enter 切换；只读可聚焦，禁用不可聚焦。客户端半选通过原生 input 的 `indeterminate` 属性表达；组件管理原生选中状态，不采用传入的 `aria-checked`。SSR 首屏在 hydration 前无法保证向辅助技术传达半选状态。点击标签只激活一次。没有可见标签时设置 `aria-label`；`name` 传到原生输入，子项未设置时继承 Group。

`iconSize` 接受像素数字或 CSS 长度字符串，不是 `ComponentSize` 档位；默认图标 Cedar 为 14px、Maple 为 24px。实例颜色仅作用于普通状态，错误和禁用颜色优先。`renderCheckbox` 覆盖整个控件外观（也可在 Group 上统一设置），`checkedIcon`、`uncheckedIcon`、`indeterminateIcon` 仅替换对应图标。以上图标属性是装饰内容，不应放置另一个独立可聚焦控件。

<demo src="../example/demos/NativeControls.zh-CN.tsx"></demo>

### 修改图标和颜色

<demo src="../example/demos/HeartIcon.zh-CN.tsx"></demo>

### 自定义控件插槽

通过自定义控件渲染替换外观，仍使用相同的值模型和键盘操作。

<demo src="../example/demos/CustomIcons.zh-CN.tsx"></demo>

## 异步选项

### 异步选项

开启手动返回后，每次加载创建本地等待任务，可分别返回最早或最新任务验证两种乱序。示例业务加载器用版本保护忽略旧响应：旧结果不结束新加载、不清空选择、不释放 `max={2}` 名额，也不增加用户变更次数。移除使在途结果失效，新加载仍按保留模型反显；停用或卸载会结清等待并取消定时器。此保护属于示例业务逻辑，不代表组件自动处理网络竞争；不访问外部接口。

选项载入、移除和外部值更新均不会反向触发值变化；未载入的已选值不会自动清理。示例使用 800ms 本地延迟模拟请求；加载中移除选项会取消待完成的加载，避免旧结果重新显示。已选 `remote` 占一个名额，再选设备 A 后达到 `max={2}`，设备 B 将不可选；取消任一已选项会释放名额。外部超限值不会自动裁剪。

等待期间可用空格或 Enter 操作已有选项；同值选项重载后保留键盘焦点和最新选择。加载提示保持稳定节点，避免显隐导致分组重新挂载，取消已选项后仍可继续选择并释放名额。

<demo src="../example/demos/AsyncSelection.zh-CN.tsx"></demo>

用来输入标签。FormItem 有错误消息时，输入框会关联错误描述，并保留已有的 `aria-describedby`。

标签自动换行，最多显示三行，超出后在输入框内滚动。候选面板仅在输入非空搜索内容且达到 `minSearchLength` 时展示，空输入聚焦不会展开，也不显示默认下拉箭头。

## 基础示例

### 基础用法

标签输入框的基本用法。

<demo src="../example/demos/InputTagBasic.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

### 标签输入尺寸与状态

比较尺寸和禁用/只读/错误外观，操作可编辑实例观察标签布局；空值协议保持独立。

<details>
<summary>配置说明与使用限制</summary>

#### 输入框状态

输入框有禁用、只读和错误三种状态。

#### 输入框尺寸

输入框分为 `xs`、`sm`、`md`、`lg`、`xl` 五种尺寸。

</details>

标签按阅读顺序排列，标签值的数组顺序保持不变。空输入时 Backspace 删除业务数组中最后一个可关闭标签；Enter 添加标签，输入法组合期间不触发标签提交或删除。

<demo src="../example/demos/InputTagAppearanceStates.zh-CN.tsx"></demo>

## 内容与展示

### 最多展示标签数量

设置最多展示标签数量。

标签和关闭按钮的外观由 Tag 控制；禁用、只读及不可关闭的标签不能通过关闭按钮移除。

标签关闭按钮的无障碍名称由本地化的关闭文字和标签显示名称组成，例如“关闭 小明”。自定义标签渲染的显示内容无法提取为纯文本时使用标签的 label；可通过对应项的 `tagProps.closeButtonAriaLabel` 指定完整名称。

<demo src="../example/demos/InputTagMaxVisible.zh-CN.tsx"></demo>

## 数据与选项

### 搜索并选择标签

<demo src="../example/demos/InputTagSearchCreate.zh-CN.tsx"></demo>

配置 `options` 后，输入或粘贴达到 `minSearchLength` 才搜索；数组按标签本地过滤，函数接收查询词和 `{ signal }`，返回候选数组。远程结果不再本地过滤。输入法组合完成后搜索，缩短输入或失焦会取消旧请求。加载中、无结果或失败时保留当前输入；配置候选后，Enter 优先选择高亮项；查询完成且无候选时，Enter 可添加原始输入。查询中、查询失败或候选被禁用时不会误创建。`autoCommitSingle` 默认关闭，仅在当前搜索完成且恰有一个未禁用候选时提交；多个结果需要手动选择。选中的 `value` 存入模型；初始值及已选项优先从当前 `options` 解析名称，缺少时依次使用 `fallbackOption`、当前实例缓存和原始值。重新挂载后可用 `options` 或 `fallbackOption` 恢复标题。

已选内容默认显示 `label`；`formatLabel` 可格式化文字，`renderLabel` 可自定义已选标签的内容。自定义渲染优先于格式化函数；它们不会改变搜索匹配或模型值。阅读态使用格式化文字，自定义阅读内容请使用 `renderRead`。

### 自定义已选内容

<demo src="../example/demos/InputTagCustomLabel.zh-CN.tsx"></demo>

## 加载与等待

### 受控加载

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `loading` | 业务显式控制的加载状态 | `boolean` | `false` |

通过 `loading` 显式展示等待；普通事件返回值不参与加载。`beforeCommit` 守卫按其契约管理内部等待状态。

<demo src="../example/demos/InputTagLoadingState.zh-CN.tsx"></demo>

### 粘贴链接并获取标题

粘贴或输入链接后模拟异步获取标题，唯一候选自动添加。模型保存原始链接，标签显示标题；示例不发送请求。

<demo src="../example/demos/LinkTitle.zh-CN.tsx"></demo>

### 字段状态与原生输入

`disabled`、`readOnly`、`status` 未设置时继承 FormItem / Form；InputGroup 可提供禁用、只读、尺寸和变体，字段显式值优先（`'default'` 可覆盖父级状态）。独立使用时默认变体为 `outline`。延迟编辑器遵守相同状态，编辑中禁用或只读会取消草稿。

`id`、`name`、`aria-*`、`data-*`、原生约束和键盘监听器传给实际 input，`className` / `style` 保留在外壳。`name` 提交的是独立的输入草稿，不会序列化标签数组。`inputValue` 控制输入草稿；与标签的 `value` 分开。组合输入只通知一次；被禁用、只读或关闭取消的组合输入不会在稍后提交。

`loading` 由业务控制；`loadingMode="default"`（默认）或 `"line"` 只调整反馈形态，不禁止输入。默认清空入口为 `type="button"` 的命名按钮，支持 Tab / Enter / Space；`renderClearIcon` 可定制入口并调用原有清空动作。清空保留独立输入草稿，并按原有顺序通知值更新与 `onClear`。

### 原始值反显

使用 `fallbackOption` 同步读取业务维护的展示数据。初始值只包含链接，点击按钮模拟业务数据到达；标题更新不会修改模型。

<demo src="../example/demos/InputTagFallbackLabels.zh-CN.tsx"></demo>

### 保存后异步反显

示例在内存中模拟保存 ID 数组，重新挂载组件后异步获取姓名。加载期间显示 ID，数据返回后通过同步 `fallbackOption` 反显姓名，保存值不变。实际业务需要自行保存数组并根据 ID 请求展示数据。

<demo src="../example/demos/AsyncFallbackRestore.zh-CN.tsx"></demo>

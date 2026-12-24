允许自由输入的单行文本框，候选用于快捷填写。

shouldOpen 控制是否允许展开，filterOption 控制逐项过滤；它们不是同一个设置。没有候选、禁用或只读时不会打开。自动补全不提供 list/picker 展示。

## 基础示例

### 基础输入与选择

<demo src="../example/demos/AutoCompleteDemo.zh-CN.tsx"></demo>

### 自定义文本提交

选择候选项立即提交；输入自定义文本后点击确认。

<demo src="../example/demos/CustomDraft.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 外观组合

适用于允许自由输入的候选提示。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

<demo src="../example/demos/AppearanceComparison.zh-CN.tsx"></demo>

## 匹配与候选列表

### 展开条件与过滤

清空不发 search，也不重新展开候选面板，包括从键盘聚焦的清空按钮回到输入框。受控值由父级决定：连续被拒绝的清空或选择仍各自发出 change 提议；已接受的候选选择只通知 Form 一次。

输入框与候选弹层继承来源 dir，自定义挂载容器不覆盖来源方向。左右光标键保持原生编辑行为，上下键选择候选、Enter 提交、Escape 关闭。候选更新期间保留正在组合的原生文本；组合结束后提交，不因重绘覆盖为旧模型值。

<demo src="../example/demos/MatchingPolicy.zh-CN.tsx"></demo>

### 大小写匹配

`searchFields` 是只读 `('label' | 'value')[]`，默认 `['label']`；多字段为 OR 匹配，大小写默认不敏感。配置 `['value', 'label']` 可同时搜索编码和名称，`fieldNames` 将语义字段映射到业务字段；空数组对非空查询不匹配任何项。value 采用字符串比较，不做对象深层搜索，对象值或拼音等复杂规则仍用自定义回调。自定义回调优先并自行决定大小写；远程结果使用原有关闭本地过滤协议。Cascader 保留路径语义，会检查路径各节点的配置字段。

<demo src="../example/demos/CaseSensitive.zh-CN.tsx"></demo>

### 分组间距

<demo src="../example/demos/GroupedSuggestionsFooter.zh-CN.tsx"></demo>

### 虚拟列表

<demo src="../example/demos/VirtualDevicePicker.zh-CN.tsx"></demo>

## 内容与字段定制

### 自定义字段与内容

<demo src="../example/demos/CustomFields.zh-CN.tsx"></demo>

### 外观与颜色

<demo src="../example/demos/FieldDecoration.zh-CN.tsx"></demo>

## 交互与键盘

### 交互状态对比

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

<details>
<summary>配置说明与使用限制</summary>

#### 交互状态切换

适用于允许自由输入的候选提示。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

</details>

本组件支持 `editMode`，字段 > FormItem > Form 逐层继承；支持值：`direct / popup`。非 direct 编辑模式通过字段值入口打开编辑面板。默认选中候选项即提交；自定义文本通过确认提交。设置 `needConfirm` 时选择也先编辑草稿并确认。取消、重置或启用 `readPretty` 时丢弃未提交的草稿。

需要校验保存操作时使用 `beforeCommit`。校验失败会保留编辑状态。

异步搜索时应在新请求开始时清除旧候选，并只采纳当前搜索词的最后一次响应。popup 内方向键与 Enter 操作当前候选；确认模式通过底部按钮提交，单选即时模式选中即提交。确认模式校验失败保留草稿；确认期间锁定编辑和关闭，表单重置会关闭 popup 并中止提交。请求归属应在关闭和重置时失效，完整示例见 Form 的“各类字段统一展示”。

候选列表与 Select 统一使用分组、选中、禁用样式，AutoComplete 样式变量默认跟随对应的 Select 变量。direct 模式的候选列表默认在输入框下方展开，随滚动更新位置；可通过 `triggerProps` 调整方向或开启自动翻转。延迟编辑层由字段展示层管理，候选列表仍由内部输入管理；两端保留各自公开 `editMode` 值。

<demo src="../example/demos/FieldStates.zh-CN.tsx"></demo>

### 键盘与无障碍

<demo src="../example/demos/KeyboardGuide.zh-CN.tsx"></demo>

选项分组与 Menu 使用一致的间距逻辑：标题行高 20px，上下各 4px 留白（总高 28px）；后续分组前额外留 8px，首组不添加组间距。标题与选项文字左对齐；AutoComplete 的标题缩进跟随其选项水平 padding 配置。

## 异步与配置

### 异步建议

<demo src="../example/demos/RemoteSuggestions.zh-CN.tsx"></demo>

### 透传配置边界与优先级

建议使用 `AutoCompleteTriggerOptions` 声明 `triggerProps`。候选列表的展开由内部输入/焦点与 `shouldOpen` 管理。顶层 `open` / `defaultOpen` / `onOpenChange` 属于字段延迟编辑层，不能直接控制候选列表。`disabled` 归顶层管理；不能用嵌套配置绕过只读/禁用。`placement`、`popupOffset`、样式等普通 Trigger 属性延续原透传。`popupContainer` 顶层明确传入时优先（包括 `false`），否则回退 `triggerProps.popupContainer`。内部 Trigger 展开监听继续执行；不要通过嵌套监听替代内部展开协议。

`AutoCompleteTriggerOptions` 是主动选用的安全配置子集，排除内部托管字段；`triggerProps` 保持 `TriggerProps` 宽类型，与 Select/Cascader 的现有协议一致。宽类型允许传入不代表能覆盖内部开关和禁用；专用类型用于在配置编写时提早检查职责边界。

```ts
import type { AutoCompleteTriggerOptions } from '@maple-design/ui-react/auto-complete'
```

<demo src="../example/demos/SuggestionPlacement.zh-CN.tsx"></demo>

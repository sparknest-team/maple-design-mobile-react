所有原生输入统一使用 `autocomplete="off"`，传入原生属性也不会开启自动填充。

### 介绍

多行纯文本编辑控件，适用于评论、反馈等较长内容的输入。

默认长度按 UTF-16 码元计算（emoji 通常占 2）；默认截断不会拆开有效的代理对，边界不足时舍去整个字符。若需按用户感知字符（字素簇）计数和裁剪，请配套提供 `wordLength` 与 `wordSlice`；自定义裁剪结果由业务负责。

## 基础示例

### 基础用法与值模型

`value` 用于受控值；`defaultValue` 只提供非受控初始值。

`modelModifiers={{ trim: true }}` 会在输入时使 `onValueChange` 去除首尾空白；`onInput` 仍通知经过长度归一化的原始文本。非受控输入可在编辑时保留空白，提交时归一化本地显示；提交不重复发布已通知的同一个模型值。受控显示始终由父级最终值决定，`onCommit` 仍表示提交。

使用输入法组合文字时保留正在输入的文本，组合完成前外部模型更新不替换这段文本。组合结束后再按原有格式化和受控接受规则处理；旧输入的排队回填不会改写后续编辑或组合的文本与光标。长度限制和修饰符按组合结束后的既有输入/提交时机处理。

<demo src="../example/demos/TextareaDemo.zh-CN.tsx"></demo>

## 外观与状态

### Hint

<demo src="../example/demos/TextareaHint.zh-CN.tsx"></demo>

### 尺寸

<demo src="../example/demos/TextareaSizes.zh-CN.tsx"></demo>

### 状态

<demo src="../example/demos/TextareaStatus.zh-CN.tsx"></demo>

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 外观组合

适用于备注、说明等多行输入。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

多行输入继承来源 `dir`，文字默认按阅读起点对齐，计数按阅读终点排列。切换方向保留原生编辑器、焦点与选区，不交换原生光标或换行键。

<demo src="../example/demos/TextareaAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 外边框与字数限制

<demo src="../example/demos/TextareaLengthModes.zh-CN.tsx"></demo>

`maxLength` 为有限非负数或 `{ length, errorOnly? }`，`0` 表示不限。对象的 `length` 同样须为有限非负数，`errorOnly` 为可选布尔值；非法值按不限长度回退，传入 null 按未设置处理。默认截断按 UTF-16 码元计算；自定义计数与裁剪请配套提供 `wordLength / wordSlice`。

## 交互与控制

### 交互状态切换

适用于备注、说明等多行输入。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

在弹窗中清空后，确认才会更新绑定值；取消会保留原值。

编辑方式依次取字段、FormItem、Form 的 `editMode`，默认 `direct`。弹出编辑时，确认保存草稿，取消保留原值。

FormItem 先校验候选值，失败时保持编辑；通过后再执行 `beforeCommit` 审批。审批参数与完成规则见属性说明。

`open / defaultOpen / onOpenChange` 控制和通知编辑层开关；`renderRead={(value, text) => ...}` 定制阅读内容。集中示例见 Form。

统一光标色通过 `--mp-field-caret-color` 设置（默认 `currentColor`）；本组件可用 `--mp-textarea-caret-color` 单独覆盖，默认 `var(--mp-field-caret-color)`。

<demo src="../example/demos/TextareaInteractionStates.zh-CN.tsx"></demo>

### 自动高度

自动高度按实际盒模型换算，padding 和上下边框只计入一次。显式 `minRows / maxRows` 优先于主题默认最小高度，达到行数上限后内部滚动；关闭自动高度后恢复原生高度和平台默认 resize。示例并列比较两种盒模型，可填入六行并切换上限。

<demo src="../example/demos/TextareaAutoSizeModes.zh-CN.tsx"></demo>

### 主体与事件契约

输入按 `input → onValueChange` 通知；清空按 `clear → input → onValueChange → onCommit` 通知，各一次，Form 对应语义也各接收一次。只读、禁用和组合输入期间禁止清空。受控提议被拒绝后恢复原生内容，包括不支持光标 API 的输入类型。

<demo src="../example/demos/TextareaEventLog.zh-CN.tsx"></demo>

## 值模型与交互

### 动态清空策略

`emptyValue` 或其工厂函数变化会用于下一次清空；`emptyValues` 变化只重新解释当前显示值，不主动改写模型。直接模式清空即回写，延迟模式清空草稿后仍需确认。

<demo src="../example/demos/TextareaEmptyValues.zh-CN.tsx"></demo>

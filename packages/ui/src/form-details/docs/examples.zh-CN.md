表单辅助信息，用于展示错误反馈与补充说明。

错误文字使用 `role="alert"`；附加说明保持普通文本。`FormItem` 内的文本、数字、选择、日期时间、勾选、开关、滑块、评分、验证码和上传字段会将错误关联到对应控件或控件组，并保留调用方提供的 `aria-describedby`。自定义控件可使用 `useFormErrorDescription()` 将错误关联到实际交互元素。

同时提供 `help` 和 `extra` 时，错误状态下的输入框关联到当前错误文字或帮助文字，额外说明单独显示。

## 基础示例

### 基础用法

<demo src="../example/demos/FormDetailsBasic.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义辅助信息

继承来源 `dir`；错误信息按阅读起点对齐，附加信息按阅读终点对齐，间距随方向切换。

<demo src="../example/demos/FormDetailsExtraSlot.zh-CN.tsx"></demo>

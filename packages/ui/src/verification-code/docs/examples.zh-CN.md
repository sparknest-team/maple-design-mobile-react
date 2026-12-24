验证码输入，支持整码分配、格式化和表单继承。

## 基础示例

### 基础输入

<demo src="../example/demos/VerificationCodeDemo.zh-CN.tsx"></demo>

## 外观与状态

### 变体与掩码

<demo src="../example/demos/CodeAppearance.zh-CN.tsx"></demo>

### 外观组合

适用于分格验证码输入。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

<demo src="../example/demos/CodeAppearanceLab.zh-CN.tsx"></demo>

### 只读、禁用和错误

<demo src="../example/demos/CodeStates.zh-CN.tsx"></demo>

## 数据与选项

### 粘贴、格式化和分隔符

initial 表示未指定公开覆盖，实际 CSS 在组件元素处读取尺寸 fallback；可直接在组件 style 或主题中覆盖。

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。验证码是 LTR 内容区域，按原字符串顺序展示、粘贴和移动焦点；外围 align 的 start/end 仍随阅读方向。RTL 不会将验证码字符倒序，数字与文字验证码使用相同的顺序契约。

<demo src="../example/demos/CodeFormatting.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态切换

适用于分格验证码输入。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

编辑方式依次取字段、FormItem、Form 的 `editMode`，默认 `direct`。弹出编辑时，确认保存草稿，取消保留原值。

需要校验保存操作时使用 `beforeCommit`。校验失败会保留编辑状态。

<demo src="../example/demos/CodeStateLab.zh-CN.tsx"></demo>

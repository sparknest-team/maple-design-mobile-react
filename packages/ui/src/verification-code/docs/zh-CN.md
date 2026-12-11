# VerificationCode 验证码

所有验证码输入格都使用 `autocomplete="off"`。

从中间一格粘贴时，该格之前的字符会保留，粘贴内容从该格向后覆盖。如果前面有空格，则从第一个空格开始填入。受控模式下，只有父组件接受新值且它填满当前的 `length` 时，才会触发 `onFinish`。

## 弹层清空值

确认清空时，省略 `emptyValue` 会恢复 `defaultValue`（缺省为空字符串）。显式设置 `emptyValue={null}` 会提交 null。清空不会触发 `onFinish`。 [弹层清空值](../example/demos/ClearPickupCode.zh-CN.tsx)

## 切换编辑区域

使用 React 19.2 的 `Activity` 隐藏字段时，已接受的验证码会保留。未提交的输入法组词会清理，显示字段后可以继续输入或粘贴。 [隐藏后继续输入](../example/demos/RetainedPickupCode.zh-CN.tsx)

[API 参考](api.zh-CN.md)

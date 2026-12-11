# 复选框

[API 参考](./api.zh-CN.md)

```tsx
import { useState } from "react";
import { type CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function EmailPreferences() {
  const [selected, setSelected] = useState<CheckboxValue[] | null>(["delivery"]);
  return <MpCheckbox.Group aria-label="邮件偏好" value={selected} onChange={setSelected}>
    <MpCheckbox value="product">产品更新</MpCheckbox>
    <MpCheckbox value="delivery">配送通知</MpCheckbox>
  </MpCheckbox.Group>;
}
```

## 选择状态

独立复选框通过 `checked` 和 `onChange` 受控使用，也可以用 `defaultChecked` 指定初始状态。布尔值表示单项是否选中。使用数组时，`value` 标识当前选项。`indeterminate` 单独控制半选显示，表单提交仍取决于选中状态。

复选框组接受 `value` 或 `defaultValue`。`name` 会传给组内原生复选框，`max` 限制最多可选数量。组实例提供 `checkAll()` 和 `inverseAll()`，按页面上的排列顺序选择，并保留已选中的禁用项、只读项和未加载项。

向 `options` 传入数组可生成选项。传入加载函数时，函数收到空查询字符串和带有取消信号的上下文。业务字段可以通过 `fieldNames` 映射，加载失败通过 `onLoadError` 处理。单项实例提供 `toggle(checked?)`、`focus(options?)` 和 `blur()`。

## 确认编辑

```tsx
export default function NotificationChannels() {
  return <MpCheckbox.Group
    aria-label="通知方式"
    editMode="popup"
    clearable
    defaultValue={["email"]}
    options={[
      {value: "email", label: "电子邮件"},
      {value: "sms", label: "短信"},
    ]}
  />;
}
```

开启 `readPretty` 后，分组显示已选项的标签，可用 `emptyText` 指定空值文案。在编辑器中，改动会保留在草稿内，确认后才提交。按 Escape 可取消并将焦点返回字段。可用 `beforeCommit` 校验改动。父组件更新选值时，正在等待的确认会被取消。

挂载前可调用 `Checkbox.setPropsDefaults({ ripple: false })` 配置当前组件库的复选框实例。单项显式传入的属性优先。

关闭编辑器后调用此前保存的 `checkAll` 或 `inverseAll`，会返回当前选中值的副本。组件卸载后，这两个方法仍可读取最后一次已接受的值。修改返回数组不会改变选中项。

## 分组归属与表单状态

子项默认加入所在分组。分组可以显式设置 `disabled={false}`、`readOnly={false}` 或 `error={false}`，覆盖从表单继承的对应状态。分组启用某项限制后，子项无法单独关闭它。

需要子项独立取值并直接继承表单状态时，在首次渲染传入 `uninjectGroupContext`。这个选项在挂载时确定。如果需要在独立和分组模式之间切换，请更换子项的 React `key` 以重新挂载。

受控模式下，用 `onValueChange` 更新绑定值。它会在 `onChange` 之前收到本次操作提出的新值。

## 只读与异步选项

进入只读时取消选项请求，恢复编辑后重新加载。迟到的结果不会改写选项；新的结果仍按外部最新值回显。 [查看双语示例](#components/checkbox)

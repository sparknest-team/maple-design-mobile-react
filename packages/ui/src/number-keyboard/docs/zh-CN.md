# 取件码

```tsx
import { useState } from "react";

export default function PickupKeyboard() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  return <section>
    <button type="button" onClick={() => setOpen(true)}>输入取件码</button>
    <output>{value || "尚未输入"}</output>
    <MpNumberKeyboard title="取件码" theme="custom" maxLength={6} closeButtonText="完成"
      value={value} onChange={setValue} open={open} onOpenChange={setOpen} />
  </section>;
}
```

父组件移除 `value` 或 `open` 时，键盘分别恢复当前的 `defaultValue` 或 `defaultOpen`。额外按键可以包含多个字符；剩余长度足够时才会一次性输入整键。

每次有效按键会立即更新编辑值。键盘先调用 `onChange(next)`，再调用 `onInput(key)` 或 `onDelete()`，最后调用 `onValueChange(next)`。父组件传入新的 `value` 时会替换当前编辑值。

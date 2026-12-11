# 工作区导航

```tsx
import { useState } from "react";

export default function WorkspaceNavigation() {
  const [section, setSection] = useState<string | number>("inbox");
  return <section>
    <MpTabBar value={section} onChange={setSection} variant="pill" aria-label="工作区导航">
      <MpTabBar.Item name="inbox" label="收件箱" />
      <MpTabBar.Item name="archive" label="已归档" />
    </MpTabBar>
    <output>{section === "inbox" ? "收件箱" : "已归档"}</output>
  </section>;
}
```

## 异步切换

`beforeChange` 接收目标项的名称或索引。可以传入一个检查函数或一组检查函数。所有结果都为真值时才会触发 `onValueChange` 和 `onChange`。等待期间当前项保持选中；再次点击同一目标不会重复检查，点击其他目标会让先前的结果失效。检查抛错或 Promise 拒绝时，`onGuardError` 会收到错误和目标值。

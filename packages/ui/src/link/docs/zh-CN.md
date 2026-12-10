# Link

使用原生链接导航。键盘导航会跳过禁用或加载中的链接。向 `icon` 传入元素可以自定义图标。

```tsx
import { useState } from "react";

export default function GuideLink() {
  const [enabled, setEnabled] = useState(true);
  return <section>
    <label><input type="checkbox" checked={enabled} onChange={event => setEnabled(event.target.checked)} /> 启用指南链接</label>
    <MpLink href="https://zh-hans.react.dev/learn" target="_blank" rel="noopener noreferrer"
      icon disabled={!enabled} status="primary" underline="hover">React 指南</MpLink>
  </section>;
}
```

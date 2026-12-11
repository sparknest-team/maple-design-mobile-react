# Tag

show 和 onShowChange 控制标签是否可见。closable 允许关闭，checkable 允许切换选中状态；关闭后可以用外部按钮再次显示标签。

```tsx
import { useState } from "react";

export default function DeliveryTag() {
  const [visible, setVisible] = useState(true);
  return (
    <section>
      <button type="button" onClick={() => setVisible(shown => !shown)}>显示或隐藏标签</button>
      <MpTag show={visible} onShowChange={setVisible} closable checkable defaultValue={false}>
        加急配送
      </MpTag>
    </section>
  );
}
```

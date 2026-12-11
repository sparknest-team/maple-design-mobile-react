# SafeArea

预览 34px 的底部安全区。嵌套页脚继承可用的安全区留白。

```tsx
import { useState } from "react";

export default function DeliverySafeArea() {
  const [consume, setConsume] = useState(true);
  return (
    <section>
      <label><input type="checkbox" checked={consume} onChange={event => setConsume(event.target.checked)} />在外层消费底部安全区</label>
      <MpSafeArea tag="section" edges={["bottom"]} insets={{ bottom: 34 }} consume={consume}>
        <p>配送详情</p>
        <MpSafeArea tag="footer" edges={["bottom"]}>确认配送</MpSafeArea>
      </MpSafeArea>
    </section>
  );
}
```

默认启用上下左右四条边。edges 传空数组可只提供安全区数值。默认情况下，已消费的边在 DOM 后代中归零；consume 设为 false 可让后代继续使用同一留白。

SafeArea.setInsets(values, target) 替换宿主上的四边覆盖值，宿主默认为文档根节点。传入 CSS 像素值，支持显式传 0。省略的边恢复继承或使用浏览器环境值，传 null 可清除全部覆盖值。非法数值会在写入宿主样式前抛错。

# Paper

Paper 渲染为 div。需要键盘操作时，可在内部放置原生按钮。

`bordered` 独立控制边框，`elevation` 默认关闭。传 true 使用 2 级阴影；传数值时四舍五入，范围为 0 至 24。

`width`、`height`、`radius` 接受非负数、以像素解释的十进制数字字符串，以及 CSS 长度和表达式。显式 radius 优先于 `round` 的 50% 圆角。使用 `inline` 开启 inline-flex 布局，使用 `ripple` 开启水波反馈。

```tsx
import { useState } from "react";

export default function DeliverySummary() {
  const [bordered, setBordered] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <section>
      <label><input type="checkbox" checked={bordered} onChange={event => setBordered(event.target.checked)} />显示边框</label>
      <MpPaper bordered={bordered} elevation={2} radius="12" width="min(100%, 24rem)" ripple>
        <h3>配送摘要</h3>
        <button type="button" onClick={() => setCount(value => value + 1)}>添加包裹</button>
        <output>包裹数 {count}</output>
      </MpPaper>
    </section>
  );
}
```

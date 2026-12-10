# 固钉

```tsx
import { useState } from "react";

export default function OrderHistory() {
  const [fixed, setFixed] = useState(false);
  return <div role="region" aria-label="订单记录" tabIndex={0} style={{height: 160, overflowY: "auto"}}>
    <p>订单记录</p>
    <MpAffix offsetTop={0} onChange={next => setFixed(next)}>
      <strong>订单 · {fixed ? "已固定" : "未固定"}</strong>
    </MpAffix>
    {Array.from({length: 16}, (_, i) => <p key={i}>订单 {i + 1}</p>)}
  </div>;
}
```

## 滚动容器与位置

默认使用最近的可滚动祖先，找不到时使用窗口。通过 `target` 可以指定窗口、元素或 CSS 选择器。`targetContainer` 用于监听另一个容器的滚动，例如外层可滚动面板。固定位置仍按 `target` 的边缘计算。

顶部偏移默认为 0。传入 `offsetBottom` 后按底部吸附，传入 0 也会生效。JS 模式支持数值、数值字符串和 px、rem、vw、vh、vmin、vmax。`cssMode` 使用原生 sticky，可传入百分比或 `calc()`，实际吸附范围由 CSS 布局决定。

`onChange(fixed, offset)` 在进入或退出固定状态时触发。进入时收到固定阈值，退出时收到当前距离，禁用导致退出时为 0。布局变化后可调用实例的 `updatePosition()`，等待它完成本次重新测量。

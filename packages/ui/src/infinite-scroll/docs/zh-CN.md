# 无限滚动

```tsx
import { useState } from "react";
import { type InfiniteScrollStatus } from "@maple-design/ui-react/infinite-scroll";

export default function ShipmentFeed() {
  const [count, setCount] = useState(8);
  const [status, setStatus] = useState<InfiniteScrollStatus>("idle");
  function load() {
    setCount(16);
    setStatus("finished");
  }
  return <div role="region" aria-label="物流动态" tabIndex={0} style={{ height: 160, overflowY: "auto" }}>
    <MpInfiniteScroll status={status} onStatusChange={setStatus} onLoad={load}>
      {Array.from({length: count}, (_, i) => <p key={i}>动态 {i + 1}</p>)}
    </MpInfiniteScroll>
  </div>;
}
```

`immediate={false}` 只跳过首次挂载时的检查。已挂载的列表通过 React Activity 恢复显示时会重新测量滚动目标。实例的 `check()` 使用当前绑定的目标。

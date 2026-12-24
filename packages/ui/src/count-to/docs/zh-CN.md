# 数字滚动

```tsx
import { useRef } from "react";
import { type CountToInstance } from "@maple-design/ui-react/count-to";

export default function TicketCount() {
  const counter = useRef<CountToInstance>(null);
  return (
    <section>
      <MpCountTo ref={counter} from={10} to={80} duration={1200} autoStart={false}>
        {({ value }) => <span>票数 {value}</span>}
      </MpCountTo>
      <MpSpace wrap>
        <MpButton onClick={() => counter.current?.start()}>开始或继续</MpButton>
        <MpButton onClick={() => counter.current?.pause()}>暂停</MpButton>
        <MpButton onClick={() => counter.current?.reset()}>重置</MpButton>
      </MpSpace>
    </section>
  );
}
```

React Activity 隐藏时会暂停动画。通过先前保存的实例调用 `reset()`，再次显示时会恢复起始值。若在重置后调用 `pause()`，数值会保持在起点，直到显式调用 `start()`。

[API 参考](api.zh-CN.md)

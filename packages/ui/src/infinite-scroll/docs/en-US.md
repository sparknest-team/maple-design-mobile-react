# Infinite scroll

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
  return <div role="region" aria-label="Shipment updates" tabIndex={0} style={{ height: 160, overflowY: "auto" }}>
    <MpInfiniteScroll status={status} onStatusChange={setStatus} onLoad={load}>
      {Array.from({length: count}, (_, i) => <p key={i}>Update {i + 1}</p>)}
    </MpInfiniteScroll>
  </div>;
}
```

`immediate={false}` skips the initial check. When React Activity reveals an already mounted list, InfiniteScroll measures the scroll target again. Calling `check()` uses the current binding.

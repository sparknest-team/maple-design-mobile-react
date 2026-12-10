# SafeArea

Preview a 34px bottom inset. The nested footer inherits the available space.

```tsx
import { useState } from "react";

export default function DeliverySafeArea() {
  const [consume, setConsume] = useState(true);
  return (
    <section>
      <label><input type="checkbox" checked={consume} onChange={event => setConsume(event.target.checked)} />Consume the bottom inset</label>
      <MpSafeArea tag="section" edges={["bottom"]} insets={{ bottom: 34 }} consume={consume}>
        <p>Delivery details</p>
        <MpSafeArea tag="footer" edges={["bottom"]}>Confirm delivery</MpSafeArea>
      </MpSafeArea>
    </section>
  );
}
```

All four edges apply by default. Pass an empty array to provide inset values without padding. By default, consumed edges reset to zero for DOM descendants. Set consume to false to allow nested regions to reuse the same inset.

SafeArea.setInsets(values, target) replaces the four overrides on a host, defaulting to the document root. Pass CSS pixel values, including zero. Omitted edges inherit or use the browser environment. Pass null to clear the overrides. An invalid value throws before any host styles change.

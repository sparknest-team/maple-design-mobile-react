# Paper

Paper renders a div. Place a native button inside for keyboard actions.

`bordered` controls the border independently of `elevation`. Elevation defaults to false. Set true for level 2, or pass a number rounded and clamped to 0–24.

`width`, `height` and `radius` accept nonnegative numbers and decimal strings in pixels, or CSS lengths and expressions. An explicit radius takes precedence over the 50% radius of `round`. Use `inline` for inline-flex layout and `ripple` for interaction feedback.

```tsx
import { useState } from "react";

export default function DeliverySummary() {
  const [bordered, setBordered] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <section>
      <label><input type="checkbox" checked={bordered} onChange={event => setBordered(event.target.checked)} />Show border</label>
      <MpPaper bordered={bordered} elevation={2} radius="12" width="min(100%, 24rem)" ripple>
        <h3>Delivery summary</h3>
        <button type="button" onClick={() => setCount(value => value + 1)}>Add parcel</button>
        <output>Parcels {count}</output>
      </MpPaper>
    </section>
  );
}
```

# Affix

```tsx
import { useState } from "react";

export default function OrderHistory() {
  const [fixed, setFixed] = useState(false);
  return <div role="region" aria-label="Order history" tabIndex={0} style={{height: 160, overflowY: "auto"}}>
    <p>Order history</p>
    <MpAffix offsetTop={0} onChange={next => setFixed(next)}>
      <strong>Orders · {fixed ? "Pinned" : "In flow"}</strong>
    </MpAffix>
    {Array.from({length: 16}, (_, i) => <p key={i}>Order {i + 1}</p>)}
  </div>;
}
```

## Scroll containers and positioning

Affix uses its nearest scrolling ancestor and falls back to the window. Set `target` to a window, element or CSS selector to choose another scrolling container. Use `targetContainer` to listen to an additional scrolling element, such as an outer panel. The fixed position is still measured against `target`.

The top offset defaults to 0. Setting `offsetBottom`, including 0, selects bottom positioning. JavaScript positioning accepts numbers, numeric strings, px, rem, vw, vh, vmin and vmax. With `cssMode`, native sticky positioning also accepts percentages and `calc()`. Its containing block follows the browser's CSS layout.

`onChange(fixed, offset)` fires when the fixed state changes. It receives the threshold on entry, the measured distance on exit, and 0 when disabling releases the content. After a layout change, await the instance method `updatePosition()` to remeasure.

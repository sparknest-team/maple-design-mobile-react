# Timeline

```tsx
import { useState } from "react";

export default function DeliveryHistory() {
  const [reverse, setReverse] = useState(false);
  return <section>
    <label><input type="checkbox" checked={reverse} onChange={event => setReverse(event.target.checked)}/>Newest first</label>
    <MpTimeline aria-label="Delivery history" reverse={reverse} pending="Awaiting delivery">
      <MpTimeline.Item label="09:00">Order confirmed</MpTimeline.Item>
      <MpTimeline.Item label="11:30">Parcel dispatched</MpTimeline.Item>
    </MpTimeline>
  </section>;
}
```

See [all examples](examples.en-US.md).

## Public API

- `orientation` selects the axis. `mode` positions it. In alternate mode, `contentPlacement` selects the physical side for an individual item.
- `reverse` changes the visual order independently of reading direction and the event data. Use `labelPosition="relative"` to place labels opposite the content.
- `pending` accepts a boolean or string. `pendingContent` adds a milestone and takes precedence over the default text. Use `dot` to replace the pending milestone’s spinner.
- `Timeline.Item` is the named `TimelineItem` export. It supports `label`, `dot`, `dotType`, `dotColor`, `lineType`, and `lineColor`.

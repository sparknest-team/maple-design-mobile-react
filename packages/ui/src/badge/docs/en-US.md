# Badge

Show an unread count beside a label.

```tsx
import { useState } from "react";

export default function InboxBadge() {
  const [unread, setUnread] = useState(2);
  return <div>
    <MpBadge content={unread} max={3} showZero mode="inline">Unread messages</MpBadge>
    <button type="button" onClick={() => setUnread(count => count + 1)}>Receive message</button>
    <button type="button" onClick={() => setUnread(0)}>Mark as read</button>
  </div>;
}
```

## Props

| Prop | Behavior |
| --- | --- |
| `content`, `max` | Accepts text or a finite nonnegative count. Counts above the default limit of 99 display as 99+. Set max to 0 to remove the limit. |
| `dot`, `badgeContent` | Omitting content or enabling dot displays a status dot. Supply a React node as badgeContent to replace the marker. |
| `show`, `showZero` | show defaults to true. Zero stays hidden unless showZero is enabled. Hiding the marker preserves its host. |
| `children`, `description`, `mode` | Children provide the host, with description as a fallback. The default mode is floating. A standalone badge uses inline layout. |
| `position`, `inlinePosition` | Floating positions are top-left, top-right (default), bottom-left, bottom-right, left and right. They stay physical in RTL. Inline start and end (default) follow writing direction. |
| `offsetX`, `offsetY` | Finite pixel offsets default to 0. Inline mode uses only offsetY, applied to the corresponding block margin. |
| `size`, `status`, `variant` | Defaults are md, danger and default. Other variants are outline and tonal. |
| `color`, `textColor` | color sets the fill or outline. textColor overrides the marker text color. |

The ref points to the root span. Native attributes, including ARIA attributes, pass through to that element.

Omit `children` to use `description`. Explicit `children={null}` keeps an empty host in the configured layout. Use `badgeContent={null}` to reserve an empty custom marker.

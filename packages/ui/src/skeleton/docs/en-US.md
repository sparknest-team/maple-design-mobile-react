# Skeleton

```tsx
import { useState } from "react";

export default function DeliveryPreview() {
  const [loading, setLoading] = useState(true);
  return (
    <section>
      <MpButton htmlType="button" onClick={() => setLoading(value => !value)}>
        {loading ? "Show delivery details" : "Reload"}
      </MpButton>
      <MpSkeleton
        loading={loading}
        template={
          <>
            <MpSkeleton.Shape shape="circle" size="sm" />
            <MpSkeleton.Line rows={2} widths={["80%", "120"]} />
          </>
        }
      >
        <p>Delivery details are ready</p>
      </MpSkeleton>
    </section>
  );
}
```

| Prop | Behavior |
| --- | --- |
| `loading`, `animation` | Both default to true. When loading finishes, the root clears its busy state and displays its children. |
| `title`, `card`, `avatar` | Enable individual placeholders. Set their dimensions with titleWidth, cardHeight and avatarSize. |
| `rows`, `rowsWidth` | The default article has three rows. Fractional counts round down. Each row accepts a pixel width or CSS length. |
| `fullscreen`, `fullscreenZIndex` | Shows a viewport placeholder above the page. Its default stacking order is 100. |
| `template` | Replaces the article while loading. Fullscreen mode takes precedence. |

Use `Skeleton.Line` for rows with individual widths, line height and spacing. Use `Skeleton.Shape` for square or circular placeholders in sm, md or lg. Both subcomponents are also available as named exports.

Fullscreen uses fixed positioning. An ancestor with `transform`, a relevant `will-change`, or `contain` may constrain coverage. Built-in animation follows the system reduced-motion setting. The caller controls loading through `loading`.

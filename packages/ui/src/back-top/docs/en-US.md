# Back to top

The component keeps the reading direction of its source when mounted in another container. The nearest native `dir` takes precedence over `LocaleProvider`. Set `dir="rtl"` or `dir="ltr"` on the component to override both.

Changing the scroll target cancels the previous animation. BackTop checks the target window’s reduced-motion preference and falls back to the application window when the target lacks a media query API. With reduced motion enabled, scrolling to the top completes immediately.

```tsx
import { useRef } from "react";

export default function Updates() {
  const list = useRef<HTMLDivElement>(null);
  return <div style={{ position: "relative" }}>
    <div ref={list} tabIndex={0} style={{ maxHeight: 160, overflowY: "auto" }}>
      {Array.from({ length: 24 }, (_, index) => <p key={index}>Update {index + 1}</p>)}
    </div>
    <MpBackTop targetContainer={() => list.current} popupContainer={false}
      visibleHeight={80} duration={200} right={12} bottom={12} aria-label="Back to the first update" />
  </div>;
}
```

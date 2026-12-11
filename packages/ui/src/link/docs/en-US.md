# Link

Use a native link to navigate. A disabled or loading link is skipped during keyboard navigation. Pass an element to `icon` for a custom icon.

```tsx
import { useState } from "react";

export default function GuideLink() {
  const [enabled, setEnabled] = useState(true);
  return <section>
    <label><input type="checkbox" checked={enabled} onChange={event => setEnabled(event.target.checked)} /> Enable guide link</label>
    <MpLink href="https://react.dev/learn" target="_blank" rel="noopener noreferrer"
      icon disabled={!enabled} status="primary" underline="hover">React guide</MpLink>
  </section>;
}
```

# Link

Use a native link to navigate. A disabled or loading link is skipped during keyboard navigation. Pass an element to `icon` for a custom icon.

```tsx
import { useState } from "react";

export default function GuideLink() {
  const [enabled, setEnabled] = useState(true);
  return <MpSpace direction="column" align="flex-start">
    <MpCheckbox checked={enabled} onValueChange={next => setEnabled(next === true)}>Enable guide link</MpCheckbox>
    <MpLink href="https://react.dev/learn" target="_blank" rel="noopener noreferrer"
      icon disabled={!enabled} status="primary" underline="hover">React guide</MpLink>
  </MpSpace>;
}
```

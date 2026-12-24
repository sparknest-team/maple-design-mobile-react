# Page header

```tsx
import { useState } from "react";

export default function ProjectHeader() {
  const [details, setDetails] = useState(true);
  return <MpPageHeader title={details ? "Release plan" : "Projects"} showBack={details}
    backButtonAriaLabel="Back to projects" onBack={() => setDetails(false)}>
    {!details && <MpButton onClick={() => setDetails(true)}>Open release plan</MpButton>}
  </MpPageHeader>;
}
```

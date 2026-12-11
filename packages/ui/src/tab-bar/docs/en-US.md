# Workspace navigation

```tsx
import { useState } from "react";

export default function WorkspaceNavigation() {
  const [section, setSection] = useState<string | number>("inbox");
  return <section>
    <MpTabBar value={section} onChange={setSection} variant="pill" aria-label="Workspace navigation">
      <MpTabBar.Item name="inbox" label="Inbox" />
      <MpTabBar.Item name="archive" label="Archived" />
    </MpTabBar>
    <output>{section === "inbox" ? "Inbox" : "Archived"}</output>
  </section>;
}
```

## Asynchronous selection

The `beforeChange` callback receives the target name or index. Pass one guard or an array of guards. The bar calls `onValueChange` and `onChange` once all results are truthy. The current item stays selected while checks run. Clicking the pending target again reuses its request. Clicking a different target supersedes it. If a guard throws or its promise rejects, `onGuardError` receives the error and the target.

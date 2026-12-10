# Breadcrumb

When `maxCount` collapses a route trail, `itemRender` runs only for the visible route labels. The `paths` array for a visible route still includes its hidden ancestors. Use `moreIcon` to render the omission marker.

```tsx
import { useState } from "react";

export default function ProjectTrail() {
  const [page, setPage] = useState("Current project");
  return <MpBreadcrumb maxCount={2} aria-label="Project navigation" routes={[
    { label: "Projects", path: "#projects", children: [
      { label: "Archived projects", path: "#archive" },
      { label: "Active projects", path: "#active" },
    ] },
    { label: "Workspace", path: "#workspace" },
    { label: "Team", path: "#team" },
    { label: page, path: "#current" },
  ]} onSelect={route => setPage(route.label)}/>;
}
```

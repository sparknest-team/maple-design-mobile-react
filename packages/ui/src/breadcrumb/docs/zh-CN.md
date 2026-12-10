# 面包屑

用 `maxCount` 折叠路由时，`itemRender` 只渲染可见的路由标签。可见路由收到的 `paths` 仍包含折叠的上级路径。省略标记可通过 `moreIcon` 自定义。

```tsx
import { useState } from "react";

export default function ProjectTrail() {
  const [page, setPage] = useState("当前项目");
  return <MpBreadcrumb maxCount={2} aria-label="项目导航" routes={[
    { label: "项目", path: "#projects", children: [
      { label: "归档项目", path: "#archive" },
      { label: "进行中的项目", path: "#active" },
    ] },
    { label: "工作区", path: "#workspace" },
    { label: "团队", path: "#team" },
    { label: page, path: "#current" },
  ]} onSelect={route => setPage(route.label)}/>;
}
```

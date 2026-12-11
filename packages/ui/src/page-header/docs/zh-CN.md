# 页头

```tsx
import { useState } from "react";

export default function ProjectHeader() {
  const [details, setDetails] = useState(true);
  return <MpPageHeader title={details ? "发布计划" : "项目列表"} showBack={details}
    backButtonAriaLabel="返回项目列表" onBack={() => setDetails(false)}>
    {!details && <button type="button" onClick={() => setDetails(true)}>查看发布计划</button>}
  </MpPageHeader>;
}
```

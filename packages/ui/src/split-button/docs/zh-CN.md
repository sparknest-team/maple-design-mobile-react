# 分裂按钮

```tsx
import { useState } from "react";

export default function SaveActions() {
  const [result, setResult] = useState("");
  return <section>
    <MpSplitButton onClick={() => setResult("已保存")}
      content={<MpMenuOption value="copy">另存副本</MpMenuOption>}
      onSelect={value => { if (value === "copy") setResult("已保存副本"); }}>
      保存
    </MpSplitButton>
    <output>{result}</output>
  </section>;
}
```

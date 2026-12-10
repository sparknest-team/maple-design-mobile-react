# 内置主题

```tsx
import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

type Family = "default" | "maple" | "alps" | "firefly";
export default function BrandPreview() {
  const [family, setFamily] = useState<Family>("default");
  return <MpThemeProvider theme={Themes[family].light}>
    <select aria-label="配色主题" value={family} onChange={event => setFamily(event.target.value as Family)}>
      <option value="default">默认</option>
      <option value="maple">Maple</option>
      <option value="alps">Alps</option>
      <option value="firefly">Firefly</option>
    </select>
    <MpButton status="primary">{"预览"}</MpButton>
  </MpThemeProvider>;
}
```

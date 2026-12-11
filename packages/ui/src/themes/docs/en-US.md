# Built-in themes

```tsx
import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

type Family = "default" | "maple" | "alps" | "firefly";
export default function BrandPreview() {
  const [family, setFamily] = useState<Family>("default");
  return <MpThemeProvider theme={Themes[family].light}>
    <select aria-label="Color theme" value={family} onChange={event => setFamily(event.target.value as Family)}>
      <option value="default">Default</option>
      <option value="maple">Maple</option>
      <option value="alps">Alps</option>
      <option value="firefly">Firefly</option>
    </select>
    <MpButton status="primary">{"Preview"}</MpButton>
  </MpThemeProvider>;
}
```

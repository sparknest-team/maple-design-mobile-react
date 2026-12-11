# 主题提供者

```tsx
import { useState } from "react";
import { type ThemeProviderMode } from "@maple-design/ui-react/theme-provider";

export default function LocalAppearance() {
  const [theme, setTheme] = useState<ThemeProviderMode>("light");
  return <MpThemeProvider theme={theme} tag="section" aria-label="外观">
    <MpButton onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      {theme === "light" ? "浅色" : "深色"}
    </MpButton>
  </MpThemeProvider>;
}
```

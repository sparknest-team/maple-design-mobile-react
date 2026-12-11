# Theme provider

```tsx
import { useState } from "react";
import { type ThemeProviderMode } from "@maple-design/ui-react/theme-provider";

export default function LocalAppearance() {
  const [theme, setTheme] = useState<ThemeProviderMode>("light");
  return <MpThemeProvider theme={theme} tag="section" aria-label="Appearance">
    <MpButton onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      {theme === "light" ? "Light" : "Dark"}
    </MpButton>
  </MpThemeProvider>;
}
```

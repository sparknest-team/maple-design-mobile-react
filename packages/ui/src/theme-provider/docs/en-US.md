# Theme provider

```tsx
import { useState } from "react";
import { type ThemeProviderProps } from "@maple-design/ui-react/theme-provider";

export default function LocalAppearance() {
  const [theme, setTheme] = useState<Extract<ThemeProviderProps["theme"], string>>("light");
  return <MpThemeProvider theme={theme} tag="section" aria-label="Appearance">
    <MpButton onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      {theme === "light" ? "Light" : "Dark"}
    </MpButton>
  </MpThemeProvider>;
}
```

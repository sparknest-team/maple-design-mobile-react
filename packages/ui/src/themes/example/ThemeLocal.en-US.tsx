import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

export default function ThemeLocal() {
  const [accent, setAccent] = useState("#4f46a5");

  return (
    <div>
      <label>Local action color{" "}
        <input type="color" value={accent} onChange={event => setAccent(event.target.value)} />
      </label>
      <MpThemeProvider theme={Themes.default.light}
        styleVars={{"--mp-sys-color-action-primary": accent, "--mp-field-border-radius": "18px"}}
        tag="section" aria-label="Local customization"
        style={{padding: 12, background: "var(--mp-sys-color-surface-page)", color: "var(--mp-sys-color-content-primary)"}}>
        <p><MpInput aria-label="Local field" placeholder="Focus to see the local accent" /></p>
        <MpButton status="primary">Save locally</MpButton>
      </MpThemeProvider>
      <p><MpButton status="primary">Outside the local theme</MpButton></p>
    </div>
  );
}

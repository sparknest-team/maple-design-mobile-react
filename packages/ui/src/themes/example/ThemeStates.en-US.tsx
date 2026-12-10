import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

export default function ThemeStates() {
  const [dark, setDark] = useState(false);

  return (
    <div>
      <label>
        <input type="checkbox" checked={dark} onChange={event => setDark(event.target.checked)} />
        Dark controls
      </label>
      <MpThemeProvider theme={Themes.firefly[dark ? "dark" : "light"]}
        tag="section" aria-label="Firefly control states"
        style={{padding: 12, background: "var(--mp-sys-color-surface-page)", color: "var(--mp-sys-color-content-primary)"}}>
        <p><MpInput aria-label="Contact name" placeholder="Enter a name" /></p>
        <p><MpInput aria-label="Unavailable contact" defaultValue="Unavailable" disabled /></p>
        <p><MpCheckbox defaultChecked>Send updates</MpCheckbox></p>
        <p><MpSwitch aria-label="Reminders" defaultValue={true} /></p>
        <MpButton loading status="primary">Saving</MpButton>{" "}
        <MpButton disabled>Unavailable action</MpButton>
      </MpThemeProvider>
    </div>
  );
}

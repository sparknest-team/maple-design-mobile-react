import { useMemo, useState } from "react";

export default function ThemeLocal() {
  const [color, setColor] = useState("#6750a4");
  const styleVars = useMemo(
    () => ({
      "--mp-button-primary-color": color,
      "--mp-button-primary-foreground-color": "#ffffff",
      "--mp-button-border-radius": "16px",
    }),
    [color],
  );

  return (
    <section aria-label="Local theme override">
      <MpRadioGroup
        value={color}
        orientation="horizontal"
        editMode="direct"
        onValueChange={next => {
          if (typeof next === "string") setColor(next);
        }}
      >
        <MpRadio editMode="direct" value="#6750a4">Purple</MpRadio>
        <MpRadio editMode="direct" value="#006b5f">Teal</MpRadio>
        <MpRadio editMode="direct" value="#2456a6">Blue</MpRadio>
      </MpRadioGroup>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))",
          gap: 16,
          marginTop: 16,
        }}
      >
        <div>
          <p>Page theme</p>
          <MpButton status="primary" variant="default">Default</MpButton>
        </div>
        <MpThemeProvider styleVars={styleVars}>
          <p>Local override</p>
          <MpButton status="primary" variant="default">Custom</MpButton>
        </MpThemeProvider>
      </div>
    </section>
  );
}

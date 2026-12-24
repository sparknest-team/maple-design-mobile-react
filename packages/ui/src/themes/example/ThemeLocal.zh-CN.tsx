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
    <section aria-label="局部主题覆盖">
      <MpRadioGroup
        value={color}
        orientation="horizontal"
        editMode="direct"
        onValueChange={next => {
          if (typeof next === "string") setColor(next);
        }}
      >
        <MpRadio editMode="direct" value="#6750a4">紫色</MpRadio>
        <MpRadio editMode="direct" value="#006b5f">青色</MpRadio>
        <MpRadio editMode="direct" value="#2456a6">蓝色</MpRadio>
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
          <p>跟随页面</p>
          <MpButton status="primary" variant="default">默认按钮</MpButton>
        </div>
        <MpThemeProvider styleVars={styleVars}>
          <p>局部覆盖</p>
          <MpButton status="primary" variant="default">定制按钮</MpButton>
        </MpThemeProvider>
      </div>
    </section>
  );
}

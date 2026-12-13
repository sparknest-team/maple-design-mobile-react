import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

export default function ThemeLocal() {
  const [accent, setAccent] = useState("#4f46a5");

  return (
    <div>
      <label>局部操作色{" "}
        <input type="color" value={accent} onChange={event => setAccent(event.target.value)} />
      </label>
      <MpThemeProvider theme={Themes.default.light}
        styleVars={{"--mp-sys-color-action-primary": accent, "--mp-field-border-radius": "18px"}}
        tag="section" aria-label="局部定制"
        style={{padding: 12, background: "var(--mp-sys-color-surface-page)", color: "var(--mp-sys-color-content-primary)"}}>
        <p><MpInput aria-label="局部输入框" placeholder="聚焦查看局部强调色" /></p>
        <MpButton status="primary">局部保存</MpButton>
      </MpThemeProvider>
      <p><MpButton status="primary">局部主题以外</MpButton></p>
    </div>
  );
}

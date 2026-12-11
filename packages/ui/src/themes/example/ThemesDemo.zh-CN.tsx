import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

type Family = "default" | "maple" | "alps" | "firefly";
export default function BrandPreview() {
  const [family, setFamily] = useState<Family>("default");
  const [dark, setDark] = useState(false);
  const mode = dark ? "dark" : "light";
  return <MpThemeProvider theme={Themes[family][mode]} tag="section" aria-label="内置主题"
      style={{padding: 12, background: "var(--mp-sys-color-surface-page)", color: "var(--mp-sys-color-content-primary)"}}>
    <select aria-label="配色主题" value={family} onChange={event => setFamily(event.target.value as Family)}>
      <option value="default">默认</option>
      <option value="maple">Maple</option>
      <option value="alps">Alps</option>
      <option value="firefly">Firefly</option>
    </select>
    <label><input type="checkbox" checked={dark} onChange={event => setDark(event.target.checked)} />深色预设</label>
    <MpButton status="primary">{"预览"}</MpButton>
  </MpThemeProvider>;
}

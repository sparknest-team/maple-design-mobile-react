import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

const surfaces = {
  light: {color: "#ffffff", text: "#17224b"},
  navy: {color: "#17224b", text: "#ffffff"},
};
const roles = [
  {key: "primary", label: "主操作"},
  {key: "secondary", label: "中性操作"},
  {key: "tertiary", label: "辅助操作"},
] as const;
const variants = ["default", "text", "outline", "tonal"] as const;

export default function ThemeFirefly() {
  const [surface, setSurface] = useState<keyof typeof surfaces>("light");
  const background = surfaces[surface];

  return (
    <div>
      <label>
        卡片背景{" "}
        <select value={surface} onChange={event => setSurface(event.target.value === "navy" ? "navy" : "light")}>
          <option value="light">白色</option>
          <option value="navy">深蓝</option>
        </select>
      </label>
      <MpThemeProvider theme={Themes.firefly[surface === "navy" ? "dark" : "light"]}
        tag="section" aria-label="萤火虫按钮角色"
        styleVars={{"--mp-sys-color-surface-page": background.color, "--mp-sys-color-content-primary": background.text,
          "--mp-button-state-layer-color": background.color}}
        style={{padding: 12, background: "var(--mp-sys-color-surface-page)", color: "var(--mp-sys-color-content-primary)"}}>
        {roles.map(role => <div key={role.key}>
          <p>{role.label}</p>
          <div style={{display: "flex", flexWrap: "wrap", gap: 8}}>
            {variants.map(variant => <MpButton key={variant} variant={variant} status={role.key} elevation={false}>
              {variant}
            </MpButton>)}
          </div>
        </div>)}
      </MpThemeProvider>
    </div>
  );
}

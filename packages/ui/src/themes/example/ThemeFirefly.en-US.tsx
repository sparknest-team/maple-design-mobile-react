import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

const surfaces = {
  light: {color: "#ffffff", text: "#17224b"},
  navy: {color: "#17224b", text: "#ffffff"},
};
const roles = [
  {key: "primary", label: "Primary action"},
  {key: "secondary", label: "Neutral action"},
  {key: "tertiary", label: "Auxiliary action"},
] as const;
const variants = ["default", "text", "outline", "tonal"] as const;

export default function ThemeFirefly() {
  const [surface, setSurface] = useState<keyof typeof surfaces>("light");
  const background = surfaces[surface];

  return (
    <div>
      <label>
        Card surface{" "}
        <select value={surface} onChange={event => setSurface(event.target.value === "navy" ? "navy" : "light")}>
          <option value="light">White</option>
          <option value="navy">Navy</option>
        </select>
      </label>
      <MpThemeProvider theme={Themes.firefly[surface === "navy" ? "dark" : "light"]}
        tag="section" aria-label="Firefly button roles"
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

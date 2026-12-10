import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

const original = {"--mp-button-border-radius": "16px"};

export default function ThemeUnits() {
  const [unit, setUnit] = useState("px");
  const vars = unit === "rem" ? Themes.toRem(original)
    : unit === "vw" ? Themes.toViewport(original, {viewportWidth: 375, viewportUnit: "vw"})
      : original;

  return (
    <div>
      <label>Radius unit{" "}
        <select value={unit} onChange={event => setUnit(event.target.value)}>
          <option value="px">px</option>
          <option value="rem">rem</option>
          <option value="vw">vw</option>
        </select>
      </label>
      <output style={{display: "block"}}>{vars["--mp-button-border-radius"]}</output>
      <MpThemeProvider styleVars={vars}><MpButton status="primary">Converted radius</MpButton></MpThemeProvider>
    </div>
  );
}

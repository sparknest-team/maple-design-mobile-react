import { useId, useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

const panel = {
  padding: 12,
  background: "var(--mp-sys-color-surface-page)",
  color: "var(--mp-sys-color-content-primary)",
};

export default function ThemeNested() {
  const hostId = "theme-popup-" + useId().replace(/:/g, "");
  const [boundary, setBoundary] = useState<"inherit" | "light">("inherit");
  const [override, setOverride] = useState(true);
  const [destination, setDestination] = useState<"body" | "separate" | "inline">("separate");
  const [selected, setSelected] = useState("");
  const popupContainer = destination === "inline" ? false : destination === "separate" ? "#" + hostId : undefined;

  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Nested theme">
          <MpRadioGroup
            aria-label="Nested theme"
            variant="enclosed"
            size="sm"
            value={boundary}
            options={[
              { label: "Inherit", value: "inherit" },
              { label: "Light boundary", value: "light" },
            ]}
            onValueChange={next => setBoundary(next === "light" ? "light" : "inherit")}
          />
        </MpFormItem>
        <MpFormItem label="Popup destination">
          <MpRadioGroup
            aria-label="Popup destination"
            variant="enclosed"
            size="sm"
            value={destination}
            options={[
              { label: "Separate container", value: "separate" },
              { label: "body", value: "body" },
              { label: "Inline", value: "inline" },
            ]}
            onValueChange={next => {
              if (next === "body" || next === "separate" || next === "inline") setDestination(next);
            }}
          />
        </MpFormItem>
      </MpForm>
      <MpCheckbox checked={override} onValueChange={next => setOverride(next === true)}>
        Use nested accent
      </MpCheckbox>
      <MpThemeProvider theme={Themes.default.dark} styleVars={{ "--mp-button-primary-color": "#00657f" }}
        tag="section" aria-label="Outer theme" style={panel}>
        <p style={{ margin: "0 0 8px" }}>Dark brand preset</p>
        <MpThemeProvider theme={boundary === "inherit" ? undefined : "light"}
          styleVars={override ? { "--mp-button-primary-color": "#8c3e75" } : null}
          tag="section" aria-label="Nested preview" style={panel}>
          <MpSpace align="center" size={12}>
            <MpMenu trigger="click" popupContainer={popupContainer}
              options={[{ value: "review", label: "Review" }]}
              onSelect={() => setSelected("Review selected")}>
              <MpButton status="primary">Theme menu</MpButton>
            </MpMenu>
            <output aria-live="polite">{selected}</output>
          </MpSpace>
        </MpThemeProvider>
      </MpThemeProvider>
      <div id={hostId} data-theme-demo-destination="" />
    </MpSpace>
  );
}

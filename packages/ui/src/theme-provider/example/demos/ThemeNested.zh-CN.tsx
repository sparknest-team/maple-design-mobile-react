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
        <MpFormItem label="嵌套主题">
          <MpRadioGroup
            aria-label="嵌套主题"
            variant="enclosed"
            size="sm"
            value={boundary}
            options={[
              { label: "继承", value: "inherit" },
              { label: "浅色边界", value: "light" },
            ]}
            onValueChange={next => setBoundary(next === "light" ? "light" : "inherit")}
          />
        </MpFormItem>
        <MpFormItem label="弹层位置">
          <MpRadioGroup
            aria-label="弹层位置"
            variant="enclosed"
            size="sm"
            value={destination}
            options={[
              { label: "独立容器", value: "separate" },
              { label: "body", value: "body" },
              { label: "原位", value: "inline" },
            ]}
            onValueChange={next => {
              if (next === "body" || next === "separate" || next === "inline") setDestination(next);
            }}
          />
        </MpFormItem>
      </MpForm>
      <MpCheckbox checked={override} onValueChange={next => setOverride(next === true)}>
        使用嵌套强调色
      </MpCheckbox>
      <MpThemeProvider theme={Themes.default.dark} styleVars={{ "--mp-button-primary-color": "#00657f" }}
        tag="section" aria-label="外层主题" style={panel}>
        <p style={{ margin: "0 0 8px" }}>深色品牌预设</p>
        <MpThemeProvider theme={boundary === "inherit" ? undefined : "light"}
          styleVars={override ? { "--mp-button-primary-color": "#8c3e75" } : null}
          tag="section" aria-label="嵌套预览" style={panel}>
          <MpSpace align="center" size={12}>
            <MpMenu trigger="click" popupContainer={popupContainer}
              options={[{ value: "review", label: "查看" }]}
              onSelect={() => setSelected("已选择查看")}>
              <MpButton status="primary">主题菜单</MpButton>
            </MpMenu>
            <output aria-live="polite">{selected}</output>
          </MpSpace>
        </MpThemeProvider>
      </MpThemeProvider>
      <div id={hostId} data-theme-demo-destination="" />
    </MpSpace>
  );
}

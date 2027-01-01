import { useMemo, useState } from "react";
import { Themes, type ThemeSeed } from "@maple-design/ui-react/themes";

const seeds = {
  indigo: { primary: "#6366f1", accent: undefined },
  rose: { primary: "#e11d48", accent: undefined },
  dual: { primary: "#eaff68", accent: "#7c3aed" },
} as const;

type SeedKey = keyof typeof seeds;

export default function ThemeSeed() {
  const [presetKey, setPresetKey] = useState<SeedKey>("indigo");
  const [radius, setRadius] = useState<Extract<ThemeSeed["radius"], string>>("lg");
  const [dark, setDark] = useState(false);
  const [checked, setChecked] = useState(true);
  const [enabled, setEnabled] = useState(true);

  const seedTheme = useMemo(() => {
    const current = seeds[presetKey];
    return Themes.fromSeed({
      primary: current.primary,
      accent: current.accent,
      mode: dark ? "dark" : "light",
      radius,
    });
  }, [presetKey, radius, dark]);

  return (
    <section aria-label="动态种子主题">
      <MpSpace direction="column" block size={12}>
        <MpRadioGroup
          aria-label="种子配色"
          value={presetKey}
          orientation="horizontal"
          editMode="direct"
          onChange={next => {
            if (next === "indigo" || next === "rose" || next === "dual") setPresetKey(next);
          }}
        >
          <MpRadio editMode="direct" value="indigo">
            靛蓝
          </MpRadio>
          <MpRadio editMode="direct" value="rose">
            玫红
          </MpRadio>
          <MpRadio editMode="direct" value="dual">
            亮黄双色
          </MpRadio>
        </MpRadioGroup>

        <MpSpace wrap align="center" size={12}>
          <MpRadioGroup
            aria-label="圆角档位"
            variant="enclosed"
            size="sm"
            value={radius}
            options={[
              { label: "sm", value: "sm" },
              { label: "md", value: "md" },
              { label: "lg", value: "lg" },
              { label: "pill", value: "pill" },
            ]}
            onChange={next => {
              if (next === "sm" || next === "md" || next === "lg" || next === "pill") setRadius(next);
            }}
          />
          <MpCheckbox checked={dark} onChange={next => setDark(next === true)}>
            暗色模式
          </MpCheckbox>
        </MpSpace>

        <MpThemeProvider
          theme={seedTheme}
          tag="div"
          style={{
            padding: 16,
            borderRadius: "var(--mp-sys-radius-md)",
            color: "var(--mp-sys-color-content-primary)",
            background: "var(--mp-sys-color-surface-page)",
            border: "1px solid var(--mp-sys-color-border-default)",
          }}
        >
          <div style={{ marginBottom: 6, fontWeight: 600, color: "var(--mp-sys-color-content-primary)" }}>
            Themes.fromSeed 动态种子预览
          </div>
          <p style={{ margin: "0 0 12px", fontSize: 13, color: "var(--mp-sys-color-content-secondary)" }}>
            自动推导 OKLCH 10 阶色板、选中表面与实心按钮自动反差文字色（亮黄主色自动切深色字）。
          </p>
          <MpSpace wrap align="center" size={10}>
            <MpButton status="primary">主行动按钮</MpButton>
            <MpButton status="primary" variant="tonal">
              柔和填充
            </MpButton>
            <MpCheckbox checked={checked} onChange={next => setChecked(next === true)}>
              选中强调
            </MpCheckbox>
            <MpSwitch value={enabled} aria-label="开关预览" onChange={next => setEnabled(next === true)} />
          </MpSpace>
        </MpThemeProvider>
      </MpSpace>
    </section>
  );
}

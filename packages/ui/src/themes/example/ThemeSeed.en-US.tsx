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
    <section aria-label="Dynamic seed theme">
      <MpSpace direction="column" block size={12}>
        <MpRadioGroup
          aria-label="Seed palette"
          value={presetKey}
          orientation="horizontal"
          editMode="direct"
          onChange={next => {
            if (next === "indigo" || next === "rose" || next === "dual") setPresetKey(next);
          }}
        >
          <MpRadio editMode="direct" value="indigo">
            Indigo
          </MpRadio>
          <MpRadio editMode="direct" value="rose">
            Rose
          </MpRadio>
          <MpRadio editMode="direct" value="dual">
            Lime + Violet
          </MpRadio>
        </MpRadioGroup>

        <MpSpace wrap align="center" size={12}>
          <MpRadioGroup
            aria-label="Corner preset"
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
            Dark mode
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
            Themes.fromSeed dynamic preview
          </div>
          <p style={{ margin: "0 0 12px", fontSize: 13, color: "var(--mp-sys-color-content-secondary)" }}>
            Automatically derives 10-step OKLCH ramps, selection surfaces, and accessible contrast ink on solid primary buttons.
          </p>
          <MpSpace wrap align="center" size={10}>
            <MpButton status="primary">Primary action</MpButton>
            <MpButton status="primary" variant="tonal">
              Tonal action
            </MpButton>
            <MpCheckbox checked={checked} onChange={next => setChecked(next === true)}>
              Accent
            </MpCheckbox>
            <MpSwitch value={enabled} aria-label="Switch preview" onChange={next => setEnabled(next === true)} />
          </MpSpace>
        </MpThemeProvider>
      </MpSpace>
    </section>
  );
}

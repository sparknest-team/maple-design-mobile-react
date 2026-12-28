# Built-in themes

```tsx
import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

type Family = "default" | "firefly";
export default function BrandPreview() {
  const [family, setFamily] = useState<Family>("default");
  return <MpThemeProvider theme={Themes[family].light}>
    <MpSpace align="center" size={12}>
      <MpRadioGroup
        aria-label="Color theme"
        variant="enclosed"
        size="sm"
        value={family}
        options={[
          { label: "Default", value: "default" },
          { label: "Firefly", value: "firefly" },
        ]}
        onValueChange={next => setFamily(next === "firefly" ? "firefly" : "default")}
      />
      <MpButton status="primary">Preview</MpButton>
    </MpSpace>
  </MpThemeProvider>;
}
```

## CSS Variable Layers and Shared Archetypes

When customizing `styleVars` on `MpThemeProvider`, tokens follow four explicit layers:

| Layer | Examples | When to use & override boundary |
| --- | --- | --- |
| Foundation ramps | `--mp-primary-1` … `--mp-primary-10` | Underlying brand palettes and neutral scales |
| System roles & shared archetypes | `--mp-sys-color-accent`, `--mp-sys-popup-border-radius`, `--mp-sys-option-border-radius`, `--mp-sys-control-border-radius` | **Single-line cross-component customization**: updates public popups, options, and shared internal sub-panels (selected-option sheets, field presentation popups, temporal summary panels) together without per-component repetition |
| Public Component tokens | `--mp-button-border-radius`, `--mp-dialog-background-color`, `--mp-field-border-radius` | Scoped overrides targeting a single component or form field shell |
| Internal implementation tokens | `--mp-internal-*` (and camelCase `mpInternal*`) | **Never override**: reserved for internal state registers, parent–child layout math, and JS runtime measurements; rejected at compile time by `StyleVars` (`never`) |

### Shared Archetype Reference (`--mp-sys-*`)

| Variable | Default mapping | Linked surfaces |
| --- | --- | --- |
| `--mp-sys-color-accent` | `var(--mp-sys-color-action-primary)` | Checkbox/radio, slider, focus ring, and temporal active accent (decoupled from primary button fills in presets like `Themes.firefly`) |
| `--mp-sys-control-border-radius` / `control-border-width` | `var(--mp-sys-radius-md)` / `var(--mp-sys-border-width)` | Base corner radius and border thickness for form controls, triggers, and selection tags |
| `--mp-sys-popup-border-radius` / `popup-border-color` / `popup-border-width` / `popup-shadow` | `radius-md` / `color-border-subtle` / `border-width` / `shadow-md` | Unified radius, border, and shadow across floating popups, dropdowns, selected-option sheets, and field presentation panels |
| `--mp-sys-option-border-radius` / `option-background-hover` / `option-background-selected` | `radius-sm` / `color-state-hover` / `color-state-selected` | Corner radius and hover/selected backgrounds for menu options, selected-option rows, and temporal cells |
| `--mp-sys-surface-card-border-radius` / `surface-card-border-color` / `surface-card-border-width` / `surface-card-shadow` | `radius-md` / `color-border-default` / `border-width` / `none` | Shared card container radius, border, and shadow |

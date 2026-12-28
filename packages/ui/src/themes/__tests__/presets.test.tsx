import { expect, it } from "vitest";
import Themes from "../index";

it("exposes each brand in both color schemes", () => {
  for (const brand of ["default", "firefly"] as const) {
    expect(Themes[brand].light["--mp-color-scheme"]).toBe("light");
    expect(Themes[brand].dark["--mp-color-scheme"]).toBe("dark");
  }
  expect(Themes.default.dark["--mp-sys-color-action-primary"]).not.toBe(Themes.firefly.dark["--mp-sys-color-action-primary"]);
});

it("uses tertiary violet for Firefly selection, hover and focus while keeping yellow primary actions", () => {
  const { light, dark } = Themes.firefly;
  expect(light["--mp-sys-color-action-primary"]).toBe("rgb(234, 255, 104)");
  expect(dark["--mp-sys-color-action-primary"]).toBe("#EAFF68");
  expect(light["--mp-sys-color-state-hover"]).toBe("rgba(207, 199, 255, 0.24)");
  expect(light["--mp-sys-color-state-selected"]).toBe("rgba(207, 199, 255, 0.44)");
  expect(dark["--mp-sys-color-state-hover"]).toBe("rgba(197, 184, 255, 0.14)");
  expect(dark["--mp-sys-color-state-selected"]).toBe("#322D49");
  expect(light["--mp-checkbox-control-color-checked"]).toBe("rgb(207, 199, 255)");
  expect(light["--mp-radio-control-color-checked"]).toBe("rgb(129, 108, 224)");
  expect(light["--mp-switch-track-background-color-active"]).toBe("rgb(182, 168, 251)");
  expect(dark["--mp-checkbox-control-color-checked"]).toBe("#CFC7FF");
  expect(dark["--mp-radio-control-color-checked"]).toBe("#CFC7FF");
  expect(dark["--mp-switch-track-background-color-active"]).toBe("#B6A8FB");
  expect(light["--mp-radio-status-primary-color"]).toBe("var(--mp-sys-color-action-primary)");
  expect(light["--mp-radio-status-secondary-color"]).toBe("rgba(23, 34, 75, 1)");
  expect(light["--mp-radio-status-tertiary-color"]).toBe("rgb(154, 137, 235)");
  expect(dark["--mp-radio-status-primary-color"]).toBe("#EAFF68");
  expect(dark["--mp-radio-status-secondary-color"]).toBe("#BDC5DF");
  expect(dark["--mp-radio-status-tertiary-color"]).toBe("#C5B8FF");
});

it("generates OKLCH contrast-safe themes via Themes.fromSeed", () => {
  const lime = Themes.fromSeed({ primary: "#eaff68", accent: "#816ce0", radius: "pill" });
  expect(lime["--mp-sys-color-action-primary"]).toBe("#eaff68");
  expect(lime["--mp-sys-color-content-on-action"]).toBe("#1d2129");
  expect(lime["--mp-sys-color-accent"]).toBe("#816ce0");
});

it("never overrides internal or private _components CSS variables in built-in presets", () => {
  for (const brand of ["default", "firefly"] as const) {
    for (const mode of ["light", "dark"] as const) {
      for (const key of Object.keys(Themes[brand][mode])) {
        expect(key).not.toMatch(/^--mp-(?:internal|selection-editor|selected-options|temporal-panel|field-presentation)-/);
      }
    }
  }
});

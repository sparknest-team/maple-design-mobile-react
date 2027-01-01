import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { expect, it } from "vitest";
import { generateOklchScale, parseCssColor, srgbToOklch } from "../from-seed";
import Themes from "../index";

function collectDeclaredCssTokens(dir: string, map = new Map<string, string>()): Map<string, string> {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, ent.name);
    if (ent.isDirectory()) {
      collectDeclaredCssTokens(full, map);
    } else if (ent.name.endsWith(".less") || ent.name.endsWith(".css")) {
      const content = readFileSync(full, "utf8");
      for (const match of content.matchAll(/(--mp-[a-z0-9-]+)\s*:\s*([^;{}]+);/gi)) {
        if (!map.has(match[1])) map.set(match[1], match[2].trim());
      }
    }
  }
  return map;
}

function assertLiveCssTokenContract(label: string, declared: Map<string, string>, themeVars: Record<string, string>) {
  const merged = new Map(declared);
  for (const [k, v] of Object.entries(themeVars)) merged.set(k, String(v));

  for (const [key, val] of Object.entries(themeVars)) {
    expect(declared.has(key), `[${label}] emits undeclared CSS token "${key}"`).toBe(true);
    expect(key).not.toMatch(/^--mp-internal-/);
    for (const refMatch of String(val).matchAll(/var\(\s*(?:~['"])?(--mp-[a-z0-9-]+)(?:['"])?\s*(?:,[^)]+)?\)/gi)) {
      expect(merged.has(refMatch[1]), `[${label}] "${key}" references undefined token "${refMatch[1]}"`).toBe(true);
    }
  }

  for (const startKey of Object.keys(themeVars)) {
    const visited = new Set([startKey]);
    const queue = [startKey];
    while (queue.length > 0) {
      const curr = queue.shift()!;
      const expr = merged.get(curr) ?? "";
      for (const refMatch of expr.matchAll(/var\(\s*(?:~['"])?(--mp-[a-z0-9-]+)(?:['"])?/gi)) {
        const next = refMatch[1];
        expect(next === startKey, `[${label}] CSS variable dependency cycle detected on "${startKey}" via "${curr}"`).toBe(false);
        if (!visited.has(next) && merged.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      }
    }
  }
}

it("exposes each brand in both color schemes without cyclic self-references", () => {
  for (const brand of ["default", "firefly"] as const) {
    expect(Themes[brand].light["--mp-color-scheme"]).toBe("light");
    expect(Themes[brand].dark["--mp-color-scheme"]).toBe("dark");
    for (const mode of ["light", "dark"] as const) {
      for (const [key, val] of Object.entries(Themes[brand][mode])) {
        expect(val).not.toBe(`var(${key})`);
      }
    }
  }
  expect(Themes.default.dark["--mp-sys-color-surface-page"]).toBe("#17171a");
  expect(Themes.firefly.dark["--mp-slider-color-active"]).toBe("#CFC7FF");
  expect(Themes.firefly.dark["--mp-button-primary-color-disabled"]).toBe("#465674");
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

it("generates OKLCH contrast-safe themes via Themes.fromSeed and handles extreme seeds, hsl, radius presets, and opposite-polarity content", () => {
  const lime = Themes.fromSeed({ primary: "#eaff68", accent: "#816ce0", radius: "pill" });
  expect(lime["--mp-sys-color-action-primary"]).toBe("#eaff68");
  expect(lime["--mp-sys-color-content-on-action"]).toBe("#1d2129");
  expect(lime["--mp-sys-color-accent"]).toBe("#816ce0");
  expect(lime["--mp-sys-control-border-radius"]).toBe("var(--mp-sys-radius-pill)");
  expect(lime["--mp-sys-color-content-primary"]).toBe("#1d2129");

  const darkSeed = Themes.fromSeed({ primary: "#6366f1", mode: "dark", radius: "lg" });
  expect(darkSeed["--mp-color-scheme"]).toBe("dark");
  expect(darkSeed["--mp-sys-radius-sm"]).toBe("8px");
  expect(darkSeed["--mp-sys-radius-md"]).toBe("14px");
  expect(darkSeed["--mp-sys-radius-lg"]).toBe("20px");
  expect(darkSeed["--mp-sys-radius-pill"]).toBe("999px");
  expect(darkSeed["--mp-sys-color-content-primary"]).not.toContain("--mp-color-text-");
  expect(darkSeed["--mp-sys-color-surface-muted"]).not.toContain("--mp-color-fill-");
  expect(darkSeed["--mp-sys-color-border-default"]).not.toContain("--mp-color-border-");

  for (const seed of ["#000000", "#0f172a", "#6366f1", "#eaff68", "#ffffff"]) {
    const lightL = generateOklchScale(seed, { mode: "light" }).map(hex => srgbToOklch(parseCssColor(hex)).l);
    for (let i = 1; i < lightL.length; i++) {
      expect(lightL[i]).toBeLessThanOrEqual(lightL[i - 1] + 0.005);
    }
    const darkL = generateOklchScale(seed, { mode: "dark" }).map(hex => srgbToOklch(parseCssColor(hex)).l);
    for (let i = 1; i < darkL.length; i++) {
      expect(darkL[i]).toBeGreaterThanOrEqual(darkL[i - 1] - 0.005);
    }
  }

  const whiteDark = Themes.fromSeed({ primary: "#ffffff", mode: "dark" });
  expect(whiteDark["--mp-primary-6"]).toBe("#ffffff");
  expect(whiteDark["--mp-sys-color-content-on-action"]).toBe("#17171a");

  const hslTheme = Themes.fromSeed({ primary: "hsl(239 84% 67% / 50%)", backdropBlur: "0px" });
  expect(hslTheme["--mp-primary-6"]).toMatch(/^#[0-9a-f]{6}$/);
  expect(hslTheme["--mp-sys-backdrop-filter-popup"]).toBe("none");
  expect(hslTheme["--mp-sys-color-surface-overlay"]).toBe("#ffffff");

  const sharedBrandDark = Themes.fromSeed({ primary: "#eaff68", content: "#17224b", mode: "dark" });
  expect(srgbToOklch(parseCssColor(sharedBrandDark["--mp-sys-color-content-primary"]!)).l).toBeGreaterThan(0.85);
  expect(sharedBrandDark["--mp-sys-color-content-on-action"]).toBe("#17224b");
});

it("never overrides internal or private _components CSS variables and matches live .less token declarations with zero cycles", () => {
  const declared = collectDeclaredCssTokens(resolve(__dirname, "../.."));
  for (const brand of ["default", "firefly"] as const) {
    for (const mode of ["light", "dark"] as const) {
      assertLiveCssTokenContract(`${brand}.${mode}`, declared, Themes[brand][mode]);
      for (const key of Object.keys(Themes[brand][mode])) {
        expect(key).not.toMatch(/^--mp-(?:internal|selection-editor|selected-options|temporal-panel|field-presentation)-/);
      }
    }
  }
  assertLiveCssTokenContract(
    "fromSeed(full-light)",
    declared,
    Themes.fromSeed({
      primary: "#6366f1",
      accent: "#7c3aed",
      mode: "light",
      surface: "#ffffff",
      content: "#1d2129",
      info: "#3491fa",
      success: "#00b42a",
      warning: "#ff7d00",
      danger: "#f53f3f",
      radius: "pill",
      borderWidth: "1.5px",
      shadow: "brutal",
      backdropBlur: "md",
      density: "comfortable",
      fontFamily: "Inter, sans-serif",
      recipe: {
        tonalMix: "14%",
        standardBgMix: "10%",
        standardBorderMix: "32%",
        hoverOpacity: 0.1,
        activeOpacity: 0.16,
        plainHoverOpacity: 0.6,
        plainActiveOpacity: 0.9,
      },
    }),
  );
  assertLiveCssTokenContract(
    "fromSeed(full-dark)",
    declared,
    Themes.fromSeed({
      primary: "#eaff68",
      accent: "#816ce0",
      mode: "dark",
      radius: "lg",
      shadow: "soft",
      backdropBlur: "lg",
      density: "compact",
    }),
  );
});

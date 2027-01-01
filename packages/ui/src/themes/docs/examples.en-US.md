Start with a built-in theme or `Themes.fromSeed`, then override the public CSS variables you need. A provider around the application is its global theme; nesting creates local overrides with the same rules without mutating `html` or other application roots.

### Choose an approach

| Goal | Recommended approach | Scope & rationale |
| --- | --- | --- |
| Switch default light / dark mode | `<MpThemeProvider theme={mode}>` (`'light' \| 'dark'`) or `Themes.default[mode]` | Uses the built-in default teal system directly—no need to call `fromSeed` |
| Apply a built-in brand skin across the app | `<MpThemeProvider theme={Themes.firefly[mode]}>` | Enables Firefly dual-accent styling (yellow-green primary buttons + violet selection accents + capsule geometry) in light and dark modes |
| Customize your own brand color, radius, or density | Pre-generate light/dark maps via `Themes.fromSeed({ primary, accent, mode, ... })` and pass to `theme` | **Recommended for custom brands**: derives 10-step OKLCH ramps, selection surfaces, and accessible auto-contrast button ink from a single seed |
| Restyle a shared structural family (all popups or options) | Override System archetype tokens such as `--mp-sys-popup-border-radius` via `styleVars` | Updates all floating sheets, dropdown options, and shared internal sub-panels in one line |
| Customize a local region or single component | `<MpThemeProvider styleVars={…}>` overriding public component tokens such as `--mp-button-border-radius` | Tightest blast radius; see the layer guide and each component's `CSS Variables` table |

## Basic examples

### Built-in theme preview

Switch the brand and light/dark mode to compare the same booking form, including editable fields, selection, switches and validation. Submission stays local.

<demo src="../example/ThemesDemo.en-US.tsx"></demo>

## Local themes and customization

### Local customization

Choose a color. Only the customized button changes; the other button follows the page theme. This example overrides button colors and corners without changing the global theme.

<demo src="../example/ThemeLocal.en-US.tsx"></demo>

### Dynamic seed themes (fromSeed)

When built-in presets do not match your brand palette, generate complete light and dark themes from a single `primary` seed (or a dual `primary + accent` pair) with `Themes.fromSeed`.

<demo src="../example/ThemeSeed.en-US.tsx"></demo>

## Brands and states

### Firefly button surfaces

Keep the existing `status` × `variant` API: yellow `primary`, neutral `secondary` and violet `tertiary`. Switch the card surface to compare transparent buttons, then inspect violet selection and focus across the related controls.

<demo src="../example/ThemeFirefly.en-US.tsx"></demo>

### More component states

Expand a group when you need to compare field variants, sizes, disabled, readonly, error or upload states. Controls remain available so you can restore the example.

<demo src="../example/ThemeStates.en-US.tsx"></demo>

## ThemeProvider examples

### Variable overrides

<demo src="../../theme-provider/example/demos/ThemeVariables.en-US.tsx"></demo>

### Application roots and nesting

The menu keeps its originating theme when its destination changes. A light boundary replaces the preset and inherits outer overrides.

<demo src="../../theme-provider/example/demos/ThemeNested.en-US.tsx"></demo>

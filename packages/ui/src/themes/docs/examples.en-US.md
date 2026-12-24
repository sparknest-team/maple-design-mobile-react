Start with a built-in theme, then override the CSS variables you need. A provider around the application is its global theme; nesting creates local overrides with the same rules without mutating `html` or other application roots.

### Choose an approach

| Goal | Recommended approach |
| --- | --- |
| One brand across the app | `<MpThemeProvider theme={Themes.firefly[mode]}>` |
| Customize a region or component | `<MpThemeProvider styleVars={…}>` |
| Find supported overrides | The variable guide and each component's CSS variable table |

## Basic examples

### Built-in theme preview

Switch the brand and light/dark mode to compare the same booking form, including editable fields, selection, switches and validation. Submission stays local.

<demo src="../example/ThemesDemo.en-US.tsx"></demo>

## Local themes and customization

### Local customization

Choose a color. Only the customized button changes; the other button follows the page theme. This example overrides button colors and corners without changing the global theme.

<demo src="../example/ThemeLocal.en-US.tsx"></demo>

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

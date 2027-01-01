## API

Import `ThemeProvider` and types `ThemeProviderProps`, `StyleVars`, and `ThemeProviderInstance` from `@maple-design/ui-react/theme-provider`, and load `@maple-design/ui-react/theme-provider/style` when importing styles per component.

### ThemeProvider Props

`ThemeProvider` scopes a theme to its content, including portalled popups that consume the theme context, while leaving the page root's own theme untouched. Variable keys accept full `--mp-` names or `mp`-prefixed camelCase names (such as `mpColorPrimary`), and values are CSS strings with units where needed; set variables intended for portalled popups through `styleVars` on the originating `ThemeProvider`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `theme` | Selects `'light'`, `'dark'` or a preset variable map; inherits the surrounding theme when omitted, and presets may declare their scheme via `--mp-color-scheme`. | `'light' \| 'dark' \| StyleVars` | `undefined` |
| `styleVars` | Overlays local CSS variables onto inherited overrides; pass `null` to clear local default overrides and reveal inherited values. | `StyleVars \| null` | `{}` |
| `tag` | HTML tag name rendered for the wrapper element. | `string` | `'div'` |

### ThemeProvider Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Descendant elements receiving the scoped theme. |

### ThemeProvider Static Methods

`ThemeProvider.setPropsDefaults` accepts an object matching `Omit<ThemeProviderProps, 'styleVars'> & { styleVars?: StyleVars | null | (() => StyleVars | null) }`, where `styleVars` may be a variable map, `null`, or a pure factory function returning either; each provider using the default evaluates the factory independently, explicit instance `styleVars` (including `null`) take precedence, and `ThemeProvider.setPropsDefaults({ styleVars: undefined })` resets the default.

| Method | Signature | Description |
| --- | --- | --- |
| `ThemeProvider.setPropsDefaults` | `(defaults: Omit<ThemeProviderProps, 'styleVars'> & { styleVars?: StyleVars \| null \| (() => StyleVars \| null) }) => void` | Configures default props or a `styleVars` factory for `ThemeProvider` instances. |

### ThemeProvider Methods

`ref` (typed as `ThemeProviderInstance`) points to the rendered wrapper `HTMLElement`.

## Types

```ts
import {
  ThemeProvider,
  type StyleVars,
  type ThemeProviderInstance,
  type ThemeProviderProps,
} from '@maple-design/ui-react'
```

```ts
export type StyleVars = Record<`--mp-${string}` | `mp${Capitalize<string>}`, string> &
  Record<`--mp-internal-${string}` | `mpInternal${Capitalize<string>}`, never>
export type ThemeProviderInstance = HTMLElement
```

Use `ThemeProviderProps['theme']` and `Parameters<typeof ThemeProvider.setPropsDefaults>[0]` for finer-grained types.

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->

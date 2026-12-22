## API

Import `Code` and its types from `@maple-design/ui-react/code`. Load `@maple-design/ui-react/code/style` for styles.

### Code Props

Plain source text remains visible whenever a highlighter grammar or theme is unavailable.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `code` | Source text to display. | `string` | `""` |
| `language` | Syntax highlighting language identifier. | `string` | `""` |
| `theme` | Syntax highlighting theme name; inherits from the nearest `HighlighterProvider` when omitted. | `string` | - |
| `wordWrap` | Enables long-line wrapping. | `boolean` | `false` |
| `trim` | Trims leading and trailing whitespace from `code` before rendering. | `boolean` | `true` |

### Code Methods

`ref` (`CodeInstance`) forwards to the root native `HTMLDivElement`.

## Types

```ts
import {
  Code,
  type CodeInstance,
  type CodeProps,
} from '@maple-design/ui-react'
```

| Export | Description |
| --- | --- |
| `CodeProps` | Public props interface for `Code`. |
| `CodeInstance` | Root `HTMLDivElement` ref type. |
| `codeProps` | Runtime prop defaults definition object. |

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-code-font-size` | `14px` | `font-size` |
| `--mp-code-line-height` | `1.7` | `line-height` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-code-font-size: 14px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

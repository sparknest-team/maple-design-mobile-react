## API

Import `Code` and its types from `@maple-design/ui-react/code`. Load `@maple-design/ui-react/code/style` for styles.

### Props

Plain source text remains visible whenever a highlighter grammar or theme is unavailable.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | `""` | Source text to display. |
| `language` | `string` | `""` | Syntax highlighting language identifier. |
| `theme` | `string` | - | Syntax highlighting theme name; inherits from the nearest `HighlighterProvider` when omitted. |
| `wordWrap` | `boolean` | `false` | Enables long-line wrapping. |
| `trim` | `boolean` | `true` | Trims leading and trailing whitespace from `code` before rendering. |

### Ref

`ref` (`CodeInstance`) forwards to the root native `HTMLDivElement`.

### Types and Exports

| Export | Description |
| --- | --- |
| `CodeProps` | Public props interface for `Code`. |
| `CodeInstance` | Root `HTMLDivElement` ref type. |
| `codeProps` | Runtime prop defaults definition object. |

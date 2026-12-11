## API

Import `HighlighterProvider`, `HighlighterProviderProps`, and `HighlighterProviderInstance` from `@maple-design/ui-react/highlighter-provider`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `highlighter` | `{ codeToHtml: (code: string, options: { lang: string; theme: string }) => string \| Promise<string> }` | - | Highlighter engine supplied to descendant `Code` components; `codeToHtml` may return an HTML string or a Promise. |
| `theme` | `string` | - | Default syntax theme inherited by descendant `Code` components (an explicit `theme` on `Code` takes precedence). |
| `tag` | `string` | `"div"` | HTML tag rendered for the provider wrapper element. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Descendant component tree consuming the highlighter context. |

### Ref

`ref` (`HighlighterProviderInstance`) forwards to the root native `HTMLElement`.

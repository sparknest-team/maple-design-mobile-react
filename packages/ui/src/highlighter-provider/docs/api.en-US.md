## API

Import `HighlighterProvider`, `HighlighterProviderProps`, and `HighlighterProviderInstance` from `@maple-design/ui-react/highlighter-provider`.

### HighlighterProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `highlighter` | Highlighter engine supplied to descendant `Code` components; `codeToHtml` may return an HTML string or a Promise. | `{ codeToHtml: (code: string, options: { lang: string; theme: string }) => string \| Promise<string> }` | - |
| `theme` | Default syntax theme inherited by descendant `Code` components (an explicit `theme` on `Code` takes precedence). | `string` | - |
| `tag` | HTML tag rendered for the provider wrapper element. | `string` | `"div"` |

### HighlighterProvider Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Descendant component tree consuming the highlighter context. |

### HighlighterProvider Methods

`ref` (`HighlighterProviderInstance`) forwards to the root native `HTMLElement`.

## Types

```ts
import {
  HighlighterProvider,
  type CodeToHtmlOptions,
  type Highlighter,
  type HighlighterProviderInstance,
  type HighlighterProviderProps,
} from '@maple-design/ui-react'
```

```ts
export type HighlighterProviderInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->

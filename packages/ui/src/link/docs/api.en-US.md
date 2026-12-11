## Link API

Import `Link` from `@maple-design/ui-react/link` and its stylesheet from `@maple-design/ui-react/link/style`.

### Props

While `disabled` or `loading` is `true`, `Link` suppresses navigation and `onClick`, leaves the `Tab` order (`tabIndex={-1}`), and strips active `href`, `target`, and `rel` attributes until re-enabled.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | - | Destination URL. |
| `target` | `AnchorHTMLAttributes<HTMLAnchorElement>["target"]` | - | Browsing context target forwarded to the native `<a>` element. |
| `rel` | `string` | - | Relationship attribute forwarded to the native `<a>` element. |
| `download` | `AnchorHTMLAttributes<HTMLAnchorElement>["download"]` | - | Download attribute forwarded to the native `<a>` element. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Link font and icon size. |
| `status` | `SemanticStatus` | `"default"` | Semantic status color. |
| `underline` | `"always" \| "hover" \| "none"` | `"none"` | Underline display mode. |
| `hoverable` | `boolean` | `false` | Adds a hover background highlight when `true`. |
| `loading` | `boolean` | `false` | Displays a leading spinner and blocks activation. |
| `disabled` | `boolean` | `false` | Disables the link and blocks activation. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `boolean \| ReactNode` | Pass `true` for the built-in link glyph or a custom decorative `ReactNode`. |
| `children` | `ReactNode` | Link label or inner content. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLAnchorElement>) => void` | Fired when an enabled, non-loading link is activated. |

### Ref

`ref` (`LinkInstance`) forwards to the native `HTMLAnchorElement`.

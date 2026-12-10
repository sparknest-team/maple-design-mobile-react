## LocaleProvider API

Import `LocaleProvider`, `LocaleProviderProps`, and `LocaleProviderInstance` from `@maple-design/ui-react/locale-provider`.

### Props

Selects a dictionary from `messages` matching `locale` (the matched key also identifies the active language code for descendants); missing entries fall back to enclosing `LocaleProvider` instances and then the global `Locale` pack.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `locale` | `string` | `"zh-CN"` | Language code selected for this subtree. |
| `messages` | `Record<string, Partial<Message>>` | - | Scoped dictionary map keyed by language code. |
| `dir` | `"ltr" \| "rtl"` | - | Sets `ltr` or `rtl` direction on the wrapper and propagates reading direction to portaled descendant popups. |
| `tag` | `ElementType` | `"div"` | Wrapper element tag or component. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Descendant tree consuming the scoped locale and reading direction. |

### Ref

`ref` (`LocaleProviderInstance`) forwards to the wrapper `HTMLElement`.

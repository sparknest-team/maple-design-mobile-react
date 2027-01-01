## API

Import individual built-in language packs on demand from `@maple-design/ui-react/locale/<lang>` (or import `Locale`, built-in language packs, and dictionary helpers from `@maple-design/ui-react/locale`).

Maple exports `zhCN`, `enUS`, `zhTW`, `zhHK`, `jaJP`, and `faIR` (each also exposed at `@maple-design/ui-react/locale/zh-CN`, `en-US`, `zh-TW`, `zh-HK`, `ja-JP`, and `fa-IR`). Individual components bundle only their own `zh-CN` default text slice; importing the `locale` barrel registers and selects Simplified Chinese (`"zh-CN"`) initially. For scoped subtree translations and reading direction, use `LocaleProvider`.

### Locale Methods

Each member below is available both as a named export and as a property on `Locale`:

| API | Type / Signature | Description |
| --- | --- | --- |
| `add` | `(lang: string, message: Partial<Message>) => void` | Registers a dictionary under `lang` in the global store. |
| `use` | `(lang: string) => void` | Selects a registered dictionary as active; mounted consumers re-render automatically. |
| `merge` | `(lang: string, message: Partial<Message>) => void` | Merges entries into an existing registered dictionary and selects it as active. |
| `t` | `(id: string) => unknown` | Reads the raw entry from the active global dictionary, returning `undefined` when absent. |
| `messages` | `Record<string, Partial<Message>>` | Exposes all dictionaries registered in the global store. |
| `currentMessage` | `Partial<Message>` | Exposes the currently active global dictionary object. |
| `useLocale` | `<T extends object = Message>() => LocaleStore<T>` | Creates an isolated dictionary store for the calling component and subscribes to its updates. |

## Types

```ts
import {
  zhCN,
  enUS,
  zhTW,
  zhHK,
  jaJP,
  faIR,
  messages,
  currentMessage,
  useCurrentMessage,
  useLocale,
  Locale,
} from '@maple-design/ui-react'

import {
  type Message,
} from '@maple-design/ui-react/locale'
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->

## Locale API

Import `Locale`, built-in language packs, and dictionary helpers from `@maple-design/ui-react/locale`.

Maple exports `zhCN`, `enUS`, `zhTW`, `zhHK`, `jaJP`, and `faIR`. Simplified Chinese (`"zh-CN"`) is registered and selected initially. For scoped subtree translations and reading direction, use `LocaleProvider`.

### Dictionary Store and Lookup API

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

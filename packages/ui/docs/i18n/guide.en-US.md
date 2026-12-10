## Choose a language

### Scope the language to a React tree

Import `enUS` and `zhCN` from `@maple-design/ui-react/locale`. Pass `LocaleProvider` the active `locale` and a `messages` map keyed by language. Missing messages follow the parent provider and then the global language. The example changes the accessible name of the alert’s built-in close button.

### Set a browser-wide default

`Locale` from `@maple-design/ui-react/locale` starts with Simplified Chinese. During client initialization or an event, register English with `Locale.add("en-US", Locale.enUS)`, then call `Locale.use("en-US")`. `Locale.merge` shallow-merges messages into a registered language and selects it.

### Render on the server

Use a `LocaleProvider` with the request’s language and message pack for server rendering and hydration. Set `dir` on the provider when the content requires right-to-left layout. The global locale is shared across React roots using the same loaded module.

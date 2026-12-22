## API

Import `LocaleProvider`, `LocaleProviderProps`, and `LocaleProviderInstance` from `@maple-design/ui-react/locale-provider`.

### LocaleProvider Props

Selects a dictionary from `messages` matching `locale` (the matched key also identifies the active language code for descendants); missing entries fall back to enclosing `LocaleProvider` instances and then the global `Locale` pack.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `locale` | Language code selected for this subtree. | `string` | `"zh-CN"` |
| `messages` | Scoped dictionary map keyed by language code. | `Record<string, Partial<Message>>` | - |
| `dir` | Sets `ltr` or `rtl` direction on the wrapper and propagates reading direction to portaled descendant popups. | `"ltr" \| "rtl"` | - |
| `tag` | Wrapper element tag or component. | `ElementType` | `"div"` |

### LocaleProvider Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Descendant tree consuming the scoped locale and reading direction. |

### LocaleProvider Methods

`ref` (`LocaleProviderInstance`) forwards to the wrapper `HTMLElement`.

## Types

```ts
import {
  LocaleProvider,
  type LocaleProviderInstance,
  type LocaleProviderProps,
} from '@maple-design/ui-react'
```

```ts
export type LocaleProviderInstance = HTMLElement
```

## Reading direction

`<LocaleProvider dir="rtl">` establishes a reading-direction scope independently of `locale`. Omit `dir` to inherit from ancestors; nested `<LocaleProvider dir="ltr">` elements and native DOM `dir` containers provide local overrides. Portal-mounted `Popup` and floating overlays retain the reading direction of their source scope. Physical `left` / `right` prop values and media content keep their original physical semantics.

Inside a native `dir="auto"` or `<bdi>` container, controls follow the text direction computed by the browser. When an input acts as a popup reference element, typing updates the popup direction dynamically; direct imperative assignments to `input.value` or `textarea.value` are detected on a shared timer in a subsequent check. If a closed `ShadowRoot` sets `dir` on an internal `<slot>`, mirror that native `dir` attribute on the light-DOM element passed into the slot.

### Language fallback and scope

`messages` maps locale names to `Partial<Message>` packs, and `locale` selects the active pack in the current scope. Each key resolves from the active local pack's own property first, then the nearest parent `LocaleProvider`, and finally the current global `Locale` store; missing packs, missing keys, and `null` / `undefined` values fall through, whereas explicit empty strings (`""`) are preserved. `Message` contains both strings and structured dictionaries such as calendar months and weekdays rather than a flat string map; import `type { Message }` from `@maple-design/ui-react` or `@maple-design/ui-react/locale`.

Setting only `dir` preserves existing translations, and nested local `messages` packs may override individual keys selectively. Declarative components inherit their calling scope via React Context, including across React Portals. Imperative function services that mount separate React roots (`Dialog.open`, `Message(...)`, `showActionSheet`) do not automatically inherit a page tree's `LocaleProvider`; supply context through the service's wrapper option (such as `contextWrapper` where supported) or configure the global `Locale`. This component exposes no dedicated callback events or imperative methods.

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->

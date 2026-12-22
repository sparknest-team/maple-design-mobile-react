## API

Import `Affix`, `AffixProps`, and `AffixInstance` from `@maple-design/ui-react/affix`, and its stylesheet from `@maple-design/ui-react/affix/style`.

### Affix Props

When both `offsetTop` and `offsetBottom` are provided, `offsetBottom` takes precedence. JavaScript positioning supports numbers, `px`, `rem`, and viewport units; `cssMode` switches to native CSS `sticky` and follows the browser's scroll-ancestor rules.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `offsetTop` | Trigger and pinned distance from the top edge of the scroll container. | `number \| string` | `0` |
| `offsetBottom` | Trigger and pinned distance from the bottom edge of the scroll container. Takes precedence over `offsetTop`. | `number \| string` | - |
| `target` | Scroll target used for position measurement; accepts a CSS selector, `HTMLElement`, or `Window`. | `string \| HTMLElement \| Window` | `window` |
| `targetContainer` | Optional additional scroll container to listen to; accepts a CSS selector, `HTMLElement`, or `Window`. | `string \| HTMLElement \| Window` | - |
| `zIndex` | Stack order (`z-index`) while pinned. | `number \| string` | `10` |
| `disabled` | Disables pinning when `true`. | `boolean` | `false` |
| `cssMode` | Uses CSS `position: sticky` instead of JavaScript fixed positioning. | `boolean` | `false` |

### Affix Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content pinned by the affix container. |

### Affix Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(fixed: boolean, offset: number) => void` | Fired when the pinned state changes, receiving the new pinned boolean and measured offset. |

### Affix Methods

Access `AffixInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `updatePosition` | `() => Promise<void>` | Rebinds scroll targets and remeasures the current position on the next animation frame after a layout change. |

## Types

```ts
import {
  Affix,
  type AffixInstance,
  type AffixProps,
  type AffixTarget,
} from '@maple-design/ui-react'
```

```ts
export type AffixTarget = string | HTMLElement | Window
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->

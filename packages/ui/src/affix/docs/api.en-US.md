## Affix API

Import `Affix`, `AffixProps`, and `AffixInstance` from `@maple-design/ui-react/affix`, and its stylesheet from `@maple-design/ui-react/affix/style`.

### Props

When both `offsetTop` and `offsetBottom` are provided, `offsetBottom` takes precedence. JavaScript positioning supports numbers, `px`, `rem`, and viewport units; `cssMode` switches to native CSS `sticky` and follows the browser's scroll-ancestor rules.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `offsetTop` | `number \| string` | `0` | Trigger and pinned distance from the top edge of the scroll container. |
| `offsetBottom` | `number \| string` | - | Trigger and pinned distance from the bottom edge of the scroll container. Takes precedence over `offsetTop`. |
| `target` | `string \| HTMLElement \| Window` | `window` | Scroll target used for position measurement; accepts a CSS selector, `HTMLElement`, or `Window`. |
| `targetContainer` | `string \| HTMLElement \| Window` | - | Optional additional scroll container to listen to; accepts a CSS selector, `HTMLElement`, or `Window`. |
| `zIndex` | `number \| string` | `10` | Stack order (`z-index`) while pinned. |
| `disabled` | `boolean` | `false` | Disables pinning when `true`. |
| `cssMode` | `boolean` | `false` | Uses CSS `position: sticky` instead of JavaScript fixed positioning. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content pinned by the affix container. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(fixed: boolean, offset: number) => void` | Fired when the pinned state changes, receiving the new pinned boolean and measured offset. |

### Instance Methods

Access `AffixInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `updatePosition` | `() => Promise<void>` | Rebinds scroll targets and remeasures the current position on the next animation frame after a layout change. |

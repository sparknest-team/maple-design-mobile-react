## Ripple API

Import `Ripple`, `useRippleRef` and types `RippleProps`, `RippleDirectiveValue`, `RippleInstance` from `@maple-design/ui-react/ripple`, and load `@maple-design/ui-react/ripple/style` for ripple styles. `Ripple` adds visual feedback to an existing HTML host; use a native interactive element for user actions. Global `Context.enableRipple` controls whether new waves can start across the application.

### Ripple Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | - | Color applied to newly created waves; falls back to `--mp-ripple-color` when omitted. |
| `disabled` | `boolean` | `false` | Disables the visual ripple effect on the host while keeping native clicks and keyboard activation active. |

### Ripple Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(ref: (node: HTMLElement \| null) => void) => ReactNode` | Required render function receiving the callback `ref` to attach to the host HTML element. |

### Hook API

| Method | Signature | Description |
| --- | --- | --- |
| `useRippleRef` | `<T extends HTMLElement = HTMLElement>(options?: RippleDirectiveValue) => (node: T \| null) => void` | Returns a callback `ref` for an HTML element using the same `color` and `disabled` options as `Ripple`. |

### CSS Variables

| Variable | Default | Description |
| --- | --- | --- |
| `--mp-ripple-color` | `currentColor` | Wave fill color. |
| `--mp-ripple-cubic-bezier` | `cubic-bezier(0.68, 0.01, 0.62, 0.6)` | Expansion timing curve. |
| `--mp-ripple-expand-duration` | `200ms` | Wave expansion duration. |
| `--mp-ripple-fade-duration` | `140ms` | Wave fade-out duration. |

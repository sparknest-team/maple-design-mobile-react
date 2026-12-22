## API

Import `Ripple`, `useRippleRef` and types `RippleProps`, `RippleDirectiveValue`, `RippleInstance` from `@maple-design/ui-react/ripple`, and load `@maple-design/ui-react/ripple/style` for ripple styles. `Ripple` adds visual feedback to an existing HTML host; use a native interactive element for user actions. Global `Context.enableRipple` controls whether new waves can start across the application.

### Ripple Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `color` | Color applied to newly created waves; falls back to `--mp-ripple-color` when omitted. | `string` | - |
| `disabled` | Disables the visual ripple effect on the host while keeping native clicks and keyboard activation active. | `boolean` | `false` |

### Ripple Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(ref: (node: HTMLElement \| null) => void) => ReactNode` | Required render function receiving the callback `ref` to attach to the host HTML element. |

### Ripple Hooks

| Method | Signature | Description |
| --- | --- | --- |
| `useRippleRef` | `<T extends HTMLElement = HTMLElement>(options?: RippleDirectiveValue) => (node: T \| null) => void` | Returns a callback `ref` for an HTML element using the same `color` and `disabled` options as `Ripple`. |

## Types

```ts
import {
  useRippleRef,
  Ripple,
  type RippleDirectiveValue,
  type RippleInstance,
  type RippleProps,
} from '@maple-design/ui-react'
```

```ts
export type RippleInstance = HTMLElement
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-ripple-color` | `currentColor` | `background-color` |
| `--mp-ripple-cubic-bezier` | `cubic-bezier(0.68, 0.01, 0.62, 0.6)` | `transition` |
| `--mp-ripple-expand-duration` | `200ms` | `transition` |
| `--mp-ripple-fade-duration` | `140ms` | `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-ripple-color: currentColor;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

expand-duration controls transform expansion; cubic-bezier controls its easing. fade-duration controls linear opacity appearance/disappearance. Put variables on the actual directive host so generated ripples inherit them. color overrides ripple-color. Both platforms default to 200ms/140ms.

250ms is the minimum display/post-fade cleanup wait, not visual duration or the complete lifecycle. Runtime reads computed ripple duration/delay. Fade starts no earlier than the later of creation+250ms or activation+expansion duration; deletion waits max(250ms, fade duration). 600ms/800ms overrides are not truncated. 0ms/unstyled cases retain cleanup floors. prefers-reduced-motion: reduce hides decorative ripples without changing host events. Expansion is sampled at creation/activation; fade at fade start. Arbitrary midphase CSS changes/custom animations are not guaranteed.

The binding type `RippleDirectiveValue` is exported from the package root and Ripple entry, with optional `color` and `disabled` fields. Color changes affect subsequently created waves. `disabled` controls decoration only; it does not disable the host. Global `Context.enableRipple` prevents new waves while existing waves finish normally. During animation the directive temporarily sets clipping and, when needed, positioning and stacking styles. When the final wave ends, or on disable or unmount, it restores styles it still owns and preserves values changed by application code. Coordinates account for axis-aligned scaling; rotation and skew are not guaranteed.

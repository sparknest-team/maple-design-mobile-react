## API

Import `Hover`, `HoverOverlay` (or `Hover.Overlay`), and `useHoverOverlay` from `@maple-design/ui-react/hover`. Import `@maple-design/ui-react/hover/style` when using the overlay.

`Hover` binds pointer hover behavior to an existing HTML element; attach the callback `ref` passed to `children` directly onto the host element.

### Hover Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | CSS declaration map or `(hovering) => void` callback (required). Style maps temporarily override inline host styles and restore prior values and priorities on leave (including when shorthands and longhands are mixed). An active callback receives `true` on enter and `false` on leave, as well as `false` if the host is removed or becomes ineligible under `device`. | `CSSProperties \| Record<string, string \| number \| null \| undefined> \| ((hovering: boolean) => void)` | - |
| `device` | Restricts hover binding to desktop or mobile user agents on the owning document; covers both when omitted. | `"desktop" \| "mobile"` | - |

### Hover Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(ref: (element: HTMLElement \| null) => void) => ReactNode` | Required render function receiving the host element callback `ref`. |

### HoverOverlay Props

`HoverOverlay` and `Hover.Overlay` expose the same decorative `<span>` overlay; place it inside a positioned host container. Defaults can be configured via `HoverOverlay.setPropsDefaults`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `hovering` | Displays hover overlay opacity (controlled independently of `focusing`). | `boolean` | `false` |
| `focusing` | Displays focus overlay opacity (controlled independently of `hovering`). | `boolean` | `false` |

### HoverOverlay Methods

`ref` (`HoverOverlayInstance`) forwards to the decorative native `HTMLSpanElement`.

### Hover Hooks

| API | Signature | Description |
| --- | --- | --- |
| `useHoverOverlay` | `() => { hovering: boolean; handleHovering: Dispatch<SetStateAction<boolean>> }` | Returns `hovering` state and `handleHovering` updater suitable for pairing `HoverOverlay` with `Hover` (manage focus state separately). |
| `HoverOverlay.setPropsDefaults` | `(defaults: { hovering?: boolean; focusing?: boolean }) => void` | Configures default prop values for `HoverOverlay`. |

## Types

```ts
import {
  HoverOverlay,
  Hover,
  useHoverOverlay,
  type HoverHTMLElement,
  type HoverInstance,
  type HoverOverlayInstance,
  type HoverOverlayProps,
  type HoverProps,
  type HoverValue,
} from '@maple-design/ui-react'
```

```ts
export type HoverValue = | CSSProperties | Record<string, string | number | null | undefined> | ((hovering: boolean) => void)
export type HoverHTMLElement = HTMLElement
export type HoverInstance = InstanceType<typeof Hover>
export type HoverOverlayInstance = HTMLSpanElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-hover-overlay-focusing-opacity` | `0.12` | `opacity` |
| `--mp-hover-overlay-opacity` | `0.04` | `opacity` |
| `--mp-hover-transition-duration` | `var(--mp-sys-motion-duration-fast)` | `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-hover-overlay-focusing-opacity: 0.12;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

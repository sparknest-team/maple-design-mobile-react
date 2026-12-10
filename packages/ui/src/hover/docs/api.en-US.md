## Hover API

Import `Hover`, `HoverOverlay` (or `Hover.Overlay`), and `useHoverOverlay` from `@maple-design/ui-react/hover`. Import `@maple-design/ui-react/hover/style` when using the overlay.

`Hover` binds pointer hover behavior to an existing HTML element; attach the callback `ref` passed to `children` directly onto the host element.

### Hover Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `CSSProperties \| Record<string, string \| number \| null \| undefined> \| ((hovering: boolean) => void)` | - | CSS declaration map or `(hovering) => void` callback (required). Style maps temporarily override inline host styles and restore prior values and priorities on leave (including when shorthands and longhands are mixed). An active callback receives `true` on enter and `false` on leave, as well as `false` if the host is removed or becomes ineligible under `device`. |
| `device` | `"desktop" \| "mobile"` | - | Restricts hover binding to desktop or mobile user agents on the owning document; covers both when omitted. |

### Hover Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(ref: (element: HTMLElement \| null) => void) => ReactNode` | Required render function receiving the host element callback `ref`. |

### HoverOverlay Props

`HoverOverlay` and `Hover.Overlay` expose the same decorative `<span>` overlay; place it inside a positioned host container. Defaults can be configured via `HoverOverlay.setPropsDefaults`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hovering` | `boolean` | `false` | Displays hover overlay opacity (controlled independently of `focusing`). |
| `focusing` | `boolean` | `false` | Displays focus overlay opacity (controlled independently of `hovering`). |

### HoverOverlay Ref

`ref` (`HoverOverlayInstance`) forwards to the decorative native `HTMLSpanElement`.

### Hooks and Utilities

| API | Signature | Description |
| --- | --- | --- |
| `useHoverOverlay` | `() => { hovering: boolean; handleHovering: Dispatch<SetStateAction<boolean>> }` | Returns `hovering` state and `handleHovering` updater suitable for pairing `HoverOverlay` with `Hover` (manage focus state separately). |
| `HoverOverlay.setPropsDefaults` | `(defaults: { hovering?: boolean; focusing?: boolean }) => void` | Configures default prop values for `HoverOverlay`. |

### CSS Variables

| Variable | Default | Description |
| --- | --- | --- |
| `--mp-hover-overlay-opacity` | `0.04` | Opacity of the hover state overlay. |
| `--mp-hover-overlay-focusing-opacity` | `0.12` | Opacity of the focusing state overlay. |
| `--mp-hover-transition-duration` | `var(--mp-sys-motion-duration-fast)` | Transition duration of the overlay. |

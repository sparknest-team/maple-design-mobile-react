# Hover

Attach the ref supplied by Hover to an HTML element. Pass a CSS property map or an enter/leave callback to value. The optional device prop accepts desktop or mobile. Hover.Overlay accepts independent hovering and focusing flags. Place it inside a positioned host to cover that host.

```tsx
import { useState } from "react";
import { useHoverOverlay } from "@maple-design/ui-react/hover";

export default function DeliveryHover() {
  const { hovering, handleHovering } = useHoverOverlay();
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <div>
      <MpHover value={handleHovering}>
        {(ref) => (
          <MpPaper
            ref={ref}
            role="button"
            tabIndex={0}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            style={{ position: "relative", padding: "8px 12px", cursor: "pointer" }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          >
            Delivery details
            <MpHover.Overlay hovering={hovering} focusing={focused} />
          </MpPaper>
        )}
      </MpHover>
      {open && <p>Delivery takes two business days.</p>}
      <MpHover
        device="desktop"
        value={{ color: "teal", textDecoration: "underline" }}
      >
        {(ref) => <span ref={ref}>Delivery coverage</span>}
      </MpHover>
    </div>
  );
}
```

Hover styles restore the original inline values and priorities on leave, on device changes and when the host is removed. Mouse and keyboard focus are independent. The device option uses the owner document’s user agent. HoverOverlay.setPropsDefaults accepts hovering and focusing defaults. Explicit props take precedence.

## CSS variables

| CSS | Default |
| --- | --- |
| `--mp-hover-overlay-opacity` | `0.04` |
| `--mp-hover-overlay-focusing-opacity` | `0.12` |
| `--mp-hover-transition-duration` | `var(--mp-sys-motion-duration-fast)` |

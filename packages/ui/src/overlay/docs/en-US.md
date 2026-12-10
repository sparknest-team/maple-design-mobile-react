# Overlay

Overlay opens in the document body by default. Pass a selector or element to popupContainer to choose its host, or false to render inline. Use open and onOpenChange for controlled state or defaultOpen for an initially open overlay. Only the active layer handles Escape and backdrop clicks. The backdrop closes after a press and click on the backdrop itself. Set escToClose or overlayClosable to false to keep it open. Scroll locking lasts through the leave transition. Set unmountOnClose to false to retain child state after closing.

```tsx
import { useRef, useState } from "react";

export default function ShippingBackdrop() {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        type="button"
        ref={opener}
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        Show shipping note
      </button>
      <MpOverlay
        open={open}
        onOpenChange={setOpen}
        onClosed={() => opener.current?.focus()}
      >
        <section
          aria-label="Shipping note"
          style={{ background: "Canvas", color: "CanvasText", padding: 20 }}
        >
          <p>Delivery updates arrive by email.</p>
          <button type="button" autoFocus onClick={() => setOpen(false)}>
            Close shipping note
          </button>
        </section>
      </MpOverlay>
    </>
  );
}
```

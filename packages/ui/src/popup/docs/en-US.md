# Delivery instructions

The panel takes focus when it opens. If focus returns to the opener during the opening transition, the panel takes it back before `onOpened`. A control you focus inside the panel or elsewhere keeps focus.

Drag the heading down, press Escape, click the backdrop, or use the button to close the bottom sheet.

```tsx
import { useState } from "react";

export default function DeliverySheet() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>View delivery instructions</button>
      <MpPopup open={open} onOpenChange={setOpen} placement="bottom" swipeToClose
        safeAreaInsetBottom aria-label="Delivery instructions">
        {({ close }) => (
          <section style={{ padding: 20 }}>
            <h2 data-popup-swipe-handle="">Delivery instructions</h2>
            <p>Show your pickup code at the north gate.</p>
            <button type="button" onClick={() => void close()}>Got it</button>
          </section>
        )}
      </MpPopup>
    </>
  );
}
```

See the [complete example index](examples.en-US.md).

[API reference](api.en-US.md)

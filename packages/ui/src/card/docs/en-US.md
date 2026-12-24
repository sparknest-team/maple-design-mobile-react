# Card

```tsx
import { useState } from "react";

export default function DeliveryCard() {
  const [open, setOpen] = useState(false);
  return (
    <section>
      <MpButton size="sm" onClick={() => setOpen(true)}>
        Edit delivery note
      </MpButton>
      <MpCard
        title="Delivery details"
        headingLevel={3}
        floating={open}
        onFloatingChange={setOpen}
        closeButtonAriaLabel="Close details"
        floatingContent={
          <label>
            Delivery note <MpInput editMode="direct" defaultValue="Ring the bell" />
          </label>
        }
      >
        Scheduled for Friday
      </MpCard>
    </section>
  );
}
```

When you open a Menu with the keyboard inside a floating Card, press Escape to close the menu and return focus to its trigger. Press Escape again to close the card and return focus to its opener. A native dialog opened with `showModal()` inside the card also handles Escape first.

You can change `floatingDuration` while the card is open. The editor keeps its focus and current input, and the card uses the latest duration when it closes. With reduced motion enabled, the card moves directly to its final position.

With `ripple` enabled, the card waits 500ms before expanding. If an input in the floating content receives focus during that wait, the card reveals it immediately. Press Escape from that input to cancel opening. Reduced motion skips the wait and the fade.

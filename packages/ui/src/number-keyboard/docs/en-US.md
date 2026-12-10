# Pickup code

```tsx
import { useState } from "react";

export default function PickupKeyboard() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  return <section>
    <button type="button" onClick={() => setOpen(true)}>Enter pickup code</button>
    <output>{value || "No code entered"}</output>
    <MpNumberKeyboard title="Pickup code" theme="custom" maxLength={6} closeButtonText="Done"
      value={value} onChange={setValue} open={open} onOpenChange={setOpen} />
  </section>;
}
```

When the parent removes `value` or `open`, the keyboard restores the current `defaultValue` or `defaultOpen`, respectively. An extra key can contain several characters. The keyboard inserts it only if the entire key fits within `maxLength`.

Each accepted key updates the editing value immediately. The keyboard calls `onChange(next)`, then `onInput(key)` or `onDelete()`, then `onValueChange(next)`. A new `value` supplied by the parent replaces the editing value.

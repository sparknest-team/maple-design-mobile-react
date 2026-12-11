# Tag

Control visibility with show and onShowChange. Use closable to allow dismissal and checkable to toggle selection. The external button can show a dismissed tag again.

```tsx
import { useState } from "react";

export default function DeliveryTag() {
  const [visible, setVisible] = useState(true);
  return (
    <section>
      <button type="button" onClick={() => setVisible(shown => !shown)}>Toggle tag visibility</button>
      <MpTag show={visible} onShowChange={setVisible} closable checkable defaultValue={false}>
        Priority delivery
      </MpTag>
    </section>
  );
}
```

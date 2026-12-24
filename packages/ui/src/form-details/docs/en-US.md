# FormDetails

Show an error and supporting text below a control. Use children for custom supporting content.

```tsx
import { useState } from "react";

export default function OrderNote() {
  const [note, setNote] = useState("");
  return (
    <section>
      <MpInput
        aria-label="Order note"
        placeholder="Order note"
        value={note}
        onValueChange={(value) => setNote(value ?? "")}
      />
      <MpFormDetails
        errorMessage={note.length > 12 ? "Use at most 12 characters." : ""}
        extraMessage={`${note.length} / 12`}
      />
    </section>
  );
}
```

Import `formDetailsProps` from the package root or component subpath to read the empty-string defaults for both messages. Use `FormDetails.setPropsDefaults` to set defaults for standalone instances.

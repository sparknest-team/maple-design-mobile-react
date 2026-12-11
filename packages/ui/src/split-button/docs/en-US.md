# Split button

```tsx
import { useState } from "react";

export default function SaveActions() {
  const [result, setResult] = useState("");
  return <section>
    <MpSplitButton onClick={() => setResult("Saved")}
      content={<MpMenuOption value="copy">Save a copy</MpMenuOption>}
      onSelect={value => { if (value === "copy") setResult("Copy saved"); }}>
      Save
    </MpSplitButton>
    <output>{result}</output>
  </section>;
}
```

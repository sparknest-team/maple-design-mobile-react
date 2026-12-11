# Sign with your finger

```tsx
import { useRef, useState } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

export default function DeliverySignature() {
  const pad = useRef<SignatureInstance>(null);
  const [format, setFormat] = useState<"png" | "jpg">("png");
  const [preview, setPreview] = useState("");
  return <section>
    <p>Sign with your finger</p>
    <MpSignature ref={pad} dataUrlType={format} onStart={() => setPreview("")} />
    <label>Image format <select value={format} onChange={event => setFormat(event.target.value === "jpg" ? "jpg" : "png")}>
      <option value="png">PNG</option><option value="jpg">JPEG</option>
    </select></label>
    <button type="button" onClick={() => setPreview(pad.current?.confirm() ?? "")}>Preview signature</button>
    <button type="button" onClick={() => { pad.current?.reset(); setPreview(""); }}>Clear</button>
    {preview && <img src={preview} alt="Signature preview" style={{maxWidth: "100%"}} />}
  </section>;
}
```

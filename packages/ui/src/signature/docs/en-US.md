# Sign with your finger

```tsx
import { useRef, useState } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

export default function DeliverySignature() {
  const pad = useRef<SignatureInstance>(null);
  const [format, setFormat] = useState<"png" | "jpg">("png");
  const [preview, setPreview] = useState("");
  return (
    <section>
      <p>Sign with your finger</p>
      <MpSignature ref={pad} dataUrlType={format} onStart={() => setPreview("")} />
      <MpFormItem label="Image format">
        <MpSelect
          value={format}
          onValueChange={(value) => setFormat(value === "jpg" ? "jpg" : "png")}
        >
          <MpOption value="png" label="PNG" />
          <MpOption value="jpg" label="JPEG" />
        </MpSelect>
      </MpFormItem>
      <MpSpace>
        <MpButton onClick={() => setPreview(pad.current?.confirm() ?? "")}>Preview signature</MpButton>
        <MpButton onClick={() => { pad.current?.reset(); setPreview(""); }}>Clear</MpButton>
      </MpSpace>
      {preview && <MpImage src={preview} alt="Signature preview" objectFit="cover" previewDisabled style={{ maxWidth: "100%" }} />}
    </section>
  );
}
```

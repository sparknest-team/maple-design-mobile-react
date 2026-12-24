# 用手指签名

```tsx
import { useRef, useState } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

export default function DeliverySignature() {
  const pad = useRef<SignatureInstance>(null);
  const [format, setFormat] = useState<"png" | "jpg">("png");
  const [preview, setPreview] = useState("");
  return (
    <section>
      <p>用手指签名</p>
      <MpSignature ref={pad} dataUrlType={format} onStart={() => setPreview("")} />
      <MpFormItem label="图片格式">
        <MpSelect
          value={format}
          onValueChange={(value) => setFormat(value === "jpg" ? "jpg" : "png")}
        >
          <MpOption value="png" label="PNG" />
          <MpOption value="jpg" label="JPEG" />
        </MpSelect>
      </MpFormItem>
      <MpSpace>
        <MpButton onClick={() => setPreview(pad.current?.confirm() ?? "")}>预览签名</MpButton>
        <MpButton onClick={() => { pad.current?.reset(); setPreview(""); }}>清空</MpButton>
      </MpSpace>
      {preview && <MpImage src={preview} alt="签名预览" objectFit="cover" previewDisabled style={{ maxWidth: "100%" }} />}
    </section>
  );
}
```

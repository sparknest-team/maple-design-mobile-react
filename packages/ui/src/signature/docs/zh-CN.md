# 用手指签名

```tsx
import { useRef, useState } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

export default function DeliverySignature() {
  const pad = useRef<SignatureInstance>(null);
  const [format, setFormat] = useState<"png" | "jpg">("png");
  const [preview, setPreview] = useState("");
  return <section>
    <p>用手指签名</p>
    <MpSignature ref={pad} dataUrlType={format} onStart={() => setPreview("")} />
    <label>图片格式 <select value={format} onChange={event => setFormat(event.target.value === "jpg" ? "jpg" : "png")}>
      <option value="png">PNG</option><option value="jpg">JPEG</option>
    </select></label>
    <button type="button" onClick={() => setPreview(pad.current?.confirm() ?? "")}>预览签名</button>
    <button type="button" onClick={() => { pad.current?.reset(); setPreview(""); }}>清空</button>
    {preview && <img src={preview} alt="签名预览" style={{maxWidth: "100%"}} />}
  </section>;
}
```

import { useRef, useState } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

export default function DeliverySignature() {
  const pad = useRef<SignatureInstance>(null);
  const [format, setFormat] = useState<"png" | "jpg">("png");
  const [preview, setPreview] = useState("");
  return <section>
    <p>用手指签名</p>
    <MpSignature ref={pad} dataUrlType={format} onStart={() => setPreview("")} />
    <MpSpace wrap align="center">
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="图片格式"
        value={format}
        options={[
          { label: "PNG", value: "png" },
          { label: "JPEG", value: "jpg" },
        ]}
        onValueChange={next => setFormat(next === "jpg" ? "jpg" : "png")}
      />
      <MpButton size="sm" onClick={() => setPreview(pad.current?.confirm() ?? "")}>预览签名</MpButton>
      <MpButton size="sm" onClick={() => { pad.current?.reset(); setPreview(""); }}>清空</MpButton>
    </MpSpace>
    {preview && <img src={preview} alt="签名预览" style={{maxWidth: "100%"}} />}
  </section>;
}

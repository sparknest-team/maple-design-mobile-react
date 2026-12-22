import { useRef, useState } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

export default function DeliverySignature() {
  const pad = useRef<SignatureInstance>(null);
  const [format, setFormat] = useState<"png" | "jpg">("png");
  const [preview, setPreview] = useState("");
  return <section>
    <p>Sign with your finger</p>
    <MpSignature ref={pad} dataUrlType={format} onStart={() => setPreview("")} />
    <MpSpace wrap align="center">
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="Image format"
        value={format}
        options={[
          { label: "PNG", value: "png" },
          { label: "JPEG", value: "jpg" },
        ]}
        onValueChange={next => setFormat(next === "jpg" ? "jpg" : "png")}
      />
      <MpButton size="sm" onClick={() => setPreview(pad.current?.confirm() ?? "")}>Preview signature</MpButton>
      <MpButton size="sm" onClick={() => { pad.current?.reset(); setPreview(""); }}>Clear</MpButton>
    </MpSpace>
    {preview && <img src={preview} alt="Signature preview" style={{maxWidth: "100%"}} />}
  </section>;
}

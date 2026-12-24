import { useRef, useState } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

export default function SignatureCustom() {
  const pad = useRef<SignatureInstance>(null);
  const [signature, setSignature] = useState("");

  function reset() {
    setSignature("");
    pad.current?.reset();
  }

  return (
    <>
      <MpSignature ref={pad} lineWidth={4} style={{ color: "var(--mp-sys-color-content-primary)" }} />
      <MpSpace style={{ marginTop: 10 }}>
        <MpButton status="primary" onClick={() => setSignature(pad.current?.confirm() ?? "")}>Confirm</MpButton>
        <MpButton status="primary" onClick={reset}>Reset</MpButton>
      </MpSpace>
      {signature && (
        <MpImage
          style={{ marginTop: 10 }}
          src={signature}
          alt="Signature preview"
          objectFit="cover"
          previewDisabled
        />
      )}
    </>
  );
}

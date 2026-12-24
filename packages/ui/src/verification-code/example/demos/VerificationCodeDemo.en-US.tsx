import { useState } from "react";

export default function VerificationCodeDemo() {
  const [code, setCode] = useState<string | null>("");
  return (
    <div style={{ maxWidth: 420 }}>
      <MpVerificationCode value={code} onValueChange={setCode} aria-label="verification code" />
      <p>Value: {code || "empty"}</p>
    </div>
  );
}

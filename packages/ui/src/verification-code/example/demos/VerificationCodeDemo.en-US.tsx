import { useState } from "react";

export default function PickupCode() {
  const [code, setCode] = useState<string | null>("");
  const [complete, setComplete] = useState(false);
  return (
    <>
      <MpVerificationCode aria-label="Pickup code" length={4} value={code}
        onValueChange={next => { setCode(next); setComplete(false); }}
        onFinish={() => setComplete(true)} />
      <output>{complete ? "Pickup code complete" : ""}</output>
    </>
  );
}

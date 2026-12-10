import { useState } from "react";

export default function PickupCode() {
  const [code, setCode] = useState<string | null>("");
  const [complete, setComplete] = useState(false);
  return (
    <>
      <MpVerificationCode aria-label="取件码" length={4} value={code}
        onValueChange={next => { setCode(next); setComplete(false); }}
        onFinish={() => setComplete(true)} />
      <output>{complete ? "取件码已填完" : ""}</output>
    </>
  );
}

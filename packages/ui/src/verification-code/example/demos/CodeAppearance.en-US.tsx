import { useState } from "react";

export default function CompareCodeMask() {
  const [masked, setMasked] = useState(true);
  const [code, setCode] = useState<string | null>("2486");
  return (
    <MpSpace direction="column" size={16}>
      <MpCheckbox checked={masked} onValueChange={next => setMasked(next === true)}>
        Mask characters
      </MpCheckbox>
      <MpVerificationCode aria-label="Outline code" length={4} variant="outline"
        masked={masked} maskSymbol="•" value={code} onValueChange={setCode} />
      <MpVerificationCode aria-label="Filled code" length={4} variant="filled"
        masked={masked} maskSymbol="*" value={code} onValueChange={setCode} />
    </MpSpace>
  );
}

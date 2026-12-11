import { useState } from "react";

export default function CompareCodeMask() {
  const [masked, setMasked] = useState(true);
  const [code, setCode] = useState<string | null>("2486");
  return (
    <MpSpace direction="column" size={16}>
      <MpCheckbox checked={masked} onValueChange={next => setMasked(next === true)}>
        隐藏字符
      </MpCheckbox>
      <MpVerificationCode aria-label="描边验证码" length={4} variant="outline"
        masked={masked} maskSymbol="•" value={code} onValueChange={setCode} />
      <MpVerificationCode aria-label="填充验证码" length={4} variant="filled"
        masked={masked} maskSymbol="*" value={code} onValueChange={setCode} />
    </MpSpace>
  );
}

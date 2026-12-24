import { useState } from "react";

export default function VerificationCodeDemo() {
  const [code, setCode] = useState<string | null>("");
  return (
    <div style={{ maxWidth: 420 }}>
      <MpVerificationCode value={code} onValueChange={setCode} aria-label="验证码" />
      <p>当前值：{code || "未输入"}</p>
    </div>
  );
}

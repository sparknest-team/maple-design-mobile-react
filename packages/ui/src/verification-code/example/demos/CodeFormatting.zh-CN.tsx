import { useState } from "react";

const transform = (value: string) => value.replace(/[-\s]/g, "").toUpperCase();

export default function CodeFormatting() {
  const [code, setCode] = useState<string | null>("");
  return (
    <div style={{ maxWidth: 420 }}>
      <p>可粘贴 ab-12-cd；从当前格开始写入。</p>
      <MpVerificationCode
        value={code}
        onValueChange={setCode}
        type="alphanumeric"
        pasteTransform={transform}
        formatter={(char) => char.toUpperCase()}
        aria-label="字母数字验证码"
        separator={(index) => (index === 2 ? <span>−</span> : null)}
      />
      <p>{code}</p>
    </div>
  );
}

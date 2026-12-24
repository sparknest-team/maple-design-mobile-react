import { useState } from "react";

const transform = (value: string) => value.replace(/[-\s]/g, "").toUpperCase();

export default function CodeFormatting() {
  const [code, setCode] = useState<string | null>("");
  return (
    <div style={{ maxWidth: 420 }}>
      <p>Paste ab-12-cd; insertion starts at the current cell.</p>
      <MpVerificationCode
        value={code}
        onValueChange={setCode}
        type="alphanumeric"
        pasteTransform={transform}
        formatter={(char) => char.toUpperCase()}
        aria-label="Alphanumeric verification code"
        separator={(index) => (index === 2 ? <span>−</span> : null)}
      />
      <p>{code}</p>
    </div>
  );
}

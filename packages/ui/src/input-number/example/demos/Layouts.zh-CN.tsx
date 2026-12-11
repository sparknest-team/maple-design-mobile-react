import { useState } from "react";

export default function Layouts() {
  const [embed, setEmbed] = useState<number | null | undefined>(1);
  const [button, setButton] = useState<number | null | undefined>(1);
  const [input, setInput] = useState<number | null | undefined>(1);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <label style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        内嵌步进
        <MpInputNumber value={embed} onValueChange={setEmbed} mode="embed" />
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        左右按钮（便于触控）
        <MpInputNumber value={button} onValueChange={setButton} mode="button" />
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        纯输入
        <MpInputNumber value={input} onValueChange={setInput} mode="input" />
      </label>
      <p>按钮可长按；输入框内使用 ↑ / ↓ 步进，Enter 或失焦提交。</p>
    </div>
  );
}

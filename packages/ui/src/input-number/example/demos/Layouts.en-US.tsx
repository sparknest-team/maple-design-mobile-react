import { useState } from "react";

export default function Layouts() {
  const [embed, setEmbed] = useState<number | null | undefined>(1);
  const [button, setButton] = useState<number | null | undefined>(1);
  const [input, setInput] = useState<number | null | undefined>(1);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <label style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        Embedded controls
        <MpInputNumber value={embed} onChange={setEmbed} mode="embed" />
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        Split buttons (touch friendly)
        <MpInputNumber value={button} onChange={setButton} mode="button" />
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        Input only
        <MpInputNumber value={input} onChange={setInput} mode="input" />
      </label>
      <p>Hold a button to repeat. Use arrows to step; Enter or blur commits.</p>
    </div>
  );
}

import { useState } from "react";
export default function InputModifiers() {
  const [value, setValue] = useState<string | null>("");
  return (
    <MpSpace direction="column" size={[12, 0]}>
      <MpInput
        value={value}
        onValueChange={setValue}
        modelModifiers={{ trim: true }}
        placeholder="Enter text with surrounding spaces"
      />
      <div style={{ color: "var(--mp-field-blur-color)", fontSize: 12 }}>
        Current value:“{value}”
      </div>
    </MpSpace>
  );
}

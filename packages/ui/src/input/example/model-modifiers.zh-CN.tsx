import { useState } from "react";
export default function InputModifiers() {
  const [value, setValue] = useState<string | null>("");
  return (
    <MpSpace direction="column" size={[12, 0]}>
      <MpInput
        value={value}
        onValueChange={setValue}
        modelModifiers={{ trim: true }}
        placeholder="输入内容并在两侧保留空格"
      />
      <div style={{ color: "var(--mp-field-blur-color)", fontSize: 12 }}>
        当前值：“{value}”
      </div>
    </MpSpace>
  );
}

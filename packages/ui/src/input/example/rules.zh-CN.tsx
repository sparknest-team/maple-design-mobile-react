import { useState } from "react";
export default function DemoRules() {
  const [maxLengthValue, setMaxLengthValue] = useState("Maple");
  return (
    <MpInput
      value={maxLengthValue}
      onValueChange={(next) => setMaxLengthValue(next ?? "")}
      maxLength={10}
      clearable
      placeholder="最多输入 10 个字符"
    />
  );
}

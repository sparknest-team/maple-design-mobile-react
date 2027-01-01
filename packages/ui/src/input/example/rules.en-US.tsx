import { useState } from "react";
export default function DemoRules() {
  const [maxLengthValue, setMaxLengthValue] = useState("Maple");
  return (
    <MpInput
      value={maxLengthValue}
      onChange={(next) => setMaxLengthValue(next ?? "")}
      maxLength={10}
      clearable
      placeholder="Up to 10 characters"
    />
  );
}

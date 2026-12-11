import { useState } from "react";
export default function DemoRules() {
  const [maxLengthValue, setMaxLengthValue] = useState("Maple");
  return (
    <MpInput
      value={maxLengthValue}
      onValueChange={(next) => setMaxLengthValue(next ?? "")}
      maxLength={10}
      clearable
      placeholder="Up to 10 characters"
    />
  );
}

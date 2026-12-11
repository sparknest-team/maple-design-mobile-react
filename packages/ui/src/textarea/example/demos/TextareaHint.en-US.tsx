import { useState } from "react";
export default function DemoTextareaHint() {
  const [hintValue, setHintValue] = useState("");
  const [noHintValue, setNoHintValue] = useState("");
  return (
    <MpSpace direction="column" size={[16, 0]}>
      <MpTextarea
        value={hintValue}
        onValueChange={(next) => setHintValue(next ?? "")}
        hint
        rows={3}
        placeholder="Floats on focus or with content"
      />
      <MpTextarea
        value={noHintValue}
        onValueChange={(next) => setNoHintValue(next ?? "")}
        hint={false}
        rows={3}
        placeholder="Native placeholder"
      />
    </MpSpace>
  );
}

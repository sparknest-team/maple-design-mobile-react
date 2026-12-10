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
        placeholder="聚焦或有值时上浮"
      />
      <MpTextarea
        value={noHintValue}
        onValueChange={(next) => setNoHintValue(next ?? "")}
        hint={false}
        rows={3}
        placeholder="作为原生占位符展示"
      />
    </MpSpace>
  );
}

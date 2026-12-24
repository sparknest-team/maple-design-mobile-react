import { useState } from "react";
export default function DemoTextareaDemo() {
  const [value, setValue] = useState("");
  const [trimmed, setTrimmed] = useState("");
  return (
    <MpSpace direction="column">
      <MpTextarea
        value={value}
        onValueChange={(next) => setValue(next ?? "")}
        clearable
        placeholder="Enter multiple lines"
        aria-label="Controlled text"
      />
      <p role="status">Current value: {value || "(empty)"}</p>
      <MpTextarea
        defaultValue="An uncontrolled initial value"
        aria-label="Non- Controlled text"
      />
      <MpTextarea
        modelModifiers={{ trim: true }}
        value={trimmed}
        onValueChange={(next) => setTrimmed(next ?? "")}
        placeholder="Enter surrounding whitespace and inspect the model"
        aria-label="Trimmed text"
      />
      <p role="status">Trimmed value: {JSON.stringify(trimmed)}</p>
    </MpSpace>
  );
}

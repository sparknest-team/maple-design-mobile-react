import { useState } from "react";
export default function DemoBasic() {
  const [basicValue, setBasicValue] = useState("");
  const [clearableValue, setClearableValue] = useState("Maple Design");
  return (
    <MpSpace direction="column" size={[12, 0]}>
      <MpInput
        value={basicValue}
        onValueChange={(next) => setBasicValue(next ?? "")}
        placeholder="Enter content"
      />
      <MpInput
        value={clearableValue}
        onValueChange={(next) => setClearableValue(next ?? "")}
        clearable
        placeholder="Clearable text"
      />
      <div style={{ color: "var(--mp-field-blur-color)", fontSize: 12 }}>
        Current value: {basicValue || "-"}
      </div>
    </MpSpace>
  );
}

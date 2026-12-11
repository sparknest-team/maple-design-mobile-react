import { useState } from "react";

export default function DatePickerExample() {
  const [selected, setSelected] = useState("");
  return <section aria-label="配送日期">
    <MpDatePicker defaultValue={"2026-12-04"} onValueChange={value => {
      setSelected(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
    }} />
    <output>{selected}</output>
  </section>;
}

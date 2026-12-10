import { useState } from "react";

export default function DateExample() {
  const [selected, setSelected] = useState("2026-12-04");
  return <MpSpace direction="column" size="lg" aria-label="Delivery date">
    <MpDate editMode="popup" aria-label="Delivery date" placeholder="Select a date" clearable
      defaultValue="2026-12-04" onValueChange={value => {
        setSelected(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
      }} />
    <output>{selected || "None"}</output>
  </MpSpace>;
}

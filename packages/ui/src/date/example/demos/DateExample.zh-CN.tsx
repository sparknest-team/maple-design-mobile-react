import { useState } from "react";

export default function DateExample() {
  const [selected, setSelected] = useState("2026-12-04");
  return <MpSpace direction="column" size="lg" aria-label="配送日期">
    <MpDate editMode="popup" aria-label="配送日期" placeholder="请选择日期" clearable
      defaultValue="2026-12-04" onValueChange={value => {
        setSelected(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
      }} />
    <output>{selected || "未选择"}</output>
  </MpSpace>;
}

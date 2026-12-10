import { useState } from "react";

export default function ParcelNumbers() {
  const [numbers, setNumbers] = useState("1234\n5678");
  return (
    <MpTextarea
      aria-label="多行包裹编号"
      value={numbers}
      rows={3}
      onChange={(text) => setNumbers((text ?? "").replace(/[^0-9\n]/g, ""))}
    />
  );
}

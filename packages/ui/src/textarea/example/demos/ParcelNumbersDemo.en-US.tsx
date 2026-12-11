import { useState } from "react";

export default function ParcelNumbers() {
  const [numbers, setNumbers] = useState("1234\n5678");
  return (
    <MpTextarea
      aria-label="Parcel numbers"
      value={numbers}
      rows={3}
      onChange={(text) => setNumbers((text ?? "").replace(/[^0-9\n]/g, ""))}
    />
  );
}

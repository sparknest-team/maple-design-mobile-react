import { useState } from "react";

export default function ParcelNumber() {
  const [number, setNumber] = useState("1234");
  return <label>Parcel number
    <MpInput name="parcelNumber" data-field="parcel-number" inputMode="numeric"
      value={number} onChange={text => setNumber((text ?? "").replace(/[^0-9]/g, ""))} />
  </label>;
}

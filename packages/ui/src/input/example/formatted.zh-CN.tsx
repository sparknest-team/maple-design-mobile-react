import { useState } from "react";

export default function ParcelNumber() {
  const [number, setNumber] = useState("1234");
  return <label>包裹编号
    <MpInput name="parcelNumber" data-field="parcel-number" inputMode="numeric"
      value={number} onChange={text => setNumber((text ?? "").replace(/[^0-9]/g, ""))} />
  </label>;
}

import { useState } from "react";

export default function PickerActions() {
  const [range, setRange] = useState(["09:00", "18:00"]);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpTimeRangePicker
        format="HH:mm"
        value={range}
        onValueChange={setRange}
        renderActions={({ confirm, canConfirm }) => (
          <MpButton status="primary" variant="text" disabled={!canConfirm} onClick={confirm}>
            Confirm
          </MpButton>
        )}
      />
      <p style={{ margin: 0 }}>Confirmed: {range.join(" – ")}</p>
    </MpSpace>
  );
}

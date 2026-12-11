import { useState } from "react";

export default function PickerActions() {
  const [time, setTime] = useState("17:36");

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpTimePicker
        value={time}
        onValueChange={setTime}
        format="HH:mm"
        renderActions={({ confirm, canConfirm, selectNow, nowDisabled }) => (
          <>
            <MpButton variant="text" disabled={nowDisabled} onClick={selectNow}>Now</MpButton>
            <MpButton status="primary" variant="text" disabled={!canConfirm} onClick={confirm}>Confirm</MpButton>
          </>
        )}
      />
      <p style={{ margin: 0 }}>Confirmed: {time}</p>
    </MpSpace>
  );
}

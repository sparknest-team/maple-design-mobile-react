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
            <MpButton variant="text" disabled={nowDisabled} onClick={selectNow}>此刻</MpButton>
            <MpButton status="primary" variant="text" disabled={!canConfirm} onClick={confirm}>确认</MpButton>
          </>
        )}
      />
      <p style={{ margin: 0 }}>已确认：{time}</p>
    </MpSpace>
  );
}

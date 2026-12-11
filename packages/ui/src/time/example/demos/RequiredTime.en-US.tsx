import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function RequiredTime() {
  const [time, setTime] = useState<TimeModelValue>("09:30");
  const [saved, setSaved] = useState("");

  return (
    <MpSpace direction="column" size={12} aria-label="Required time with a custom empty value">
      <MpForm model={{ time }} emptyValues={[null]} onSubmitSuccess={() => setSaved(String(time ?? ""))}>
        <MpForm.Item field="time" label="Pickup time" required validateTrigger={[]}>
          <MpTime value={time} onValueChange={setTime} editMode="direct" inputEditable format="HH:mm"
            clearable emptyValues={[0]} emptyValue={0} />
        </MpForm.Item>
        <MpButton htmlType="submit" status="primary">Save time</MpButton>
      </MpForm>
      <p style={{ margin: 0 }}>Current model <output>{String(time ?? "")}</output></p>
      <p style={{ margin: 0 }}>Saved time <output>{saved}</output></p>
    </MpSpace>
  );
}

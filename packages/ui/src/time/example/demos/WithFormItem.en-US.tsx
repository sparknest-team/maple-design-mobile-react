import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function WithFormItem() {
  const [alarm, setAlarm] = useState<TimeModelValue>();

  return (
    <MpSpace direction="column" size="lg">
      <MpForm model={{ alarm }}>
        <MpFormItem field="alarm" label="Alarm" required>
          <MpTime value={alarm} onValueChange={setAlarm} format="HH:mm" placeholder="Select" clearable />
        </MpFormItem>
      </MpForm>
    </MpSpace>
  );
}

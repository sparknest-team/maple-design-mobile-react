import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function WithFormItem() {
  const [alarm, setAlarm] = useState<TimeModelValue>();

  return (
    <MpSpace direction="column" size="lg">
      <MpForm model={{ alarm }}>
        <MpFormItem field="alarm" label="闹钟" required>
          <MpTime value={alarm} onValueChange={setAlarm} format="HH:mm" placeholder="请选择" clearable />
        </MpFormItem>
      </MpForm>
    </MpSpace>
  );
}

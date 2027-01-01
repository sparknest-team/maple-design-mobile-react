import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function WithFormItem() {
  const [period, setPeriod] = useState<TimeRangeModelValue>([]);

  return (
    <MpSpace direction="column" size="lg">
      <MpForm model={{ period }}>
        <MpFormItem field="period" label="Time slot" required>
          <MpTimeRange value={period} onChange={setPeriod} format="HH:mm" placeholder="Please select" clearable />
        </MpFormItem>
      </MpForm>
    </MpSpace>
  );
}

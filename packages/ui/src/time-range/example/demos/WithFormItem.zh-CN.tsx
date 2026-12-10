import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function WithFormItem() {
  const [period, setPeriod] = useState<TimeRangeModelValue>([]);

  return (
    <MpSpace direction="column" size="lg">
      <MpForm model={{ period }}>
        <MpFormItem field="period" label="时段" required>
          <MpTimeRange value={period} onValueChange={setPeriod} format="HH:mm" placeholder="请选择" clearable />
        </MpFormItem>
      </MpForm>
    </MpSpace>
  );
}

import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function Separator() {
  const [customSeparator, setCustomSeparator] = useState<TimeRangeModelValue>(["09:00", "18:00"]);
  return (
    <MpSpace direction="column" size="lg">
      <MpTimeRange
        value={customSeparator}
        onValueChange={setCustomSeparator}
        format="HH:mm"
        separator=" to "
        placeholder="Custom separator"
        clearable
      />
    </MpSpace>
  );
}

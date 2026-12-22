import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function FieldAppearance() {
  const [value, setValue] = useState<TimeRangeModelValue>(["09:00", "18:00"]);
  const [hint, setHint] = useState(false);
  const [error, setError] = useState(false);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={hint} onValueChange={(checked) => setHint(checked === true)}>
        浮动提示
      </MpCheckbox>
      <MpCheckbox checked={error} onValueChange={(checked) => setError(checked === true)}>
        显式错误状态
      </MpCheckbox>
      <MpTimeRange
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        variant="outline"
        placeholder={["开始时间", "结束时间"]}
        hint={hint}
        status={error ? "danger" : undefined}
        separator=" → "
      />
      <span>{value?.join(" → ") ?? ""}</span>
    </MpSpace>
  );
}

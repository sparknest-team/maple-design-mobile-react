import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function FieldAppearance() {
  const [value, setValue] = useState<TimeModelValue>("09:00");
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
      <MpTime
        editMode="direct"
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        variant="outline"
        placeholder="请选择时间"
        hint={hint}
        status={error ? "danger" : undefined}
      />
      <span>{String(value ?? "")}</span>
    </MpSpace>
  );
}

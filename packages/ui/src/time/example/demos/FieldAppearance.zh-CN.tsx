import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function FieldAppearance() {
  const [value, setValue] = useState<TimeModelValue>("09:00");
  const [hint, setHint] = useState(false);
  const [error, setError] = useState(false);
  const [line, setLine] = useState(true);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={hint} onValueChange={checked => setHint(checked === true)}>浮动提示</MpCheckbox>
      <MpCheckbox checked={error} onValueChange={checked => setError(checked === true)}>显式错误状态</MpCheckbox>
      <MpCheckbox checked={line} onValueChange={checked => setLine(checked === true)}>边框 / 底线</MpCheckbox>
      <MpTime
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        variant="outline"
        placeholder="请选择时间"
        hint={hint}
        error={error}
        line={line}
        focusColor="#6750a4"
      />
      <span>{String(value ?? "")}</span>
    </MpSpace>
  );
}

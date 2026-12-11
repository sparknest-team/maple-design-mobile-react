import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function TimeRangeTextEntry() {
  const [value, setValue] = useState<TimeRangeModelValue>(["09:00", "10:00"]);
  const [editable, setEditable] = useState(true);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={editable} onValueChange={v => setEditable(v === true)}>允许手输</MpCheckbox>
      <p style={{ margin: 0 }}>回车或失焦提交，Esc 撤销。合法范围为 08:00–18:00。点击时钟按钮或按 ↓ 打开面板。</p>
      <MpTimeRange
        value={value}
        onValueChange={setValue}
        editMode="direct"
        inputEditable={editable}
        format="HH:mm"
        min="08:00"
        max="18:00"
        clearable
      />
      <span>{value === undefined ? "undefined" : JSON.stringify(value)}</span>
    </MpSpace>
  );
}

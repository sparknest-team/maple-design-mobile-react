import { useRef, useState } from "react";
import type { TimeRangeInstance, TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function TimeRangeEndpointFocus() {
  const field = useRef<TimeRangeInstance>(null);
  const [value, setValue] = useState<TimeRangeModelValue>(["09:00", "18:00"]);
  const [paired, setPaired] = useState(true);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={paired} onValueChange={v => setPaired(v === true)}>同时显示起止时间轮</MpCheckbox>
      <MpTimeRange
        ref={field}
        editMode="popup"
        rangeGrouping={paired ? "part" : "endpoint"}
        aria-label="配送时间"
        value={value}
        onValueChange={setValue}
        format="HH:mm"
      />
      <MpButton onClick={() => field.current?.focus(1)}>编辑结束时间</MpButton>
      <output>{value?.join(" 至 ")}</output>
    </MpSpace>
  );
}

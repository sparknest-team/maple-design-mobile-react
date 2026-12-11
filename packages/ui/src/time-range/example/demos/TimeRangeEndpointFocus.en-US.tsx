import { useRef, useState } from "react";
import type { TimeRangeInstance, TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function TimeRangeEndpointFocus() {
  const field = useRef<TimeRangeInstance>(null);
  const [value, setValue] = useState<TimeRangeModelValue>(["09:00", "18:00"]);
  const [paired, setPaired] = useState(true);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={paired} onValueChange={v => setPaired(v === true)}>Show paired time wheels</MpCheckbox>
      <MpTimeRange
        ref={field}
        editMode="popup"
        rangeGrouping={paired ? "part" : "endpoint"}
        aria-label="Delivery hours"
        value={value}
        onValueChange={setValue}
        format="HH:mm"
      />
      <MpButton onClick={() => field.current?.focus(1)}>Edit end time</MpButton>
      <output>{value?.join(" to ")}</output>
    </MpSpace>
  );
}

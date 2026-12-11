import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function RangeClockFormats() {
  const [range24, setRange24] = useState<TimeRangeModelValue>([]);
  const [overnight, setOvernight] = useState<TimeRangeModelValue>(["11:30 pm", "12:30 am"]);
  const [workday, setWorkday] = useState<TimeRangeModelValue>(["09:00 AM", "06:00 PM"]);

  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>24-hour format and seconds</h4>
        <MpSpace direction="column" size="lg">
          <MpTimeRange value={range24} onValueChange={setRange24} format="HH:mm:ss" placeholder="With seconds" clearable />
        </MpSpace>
      </section>

      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>AM/PM and midnight/noon</h4>
        <MpSpace direction="column" size={12} style={{ width: "100%" }}>
          <p style={{ margin: 0 }}>Switch AM/PM on either endpoint. 12 AM is midnight and 12 PM is noon.</p>
          <MpTimeRange
            value={overnight}
            onValueChange={setOvernight}
            format="hh:mm a"
            use12Hours
            showNextDay
            style={{ width: "100%", maxWidth: 360 }}
          />
          <MpTimeRange value={workday} onValueChange={setWorkday} format="hh:mm A" use12Hours />
          <MpTimeRangePicker
            value={overnight ?? undefined}
            onValueChange={setOvernight}
            format="hh:mm a"
            use12Hours
            showNextDay
          />
          <span>Current value: {overnight ? overnight.join(" / ") : ""}</span>
        </MpSpace>
      </section>
    </div>
  );
}

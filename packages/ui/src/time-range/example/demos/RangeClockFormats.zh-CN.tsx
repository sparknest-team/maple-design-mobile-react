import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function RangeClockFormats() {
  const [range24, setRange24] = useState<TimeRangeModelValue>([]);
  const [overnight, setOvernight] = useState<TimeRangeModelValue>(["11:30 pm", "12:30 am"]);
  const [workday, setWorkday] = useState<TimeRangeModelValue>(["09:00 AM", "06:00 PM"]);

  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>24 小时制与秒</h4>
        <MpSpace direction="column" size="lg">
          <MpTimeRange value={range24} onValueChange={setRange24} format="HH:mm:ss" placeholder="含秒的时间范围" clearable />
        </MpSpace>
      </section>

      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>AM/PM 与午夜/中午</h4>
        <MpSpace direction="column" size={12} style={{ width: "100%" }}>
          <p style={{ margin: 0 }}>分别切换起止端的 AM/PM；12 AM 是午夜，12 PM 是中午。</p>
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
          <span>当前值: {overnight ? overnight.join(" / ") : ""}</span>
        </MpSpace>
      </section>
    </div>
  );
}

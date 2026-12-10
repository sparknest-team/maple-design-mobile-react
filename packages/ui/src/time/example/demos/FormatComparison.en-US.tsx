import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function FormatComparison() {
  const [time24, setTime24] = useState<TimeModelValue>();
  const [timeWithSeconds, setTimeWithSeconds] = useState<TimeModelValue>();
  const [midnight, setMidnight] = useState<TimeModelValue>("12:00:00 am");
  const [noon, setNoon] = useState<string>("12:00:00 pm");

  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>24-Hour Format</h4>
        <MpSpace direction="column" size="lg">
          <MpTime value={time24} onValueChange={setTime24} format="HH:mm" placeholder="24-hour format" clearable />
        </MpSpace>
      </section>

      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Show Seconds</h4>
        <MpSpace direction="column" size="lg">
          <MpTime value={timeWithSeconds} onValueChange={setTimeWithSeconds} format="HH:mm:ss" placeholder="Includes seconds" clearable />
        </MpSpace>
      </section>

      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>AM/PM and midnight/noon</h4>
        <MpSpace direction="column" size={12} style={{ width: "100%" }}>
          <p style={{ margin: 0 }}>12 AM is midnight; 12 PM is noon. Fields and the panel stay in sync.</p>
          <MpTime value={midnight} onValueChange={setMidnight} use12Hours style={{ width: "100%", maxWidth: 360 }} />
          <MpTime
            value={noon}
            onValueChange={next => {
              if (typeof next === "string") setNoon(next);
            }}
            use12Hours
            style={{ width: "100%", maxWidth: 360 }}
          />
          <MpTimePicker value={noon} onValueChange={setNoon} use12Hours />
          <span>Model: {String(midnight ?? "")}</span>
        </MpSpace>
      </section>
    </div>
  );
}

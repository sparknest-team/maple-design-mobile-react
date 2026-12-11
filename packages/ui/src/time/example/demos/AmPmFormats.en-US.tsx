import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function AmPmFormats() {
  const [morning, setMorning] = useState<TimeModelValue>("09:30 AM");
  const [afternoon, setAfternoon] = useState<TimeModelValue>("05:45 PM");
  const [noon, setNoon] = useState("12:00:00 PM");

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <p style={{ margin: 0 }}>Minute precision with AM / PM: choose morning and afternoon times.</p>
      <MpTime value={morning} onValueChange={setMorning} format="hh:mm A" use12Hours />
      <MpTime value={afternoon} onValueChange={setAfternoon} format="hh:mm A" use12Hours />
      <p style={{ margin: 0 }}>Standalone seconds: 12 AM is midnight and 12 PM is noon.</p>
      <MpTimePicker value={noon} onValueChange={setNoon} format="hh:mm:ss A" use12Hours />
      <output>{String(morning ?? "")} / {String(afternoon ?? "")} / {noon}</output>
    </MpSpace>
  );
}

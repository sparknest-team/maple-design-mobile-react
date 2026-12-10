import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function AmPmFormats() {
  const [morning, setMorning] = useState<TimeModelValue>("09:30 AM");
  const [afternoon, setAfternoon] = useState<TimeModelValue>("05:45 PM");
  const [noon, setNoon] = useState("12:00:00 PM");

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <p style={{ margin: 0 }}>AM / PM 分钟格式：分别选择上午和下午。</p>
      <MpTime value={morning} onValueChange={setMorning} format="hh:mm A" use12Hours />
      <MpTime value={afternoon} onValueChange={setAfternoon} format="hh:mm A" use12Hours />
      <p style={{ margin: 0 }}>含秒的独立面板：12 AM 是午夜，12 PM 是中午。</p>
      <MpTimePicker value={noon} onValueChange={setNoon} format="hh:mm:ss A" use12Hours />
      <output>{String(morning ?? "")} / {String(afternoon ?? "")} / {noon}</output>
    </MpSpace>
  );
}

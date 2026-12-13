import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function WheelVisibleFields() {
  const [preset, setPreset] = useState("hour-minute");
  const [time, setTime] = useState<TimeModelValue>("09:30:17");
  const fields = preset === "minute-hour"
    ? (["minute", "hour"] as const)
    : preset === "second"
      ? (["second"] as const)
      : (["hour", "minute"] as const);

  return (
    <MpSpace direction="column" align="stretch">
      <MpFormItem layout="vertical" size="sm" label="Visible wheel fields">
        <MpRadioGroup
          value={preset}
          onValueChange={next => setPreset(String(next ?? "hour-minute"))}
          aria-label="Visible wheel fields"
          options={[
            { label: "Hour / minute", value: "hour-minute" },
            { label: "Minute / hour", value: "minute-hour" },
            { label: "Second only", value: "second" },
          ]}
          variant="enclosed"
          size="sm"
        />
      </MpFormItem>
      <MpTime value={time} onValueChange={setTime} timeFields={fields} format="HH:mm:ss" />
      <p style={{ margin: 0 }}>Hidden fields retain their values: {String(time ?? "")}</p>
    </MpSpace>
  );
}

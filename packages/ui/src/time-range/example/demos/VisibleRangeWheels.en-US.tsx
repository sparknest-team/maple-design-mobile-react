import { useState } from "react";
import type { TimePickerField } from "@maple-design/ui-react/time-range";

export default function VisibleRangeWheels() {
  const [preset, setPreset] = useState("hour-minute");
  const [value, setValue] = useState(["09:30:17", "18:00:23"]);
  const fields: readonly TimePickerField[] =
    preset === "minute-hour"
      ? ["minute", "hour"]
      : preset === "second"
        ? ["second"]
        : ["hour", "minute"];

  return (
    <MpSpace direction="column" align="stretch">
      <MpFormItem layout="vertical" size="sm" label="Visible wheel fields">
        <MpRadioGroup
          value={preset}
          onValueChange={(next) => setPreset(String(next ?? "hour-minute"))}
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
      <MpTimeRange
        aria-label="Time range wheel fields"
        value={value}
        onValueChange={(next) => {
          if (Array.isArray(next) && next.every((item): item is string => typeof item === "string")) {
            setValue(next);
          }
        }}
        format="HH:mm:ss"
        timeFields={fields}
      />
      <p style={{ margin: 0 }}>Hidden fields retain their values: {JSON.stringify(value)}</p>
    </MpSpace>
  );
}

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
      <MpFormItem layout="vertical" size="sm" label="滚轮可见字段">
        <MpRadioGroup
          value={preset}
          onValueChange={(next) => setPreset(String(next ?? "hour-minute"))}
          aria-label="滚轮可见字段"
          options={[
            { label: "时 / 分", value: "hour-minute" },
            { label: "分 / 时", value: "minute-hour" },
            { label: "仅秒", value: "second" },
          ]}
          variant="enclosed"
          size="sm"
        />
      </MpFormItem>
      <MpTimeRange
        aria-label="时间范围滚轮字段"
        value={value}
        onValueChange={(next) => {
          if (Array.isArray(next) && next.every((item): item is string => typeof item === "string")) {
            setValue(next);
          }
        }}
        format="HH:mm:ss"
        timeFields={fields}
      />
      <p style={{ margin: 0 }}>隐藏字段保留原值：{JSON.stringify(value)}</p>
    </MpSpace>
  );
}

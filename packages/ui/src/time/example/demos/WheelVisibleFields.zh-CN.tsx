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
      <MpFormItem layout="vertical" size="sm" label="滚轮可见字段">
        <MpRadioGroup
          value={preset}
          onValueChange={next => setPreset(String(next ?? "hour-minute"))}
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
      <MpTime value={time} onValueChange={setTime} timeFields={fields} format="HH:mm:ss" />
      <p style={{ margin: 0 }}>隐藏字段保留原值： {String(time ?? "")}</p>
    </MpSpace>
  );
}

import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function DeliveryWindowForm() {
  const [period, setPeriod] = useState<TimeRangeModelValue>(["09:00", "18:00"]);
  const [saved, setSaved] = useState("");

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpForm model={{ period }} onSubmitSuccess={() => setSaved(period?.join(" to ") ?? "")}>
        <MpFormItem
          field="period"
          label="Delivery window"
          rules={value => (Array.isArray(value) && value.length === 2 && value.every(Boolean)) || "Select a complete delivery window."}
        >
          <MpTimeRange
            value={period}
            onValueChange={setPeriod}
            format="HH:mm"
            separator=" to "
            placeholder="Select a time range"
            clearable
          />
        </MpFormItem>
        <MpButton htmlType="submit" status="primary">Save window</MpButton>
      </MpForm>
      <p style={{ margin: 0 }}>Saved window <output>{saved}</output></p>
    </MpSpace>
  );
}

import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function DeliveryWindowForm() {
  const [period, setPeriod] = useState<TimeRangeModelValue>(["09:00", "18:00"]);
  const [saved, setSaved] = useState("");

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpForm model={{ period }} onSubmitSuccess={() => setSaved(period?.join(" 至 ") ?? "")}>
        <MpFormItem
          field="period"
          label="配送时段"
          rules={value => (Array.isArray(value) && value.length === 2 && value.every(Boolean)) || "请选择完整的配送时段。"}
        >
          <MpTimeRange
            value={period}
            onValueChange={setPeriod}
            format="HH:mm"
            separator=" 至 "
            placeholder="请选择时间范围"
            clearable
          />
        </MpFormItem>
        <MpButton htmlType="submit" status="primary">保存时段</MpButton>
      </MpForm>
      <p style={{ margin: 0 }}>已保存时段 <output>{saved}</output></p>
    </MpSpace>
  );
}

import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

const initialValue = (): TimeRangeModelValue => {
  const date = new Date(2026, 8, 23, 13, 5, 9);
  const later = new Date(2026, 8, 23, 18, 30, 0);
  return [date, later.getTime()];
};

export default function TimeRangeModelFormats() {
  const [value, setValue] = useState<TimeRangeModelValue>(initialValue);
  const [literal, setLiteral] = useState<TimeRangeModelValue>(["Time 09:30", "Time 18:00"]);

  const formattedValue = Array.isArray(value)
    ? value.map(item => (item instanceof Date ? item.toLocaleTimeString("zh-CN") : String(item))).join(" – ")
    : String(value ?? "—");

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <p style={{ margin: 0 }}>Date 和时间戳按本地时间反显；选择后返回格式化字符串。</p>
      <MpTimeRange
        value={value}
        onValueChange={setValue}
        format="hh:mm A"
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>当前模型: {formattedValue}</span>
      <MpTimeRange
        value={literal}
        onValueChange={setLiteral}
        format="[Time] HH:mm"
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>固定文字格式: {Array.isArray(literal) ? literal.join(" – ") : String(literal ?? "—")}</span>
    </MpSpace>
  );
}

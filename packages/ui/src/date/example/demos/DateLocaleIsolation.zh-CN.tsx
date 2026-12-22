import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateLocaleIsolation() {
  const [monthModel, setMonthModel] = useState<CalendarSelection>("2025 January 15");
  const [numericModel, setNumericModel] = useState<CalendarSelection>("2025-01-15");

  return (
    <div>
      <p>切换顶部语言，显示与手输文本跟随界面语言，模型协议保持不变。</p>
      <MpDate
        aria-label="月份名称模型"
        value={monthModel}
        onValueChange={setMonthModel}
        valueFormat="YYYY MMMM DD"
        format="YYYY MMMM DD"
      />
      <p>月份名称模型（稳定英文协议）：{String(monthModel ?? "")}</p>
      <MpDate
        aria-label="数字模型"
        value={numericModel}
        onValueChange={setNumericModel}
        format="YYYY MMMM DD"
      />
      <p>数字模型：{String(numericModel ?? "")}</p>
    </div>
  );
}

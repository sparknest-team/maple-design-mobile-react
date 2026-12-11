import { useState } from "react";
import { enUS, zhCN } from "@maple-design/ui-react/locale";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateLocaleIsolation() {
  const [alternate, setAlternate] = useState(false);
  const [month, setMonth] = useState<CalendarSelection>("2025 January 15");
  const [numeric, setNumeric] = useState<CalendarSelection>("2025-01-15");

  return (
    <section aria-label="日期显示语言与模型">
      <label>
        <input type="checkbox" checked={alternate} onChange={event => setAlternate(event.target.checked)} />
        用英文显示月份
      </label>
      <MpLocaleProvider locale={alternate ? "en-US" : "zh-CN"} messages={{ "en-US": enUS, "zh-CN": zhCN }}>
        <MpDate aria-label="月份名称格式" value={month} onValueChange={setMonth} editMode="direct"
          inputEditable format="YYYY MMMM DD" valueFormat="YYYY MMMM DD" />
        <MpDate aria-label="数字日期格式" value={numeric} onValueChange={setNumeric} editMode="direct"
          inputEditable format="YYYY MMMM DD" />
      </MpLocaleProvider>
      <p>英文月份模型 <output>{String(month ?? "")}</output></p>
      <p>数字日期模型 <output>{String(numeric ?? "")}</output></p>
    </section>
  );
}

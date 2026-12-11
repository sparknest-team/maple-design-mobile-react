import { useState } from "react";
import { enUS, zhCN } from "@maple-design/ui-react/locale";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateLocaleIsolation() {
  const [alternate, setAlternate] = useState(false);
  const [month, setMonth] = useState<CalendarSelection>("2025 January 15");
  const [numeric, setNumeric] = useState<CalendarSelection>("2025-01-15");

  return (
    <section aria-label="Date language and model">
      <label>
        <input type="checkbox" checked={alternate} onChange={event => setAlternate(event.target.checked)} />
        Show month names in Chinese
      </label>
      <MpLocaleProvider locale={alternate ? "zh-CN" : "en-US"} messages={{ "en-US": enUS, "zh-CN": zhCN }}>
        <MpDate aria-label="Month name format" value={month} onValueChange={setMonth} editMode="direct"
          inputEditable format="YYYY MMMM DD" valueFormat="YYYY MMMM DD" />
        <MpDate aria-label="Numeric date format" value={numeric} onValueChange={setNumeric} editMode="direct"
          inputEditable format="YYYY MMMM DD" />
      </MpLocaleProvider>
      <p>English month model <output>{String(month ?? "")}</output></p>
      <p>Numeric date model <output>{String(numeric ?? "")}</output></p>
    </section>
  );
}

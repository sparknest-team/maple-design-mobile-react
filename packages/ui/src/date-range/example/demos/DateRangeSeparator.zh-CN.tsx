import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeSeparator() {
  const [range, setRange] = useState<CalendarSelection>(["2026-12-10", "2026-12-15"]);
  const [arrow, setArrow] = useState(false);

  return <div>
    <label>
      <input type="checkbox" checked={arrow} onChange={event => setArrow(event.currentTarget.checked)} />
      使用自定义箭头
    </label>
    <MpDateRange aria-label="配送日期" editMode="popup" clearable value={range} onValueChange={setRange}
      valueFormat="YYYY-MM-DD" format="YYYY-MM-DD" placeholder={["起始日期", "结束日期"]}
      separator=" 至 " renderSeparator={arrow ? () => <span aria-hidden="true">→</span> : undefined} />
    <output>{JSON.stringify(range)}</output>
  </div>;
}

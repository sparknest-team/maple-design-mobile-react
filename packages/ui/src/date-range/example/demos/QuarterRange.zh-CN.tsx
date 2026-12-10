import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function QuarterRange() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [quarters, setQuarters] = useState<CalendarSelection>(["2026-01", "2026-07"]);
  const range = {
    type: "quarter" as const,
    rangeGrouping: grouping,
    value: quarters,
    onValueChange: setQuarters,
    disableConfirm: false,
  };

  return (
    <section>
      <MpSpace role="group" aria-label="分组方式">
        <MpButton size="sm" variant={grouping === "endpoint" ? "tonal" : "text"} aria-pressed={grouping === "endpoint"} onClick={() => setGrouping("endpoint")}>
          按起止
        </MpButton>
        <MpButton size="sm" variant={grouping === "part" ? "tonal" : "text"} aria-pressed={grouping === "part"} onClick={() => setGrouping("part")}>
          共用季度面板
        </MpButton>
      </MpSpace>
      <section aria-label="季度范围字段">
        <MpDateRange {...range} editMode="popup" aria-label="季度范围" placeholder={["开始季度", "结束季度"]} />
      </section>
      <section aria-label="独立季度范围面板">
        <MpDateRangePicker {...range} renderExtra={() => <p>按自然季度汇总报表。</p>} />
      </section>
      <p>已提交值 <output>{JSON.stringify(quarters)}</output></p>
    </section>
  );
}

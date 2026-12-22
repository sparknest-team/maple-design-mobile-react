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
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="分组方式"
        value={grouping}
        options={[
          { label: "按起止", value: "endpoint" },
          { label: "并排滚轮", value: "part" },
        ]}
        onValueChange={next => {
          if (next === "endpoint" || next === "part") setGrouping(next);
        }}
      />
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

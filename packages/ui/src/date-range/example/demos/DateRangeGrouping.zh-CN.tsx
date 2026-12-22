import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeGrouping() {
  const [grouping, setGrouping] = useState<"endpoint" | "part">("part");
  const [withTime, setWithTime] = useState(false);
  const [dates, setDates] = useState<CalendarSelection>(["2026-12-02", "2026-12-05"]);
  const [datesWithTime, setDatesWithTime] = useState<CalendarSelection>(["2026-12-02 09:00:00", "2026-12-05 18:00:00"]);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12, maxWidth: "100%" }}>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="范围分组方式"
        value={grouping}
        options={[
          { label: "按起止", value: "endpoint" },
          { label: "共用日历", value: "part" },
        ]}
        onValueChange={next => {
          if (next === "endpoint" || next === "part") setGrouping(next);
        }}
      />
      <MpCheckbox editMode="direct" checked={withTime} onValueChange={next => setWithTime(next === true)}>
        包含时间
      </MpCheckbox>
      {withTime ? (
        <>
          <MpDateRange editMode="popup" aria-label="日期时间范围字段" value={datesWithTime} onValueChange={setDatesWithTime} rangeGrouping={grouping} showTime />
          <MpDateRangePicker value={datesWithTime} onValueChange={setDatesWithTime} rangeGrouping={grouping} showTime />
        </>
      ) : (
        <>
          <MpDateRange editMode="popup" aria-label="日期范围字段" value={dates} onValueChange={setDates} rangeGrouping={grouping} />
          <MpDateRangePicker value={dates} onValueChange={setDates} rangeGrouping={grouping} />
        </>
      )}
    </div>
  );
}

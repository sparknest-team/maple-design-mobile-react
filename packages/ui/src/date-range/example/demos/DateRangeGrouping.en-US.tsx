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
      <MpSpace role="group" aria-label="Range grouping">
        <MpButton
          size="sm"
          variant={grouping === "endpoint" ? "tonal" : "text"}
          aria-pressed={grouping === "endpoint"}
          onClick={() => setGrouping("endpoint")}
        >
          By endpoint
        </MpButton>
        <MpButton
          size="sm"
          variant={grouping === "part" ? "tonal" : "text"}
          aria-pressed={grouping === "part"}
          onClick={() => setGrouping("part")}
        >
          Shared calendar
        </MpButton>
      </MpSpace>
      <MpCheckbox editMode="direct" checked={withTime} onValueChange={next => setWithTime(next === true)}>
        Include time
      </MpCheckbox>
      {withTime ? (
        <>
          <MpDateRange editMode="popup" aria-label="Date-time range field" value={datesWithTime} onValueChange={setDatesWithTime} rangeGrouping={grouping} showTime />
          <MpDateRangePicker value={datesWithTime} onValueChange={setDatesWithTime} rangeGrouping={grouping} showTime />
        </>
      ) : (
        <>
          <MpDateRange editMode="popup" aria-label="Date range field" value={dates} onValueChange={setDates} rangeGrouping={grouping} />
          <MpDateRangePicker value={dates} onValueChange={setDates} rangeGrouping={grouping} />
        </>
      )}
    </div>
  );
}

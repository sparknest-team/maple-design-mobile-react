import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function QuickTimeChoices() {
  const [value, setValue] = useState<CalendarSelection>(["2026-12-02 08:30:12", "2026-12-03 18:00:43"]);
  const [draft, setDraft] = useState<CalendarSelection>();

  return (
    <section>
      <p>9 a.m. is unavailable for the start, and 10 a.m. is unavailable for the end. Choosing a quick time sets the active endpoint’s seconds to 00. Confirm to save.</p>
      <MpDateRangePicker
        rangeGrouping="endpoint"
        showTime
        disableConfirm={false}
        value={value}
        disabledTime={(_date, side) => ({ disabledHours: () => side === "end" ? [10] : [9] })}
        onSelect={setDraft}
        onValueChange={next => {
          setValue(next);
          setDraft(undefined);
        }}
      />
      <p>Draft <output>{JSON.stringify(draft ?? value)}</output></p>
      <p>Saved range <output>{JSON.stringify(value)}</output></p>
    </section>
  );
}

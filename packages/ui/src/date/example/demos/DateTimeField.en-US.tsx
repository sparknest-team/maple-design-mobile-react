import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTimeField() {
  const [minute, setMinute] = useState<CalendarSelection>("2026-09-15 10:30");
  const [second, setSecond] = useState<CalendarSelection>("2026-09-15 10:30:45");

  return (
    <MpSpace direction="column" size="lg">
      <div>
        <p>Minute columns: hour / minute</p>
        <MpDate
          editMode="popup"
          aria-label="Minute-precision date and time"
          value={minute}
          onValueChange={setMinute}
          showTime
          timeFields={["hour", "minute"]}
          format="YYYY-MM-DD HH:mm"
          valueFormat="YYYY-MM-DD HH:mm"
          placeholder="Select date and time"
          clearable
        />
        <p>Committed value: <output>{String(minute || "None")}</output></p>
      </div>
      <div>
        <p>Second precision: hour / minute / second</p>
        <MpDate
          editMode="popup"
          aria-label="Second-precision date and time"
          value={second}
          onValueChange={setSecond}
          showTime
          timeFields={["hour", "minute", "second"]}
          placeholder="Select date and time"
          clearable
        />
        <p>Committed value: <output>{String(second || "None")}</output></p>
      </div>
    </MpSpace>
  );
}

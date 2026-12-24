import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTimeField() {
  const [minute, setMinute] = useState<CalendarSelection>();
  const [second, setSecond] = useState<CalendarSelection>();

  return (
    <MpSpace direction="column" size="lg">
      <span>Time columns: hour / minute</span>
      <MpDate
        editMode="popup"
        aria-label="Minute-precision date and time"
        value={minute}
        onValueChange={setMinute}
        showTime
        timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        clearable
      />
      <span>Committed value: {String(minute || "Not selected")}</span>
      <span>Second precision: the default on both platforms</span>
      <MpDate
        editMode="popup"
        aria-label="Second-precision date and time"
        value={second}
        onValueChange={setSecond}
        showTime
        timeFields={["hour", "minute", "second"]}
        clearable
      />
      <span>Committed value: {String(second || "Not selected")}</span>
    </MpSpace>
  );
}

import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeWithFormItem() {
  const [period, setPeriod] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <MpForm editMode="popup" model={{ period }}>
        <MpFormItem field="period" label="Period" required>
          <MpDateRange value={period} onValueChange={setPeriod} placeholder="Select" clearable />
        </MpFormItem>
      </MpForm>
      <p>Form field value: <output>{Array.isArray(period) && period.length ? period.join(" ~ ") : "None"}</output></p>
    </MpSpace>
  );
}

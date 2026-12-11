import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeWithFormItem() {
  const [period, setPeriod] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <MpForm editMode="popup" model={{ period }}>
        <MpFormItem field="period" label="时间段" required>
          <MpDateRange value={period} onValueChange={setPeriod} placeholder="请选择" clearable />
        </MpFormItem>
      </MpForm>
      <p>表单字段值：<output>{Array.isArray(period) && period.length ? period.join(" ~ ") : "未选择"}</output></p>
    </MpSpace>
  );
}

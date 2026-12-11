import { useState, type CSSProperties } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarRange = CalendarDay[];

const disabledDay = (date: Date) => date.getFullYear() === 2027 && date.getMonth() === 0 && date.getDate() === 1;
const disabledMonth = (date: Date) => date.getFullYear() === 2026 && date.getMonth() === 11;
const disabledYear = (date: Date) => date.getFullYear() === 2100;

const outputStyle: CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  margin: 0,
  padding: 12,
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--mp-color-fill-1)",
  color: "var(--mp-color-text-2)",
  fontSize: 12,
  lineHeight: 1.6,
};

export default function FormFieldRangeBoundaries() {
  const [model, setModel] = useState<{
    days: CalendarRange;
    months: CalendarRange;
    years: CalendarRange;
  }>({
    days: ["2026-12-29", "2027-01-03"],
    months: ["2026-11", "2027-02"],
    years: ["2098", "2102"],
  });

  return (
    <MpSpace direction="column" align="stretch" size={16}>
      <MpForm model={model}>
        <MpFormItem field="days" label="Dates across months">
          <MpDateRange
            value={model.days}
            panelType="calendar"
            valueFormat="YYYY-MM-DD"
            disabledDate={disabledDay}
            onValueChange={(v) => setModel((prev) => ({ ...prev, days: Array.isArray(v) ? v : [] }))}
          />
        </MpFormItem>
        <MpFormItem field="months" label="Months across years">
          <MpDateRange
            value={model.months}
            panelType="calendar"
            type="month"
            valueFormat="YYYY-MM"
            disabledDate={disabledMonth}
            onValueChange={(v) => setModel((prev) => ({ ...prev, months: Array.isArray(v) ? v : [] }))}
          />
        </MpFormItem>
        <MpFormItem field="years" label="Years across pages">
          <MpDateRange
            value={model.years}
            panelType="calendar"
            type="year"
            valueFormat="YYYY"
            disabledDate={disabledYear}
            onValueChange={(v) => setModel((prev) => ({ ...prev, years: Array.isArray(v) ? v : [] }))}
          />
        </MpFormItem>
      </MpForm>
      <pre style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </MpSpace>
  );
}

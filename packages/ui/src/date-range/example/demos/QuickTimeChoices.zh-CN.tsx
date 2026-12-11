import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function QuickTimeChoices() {
  const [value, setValue] = useState<CalendarSelection>(["2026-12-02 08:30:12", "2026-12-03 18:00:43"]);
  const [draft, setDraft] = useState<CalendarSelection>();

  return (
    <section>
      <p>开始端点禁用 09 点，结束端点禁用 10 点。点选快捷时间会将当前端点的秒重置为 00，确认后才保存。</p>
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
      <p>当前草稿 <output>{JSON.stringify(draft ?? value)}</output></p>
      <p>已保存范围 <output>{JSON.stringify(value)}</output></p>
    </section>
  );
}

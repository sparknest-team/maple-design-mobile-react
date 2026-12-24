import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTimeField() {
  const [minute, setMinute] = useState<CalendarSelection>();
  const [second, setSecond] = useState<CalendarSelection>();

  return (
    <MpSpace direction="column" size="lg">
      <span>分钟列：时 / 分</span>
      <MpDate
        editMode="popup"
        aria-label="分钟列日期时间"
        value={minute}
        onValueChange={setMinute}
        showTime
        timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        clearable
      />
      <span>已提交值：{String(minute || "未选择")}</span>
      <span>秒精度：两端的默认精度</span>
      <MpDate
        editMode="popup"
        aria-label="秒精度日期时间"
        value={second}
        onValueChange={setSecond}
        showTime
        timeFields={["hour", "minute", "second"]}
        clearable
      />
      <span>已提交值：{String(second || "未选择")}</span>
    </MpSpace>
  );
}

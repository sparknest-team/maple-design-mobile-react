import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTimeField() {
  const [minute, setMinute] = useState<CalendarSelection>("2026-09-15 10:30");
  const [second, setSecond] = useState<CalendarSelection>("2026-09-15 10:30:45");

  return (
    <MpSpace direction="column" size="lg">
      <div>
        <p>分钟列：时 / 分</p>
        <MpDate
          editMode="popup"
          aria-label="分钟精度日期时间"
          value={minute}
          onValueChange={setMinute}
          showTime
          timeFields={["hour", "minute"]}
          format="YYYY-MM-DD HH:mm"
          valueFormat="YYYY-MM-DD HH:mm"
          placeholder="请选择日期时间"
          clearable
        />
        <p>已提交值：<output>{String(minute || "未选择")}</output></p>
      </div>
      <div>
        <p>秒精度：时 / 分 / 秒</p>
        <MpDate
          editMode="popup"
          aria-label="秒精度日期时间"
          value={second}
          onValueChange={setSecond}
          showTime
          timeFields={["hour", "minute", "second"]}
          placeholder="请选择日期时间"
          clearable
        />
        <p>已提交值：<output>{String(second || "未选择")}</output></p>
      </div>
    </MpSpace>
  );
}

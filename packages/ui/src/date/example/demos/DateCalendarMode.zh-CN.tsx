import { useState } from "react";
import type { DateInteractiveMode } from "@maple-design/ui-react/date";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateCalendarMode() {
  const [mode, setMode] = useState<DateInteractiveMode>("scroll");
  const [showTime, setShowTime] = useState(false);
  const [hideYear, setHideYear] = useState(false);
  const [date, setDate] = useState<CalendarSelection>("2026-09-15");
  const [dateTime, setDateTime] = useState<CalendarSelection>("2026-09-15 10:30");
  const dateFields = hideYear ? (["month", "day"] as const) : (["year", "month", "day"] as const);

  return (
    <MpSpace direction="column" align="stretch" size="lg">
      <MpFormItem layout="vertical" size="sm" label="交互模式 (interactiveMode)">
        <MpRadioGroup
          aria-label="交互模式"
          variant="enclosed"
          size="sm"
          options={[
            { label: "多月滚动 (scroll)", value: "scroll" },
            { label: "翻页月历 (page)", value: "page" },
            { label: "单周行 (line)", value: "line" },
            { label: "列式滚轮 (picker)", value: "picker" },
          ]}
          value={mode}
          onValueChange={next => {
            if (next === "scroll" || next === "page" || next === "line" || next === "picker") setMode(next);
          }}
        />
      </MpFormItem>
      <MpSpace wrap align="center">
        <span>包含时间</span>
        <MpSwitch
          editMode="direct"
          aria-label="包含时间"
          value={showTime}
          onValueChange={next => setShowTime(next === true)}
        />
        {mode === "picker" && (
          <>
            <span>不选择年份</span>
            <MpSwitch
              editMode="direct"
              aria-label="不选择年份"
              value={hideYear}
              onValueChange={next => setHideYear(next === true)}
            />
          </>
        )}
      </MpSpace>
      <MpDate
        editMode="popup"
        aria-label="选择日期"
        interactiveMode={mode}
        showTime={showTime}
        dateFields={dateFields}
        timeFields={["hour", "minute"]}
        format={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        valueFormat={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        value={showTime ? dateTime : date}
        onValueChange={showTime ? setDateTime : setDate}
        placeholder="点击打开日期面板"
        clearable
      />
      <MpDatePicker
        interactiveMode={mode}
        showTime={showTime}
        dateFields={dateFields}
        timeFields={["hour", "minute"]}
        format={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        valueFormat={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        value={showTime ? dateTime : date}
        onValueChange={showTime ? setDateTime : setDate}
        disableConfirm={false}
      />
      <p>已提交值：<output>{String((showTime ? dateTime : date) || "未选择")}</output></p>
    </MpSpace>
  );
}

import { useState } from "react";
import type { DateInteractiveMode } from "@maple-design/ui-react/date";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateCalendarMode() {
  const [mode, setMode] = useState<DateInteractiveMode>("scroll");
  const [showTime, setShowTime] = useState(false);
  const [hideYear, setHideYear] = useState(false);
  const [dateValue, setDateValue] = useState<CalendarSelection>("2026-10-20");
  const [dateTimeValue, setDateTimeValue] = useState<CalendarSelection>("2026-10-20 09:30");
  const dateFields = hideYear ? (["month", "day"] as const) : (["year", "month", "day"] as const);
  const current = showTime ? dateTimeValue : dateValue;
  const setCurrent = showTime ? setDateTimeValue : setDateValue;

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
      <p>
        字段与独立面板共用 <code>interactiveMode</code> 切换四种交互形态（默认{" "}
        <code>scroll</code>），开启“包含时间”可对比各模式下的时间选择布局。
      </p>
      <MpDate
        editMode="popup"
        aria-label="选择日期"
        interactiveMode={mode}
        showTime={showTime}
        dateFields={dateFields}
        timeFields={["hour", "minute"]}
        format={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        valueFormat={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        value={current}
        onValueChange={setCurrent}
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
        value={current}
        onValueChange={setCurrent}
        disableConfirm={false}
      />
    </MpSpace>
  );
}

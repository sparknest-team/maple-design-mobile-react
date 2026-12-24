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
      <MpFormItem layout="vertical" size="sm" label="Interactive mode (interactiveMode)">
        <MpRadioGroup
          aria-label="Interactive mode"
          variant="enclosed"
          size="sm"
          options={[
            { label: "Scroll months (scroll)", value: "scroll" },
            { label: "Paged month (page)", value: "page" },
            { label: "Week line (line)", value: "line" },
            { label: "Column wheel (picker)", value: "picker" },
          ]}
          value={mode}
          onValueChange={next => {
            if (next === "scroll" || next === "page" || next === "line" || next === "picker") setMode(next);
          }}
        />
      </MpFormItem>
      <MpSpace wrap align="center">
        <span>Include time</span>
        <MpSwitch
          editMode="direct"
          aria-label="Include time"
          value={showTime}
          onValueChange={next => setShowTime(next === true)}
        />
        {mode === "picker" && (
          <>
            <span>Hide year column</span>
            <MpSwitch
              editMode="direct"
              aria-label="Hide year column"
              value={hideYear}
              onValueChange={next => setHideYear(next === true)}
            />
          </>
        )}
      </MpSpace>
      <p>
        Both fields and standalone panels share <code>interactiveMode</code> to switch among the four interaction modes
        (default <code>scroll</code>). Enable time to compare date-time selection across modes.
      </p>
      <MpDate
        editMode="popup"
        aria-label="Select date"
        interactiveMode={mode}
        showTime={showTime}
        dateFields={dateFields}
        timeFields={["hour", "minute"]}
        format={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        valueFormat={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        value={current}
        onValueChange={setCurrent}
        placeholder="Open the date panel"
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

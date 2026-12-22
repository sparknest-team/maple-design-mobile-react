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
      <MpDate
        editMode="popup"
        aria-label="Select date"
        interactiveMode={mode}
        showTime={showTime}
        dateFields={dateFields}
        timeFields={["hour", "minute"]}
        format={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        valueFormat={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        value={showTime ? dateTime : date}
        onValueChange={showTime ? setDateTime : setDate}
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
        value={showTime ? dateTime : date}
        onValueChange={showTime ? setDateTime : setDate}
        disableConfirm={false}
      />
      <p>Committed value: <output>{String((showTime ? dateTime : date) || "None")}</output></p>
    </MpSpace>
  );
}

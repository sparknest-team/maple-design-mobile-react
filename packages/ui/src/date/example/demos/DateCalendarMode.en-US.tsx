import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];
type PanelMode = "calendar" | "calendarPicker" | "picker";

export default function DateCalendarMode() {
  const [panelType, setPanelType] = useState<PanelMode>("calendar");
  const [showTime, setShowTime] = useState(false);
  const [date, setDate] = useState<CalendarSelection>("2026-09-15");
  const [dateTime, setDateTime] = useState<CalendarSelection>("2026-09-15 10:30");

  return (
    <MpSpace direction="column" size="lg">
      <MpFormItem layout="vertical" size="sm" label="Panel presentation">
        <MpRadioGroup
          aria-label="Panel presentation"
          variant="enclosed"
          size="sm"
          options={[
            { label: "Calendar", value: "calendar" },
            { label: "Calendar and wheels", value: "calendarPicker" },
            { label: "Wheels", value: "picker" },
          ]}
          value={panelType}
          onValueChange={next => {
            if (next === "calendar" || next === "calendarPicker" || next === "picker") setPanelType(next);
          }}
        />
      </MpFormItem>
      <MpSpace align="center">
        <span>Include time</span>
        <MpSwitch
          editMode="direct"
          aria-label="Include time"
          value={showTime}
          onValueChange={next => setShowTime(next === true)}
        />
      </MpSpace>
      <MpDate
        editMode="popup"
        aria-label="Select date"
        panelType={panelType}
        showTime={showTime}
        timeFields={["hour", "minute"]}
        format={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        valueFormat={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        value={showTime ? dateTime : date}
        onValueChange={showTime ? setDateTime : setDate}
        placeholder="Select a date from the calendar or wheels"
        clearable
      />
      <p>Committed value: <output>{String((showTime ? dateTime : date) || "None")}</output></p>
    </MpSpace>
  );
}

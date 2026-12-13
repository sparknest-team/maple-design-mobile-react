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
      <MpFormItem layout="vertical" size="sm" label="面板形态">
        <MpRadioGroup
          aria-label="面板形态"
          variant="enclosed"
          size="sm"
          options={[
            { label: "日历", value: "calendar" },
            { label: "日历与滚轮", value: "calendarPicker" },
            { label: "列式滚轮", value: "picker" },
          ]}
          value={panelType}
          onValueChange={next => {
            if (next === "calendar" || next === "calendarPicker" || next === "picker") setPanelType(next);
          }}
        />
      </MpFormItem>
      <MpSpace align="center">
        <span>包含时间</span>
        <MpSwitch
          editMode="direct"
          aria-label="包含时间"
          value={showTime}
          onValueChange={next => setShowTime(next === true)}
        />
      </MpSpace>
      <MpDate
        editMode="popup"
        aria-label="选择日期"
        panelType={panelType}
        showTime={showTime}
        timeFields={["hour", "minute"]}
        format={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        valueFormat={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        value={showTime ? dateTime : date}
        onValueChange={showTime ? setDateTime : setDate}
        placeholder="使用日历或滚轮选择日期"
        clearable
      />
      <p>已提交值：<output>{String((showTime ? dateTime : date) || "未选择")}</output></p>
    </MpSpace>
  );
}

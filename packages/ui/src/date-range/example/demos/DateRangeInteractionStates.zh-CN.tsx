import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeInteractionStates() {
  const [value, setValue] = useState<CalendarSelection>(["2026-10-23", "2026-10-25"]);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox editMode="direct" checked={disabled} onValueChange={next => setDisabled(next === true)}>
          禁用
        </MpCheckbox>
        <MpCheckbox editMode="direct" checked={readOnly} onValueChange={next => setReadOnly(next === true)}>
          只读
        </MpCheckbox>
        <MpCheckbox editMode="direct" checked={error} onValueChange={next => setError(next === true)}>
          错误状态
        </MpCheckbox>
      </MpSpace>
      <MpDateRange
        aria-label="交互状态测试日期范围"
        editMode="popup"
        value={value}
        onValueChange={setValue}
        valueFormat="YYYY-MM-DD"
        disabled={disabled}
        readOnly={readOnly}
        status={error ? "danger" : undefined}
      />
      <p>当前值：<output>{Array.isArray(value) && value.length ? value.join(" ~ ") : "未选择"}</output></p>
    </MpSpace>
  );
}

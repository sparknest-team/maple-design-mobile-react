import { useState } from "react";

export default function DateCurrentRange() {
  const [today] = useState(() => new globalThis.Date());
  const [selected, setSelected] = useState(() => {
    const yesterday = new globalThis.Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday;
  });
  const [showCurrent, setShowCurrent] = useState(true);
  const [showNowButton, setShowNowButton] = useState(true);
  const [range, setRange] = useState(["2025-01-05 09:00", "2025-01-10 18:00"]);

  return (
    <div>
      <p>Current highlighting and selecting now are independent.</p>
      <MpCheckbox checked={showCurrent} onValueChange={(next) => setShowCurrent(next === true)}>Highlight current</MpCheckbox>
      <MpCheckbox checked={showNowButton} onValueChange={(next) => setShowNowButton(next === true)}>Select now button</MpCheckbox>
      <MpDatePicker
        value={selected}
        valueFormat="Date"
        defaultPickerValue={today}
        showCurrent={showCurrent}
        showNowButton={showNowButton}
        disableConfirm={false}
        onValueChange={(value) => {
          if (value instanceof globalThis.Date) setSelected(value);
        }}
      />
      <p>Confirmed selection: {String(selected)}</p>
      <p>Switch summary tabs to edit either endpoint. Reversed ranges show an error and disable confirmation.</p>
      <MpDateRangePicker
        value={range}
        showTime
        timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        disableConfirm={false}
        onValueChange={(value) => {
          if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) setRange(value);
        }}
      />
      <p>Confirmed range: {JSON.stringify(range)}</p>
    </div>
  );
}

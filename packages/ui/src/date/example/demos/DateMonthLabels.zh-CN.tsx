import { useState } from "react";

export default function DateMonthLabels() {
  const [abbreviation, setAbbreviation] = useState(true);

  return (
    <MpSpace direction="column" size="lg">
      <MpCheckbox editMode="direct" checked={abbreviation} onValueChange={next => setAbbreviation(next === true)}>
        月份缩写
      </MpCheckbox>
      <MpDatePicker
        type="month"
        pickerValue="2025-01"
        abbreviation={abbreviation}
        disableConfirm={false}
        presentation="calendar"
      />
      <MpDateRangePicker
        datePickerProps={{ hint: "设备预订", touchable: false }}
        type="month"
        abbreviation={abbreviation}
        presentation="calendar"
      />
    </MpSpace>
  );
}

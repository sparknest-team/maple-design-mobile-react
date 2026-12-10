import { useState } from "react";

export default function DateMonthLabels() {
  const [abbreviation, setAbbreviation] = useState(true);

  return (
    <MpSpace direction="column" size="lg">
      <MpCheckbox editMode="direct" checked={abbreviation} onValueChange={next => setAbbreviation(next === true)}>
        Abbreviated month labels
      </MpCheckbox>
      <MpDatePicker
        type="month"
        pickerValue="2025-01"
        abbreviation={abbreviation}
        disableConfirm={false}
        presentation="calendar"
      />
      <MpDateRangePicker
        datePickerProps={{ hint: "Device reservation", touchable: false }}
        type="month"
        abbreviation={abbreviation}
        presentation="calendar"
      />
    </MpSpace>
  );
}

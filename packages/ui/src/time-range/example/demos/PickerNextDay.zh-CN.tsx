import { useState } from "react";

export default function PickerNextDay() {
  const [range, setRange] = useState(["22:00", "06:00"]);
  return <MpTimeRangePicker format="HH:mm" value={range} onValueChange={setRange} showNextDay />;
}

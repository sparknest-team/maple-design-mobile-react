import { useState } from "react";

export default function Picker24HourSeconds() {
  const [range, setRange] = useState(["09:00:00", "18:00:00"]);
  return <MpTimeRangePicker format="HH:mm:ss" value={range} onValueChange={setRange} />;
}

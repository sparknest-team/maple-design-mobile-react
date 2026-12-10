import { useState } from "react";

export default function PickerBasic() {
  const [range, setRange] = useState(["09:00", "18:00"]);
  return <MpTimeRangePicker format="HH:mm" value={range} onValueChange={setRange} />;
}

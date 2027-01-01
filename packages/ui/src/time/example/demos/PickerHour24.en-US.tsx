import { useState } from "react";

export default function PickerHour24() {
  const [time, setTime] = useState("15:20");
  return <MpTimePicker value={time} onChange={setTime} format="HH:mm" />;
}

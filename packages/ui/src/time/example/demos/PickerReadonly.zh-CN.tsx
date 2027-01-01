import { useState } from "react";

export default function PickerReadonly() {
  const [time, setTime] = useState("07:10");
  return <MpTimePicker value={time} onChange={setTime} format="HH:mm" readOnly />;
}

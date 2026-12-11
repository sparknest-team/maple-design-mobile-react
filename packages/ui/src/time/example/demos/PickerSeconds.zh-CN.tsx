import { useState } from "react";

export default function PickerSeconds() {
  const [time, setTime] = useState("17:36:22");
  return <MpTimePicker value={time} onValueChange={setTime} format="HH:mm:ss" />;
}

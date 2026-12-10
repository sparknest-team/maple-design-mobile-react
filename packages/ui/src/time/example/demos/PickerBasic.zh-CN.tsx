import { useState } from "react";

export default function PickerBasic() {
  const [time, setTime] = useState("11:20");
  return <MpTimePicker value={time} onValueChange={setTime} format="HH:mm" />;
}

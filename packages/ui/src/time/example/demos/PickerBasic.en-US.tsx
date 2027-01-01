import { useState } from "react";

export default function PickerBasic() {
  const [time, setTime] = useState("11:20");
  return <MpTimePicker value={time} onChange={setTime} format="HH:mm" />;
}

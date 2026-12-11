import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function TimeExample() {
  const [time, setTime] = useState<TimeModelValue>();
  return (
    <MpSpace direction="column" size="lg">
      <MpTime value={time} onValueChange={setTime} format="HH:mm" placeholder="Select a time" clearable />
    </MpSpace>
  );
}

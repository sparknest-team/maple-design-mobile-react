import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function TimeFieldDefaultState() {
  const [value, setValue] = useState<TimeModelValue>("09:00");
  const [open, setOpen] = useState(false);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <p style={{ margin: 0 }}>Uncontrolled initial value</p>
      <MpTime defaultValue="09:00" format="HH:mm" clearable />
      <p style={{ margin: 0 }}>Controlled value and visibility</p>
      <MpTime value={value} onValueChange={setValue} open={open} onOpenChange={setOpen} format="HH:mm" clearable />
      <span>{value === undefined ? "undefined" : String(value ?? "")} / {String(open)}</span>
    </MpSpace>
  );
}

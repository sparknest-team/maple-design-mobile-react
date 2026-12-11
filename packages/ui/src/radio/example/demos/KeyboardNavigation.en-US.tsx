import { useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

export default function KeyboardNavigation() {
  const [rtl, setRtl] = useState(false);
  const [value, setValue] = useState<RadioValue>("morning");

  return <div style={{ display: "grid", gap: 12 }}>
    <MpCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>Right to left</MpCheckbox>
    <div dir={rtl ? "rtl" : "ltr"}>
      <MpRadio.Group value={value} onValueChange={next => { if (next != null) setValue(next); }} aria-label="Delivery window">
        <MpRadio value="morning">Morning</MpRadio>
        <MpRadio value="noon" disabled>Noon (unavailable)</MpRadio>
        <MpRadio value="evening">Evening</MpRadio>
        <MpRadio value="night">Night</MpRadio>
      </MpRadio.Group>
    </div>
    <output aria-label="Selected window">{String(value)}</output>
  </div>;
}

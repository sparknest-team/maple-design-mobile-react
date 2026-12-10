import { useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

export default function KeyboardNavigation() {
  const [rtl, setRtl] = useState(false);
  const [value, setValue] = useState<RadioValue>("morning");

  return <div style={{ display: "grid", gap: 12 }}>
    <MpCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>从右到左</MpCheckbox>
    <div dir={rtl ? "rtl" : "ltr"}>
      <MpRadio.Group value={value} onValueChange={next => { if (next != null) setValue(next); }} aria-label="配送时段">
        <MpRadio value="morning">上午</MpRadio>
        <MpRadio value="noon" disabled>中午（不可用）</MpRadio>
        <MpRadio value="evening">晚上</MpRadio>
        <MpRadio value="night">夜间</MpRadio>
      </MpRadio.Group>
    </div>
    <output aria-label="已选时段">{String(value)}</output>
  </div>;
}

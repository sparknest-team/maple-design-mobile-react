import { useState } from "react";
export default function DividerText() {
  const [rtl, setRtl] = useState(false);
  return (
    <div>
      <MpCheckbox
        checked={rtl}
        onValueChange={(value) => setRtl(Boolean(value))}
      >
        RTL
      </MpCheckbox>
      <div dir={rtl ? "rtl" : "ltr"}>
        <MpDivider textAlign="start" description="Start" />
        <MpDivider description="Center" />
        <MpDivider textAlign="end" description="End" />
      </div>
    </div>
  );
}

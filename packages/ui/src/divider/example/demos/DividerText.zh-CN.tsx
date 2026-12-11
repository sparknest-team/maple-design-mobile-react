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
        <MpDivider textAlign="start" description="起点" />
        <MpDivider description="居中" />
        <MpDivider textAlign="end" description="终点" />
      </div>
    </div>
  );
}

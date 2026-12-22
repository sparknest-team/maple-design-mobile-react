import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function DirectionalNotice() {
  const [rtl, setRtl] = useState(false);
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <MpCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>RTL</MpCheckbox>
    <div dir={rtl ? "rtl" : "ltr"}>
      <MpNoticeBar aria-label="Service update" status="info" closable scrollable
        text="Pickup lockers stay open until 10 in the evening." />
    </div>
  </MpLocaleProvider>;
}

import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function DirectionalNotice() {
  const [rtl, setRtl] = useState(false);
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <label><input type="checkbox" checked={rtl} onChange={event => setRtl(event.target.checked)} /> RTL</label>
    <div dir={rtl ? "rtl" : "ltr"}>
      <MpNoticeBar aria-label="Service update" type="info" mode="closeable" scrollable
        text="Pickup lockers stay open until 10 in the evening." />
    </div>
  </MpLocaleProvider>;
}

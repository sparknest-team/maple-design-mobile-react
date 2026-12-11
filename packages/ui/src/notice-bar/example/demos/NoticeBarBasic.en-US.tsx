import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function DispatchNotice() {
  const [version, setVersion] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <MpNoticeBar key={version} text="The new pickup point is open." type="success"
      mode="closeable" onClose={() => setDismissed(true)} />
    {dismissed && <button ref={node => { node?.focus(); }} type="button" onClick={() => {
      setVersion(current => current + 1);
      setDismissed(false);
    }}>Show the notice again</button>}
  </MpLocaleProvider>;
}

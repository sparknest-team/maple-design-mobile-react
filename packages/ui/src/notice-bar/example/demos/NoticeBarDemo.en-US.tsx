import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function DeliveryNotice() {
  const [paused, setPaused] = useState(false);
  const [closed, setClosed] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpNoticeBar aria-label="Delivery notice" text="Weather conditions may delay deliveries by one hour today." scrollable paused={paused}
        mode="closeable" onClose={() => setClosed(true)} />
      {!closed && <button type="button" onClick={() => setPaused(!paused)}>
        {paused ? "Resume scrolling" : "Pause scrolling"}
      </button>}
    </MpLocaleProvider>
  );
}

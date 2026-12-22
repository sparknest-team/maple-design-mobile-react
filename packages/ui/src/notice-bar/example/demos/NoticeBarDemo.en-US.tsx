import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function DeliveryNotice() {
  const [paused, setPaused] = useState(false);
  const [closed, setClosed] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpNoticeBar aria-label="Delivery notice" text="Weather conditions may delay deliveries by one hour today." scrollable paused={paused}
        closable onClose={() => setClosed(true)} />
      {!closed && <MpButton size="sm" onClick={() => setPaused(!paused)}>
        {paused ? "Resume scrolling" : "Pause scrolling"}
      </MpButton>}
    </MpLocaleProvider>
  );
}

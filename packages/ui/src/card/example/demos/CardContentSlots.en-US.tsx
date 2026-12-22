import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function CardContentSlots() {
  const [pinned, setPinned] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCard title="Proposal for review" headingLevel={3} subtitle="Next review"
        titleAction={<MpCheckbox checked={pinned} onValueChange={next => setPinned(next === true)}>Pin</MpCheckbox>}
        description="Summarize the current delivery dependencies."
        topDivider bottomDivider footerAlign="start"
        footer={<output aria-live="polite">{pinned ? "Pinned" : "Unpinned"}</output>}>
        The review covers the schedule and project owners.
      </MpCard>
    </MpLocaleProvider>
  );
}

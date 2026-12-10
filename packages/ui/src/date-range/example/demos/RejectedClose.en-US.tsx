import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function RejectedClose() {
  const [range, setRange] = useState(["2026-09-12", "2026-09-15"]);
  const [open, setOpen] = useState(false);
  const [submissions, setSubmissions] = useState(0);
  const [closeRequests, setCloseRequests] = useState(0);

  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <p>The parent keeps the panel open. Each selection submits both dates once.</p>
    <MpDateRange aria-label="Delivery date range" value={range} rangeGrouping="part" editMode="popup" open={open}
      onOpenChange={next => {
        if (next) setOpen(true);
        else setCloseRequests(count => count + 1);
      }}
      onValueChange={next => {
        if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setRange(next);
      }}
      onChange={() => setSubmissions(count => count + 1)}
      renderExtra={() => <MpButton onClick={() => setOpen(false)}>Close panel</MpButton>} />
    <p role="status">Range: {range.join(" – ")} · Submissions: {submissions} · Rejected close requests: {closeRequests}</p>
  </MpLocaleProvider>;
}

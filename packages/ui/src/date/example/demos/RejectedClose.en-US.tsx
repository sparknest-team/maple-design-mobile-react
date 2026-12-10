import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function RejectedClose() {
  const [date, setDate] = useState("2026-09-22");
  const [open, setOpen] = useState(false);
  const [submissions, setSubmissions] = useState(0);
  const [closeRequests, setCloseRequests] = useState(0);

  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <p>The parent keeps the panel open. Each new date selection can be confirmed once.</p>
    <MpDate aria-label="Delivery date" value={date} editMode="popup" open={open}
      onOpenChange={next => {
        if (next) setOpen(true);
        else setCloseRequests(count => count + 1);
      }}
      onValueChange={next => { if (typeof next === "string") setDate(next); }}
      onChange={() => setSubmissions(count => count + 1)}
      renderExtra={() => <MpButton onClick={() => setOpen(false)}>Close panel</MpButton>} />
    <p role="status">Date: {date} · Submissions: {submissions} · Rejected close requests: {closeRequests}</p>
  </MpLocaleProvider>;
}

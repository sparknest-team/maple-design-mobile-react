import { useState } from "react";

export default function RejectedClose() {
  const [value, setValue] = useState("2026-09-22");
  const [open, setOpen] = useState(false);
  const [closeRequests, setCloseRequests] = useState(0);
  const [commits, setCommits] = useState(0);

  return (
    <MpSpace direction="column" size={12}>
      <p>
        The parent rejects close requests. A new date starts a new confirmation; repeated confirmation does not submit
        twice.
      </p>
      <MpDate
        editMode="popup"
        aria-label="Select date"
        value={value}
        open={open}
        onOpenChange={(next) => {
          if (next) setOpen(true);
          else setCloseRequests((count) => count + 1);
        }}
        onValueChange={(next) => {
          if (typeof next === "string") setValue(next);
        }}
        onChange={() => setCommits((count) => count + 1)}
        renderExtra={() => <MpButton onClick={() => setOpen(false)}>Allow close</MpButton>}
      />
      <span data-test="date-transaction-state">
        Value: {value}; commits: {commits}; rejected closes: {closeRequests}
      </span>
      <MpButton onClick={() => setOpen(false)}>Allow close</MpButton>
    </MpSpace>
  );
}
